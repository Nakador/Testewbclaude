"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { WizardAnswers, MediaType, Mood, Era, Duration, Language, StreamingPlatform } from "@/types/wizard";
import { DEFAULT_WIZARD_ANSWERS, WIZARD_STEPS } from "@/types/wizard";

interface WizardState {
  currentStep: number;
  totalSteps: number;
  answers: WizardAnswers;
  isQuickMode: boolean;
  isComplete: boolean;

  // Actions
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  skipStep: () => void;
  setMediaType: (type: MediaType) => void;
  toggleGenre: (genre: string) => void;
  setMood: (mood: Mood | null) => void;
  setEra: (era: Era) => void;
  setYearRange: (range: { min: number; max: number }) => void;
  setDuration: (duration: Duration) => void;
  setMinRating: (rating: number) => void;
  toggleLanguage: (lang: Language) => void;
  togglePlatform: (platform: StreamingPlatform) => void;
  setQuickMode: (enabled: boolean) => void;
  resetWizard: () => void;
  completeWizard: () => void;
}

const QUICK_MODE_STEPS = [1, 2, 4]; // Media Type, Genre, Era

export const useWizardStore = create<WizardState>()(
  persist(
    (set, get) => ({
      currentStep: 1,
      totalSteps: WIZARD_STEPS.length,
      answers: { ...DEFAULT_WIZARD_ANSWERS },
      isQuickMode: false,
      isComplete: false,

      setCurrentStep: (step) => set({ currentStep: step }),

      nextStep: () => {
        const { currentStep, isQuickMode, totalSteps } = get();
        if (isQuickMode) {
          const currentIndex = QUICK_MODE_STEPS.indexOf(currentStep);
          if (currentIndex < QUICK_MODE_STEPS.length - 1) {
            set({ currentStep: QUICK_MODE_STEPS[currentIndex + 1] });
          } else {
            set({ isComplete: true });
          }
        } else {
          if (currentStep < totalSteps) {
            set({ currentStep: currentStep + 1 });
          } else {
            set({ isComplete: true });
          }
        }
      },

      prevStep: () => {
        const { currentStep, isQuickMode } = get();
        if (isQuickMode) {
          const currentIndex = QUICK_MODE_STEPS.indexOf(currentStep);
          if (currentIndex > 0) {
            set({ currentStep: QUICK_MODE_STEPS[currentIndex - 1] });
          }
        } else {
          if (currentStep > 1) {
            set({ currentStep: currentStep - 1 });
          }
        }
      },

      skipStep: () => {
        const step = WIZARD_STEPS.find((s) => s.id === get().currentStep);
        if (step?.isOptional) {
          get().nextStep();
        }
      },

      setMediaType: (type) =>
        set((state) => ({
          answers: { ...state.answers, mediaType: type },
        })),

      toggleGenre: (genre) =>
        set((state) => {
          const current = state.answers.genres;
          const updated = current.includes(genre)
            ? current.filter((g) => g !== genre)
            : current.length < 3
              ? [...current, genre]
              : current;
          return { answers: { ...state.answers, genres: updated } };
        }),

      setMood: (mood) =>
        set((state) => ({
          answers: { ...state.answers, mood },
        })),

      setEra: (era) =>
        set((state) => ({
          answers: { ...state.answers, era },
        })),

      setYearRange: (range) =>
        set((state) => ({
          answers: { ...state.answers, yearRange: range },
        })),

      setDuration: (duration) =>
        set((state) => ({
          answers: { ...state.answers, duration },
        })),

      setMinRating: (rating) =>
        set((state) => ({
          answers: { ...state.answers, minRating: rating },
        })),

      toggleLanguage: (lang) =>
        set((state) => {
          const current = state.answers.languages;
          if (lang === "any") {
            return { answers: { ...state.answers, languages: ["any"] } };
          }
          const withoutAny = current.filter((l) => l !== "any");
          const updated = withoutAny.includes(lang)
            ? withoutAny.filter((l) => l !== lang)
            : [...withoutAny, lang];
          return {
            answers: {
              ...state.answers,
              languages: updated.length === 0 ? ["any"] : updated,
            },
          };
        }),

      togglePlatform: (platform) =>
        set((state) => {
          const current = state.answers.platforms;
          if (platform === "all") {
            return { answers: { ...state.answers, platforms: ["all"] } };
          }
          const withoutAll = current.filter((p) => p !== "all");
          const updated = withoutAll.includes(platform)
            ? withoutAll.filter((p) => p !== platform)
            : [...withoutAll, platform];
          return {
            answers: {
              ...state.answers,
              platforms: updated.length === 0 ? ["all"] : updated,
            },
          };
        }),

      setQuickMode: (enabled) =>
        set({
          isQuickMode: enabled,
          currentStep: 1,
          totalSteps: enabled ? QUICK_MODE_STEPS.length : WIZARD_STEPS.length,
        }),

      resetWizard: () =>
        set({
          currentStep: 1,
          answers: { ...DEFAULT_WIZARD_ANSWERS },
          isComplete: false,
        }),

      completeWizard: () => set({ isComplete: true }),
    }),
    {
      name: "pickflick-wizard",
      partialize: (state) => ({
        answers: state.answers,
        isQuickMode: state.isQuickMode,
      }),
    }
  )
);
