"use client";

import { useState, useEffect, use } from "react";
import { Loader2, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ResultCard } from "@/components/result/ResultCard";
import { ShareModal } from "@/components/shared/ShareModal";
import type { EnrichedTitle } from "@/types/tmdb";

export default function TitleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [title, setTitle] = useState<EnrichedTitle | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTitle();
  }, [id]);

  async function fetchTitle() {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/title/${id}`);
      if (!res.ok) throw new Error("Title not found");
      const data = await res.json();
      setTitle(data.title);
    } catch {
      setError("Failed to load title details");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Button
        variant="ghost"
        onClick={() => router.back()}
        className="gap-2 mb-4"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      {isLoading && (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      {error && (
        <div className="text-center py-20">
          <p className="text-destructive">{error}</p>
        </div>
      )}

      {title && (
        <div className="space-y-4">
          <ResultCard title={title} />
          <div className="flex justify-center">
            <ShareModal
              tmdbId={title.tmdbId}
              mediaType={title.mediaType}
              title={title.title}
            />
          </div>
        </div>
      )}
    </div>
  );
}
