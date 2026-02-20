import type { WizardAnswers } from "@/types/wizard";
import type { EnrichedTitle, TMDBMovie, TMDBTVShow, TMDBCastMember } from "@/types/tmdb";
import { discoverMovies, discoverTV, getMovieDetails, getTVDetails, getCredits, getVideos, getWatchProviders, getReleaseDates, getTVContentRatings, getTrailerKey, getUSContentRating } from "@/lib/api/tmdb";
import { getOMDbByTitle, extractRottenTomatoesScore, extractMetascore } from "@/lib/api/omdb";
import { buildDiscoverParams, type DiscoverParams } from "./filters";
import { scoreCandidates, weightedRandomSelect } from "./scorer";
import { RANDOMIZER_CONFIG } from "@/lib/utils/constants";

export interface RandomizeResult {
  title: EnrichedTitle;
  score: number;
  totalCandidates: number;
}

export async function randomize(
  answers: WizardAnswers,
  excludeIds: number[] = []
): Promise<RandomizeResult | null> {
  const alreadyShownIds = new Set(excludeIds);

  // Step 1: Build discover params from wizard answers
  const params = buildDiscoverParams(answers);

  // Step 2: Fetch candidate pool
  const candidates = await fetchCandidatePool(answers, params);
  if (candidates.length === 0) return null;

  // Step 3: Score candidates
  const scoredCandidates = scoreCandidates(
    candidates,
    answers,
    alreadyShownIds
  );

  if (scoredCandidates.length < RANDOMIZER_CONFIG.minCandidatesRequired) {
    // Try with relaxed filters (remove some constraints)
    const relaxedParams = { ...params };
    delete relaxedParams.with_runtime_gte;
    delete relaxedParams.with_runtime_lte;
    delete relaxedParams.with_original_language;

    const moreCandidates = await fetchCandidatePool(
      answers,
      relaxedParams
    );
    const moreScored = scoreCandidates(
      moreCandidates,
      answers,
      alreadyShownIds
    );
    scoredCandidates.push(...moreScored);
  }

  if (scoredCandidates.length === 0) return null;

  // Step 4: Weighted random selection
  const selected = weightedRandomSelect(scoredCandidates);
  if (!selected) return null;

  // Step 5: Enrich with full metadata
  const mediaType = getMediaType(answers, selected.title);
  const enriched = await enrichTitle(
    selected.title.id,
    mediaType
  );

  return {
    title: enriched,
    score: Math.round(selected.score * 100),
    totalCandidates: scoredCandidates.length,
  };
}

async function fetchCandidatePool(
  answers: WizardAnswers,
  params: DiscoverParams
): Promise<(TMDBMovie | TMDBTVShow)[]> {
  const allCandidates: (TMDBMovie | TMDBTVShow)[] = [];
  const pagesToFetch = Math.ceil(
    RANDOMIZER_CONFIG.candidatePoolSize / 20
  ); // TMDB returns 20 per page

  const isMovie =
    answers.mediaType === "movie" ||
    answers.mediaType === "documentary" ||
    answers.mediaType === "short";
  const isTV =
    answers.mediaType === "tv" || answers.mediaType === "anime";
  const isAny = answers.mediaType === "any";

  const fetchPromises: Promise<void>[] = [];

  for (let page = 1; page <= Math.min(pagesToFetch, 5); page++) {
    const pageParams = { ...params, page: page.toString() } as Record<string, string>;

    if (isMovie || isAny) {
      fetchPromises.push(
        discoverMovies(pageParams).then((res) => {
          allCandidates.push(...res.results);
        }).catch(() => {})
      );
    }

    if (isTV || isAny) {
      fetchPromises.push(
        discoverTV(pageParams).then((res) => {
          allCandidates.push(...res.results);
        }).catch(() => {})
      );
    }
  }

  await Promise.all(fetchPromises);
  return allCandidates;
}

function getMediaType(
  answers: WizardAnswers,
  title: TMDBMovie | TMDBTVShow
): "movie" | "tv" | "anime" {
  if (answers.mediaType === "anime") return "anime";
  if ("release_date" in title) return "movie";
  return "tv";
}

export async function enrichTitle(
  tmdbId: number,
  mediaType: "movie" | "tv" | "anime"
): Promise<EnrichedTitle> {
  const isMovie = mediaType === "movie";
  const tmdbMediaType = isMovie ? "movie" : "tv";

  // Fetch all data in parallel
  const [details, credits, videos, watchProvidersData] = await Promise.all([
    isMovie ? getMovieDetails(tmdbId) : getTVDetails(tmdbId),
    getCredits(tmdbId, tmdbMediaType),
    getVideos(tmdbId, tmdbMediaType),
    getWatchProviders(tmdbId, tmdbMediaType),
  ]);

  // Get content rating
  let contentRating: string | null = null;
  try {
    if (isMovie) {
      const releaseDates = await getReleaseDates(tmdbId);
      contentRating = getUSContentRating(releaseDates.results);
    } else {
      const ratings = await getTVContentRatings(tmdbId);
      const usRating = ratings.results.find(
        (r) => r.iso_3166_1 === "US"
      );
      contentRating = usRating?.rating ?? null;
    }
  } catch {
    // Content rating is non-critical
  }

  // Get OMDb data for IMDb and RT scores
  const titleName = isMovie
    ? (details as TMDBMovie).title
    : (details as TMDBTVShow).name;
  const releaseDate = isMovie
    ? (details as TMDBMovie).release_date
    : (details as TMDBTVShow).first_air_date;
  const year = releaseDate ? new Date(releaseDate).getFullYear() : undefined;

  const omdbData = await getOMDbByTitle(titleName, year).catch(() => null);

  // Extract trailer
  const trailerKey = getTrailerKey(videos.results);

  // Extract watch providers (US region)
  const usProviders = watchProvidersData.results?.US;
  const flatrateProviders = usProviders?.flatrate || [];

  // Extract director
  const director =
    credits.crew.find((c) => c.job === "Director")?.name ?? null;

  // Build enriched title
  const enriched: EnrichedTitle = {
    tmdbId,
    mediaType,
    title: titleName,
    originalTitle: isMovie
      ? (details as TMDBMovie).original_title
      : (details as TMDBTVShow).original_name,
    overview: isMovie
      ? (details as TMDBMovie).overview
      : (details as TMDBTVShow).overview,
    posterPath: details.poster_path,
    backdropPath: details.backdrop_path,
    releaseDate: releaseDate || "",
    year: year || 0,
    runtime: isMovie ? (details as TMDBMovie).runtime ?? null : null,
    episodeCount: !isMovie
      ? (details as TMDBTVShow).number_of_episodes ?? null
      : null,
    seasonCount: !isMovie
      ? (details as TMDBTVShow).number_of_seasons ?? null
      : null,
    genres: details.genres || [],
    voteAverage: details.vote_average,
    voteCount: details.vote_count,
    popularity: details.popularity,
    originalLanguage: isMovie
      ? (details as TMDBMovie).original_language
      : (details as TMDBTVShow).original_language,
    imdbRating: omdbData?.imdbRating ?? null,
    rottenTomatoesScore: omdbData
      ? extractRottenTomatoesScore(omdbData.Ratings)
      : null,
    metascore: omdbData ? extractMetascore(omdbData.Metascore) : null,
    cast: credits.cast.slice(0, 5) as TMDBCastMember[],
    director,
    trailerKey,
    watchProviders: flatrateProviders,
    contentRating,
    tagline: isMovie ? (details as TMDBMovie).tagline ?? null : null,
  };

  return enriched;
}
