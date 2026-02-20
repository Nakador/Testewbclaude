import type { WizardAnswers, Era, Duration } from "@/types/wizard";
import { ERA_PRESETS } from "@/types/wizard";

export interface DiscoverParams {
  with_genres?: string;
  "primary_release_date.gte"?: string;
  "primary_release_date.lte"?: string;
  "first_air_date.gte"?: string;
  "first_air_date.lte"?: string;
  "vote_average.gte"?: string;
  with_runtime_gte?: string;
  with_runtime_lte?: string;
  with_original_language?: string;
  with_watch_providers?: string;
  watch_region?: string;
  sort_by?: string;
  page?: string;
}

export function buildDiscoverParams(
  answers: WizardAnswers,
  page: number = 1
): DiscoverParams {
  const params: DiscoverParams = {
    sort_by: "popularity.desc",
    page: page.toString(),
  };

  // Genre filter
  if (answers.genres.length > 0) {
    const genreIds = answers.genres
      .map((g) => {
        const genres: Record<string, number> = {
          Action: 28,
          Comedy: 35,
          Drama: 18,
          Horror: 27,
          "Sci-Fi": 878,
          Romance: 10749,
          Thriller: 53,
          Animation: 16,
          Fantasy: 14,
          Mystery: 9648,
          Crime: 80,
          Adventure: 12,
          Musical: 10402,
          Western: 37,
          War: 10752,
          Biography: 36,
        };
        return genres[g];
      })
      .filter(Boolean);
    if (genreIds.length > 0) {
      params.with_genres = genreIds.join(",");
    }
  }

  // Year range / Era filter
  const yearRange = getYearRange(answers.era, answers.yearRange);
  const isMovie = answers.mediaType === "movie" || answers.mediaType === "any";
  if (isMovie) {
    params["primary_release_date.gte"] = `${yearRange.min}-01-01`;
    params["primary_release_date.lte"] = `${yearRange.max}-12-31`;
  } else {
    params["first_air_date.gte"] = `${yearRange.min}-01-01`;
    params["first_air_date.lte"] = `${yearRange.max}-12-31`;
  }

  // Rating filter
  if (answers.minRating > 0) {
    params["vote_average.gte"] = answers.minRating.toString();
  }

  // Duration filter
  const runtimeRange = getDurationRange(answers.duration);
  if (runtimeRange) {
    if (runtimeRange.min) params.with_runtime_gte = runtimeRange.min.toString();
    if (runtimeRange.max) params.with_runtime_lte = runtimeRange.max.toString();
  }

  // Language filter
  if (
    answers.languages.length > 0 &&
    !answers.languages.includes("any")
  ) {
    params.with_original_language = answers.languages[0];
  }

  // Streaming platform filter
  if (
    answers.platforms.length > 0 &&
    !answers.platforms.includes("all")
  ) {
    const platformMap: Record<string, number> = {
      netflix: 8,
      prime: 9,
      disney: 337,
      hulu: 15,
      hbo: 384,
      crunchyroll: 283,
      apple: 350,
    };
    const providerIds = answers.platforms
      .map((p) => platformMap[p])
      .filter(Boolean);
    if (providerIds.length > 0) {
      params.with_watch_providers = providerIds.join("|");
      params.watch_region = "US";
    }
  }

  return params;
}

function getYearRange(
  era: Era,
  customRange: { min: number; max: number }
): { min: number; max: number } {
  if (era === "any") return customRange;
  const preset = ERA_PRESETS.find((p) => p.value === era);
  return preset?.range ?? customRange;
}

function getDurationRange(
  duration: Duration
): { min: number | null; max: number | null } | null {
  switch (duration) {
    case "quick":
      return { min: null, max: 90 };
    case "standard":
      return { min: 90, max: 150 };
    case "epic":
      return { min: 150, max: null };
    case "binge":
    case "any":
      return null;
    default:
      return null;
  }
}
