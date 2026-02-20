import {
  TMDB_BASE_URL,
  CACHE_DURATIONS,
} from "@/lib/utils/constants";
import type {
  TMDBMovie,
  TMDBTVShow,
  TMDBDiscoverResponse,
  TMDBCredits,
  TMDBVideo,
  TMDBWatchProviderResult,
  TMDBReleaseDateResult,
  TMDBGenre,
} from "@/types/tmdb";

const TMDB_API_KEY = process.env.TMDB_API_KEY || "";
const TMDB_ACCESS_TOKEN = process.env.TMDB_ACCESS_TOKEN || "";

// Simple in-memory cache for server-side
const cache = new Map<string, { data: unknown; expiresAt: number }>();

function getCached<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.data as T;
}

function setCache(key: string, data: unknown, ttlSeconds: number): void {
  cache.set(key, {
    data,
    expiresAt: Date.now() + ttlSeconds * 1000,
  });
}

async function tmdbFetch<T>(
  endpoint: string,
  params: Record<string, string> = {}
): Promise<T> {
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  url.searchParams.set("api_key", TMDB_API_KEY);
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  const cacheKey = url.toString();
  const cached = getCached<T>(cacheKey);
  if (cached) return cached;

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${TMDB_ACCESS_TOKEN}`,
      "Content-Type": "application/json",
    },
    next: { revalidate: CACHE_DURATIONS.tmdbResponse },
  });

  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  setCache(cacheKey, data, CACHE_DURATIONS.tmdbResponse);
  return data as T;
}

export async function discoverMovies(
  params: Record<string, string> = {}
): Promise<TMDBDiscoverResponse<TMDBMovie>> {
  return tmdbFetch<TMDBDiscoverResponse<TMDBMovie>>("/discover/movie", {
    include_adult: "false",
    include_video: "false",
    language: "en-US",
    sort_by: "popularity.desc",
    ...params,
  });
}

export async function discoverTV(
  params: Record<string, string> = {}
): Promise<TMDBDiscoverResponse<TMDBTVShow>> {
  return tmdbFetch<TMDBDiscoverResponse<TMDBTVShow>>("/discover/tv", {
    include_adult: "false",
    language: "en-US",
    sort_by: "popularity.desc",
    ...params,
  });
}

export async function getMovieDetails(id: number): Promise<TMDBMovie> {
  return tmdbFetch<TMDBMovie>(`/movie/${id}`, { language: "en-US" });
}

export async function getTVDetails(id: number): Promise<TMDBTVShow> {
  return tmdbFetch<TMDBTVShow>(`/tv/${id}`, { language: "en-US" });
}

export async function getCredits(
  id: number,
  mediaType: "movie" | "tv"
): Promise<TMDBCredits> {
  return tmdbFetch<TMDBCredits>(`/${mediaType}/${id}/credits`, {
    language: "en-US",
  });
}

export async function getVideos(
  id: number,
  mediaType: "movie" | "tv"
): Promise<{ results: TMDBVideo[] }> {
  return tmdbFetch<{ results: TMDBVideo[] }>(
    `/${mediaType}/${id}/videos`,
    { language: "en-US" }
  );
}

export async function getWatchProviders(
  id: number,
  mediaType: "movie" | "tv"
): Promise<TMDBWatchProviderResult> {
  return tmdbFetch<TMDBWatchProviderResult>(
    `/${mediaType}/${id}/watch/providers`
  );
}

export async function getReleaseDates(
  id: number
): Promise<{ results: TMDBReleaseDateResult[] }> {
  return tmdbFetch<{ results: TMDBReleaseDateResult[] }>(
    `/movie/${id}/release_dates`
  );
}

export async function getTVContentRatings(
  id: number
): Promise<{ results: { iso_3166_1: string; rating: string }[] }> {
  return tmdbFetch<{ results: { iso_3166_1: string; rating: string }[] }>(
    `/tv/${id}/content_ratings`
  );
}

export async function getMovieGenres(): Promise<{ genres: TMDBGenre[] }> {
  return tmdbFetch<{ genres: TMDBGenre[] }>("/genre/movie/list", {
    language: "en-US",
  });
}

export async function getTVGenres(): Promise<{ genres: TMDBGenre[] }> {
  return tmdbFetch<{ genres: TMDBGenre[] }>("/genre/tv/list", {
    language: "en-US",
  });
}

export async function getTrending(
  mediaType: "movie" | "tv" | "all",
  timeWindow: "day" | "week" = "week"
): Promise<TMDBDiscoverResponse<TMDBMovie | TMDBTVShow>> {
  return tmdbFetch<TMDBDiscoverResponse<TMDBMovie | TMDBTVShow>>(
    `/trending/${mediaType}/${timeWindow}`,
    { language: "en-US" }
  );
}

export async function searchMulti(
  query: string,
  page: number = 1
): Promise<TMDBDiscoverResponse<TMDBMovie | TMDBTVShow>> {
  return tmdbFetch<TMDBDiscoverResponse<TMDBMovie | TMDBTVShow>>(
    "/search/multi",
    {
      query,
      page: page.toString(),
      include_adult: "false",
      language: "en-US",
    }
  );
}

export function getTrailerKey(videos: TMDBVideo[]): string | null {
  // Prefer official YouTube trailers
  const trailer =
    videos.find(
      (v) => v.site === "YouTube" && v.type === "Trailer" && v.official
    ) ||
    videos.find((v) => v.site === "YouTube" && v.type === "Trailer") ||
    videos.find((v) => v.site === "YouTube" && v.type === "Teaser") ||
    videos.find((v) => v.site === "YouTube");

  return trailer?.key ?? null;
}

export function getUSContentRating(
  releaseDates: TMDBReleaseDateResult[]
): string | null {
  const usRelease = releaseDates.find((r) => r.iso_3166_1 === "US");
  if (!usRelease) return null;
  const theatrical = usRelease.release_dates.find(
    (rd) => rd.certification && rd.certification.length > 0
  );
  return theatrical?.certification ?? null;
}
