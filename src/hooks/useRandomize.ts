"use client";

import { useState, useCallback } from "react";
import type { EnrichedTitle } from "@/types/tmdb";
import type { WizardAnswers } from "@/types/wizard";

interface UseRandomizeReturn {
  result: EnrichedTitle | null;
  isLoading: boolean;
  error: string | null;
  rerollCount: number;
  totalCandidates: number;
  score: number;
  randomize: (answers: WizardAnswers) => Promise<void>;
  reroll: () => Promise<void>;
  reset: () => void;
}

export function useRandomize(): UseRandomizeReturn {
  const [result, setResult] = useState<EnrichedTitle | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rerollCount, setRerollCount] = useState(0);
  const [totalCandidates, setTotalCandidates] = useState(0);
  const [score, setScore] = useState(0);
  const [excludeIds, setExcludeIds] = useState<number[]>([]);
  const [lastAnswers, setLastAnswers] = useState<WizardAnswers | null>(null);

  const randomize = useCallback(async (answers: WizardAnswers) => {
    setIsLoading(true);
    setError(null);
    setLastAnswers(answers);

    try {
      const response = await fetch("/api/randomize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...answers,
          excludeIds,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get recommendation");
      }

      const data = await response.json();
      setResult(data.result.title);
      setTotalCandidates(data.result.totalCandidates);
      setScore(data.result.score);
      setExcludeIds((prev) => [...prev, data.result.title.tmdbId]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setIsLoading(false);
    }
  }, [excludeIds]);

  const reroll = useCallback(async () => {
    if (!lastAnswers) return;
    setRerollCount((prev) => prev + 1);
    await randomize(lastAnswers);
  }, [lastAnswers, randomize]);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
    setRerollCount(0);
    setExcludeIds([]);
    setTotalCandidates(0);
    setScore(0);
    setLastAnswers(null);
  }, []);

  return {
    result,
    isLoading,
    error,
    rerollCount,
    totalCandidates,
    score,
    randomize,
    reroll,
    reset,
  };
}
