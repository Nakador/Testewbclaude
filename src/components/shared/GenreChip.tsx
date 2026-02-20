"use client";

import { cn } from "@/lib/utils";

interface GenreChipProps {
  genre: string;
  isSelected?: boolean;
  onClick?: () => void;
  size?: "sm" | "md";
  className?: string;
}

export function GenreChip({
  genre,
  isSelected = false,
  onClick,
  size = "md",
  className,
}: GenreChipProps) {
  const Component = onClick ? "button" : "span";

  return (
    <Component
      onClick={onClick}
      className={cn(
        "inline-flex items-center rounded-full border font-medium transition-colors",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm",
        isSelected
          ? "border-primary bg-primary/10 text-primary"
          : "border-border bg-muted/50 text-muted-foreground",
        onClick && "cursor-pointer hover:border-primary/50 hover:bg-primary/5",
        className
      )}
    >
      {genre}
    </Component>
  );
}
