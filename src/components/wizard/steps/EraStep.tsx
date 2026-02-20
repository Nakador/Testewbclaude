"use client";

import { cn } from "@/lib/utils";
import type { Era } from "@/types/wizard";
import { ERA_PRESETS } from "@/types/wizard";
import { Slider } from "@/components/ui/slider";

interface EraStepProps {
  selectedEra: Era;
  yearRange: { min: number; max: number };
  onSelectEra: (era: Era) => void;
  onYearRangeChange: (range: { min: number; max: number }) => void;
}

export function EraStep({
  selectedEra,
  yearRange,
  onSelectEra,
  onYearRangeChange,
}: EraStepProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {ERA_PRESETS.map((preset) => (
          <button
            key={preset.value}
            onClick={() => {
              onSelectEra(preset.value);
              onYearRangeChange(preset.range);
            }}
            className={cn(
              "rounded-lg border-2 px-4 py-3 text-sm font-medium transition-all",
              selectedEra === preset.value
                ? "border-primary bg-primary/10 shadow-sm"
                : "border-border hover:border-primary/30 hover:bg-primary/5"
            )}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Custom range</span>
          <span className="font-medium">
            {yearRange.min} — {yearRange.max}
          </span>
        </div>
        <div className="px-2">
          <Slider
            value={[yearRange.min, yearRange.max]}
            min={1900}
            max={new Date().getFullYear()}
            step={1}
            onValueChange={([min, max]) => {
              onSelectEra("any");
              onYearRangeChange({ min, max });
            }}
          />
        </div>
      </div>
    </div>
  );
}
