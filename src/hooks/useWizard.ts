"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { useWizardStore } from "@/stores/wizardStore";

export function useWizard() {
  const router = useRouter();
  const store = useWizardStore();

  const handleComplete = useCallback(() => {
    router.push("/result");
  }, [router]);

  const startOver = useCallback(() => {
    store.resetWizard();
    router.push("/discover");
  }, [store, router]);

  const startQuickMode = useCallback(() => {
    store.setQuickMode(true);
    router.push("/discover");
  }, [store, router]);

  return {
    ...store,
    handleComplete,
    startOver,
    startQuickMode,
  };
}
