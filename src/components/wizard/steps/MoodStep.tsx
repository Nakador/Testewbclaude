"use client";

import { Sun, Moon, Brain, Zap, Coffee, Laugh, Heart, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Mood } from "@/types/wizard";
import { MOODS } from "@/types/wizard";

interface MoodStepProps {
  selected: Mood | null;
  onSelect: (mood: Mood) => void;
}

const MOOD_ICONS: Record<string, React.ReactNode> = {
  Sun: <Sun className="h-6 w-6" />,
  Moon: <Moon className="h-6 w-6" />,
  Brain: <Brain className="h-6 w-6" />,
  Zap: <Zap className="h-6 w-6" />,
  Coffee: <Coffee className="h-6 w-6" />,
  Laugh: <Laugh className="h-6 w-6" />,
  Heart: <Heart className="h-6 w-6" />,
  Clock: <Clock className="h-6 w-6" />,
};

export function MoodStep({ selected, onSelect }: MoodStepProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {MOODS.map((mood) => (
        <button
          key={mood.value}
          onClick={() => onSelect(mood.value)}
          className={cn(
            "flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all hover:scale-105",
            selected === mood.value
              ? "border-primary shadow-lg scale-105"
              : "border-border hover:border-primary/30"
          )}
        >
          <div className={cn("rounded-full p-2.5", mood.color)}>
            {MOOD_ICONS[mood.icon]}
          </div>
          <span className="text-sm font-medium">{mood.label}</span>
        </button>
      ))}
    </div>
  );
}
