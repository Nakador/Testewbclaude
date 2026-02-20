"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, ArrowRight, SkipForward } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepCardProps {
  title: string;
  description: string;
  stepNumber: number;
  isFirst: boolean;
  isLast: boolean;
  isOptional: boolean;
  canProceed: boolean;
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
  children: React.ReactNode;
  className?: string;
}

const stepVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

export function StepCard({
  title,
  description,
  stepNumber,
  isFirst,
  isLast,
  isOptional,
  canProceed,
  onNext,
  onBack,
  onSkip,
  children,
  className,
}: StepCardProps) {
  return (
    <AnimatePresence mode="wait" custom={1}>
      <motion.div
        key={stepNumber}
        custom={1}
        variants={stepVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <Card className={cn("w-full max-w-2xl mx-auto", className)}>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">{title}</CardTitle>
            <CardDescription className="text-base">
              {description}
            </CardDescription>
          </CardHeader>

          <CardContent className="min-h-[200px]">{children}</CardContent>

          <CardFooter className="flex justify-between gap-2">
            <Button
              variant="ghost"
              onClick={onBack}
              disabled={isFirst}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>

            <div className="flex gap-2">
              {isOptional && (
                <Button variant="ghost" onClick={onSkip} className="gap-2">
                  Skip
                  <SkipForward className="h-4 w-4" />
                </Button>
              )}

              <Button
                onClick={onNext}
                disabled={!canProceed}
                className="gap-2"
              >
                {isLast ? "Find My Pick!" : "Next"}
                {!isLast && <ArrowRight className="h-4 w-4" />}
              </Button>
            </div>
          </CardFooter>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}
