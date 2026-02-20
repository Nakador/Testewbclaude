"use client";

import { cn } from "@/lib/utils";
import type { StreamingPlatform } from "@/types/wizard";
import { PLATFORMS } from "@/types/wizard";

interface PlatformStepProps {
  selected: StreamingPlatform[];
  onToggle: (platform: StreamingPlatform) => void;
}

const PLATFORM_COLORS: Record<string, string> = {
  netflix: "bg-red-600/15 border-red-400 text-red-700",
  prime: "bg-blue-600/15 border-blue-400 text-blue-700",
  disney: "bg-blue-800/15 border-blue-600 text-blue-800",
  hulu: "bg-green-600/15 border-green-400 text-green-700",
  hbo: "bg-purple-600/15 border-purple-400 text-purple-700",
  crunchyroll: "bg-orange-600/15 border-orange-400 text-orange-700",
  apple: "bg-gray-600/15 border-gray-400 text-gray-700",
  all: "bg-primary/15 border-primary text-primary",
};

export function PlatformStep({ selected, onToggle }: PlatformStepProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {PLATFORMS.map((platform) => {
        const isSelected = selected.includes(platform.value);
        const isAllSelected = selected.includes("all");

        return (
          <button
            key={platform.value}
            onClick={() => onToggle(platform.value)}
            className={cn(
              "flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all hover:scale-105",
              isSelected || (platform.value !== "all" && isAllSelected)
                ? cn(
                    PLATFORM_COLORS[platform.value],
                    "shadow-sm ring-1 ring-primary/20"
                  )
                : "border-border hover:border-primary/30"
            )}
          >
            <span className="text-sm font-medium">{platform.label}</span>
          </button>
        );
      })}
    </div>
  );
}
