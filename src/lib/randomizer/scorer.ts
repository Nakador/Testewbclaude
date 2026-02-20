import type { TMDBMovie, TMDBTVShow } from "@/types/tmdb";
import type { WizardAnswers, Mood } from "@/types/wizard";
import { SCORING_WEIGHTS } from "@/lib/utils/constants";

type TMDBTitle = TMDBMovie | TMDBTVShow;

interface ScoredTitle {
  title: TMDBTitle;
  score: number;
  breakdown: {
    genreMatch: number;
    moodAlignment: number;
    popularityScore: number;
    recencyBonus: number;
    diversityFactor: number;
  };
}

// Mood-to-genre mapping for mood alignment scoring
const MOOD_GENRE_MAP: Record<Mood, number[]> = {
  "feel-good": [35, 10749, 16, 10402, 10751], // Comedy, Romance, Animation, Musical, Family
  "dark-gritty": [80, 53, 27, 10752, 18], // Crime, Thriller, Horror, War, Drama
  "mind-bending": [878, 9648, 14, 53], // Sci-Fi, Mystery, Fantasy, Thriller
  "edge-of-seat": [28, 53, 80, 10752, 12], // Action, Thriller, Crime, War, Adventure
  "cozy-warm": [35, 10749, 16, 10751, 18], // Comedy, Romance, Animation, Family, Drama
  "laugh-out-loud": [35, 16, 10402], // Comedy, Animation, Musical
  "emotional-journey": [18, 10749, 10752, 36], // Drama, Romance, War, History
  "nostalgic": [12, 14, 16, 878, 10751], // Adventure, Fantasy, Animation, Sci-Fi, Family
};

export function scoreCandidates(
  candidates: TMDBTitle[],
  answers: WizardAnswers,
  alreadyShownIds: Set<number> = new Set()
): ScoredTitle[] {
  // Filter out already shown titles
  const filtered = candidates.filter(
    (c) => !alreadyShownIds.has(c.id)
  );

  const maxPopularity = Math.max(
    ...filtered.map((c) => c.popularity),
    1
  );
  const currentYear = new Date().getFullYear();

  return filtered.map((title) => {
    const genreMatch = calculateGenreMatch(title, answers);
    const moodAlignment = calculateMoodAlignment(title, answers);
    const popularityScore = calculatePopularityScore(
      title,
      maxPopularity
    );
    const recencyBonus = calculateRecencyBonus(title, currentYear);
    const diversityFactor = calculateDiversityFactor(title, answers);

    const score =
      genreMatch * SCORING_WEIGHTS.genreMatch +
      moodAlignment * SCORING_WEIGHTS.moodAlignment +
      popularityScore * SCORING_WEIGHTS.popularityScore +
      recencyBonus * SCORING_WEIGHTS.recencyBonus +
      diversityFactor * SCORING_WEIGHTS.diversityFactor;

    return {
      title,
      score,
      breakdown: {
        genreMatch,
        moodAlignment,
        popularityScore,
        recencyBonus,
        diversityFactor,
      },
    };
  });
}

function calculateGenreMatch(
  title: TMDBTitle,
  answers: WizardAnswers
): number {
  if (answers.genres.length === 0) return 0.5; // Neutral if no genre preference

  const genreNameToId: Record<string, number> = {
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

  const selectedGenreIds = answers.genres
    .map((g) => genreNameToId[g])
    .filter(Boolean);

  const titleGenreIds = title.genre_ids || [];
  const matchCount = selectedGenreIds.filter((gid) =>
    titleGenreIds.includes(gid)
  ).length;

  return matchCount / Math.max(selectedGenreIds.length, 1);
}

function calculateMoodAlignment(
  title: TMDBTitle,
  answers: WizardAnswers
): number {
  if (!answers.mood) return 0.5;

  const moodGenres = MOOD_GENRE_MAP[answers.mood] || [];
  const titleGenreIds = title.genre_ids || [];

  const matchCount = moodGenres.filter((gid) =>
    titleGenreIds.includes(gid)
  ).length;

  return matchCount / Math.max(moodGenres.length, 1);
}

function calculatePopularityScore(
  title: TMDBTitle,
  maxPopularity: number
): number {
  return title.popularity / maxPopularity;
}

function calculateRecencyBonus(
  title: TMDBTitle,
  currentYear: number
): number {
  const dateStr =
    "release_date" in title
      ? (title as TMDBMovie).release_date
      : (title as TMDBTVShow).first_air_date;

  if (!dateStr) return 0;

  const year = new Date(dateStr).getFullYear();
  const age = currentYear - year;

  if (age <= 1) return 1.0;
  if (age <= 3) return 0.8;
  if (age <= 5) return 0.6;
  if (age <= 10) return 0.4;
  if (age <= 20) return 0.2;
  return 0.1;
}

function calculateDiversityFactor(
  title: TMDBTitle,
  answers: WizardAnswers
): number {
  // Favor titles that have some unexpected genre combinations
  const selectedGenreIds = new Set(
    answers.genres.map((g) => {
      const map: Record<string, number> = {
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
      return map[g];
    })
  );

  const titleGenreIds = title.genre_ids || [];
  const unexpectedGenres = titleGenreIds.filter(
    (gid) => !selectedGenreIds.has(gid)
  ).length;

  // More unexpected genres = more diverse, but don't over-reward
  return Math.min(unexpectedGenres / 3, 1);
}

export function weightedRandomSelect(
  scoredTitles: ScoredTitle[]
): ScoredTitle | null {
  if (scoredTitles.length === 0) return null;

  // Normalize scores to create probability distribution
  const totalScore = scoredTitles.reduce((sum, st) => sum + st.score, 0);
  if (totalScore === 0) {
    // If all scores are 0, pick uniformly at random
    return scoredTitles[Math.floor(Math.random() * scoredTitles.length)];
  }

  const random = Math.random() * totalScore;
  let cumulative = 0;

  for (const st of scoredTitles) {
    cumulative += st.score;
    if (random <= cumulative) {
      return st;
    }
  }

  // Fallback to last item
  return scoredTitles[scoredTitles.length - 1];
}
