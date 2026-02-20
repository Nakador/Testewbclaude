"use client";

import { use } from "react";
import { ArrowLeft, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function GroupRoomPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();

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

      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto rounded-full bg-primary/10 p-4 mb-3">
            <Users className="h-8 w-8 text-primary" />
          </div>
          <CardTitle>Group Decision Room</CardTitle>
          <p className="text-muted-foreground text-sm">Room ID: {id}</p>
        </CardHeader>
        <CardContent className="text-center py-8">
          <p className="text-muted-foreground">
            Group decision mode is coming in v1.1. Invite friends, merge
            preferences, and find a show everyone agrees on.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
