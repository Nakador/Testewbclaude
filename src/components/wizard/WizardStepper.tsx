"use client";

import { useWizardStore } from "@/stores/wizardStore";
import { WIZARD_STEPS } from "@/types/wizard";
import type { MediaType, Mood, Era, Duration, Language, StreamingPlatform } from "@/types/wizard";
import { ProgressBar } from "./ProgressBar";
import { StepCard } from "./StepCard";
import { QuickModeToggle } from "./QuickModeToggle";
import { MediaTypeStep } from "./steps/MediaTypeStep";
import { GenreStep } from "./steps/GenreStep";
import { MoodStep } from "./steps/MoodStep";
import { EraStep } from "./steps/EraStep";
import { DurationStep } from "./steps/DurationStep";
import { RatingStep } from "./steps/RatingStep";
import { LanguageStep } from "./steps/LanguageStep";
import { PlatformStep } from "./steps/PlatformStep";

interface WizardStepperProps {
  onComplete: () => void;
}

export function WizardStepper({ onComplete }: WizardStepperProps) {
  const {
    currentStep,
    totalSteps,
    answers,
    isQuickMode,
    nextStep,
    prevStep,
    skipStep,
    setMediaType,
    toggleGenre,
    setMood,
    setEra,
    setYearRange,
    setDuration,
    setMinRating,
    toggleLanguage,
    togglePlatform,
    setQuickMode,
    completeWizard,
  } = useWizardStore();

  const currentStepData = WIZARD_STEPS.find((s) => s.id === currentStep);
  if (!currentStepData) return null;

  const isFirst = currentStep === 1;
  const isLast = isQuickMode
    ? currentStep === 4
    : currentStep === totalSteps;

  const canProceed = getCanProceed(currentStep, answers);

  const handleNext = () => {
    if (isLast) {
      completeWizard();
      onComplete();
    } else {
      nextStep();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <ProgressBar
          currentStep={currentStep}
          totalSteps={totalSteps}
          className="flex-1 mr-4"
        />
        <QuickModeToggle enabled={isQuickMode} onToggle={setQuickMode} />
      </div>

      <StepCard
        title={currentStepData.label}
        description={currentStepData.description}
        stepNumber={currentStep}
        isFirst={isFirst}
        isLast={isLast}
        isOptional={currentStepData.isOptional}
        canProceed={canProceed}
        onNext={handleNext}
        onBack={prevStep}
        onSkip={skipStep}
      >
        {renderStep(currentStep, answers, {
          setMediaType,
          toggleGenre,
          setMood,
          setEra,
          setYearRange,
          setDuration,
          setMinRating,
          toggleLanguage,
          togglePlatform,
        })}
      </StepCard>
    </div>
  );
}

function getCanProceed(
  step: number,
  answers: ReturnType<typeof useWizardStore.getState>["answers"]
): boolean {
  switch (step) {
    case 1:
      return !!answers.mediaType;
    case 2:
      return answers.genres.length > 0;
    case 3:
      return answers.mood !== null;
    case 4:
      return true; // Era always has a selection
    case 5:
      return true; // Duration always has a selection
    case 6:
      return true; // Rating slider always has value
    case 7:
      return answers.languages.length > 0;
    case 8:
      return answers.platforms.length > 0;
    default:
      return true;
  }
}

function renderStep(
  step: number,
  answers: ReturnType<typeof useWizardStore.getState>["answers"],
  actions: {
    setMediaType: (type: MediaType) => void;
    toggleGenre: (genre: string) => void;
    setMood: (mood: Mood | null) => void;
    setEra: (era: Era) => void;
    setYearRange: (range: { min: number; max: number }) => void;
    setDuration: (duration: Duration) => void;
    setMinRating: (rating: number) => void;
    toggleLanguage: (lang: Language) => void;
    togglePlatform: (platform: StreamingPlatform) => void;
  }
) {
  switch (step) {
    case 1:
      return (
        <MediaTypeStep
          selected={answers.mediaType}
          onSelect={actions.setMediaType}
        />
      );
    case 2:
      return (
        <GenreStep selected={answers.genres} onToggle={actions.toggleGenre} />
      );
    case 3:
      return <MoodStep selected={answers.mood} onSelect={actions.setMood} />;
    case 4:
      return (
        <EraStep
          selectedEra={answers.era}
          yearRange={answers.yearRange}
          onSelectEra={actions.setEra}
          onYearRangeChange={actions.setYearRange}
        />
      );
    case 5:
      return (
        <DurationStep
          selected={answers.duration}
          onSelect={actions.setDuration}
        />
      );
    case 6:
      return (
        <RatingStep value={answers.minRating} onChange={actions.setMinRating} />
      );
    case 7:
      return (
        <LanguageStep
          selected={answers.languages}
          onToggle={actions.toggleLanguage}
        />
      );
    case 8:
      return (
        <PlatformStep
          selected={answers.platforms}
          onToggle={actions.togglePlatform}
        />
      );
    default:
      return null;
  }
}
