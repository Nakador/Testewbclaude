export const TMDB_BASE_URL = "https://api.themoviedb.org/3";
export const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";
export const OMDB_BASE_URL = "https://www.omdbapi.com";
export const JIKAN_BASE_URL = "https://api.jikan.moe/v4";

export const TMDB_POSTER_SIZES = {
  small: "w185",
  medium: "w342",
  large: "w500",
  original: "original",
} as const;

export const TMDB_BACKDROP_SIZES = {
  small: "w300",
  medium: "w780",
  large: "w1280",
  original: "original",
} as const;

export const TMDB_PROFILE_SIZES = {
  small: "w45",
  medium: "w185",
  large: "h632",
  original: "original",
} as const;

export function getTMDBImageUrl(
  path: string | null,
  size: string = "w500"
): string {
  if (!path) return "/placeholder-poster.png";
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

export const SCORING_WEIGHTS = {
  genreMatch: 0.4,
  moodAlignment: 0.25,
  popularityScore: 0.15,
  recencyBonus: 0.1,
  diversityFactor: 0.1,
} as const;

export const RANDOMIZER_CONFIG = {
  candidatePoolSize: 100,
  maxRerollsBeforePrompt: 3,
  minCandidatesRequired: 5,
} as const;

export const CACHE_DURATIONS = {
  tmdbResponse: 24 * 60 * 60, // 24 hours in seconds
  omdbRatings: 7 * 24 * 60 * 60, // 7 days
  trending: 60 * 60, // 1 hour
  watchProviders: 7 * 24 * 60 * 60, // 7 days
  trailers: 30 * 24 * 60 * 60, // 30 days
} as const;

export const RATE_LIMITS = {
  authenticated: 100, // per minute
  anonymous: 30, // per minute
} as const;

export const APP_NAME = "PickFlick";
export const APP_DESCRIPTION =
  "AI-powered entertainment discovery & randomizer. Overcome decision fatigue and find your next favorite watch.";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
