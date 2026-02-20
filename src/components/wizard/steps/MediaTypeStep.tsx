"use client";

import { Film, Tv, Sparkles, Video, Clapperboard, Dices } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MediaType } from "@/types/wizard";

interface MediaTypeStepProps {
  selected: MediaType;
  onSelect: (type: MediaType) => void;
}

const MEDIA_TYPES: { value: MediaType; label: string; icon: React.ReactNode; description: string }[] = [
  { value: "movie", label: "Movie", icon: <Film className="h-8 w-8" />, description: "Feature films" },
  { value: "tv", label: "TV Series", icon: <Tv className="h-8 w-8" />, description: "Shows & series" },
  { value: "anime", label: "Anime", icon: <Sparkles className="h-8 w-8" />, description: "Japanese animation" },
  { value: "documentary", label: "Documentary", icon: <Video className="h-8 w-8" />, description: "Real stories" },
  { value: "short", label: "Short Film", icon: <Clapperboard className="h-8 w-8" />, description: "Under 40 min" },
  { value: "any", label: "Surprise Me", icon: <Dices className="h-8 w-8" />, description: "Anything goes!" },
];

export function MediaTypeStep({ selected, onSelect }: MediaTypeStepProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {MEDIA_TYPES.map((type) => (
        <button
          key={type.value}
          onClick={() => onSelect(type.value)}
          className={cn(
            "flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all hover:border-primary/50 hover:bg-primary/5",
            selected === type.value
              ? "border-primary bg-primary/10 shadow-md"
              : "border-border"
          )}
        >
          <div
            className={cn(
              "rounded-full p-3 transition-colors",
              selected === type.value
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            )}
          >
            {type.icon}
          </div>
          <span className="font-medium">{type.label}</span>
          <span className="text-xs text-muted-foreground">
            {type.description}
          </span>
        </button>
      ))}
    </div>
  );
}
