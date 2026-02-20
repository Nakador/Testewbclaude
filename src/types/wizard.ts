export type MediaType = "movie" | "tv" | "anime" | "documentary" | "short" | "any";

export type Mood =
  | "feel-good"
  | "dark-gritty"
  | "mind-bending"
  | "edge-of-seat"
  | "cozy-warm"
  | "laugh-out-loud"
  | "emotional-journey"
  | "nostalgic";

export type Era = "classic" | "retro" | "modern" | "recent" | "any";

export type Duration = "quick" | "standard" | "epic" | "binge" | "any";

export type Language = "en" | "ja" | "ko" | "es" | "fr" | "hi" | "any";

export type StreamingPlatform =
  | "netflix"
  | "prime"
  | "disney"
  | "hulu"
  | "hbo"
  | "crunchyroll"
  | "apple"
  | "all";

export interface WizardAnswers {
  mediaType: MediaType;
  genres: string[];
  mood: Mood | null;
  era: Era;
  yearRange: { min: number; max: number };
  duration: Duration;
  minRating: number;
  languages: Language[];
  platforms: StreamingPlatform[];
}

export interface WizardStep {
  id: number;
  name: string;
  label: string;
  description: string;
  isOptional: boolean;
}

export const WIZARD_STEPS: WizardStep[] = [
  {
    id: 1,
    name: "mediaType",
    label: "Media Type",
    description: "What kind of entertainment are you in the mood for?",
    isOptional: false,
  },
  {
    id: 2,
    name: "genres",
    label: "Genre",
    description: "Pick up to 3 genres that appeal to you right now.",
    isOptional: false,
  },
  {
    id: 3,
    name: "mood",
    label: "Mood / Vibe",
    description: "What kind of vibe are you going for?",
    isOptional: false,
  },
  {
    id: 4,
    name: "era",
    label: "Era",
    description: "Any preference on when it was made?",
    isOptional: false,
  },
  {
    id: 5,
    name: "duration",
    label: "Duration",
    description: "How much time do you have?",
    isOptional: false,
  },
  {
    id: 6,
    name: "minRating",
    label: "Minimum Rating",
    description: "Set your quality bar.",
    isOptional: false,
  },
  {
    id: 7,
    name: "languages",
    label: "Language",
    description: "Any language preferences?",
    isOptional: true,
  },
  {
    id: 8,
    name: "platforms",
    label: "Streaming Platform",
    description: "Where do you want to watch?",
    isOptional: true,
  },
];

export const DEFAULT_WIZARD_ANSWERS: WizardAnswers = {
  mediaType: "movie",
  genres: [],
  mood: null,
  era: "any",
  yearRange: { min: 1900, max: new Date().getFullYear() },
  duration: "any",
  minRating: 5,
  languages: ["any"],
  platforms: ["all"],
};

export const GENRES = [
  { id: 28, name: "Action" },
  { id: 35, name: "Comedy" },
  { id: 18, name: "Drama" },
  { id: 27, name: "Horror" },
  { id: 878, name: "Sci-Fi" },
  { id: 10749, name: "Romance" },
  { id: 53, name: "Thriller" },
  { id: 16, name: "Animation" },
  { id: 14, name: "Fantasy" },
  { id: 9648, name: "Mystery" },
  { id: 80, name: "Crime" },
  { id: 12, name: "Adventure" },
  { id: 10402, name: "Musical" },
  { id: 37, name: "Western" },
  { id: 10752, name: "War" },
  { id: 36, name: "Biography" },
] as const;

export const MOODS: { value: Mood; label: string; icon: string; color: string }[] = [
  { value: "feel-good", label: "Feel-Good", icon: "Sun", color: "bg-yellow-500/20 text-yellow-600" },
  { value: "dark-gritty", label: "Dark & Gritty", icon: "Moon", color: "bg-slate-500/20 text-slate-600" },
  { value: "mind-bending", label: "Mind-Bending", icon: "Brain", color: "bg-purple-500/20 text-purple-600" },
  { value: "edge-of-seat", label: "Edge-of-Seat", icon: "Zap", color: "bg-red-500/20 text-red-600" },
  { value: "cozy-warm", label: "Cozy & Warm", icon: "Coffee", color: "bg-orange-500/20 text-orange-600" },
  { value: "laugh-out-loud", label: "Laugh-Out-Loud", icon: "Laugh", color: "bg-green-500/20 text-green-600" },
  { value: "emotional-journey", label: "Emotional Journey", icon: "Heart", color: "bg-pink-500/20 text-pink-600" },
  { value: "nostalgic", label: "Nostalgic", icon: "Clock", color: "bg-amber-500/20 text-amber-600" },
];

export const ERA_PRESETS: { value: Era; label: string; range: { min: number; max: number } }[] = [
  { value: "classic", label: "Classic (pre-1980)", range: { min: 1900, max: 1979 } },
  { value: "retro", label: "Retro (1980-1999)", range: { min: 1980, max: 1999 } },
  { value: "modern", label: "Modern (2000-2015)", range: { min: 2000, max: 2015 } },
  { value: "recent", label: "Recent (2016-present)", range: { min: 2016, max: new Date().getFullYear() } },
  { value: "any", label: "Any Era", range: { min: 1900, max: new Date().getFullYear() } },
];

export const LANGUAGES: { value: Language; label: string; flag: string }[] = [
  { value: "en", label: "English", flag: "🇺🇸" },
  { value: "ja", label: "Japanese", flag: "🇯🇵" },
  { value: "ko", label: "Korean", flag: "🇰🇷" },
  { value: "es", label: "Spanish", flag: "🇪🇸" },
  { value: "fr", label: "French", flag: "🇫🇷" },
  { value: "hi", label: "Hindi", flag: "🇮🇳" },
  { value: "any", label: "Any Language", flag: "🌍" },
];

export const PLATFORMS: { value: StreamingPlatform; label: string; providerId: number }[] = [
  { value: "netflix", label: "Netflix", providerId: 8 },
  { value: "prime", label: "Prime Video", providerId: 9 },
  { value: "disney", label: "Disney+", providerId: 337 },
  { value: "hulu", label: "Hulu", providerId: 15 },
  { value: "hbo", label: "HBO Max", providerId: 384 },
  { value: "crunchyroll", label: "Crunchyroll", providerId: 283 },
  { value: "apple", label: "Apple TV+", providerId: 350 },
  { value: "all", label: "All Platforms", providerId: 0 },
];
