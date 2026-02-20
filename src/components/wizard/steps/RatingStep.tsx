"use client";

import { Star } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

interface RatingStepProps {
  value: number;
  onChange: (rating: number) => void;
}

export function RatingStep({ value, onChange }: RatingStepProps) {
  const ratingLabel = getRatingLabel(value);

  return (
    <div className="space-y-8 max-w-md mx-auto">
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-2">
          <Star
            className={cn(
              "h-10 w-10",
              value >= 7
                ? "fill-yellow-400 text-yellow-400"
                : "fill-muted text-muted-foreground"
            )}
          />
          <span className="text-5xl font-bold tabular-nums">{value}</span>
          <span className="text-2xl text-muted-foreground">/10</span>
        </div>
        <p className="text-sm text-muted-foreground">{ratingLabel}</p>
      </div>

      <div className="space-y-2 px-4">
        <Slider
          value={[value]}
          min={0}
          max={10}
          step={0.5}
          onValueChange={([v]) => onChange(v)}
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Any</span>
          <span>Only the best</span>
        </div>
      </div>

      <div className="flex justify-center gap-2">
        {[0, 5, 6, 7, 8].map((preset) => (
          <button
            key={preset}
            onClick={() => onChange(preset)}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-sm transition-all",
              value === preset
                ? "border-primary bg-primary/10 font-medium"
                : "border-border hover:border-primary/30"
            )}
          >
            {preset === 0 ? "Any" : `${preset}+`}
          </button>
        ))}
      </div>
    </div>
  );
}

function getRatingLabel(rating: number): string {
  if (rating === 0) return "Show me everything";
  if (rating <= 4) return "Including hidden gems";
  if (rating <= 5) return "Average and above";
  if (rating <= 6) return "Above average";
  if (rating <= 7) return "Good quality";
  if (rating <= 8) return "Highly rated only";
  if (rating <= 9) return "Exceptional titles";
  return "Masterpieces only";
}
