export interface TMDBMovie {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  genre_ids: number[];
  genres?: TMDBGenre[];
  vote_average: number;
  vote_count: number;
  popularity: number;
  adult: boolean;
  original_language: string;
  video: boolean;
  runtime?: number;
  budget?: number;
  revenue?: number;
  tagline?: string;
  status?: string;
  production_countries?: { iso_3166_1: string; name: string }[];
}

export interface TMDBTVShow {
  id: number;
  name: string;
  original_name: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  first_air_date: string;
  genre_ids: number[];
  genres?: TMDBGenre[];
  vote_average: number;
  vote_count: number;
  popularity: number;
  original_language: string;
  origin_country: string[];
  number_of_seasons?: number;
  number_of_episodes?: number;
  episode_run_time?: number[];
  status?: string;
}

export interface TMDBGenre {
  id: number;
  name: string;
}

export interface TMDBCredits {
  id: number;
  cast: TMDBCastMember[];
  crew: TMDBCrewMember[];
}

export interface TMDBCastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
  known_for_department: string;
}

export interface TMDBCrewMember {
  id: number;
  name: string;
  job: string;
  department: string;
  profile_path: string | null;
}

export interface TMDBVideo {
  id: string;
  key: string;
  name: string;
  site: string;
  size: number;
  type: string;
  official: boolean;
  published_at: string;
}

export interface TMDBWatchProvider {
  provider_id: number;
  provider_name: string;
  logo_path: string;
  display_priority: number;
}

export interface TMDBWatchProviderResult {
  results: Record<
    string,
    {
      link: string;
      flatrate?: TMDBWatchProvider[];
      rent?: TMDBWatchProvider[];
      buy?: TMDBWatchProvider[];
    }
  >;
}

export interface TMDBDiscoverResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface TMDBContentRating {
  iso_3166_1: string;
  rating: string;
}

export interface TMDBReleaseDateResult {
  iso_3166_1: string;
  release_dates: {
    certification: string;
    type: number;
    release_date: string;
  }[];
}

export interface EnrichedTitle {
  tmdbId: number;
  mediaType: "movie" | "tv" | "anime";
  title: string;
  originalTitle: string;
  overview: string;
  posterPath: string | null;
  backdropPath: string | null;
  releaseDate: string;
  year: number;
  runtime: number | null;
  episodeCount: number | null;
  seasonCount: number | null;
  genres: TMDBGenre[];
  voteAverage: number;
  voteCount: number;
  popularity: number;
  originalLanguage: string;
  imdbRating: string | null;
  rottenTomatoesScore: string | null;
  metascore: string | null;
  cast: TMDBCastMember[];
  director: string | null;
  trailerKey: string | null;
  watchProviders: TMDBWatchProvider[];
  contentRating: string | null;
  tagline: string | null;
}
