"use client";

import { useRouter } from "next/navigation";
import { WizardStepper } from "@/components/wizard/WizardStepper";

export default function DiscoverPage() {
  const router = useRouter();

  const handleComplete = () => {
    router.push("/result");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">Discover Your Next Watch</h1>
        <p className="text-muted-foreground mt-2">
          Answer a few quick questions and we&apos;ll find the perfect pick for you
        </p>
      </div>

      <WizardStepper onComplete={handleComplete} />
    </div>
  );
}
