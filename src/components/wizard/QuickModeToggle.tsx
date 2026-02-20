"use client";

import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickModeToggleProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
}

export function QuickModeToggle({ enabled, onToggle }: QuickModeToggleProps) {
  return (
    <button
      onClick={() => onToggle(!enabled)}
      className={cn(
        "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all",
        enabled
          ? "border-yellow-400 bg-yellow-400/15 text-yellow-700 shadow-sm"
          : "border-border text-muted-foreground hover:border-yellow-300 hover:bg-yellow-50"
      )}
    >
      <Zap className={cn("h-4 w-4", enabled && "fill-yellow-400")} />
      Quick Mode {enabled ? "ON" : "OFF"}
    </button>
  );
}
