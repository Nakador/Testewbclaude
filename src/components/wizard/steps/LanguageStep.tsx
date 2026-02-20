"use client";

import { cn } from "@/lib/utils";
import type { Language } from "@/types/wizard";
import { LANGUAGES } from "@/types/wizard";

interface LanguageStepProps {
  selected: Language[];
  onToggle: (lang: Language) => void;
}

export function LanguageStep({ selected, onToggle }: LanguageStepProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-lg mx-auto">
      {LANGUAGES.map((lang) => {
        const isSelected = selected.includes(lang.value);
        const isAnySelected = selected.includes("any");

        return (
          <button
            key={lang.value}
            onClick={() => onToggle(lang.value)}
            className={cn(
              "flex items-center gap-3 rounded-xl border-2 p-3 transition-all",
              isSelected || (lang.value !== "any" && isAnySelected)
                ? "border-primary bg-primary/10 shadow-sm"
                : "border-border hover:border-primary/30 hover:bg-primary/5"
            )}
          >
            <span className="text-2xl">{lang.flag}</span>
            <span className="font-medium text-sm">{lang.label}</span>
          </button>
        );
      })}
    </div>
  );
}
