"use client";

import { Timer, Clock, Hourglass, Tv, Infinity } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Duration } from "@/types/wizard";

interface DurationStepProps {
  selected: Duration;
  onSelect: (duration: Duration) => void;
}

const DURATIONS: { value: Duration; label: string; description: string; icon: React.ReactNode }[] = [
  { value: "quick", label: "Quick", description: "Under 90 min", icon: <Timer className="h-6 w-6" /> },
  { value: "standard", label: "Standard", description: "90 — 150 min", icon: <Clock className="h-6 w-6" /> },
  { value: "epic", label: "Epic", description: "Over 150 min", icon: <Hourglass className="h-6 w-6" /> },
  { value: "binge", label: "Binge-worthy", description: "Series & shows", icon: <Tv className="h-6 w-6" /> },
  { value: "any", label: "No Preference", description: "Any length", icon: <Infinity className="h-6 w-6" /> },
];

export function DurationStep({ selected, onSelect }: DurationStepProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto">
      {DURATIONS.map((dur) => (
        <button
          key={dur.value}
          onClick={() => onSelect(dur.value)}
          className={cn(
            "flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-all",
            selected === dur.value
              ? "border-primary bg-primary/10 shadow-sm"
              : "border-border hover:border-primary/30 hover:bg-primary/5"
          )}
        >
          <div
            className={cn(
              "rounded-full p-2 shrink-0",
              selected === dur.value
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            )}
          >
            {dur.icon}
          </div>
          <div>
            <p className="font-medium">{dur.label}</p>
            <p className="text-xs text-muted-foreground">{dur.description}</p>
          </div>
        </button>
      ))}
    </div>
  );
}
