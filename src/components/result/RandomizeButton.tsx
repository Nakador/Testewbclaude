"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dices, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface RandomizeButtonProps {
  onClick: () => void;
  isLoading: boolean;
  rerollCount: number;
  className?: string;
}

const LOADING_MESSAGES = [
  "Searching the multiverse...",
  "Consulting the algorithm...",
  "Flipping through titles...",
  "Finding your perfect match...",
  "Rolling the dice...",
];

export function RandomizeButton({
  onClick,
  isLoading,
  rerollCount,
  className,
}: RandomizeButtonProps) {
  const [messageIndex] = useState(
    Math.floor(Math.random() * LOADING_MESSAGES.length)
  );

  const isReroll = rerollCount > 0;

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Button
          onClick={onClick}
          disabled={isLoading}
          size="xl"
          className={cn(
            "gap-3 rounded-full text-lg font-bold shadow-lg transition-all",
            isReroll
              ? "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              : "bg-primary hover:bg-primary/90"
          )}
        >
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, rotate: 0 }}
                animate={{ opacity: 1, rotate: 360 }}
                exit={{ opacity: 0 }}
                transition={{ rotate: { repeat: Infinity, duration: 1, ease: "linear" } }}
              >
                <Loader2 className="h-6 w-6" />
              </motion.div>
            ) : (
              <motion.div
                key="dice"
                initial={{ opacity: 0, rotate: -180 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 180 }}
              >
                <Dices className="h-6 w-6" />
              </motion.div>
            )}
          </AnimatePresence>
          {isLoading
            ? LOADING_MESSAGES[messageIndex]
            : isReroll
              ? "Not feeling it? Try again"
              : "Find My Pick!"}
        </Button>
      </motion.div>

      {rerollCount >= 3 && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-muted-foreground"
        >
          Want to tweak your preferences?{" "}
          <a href="/discover" className="text-primary underline">
            Adjust filters
          </a>
        </motion.p>
      )}
    </div>
  );
}
