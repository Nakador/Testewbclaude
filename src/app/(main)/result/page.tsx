"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ResultCard } from "@/components/result/ResultCard";
import { RandomizeButton } from "@/components/result/RandomizeButton";
import { ShareModal } from "@/components/shared/ShareModal";
import { useWizardStore } from "@/stores/wizardStore";
import { useRandomize } from "@/hooks/useRandomize";

export default function ResultPage() {
  const router = useRouter();
  const { answers, isComplete } = useWizardStore();
  const {
    result,
    isLoading,
    error,
    rerollCount,
    totalCandidates,
    score,
    randomize,
    reroll,
    reset,
  } = useRandomize();

  useEffect(() => {
    if (!isComplete) {
      router.push("/discover");
      return;
    }
    if (!result && !isLoading && !error) {
      randomize(answers);
    }
  }, [isComplete, result, isLoading, error, answers, randomize, router]);

  if (!isComplete) return null;

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="ghost"
          onClick={() => router.push("/discover")}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Adjust Preferences
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            reset();
            router.push("/discover");
          }}
          className="gap-2"
        >
          <RefreshCw className="h-4 w-4" />
          Start Over
        </Button>
      </div>

      {/* Loading State */}
      {isLoading && !result && (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="text-lg text-muted-foreground animate-pulse">
            Finding your perfect pick...
          </p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
          <p className="text-lg font-medium text-destructive">{error}</p>
          <p className="text-sm text-muted-foreground">
            Try adjusting your filters or check back later.
          </p>
          <Button
            onClick={() => router.push("/discover")}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Adjust Filters
          </Button>
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="space-y-6">
          {/* Match info */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              Match score: <strong className="text-foreground">{score}%</strong>
            </span>
            <span>From {totalCandidates} candidates</span>
          </div>

          {/* Result Card */}
          <ResultCard title={result} />

          {/* Actions */}
          <div className="flex flex-col items-center gap-4 pt-4">
            <RandomizeButton
              onClick={reroll}
              isLoading={isLoading}
              rerollCount={rerollCount}
            />

            <ShareModal
              tmdbId={result.tmdbId}
              mediaType={result.mediaType}
              title={result.title}
            />
          </div>
        </div>
      )}
    </div>
  );
}
