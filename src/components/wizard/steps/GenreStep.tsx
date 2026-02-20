"use client";

import { cn } from "@/lib/utils";
import { GENRES } from "@/types/wizard";

interface GenreStepProps {
  selected: string[];
  onToggle: (genre: string) => void;
}

const GENRE_COLORS: Record<string, string> = {
  Action: "bg-red-500/15 text-red-700 border-red-300 hover:bg-red-500/25",
  Comedy: "bg-yellow-500/15 text-yellow-700 border-yellow-300 hover:bg-yellow-500/25",
  Drama: "bg-blue-500/15 text-blue-700 border-blue-300 hover:bg-blue-500/25",
  Horror: "bg-purple-500/15 text-purple-700 border-purple-300 hover:bg-purple-500/25",
  "Sci-Fi": "bg-cyan-500/15 text-cyan-700 border-cyan-300 hover:bg-cyan-500/25",
  Romance: "bg-pink-500/15 text-pink-700 border-pink-300 hover:bg-pink-500/25",
  Thriller: "bg-orange-500/15 text-orange-700 border-orange-300 hover:bg-orange-500/25",
  Animation: "bg-green-500/15 text-green-700 border-green-300 hover:bg-green-500/25",
  Fantasy: "bg-indigo-500/15 text-indigo-700 border-indigo-300 hover:bg-indigo-500/25",
  Mystery: "bg-violet-500/15 text-violet-700 border-violet-300 hover:bg-violet-500/25",
  Crime: "bg-slate-500/15 text-slate-700 border-slate-300 hover:bg-slate-500/25",
  Adventure: "bg-emerald-500/15 text-emerald-700 border-emerald-300 hover:bg-emerald-500/25",
  Musical: "bg-fuchsia-500/15 text-fuchsia-700 border-fuchsia-300 hover:bg-fuchsia-500/25",
  Western: "bg-amber-500/15 text-amber-700 border-amber-300 hover:bg-amber-500/25",
  War: "bg-stone-500/15 text-stone-700 border-stone-300 hover:bg-stone-500/25",
  Biography: "bg-teal-500/15 text-teal-700 border-teal-300 hover:bg-teal-500/25",
};

export function GenreStep({ selected, onToggle }: GenreStepProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground text-center">
        Select up to 3 genres ({selected.length}/3)
      </p>
      <div className="flex flex-wrap gap-2 justify-center">
        {GENRES.map((genre) => {
          const isSelected = selected.includes(genre.name);
          const isDisabled = !isSelected && selected.length >= 3;

          return (
            <button
              key={genre.id}
              onClick={() => !isDisabled && onToggle(genre.name)}
              disabled={isDisabled}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                isSelected
                  ? cn(
                      GENRE_COLORS[genre.name] || "bg-primary/15 text-primary border-primary",
                      "ring-2 ring-primary/30 shadow-sm"
                    )
                  : isDisabled
                    ? "border-border bg-muted/50 text-muted-foreground/50 cursor-not-allowed"
                    : cn(
                        GENRE_COLORS[genre.name] || "border-border hover:bg-primary/5",
                        "cursor-pointer"
                      )
              )}
            >
              {genre.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
