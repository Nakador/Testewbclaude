"use client";

import { use } from "react";
import { ArrowLeft, Bookmark } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function CustomListPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <Button
        variant="ghost"
        onClick={() => router.back()}
        className="gap-2 mb-4"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      <div className="flex items-center gap-3 mb-6">
        <div className="rounded-full bg-primary/10 p-3">
          <Bookmark className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Custom List</h1>
          <p className="text-muted-foreground text-sm">List ID: {id}</p>
        </div>
      </div>

      <div className="text-center py-12">
        <p className="text-muted-foreground">
          Custom lists feature coming in v1.1
        </p>
      </div>
    </div>
  );
}
