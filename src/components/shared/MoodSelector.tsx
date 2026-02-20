"use client";

import { cn } from "@/lib/utils";
import type { Mood } from "@/types/wizard";
import { MOODS } from "@/types/wizard";

interface MoodSelectorProps {
  selected: Mood | null;
  onSelect: (mood: Mood) => void;
  compact?: boolean;
  className?: string;
}

export function MoodSelector({
  selected,
  onSelect,
  compact = false,
  className,
}: MoodSelectorProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap gap-2",
        compact ? "justify-start" : "justify-center",
        className
      )}
    >
      {MOODS.map((mood) => (
        <button
          key={mood.value}
          onClick={() => onSelect(mood.value)}
          className={cn(
            "rounded-full border px-3 py-1.5 text-sm font-medium transition-all",
            selected === mood.value
              ? cn(mood.color, "border-primary/30 shadow-sm")
              : "border-border hover:border-primary/30"
          )}
        >
          {mood.label}
        </button>
      ))}
    </div>
  );
}
