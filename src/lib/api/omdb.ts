import { OMDB_BASE_URL, CACHE_DURATIONS } from "@/lib/utils/constants";

const OMDB_API_KEY = process.env.OMDB_API_KEY || "";

export interface OMDbRating {
  Source: string;
  Value: string;
}

export interface OMDbResponse {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: OMDbRating[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  totalSeasons?: string;
  Response: string;
  Error?: string;
}

// Simple in-memory cache
const cache = new Map<string, { data: OMDbResponse; expiresAt: number }>();

export async function getOMDbData(imdbId: string): Promise<OMDbResponse | null> {
  if (!OMDB_API_KEY || !imdbId) return null;

  const cacheKey = `omdb:${imdbId}`;
  const cached = cache.get(cacheKey);
  if (cached && Date.now() < cached.expiresAt) {
    return cached.data;
  }

  try {
    const url = `${OMDB_BASE_URL}/?i=${imdbId}&apikey=${OMDB_API_KEY}&plot=short`;
    const response = await fetch(url, {
      next: { revalidate: CACHE_DURATIONS.omdbRatings },
    });

    if (!response.ok) return null;

    const data: OMDbResponse = await response.json();
    if (data.Response === "False") return null;

    cache.set(cacheKey, {
      data,
      expiresAt: Date.now() + CACHE_DURATIONS.omdbRatings * 1000,
    });

    return data;
  } catch {
    return null;
  }
}

export async function getOMDbByTitle(
  title: string,
  year?: number
): Promise<OMDbResponse | null> {
  if (!OMDB_API_KEY) return null;

  try {
    const params = new URLSearchParams({
      t: title,
      apikey: OMDB_API_KEY,
      plot: "short",
    });
    if (year) params.set("y", year.toString());

    const response = await fetch(`${OMDB_BASE_URL}/?${params.toString()}`, {
      next: { revalidate: CACHE_DURATIONS.omdbRatings },
    });

    if (!response.ok) return null;

    const data: OMDbResponse = await response.json();
    if (data.Response === "False") return null;

    return data;
  } catch {
    return null;
  }
}

export function extractRottenTomatoesScore(
  ratings: OMDbRating[]
): string | null {
  const rt = ratings.find((r) => r.Source === "Rotten Tomatoes");
  return rt?.Value ?? null;
}

export function extractMetascore(metascore: string): string | null {
  if (!metascore || metascore === "N/A") return null;
  return metascore;
}
