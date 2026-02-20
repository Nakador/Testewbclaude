import Link from "next/link";
import { Film, Compass, Zap, Bookmark, Users, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center px-4 py-20 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="relative space-y-6 max-w-3xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            Can&apos;t decide what to{" "}
            <span className="text-primary">watch</span>?
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            PickFlick helps you overcome decision fatigue with personalized,
            randomized entertainment recommendations. Answer a few questions,
            and we&apos;ll find your next favorite watch.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/discover">
              <Button size="xl" className="gap-2 rounded-full text-lg">
                <Compass className="h-5 w-5" />
                Start Discovering
              </Button>
            </Link>
            <Link href="/discover?quick=true">
              <Button
                variant="outline"
                size="xl"
                className="gap-2 rounded-full text-lg"
              >
                <Zap className="h-5 w-5" />
                Quick Pick
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-center mb-10">
          How It Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon={<Compass className="h-8 w-8" />}
            title="Answer Questions"
            description="Tell us your mood, preferred genre, and how much time you have. Our wizard makes it quick and fun."
          />
          <FeatureCard
            icon={<Film className="h-8 w-8" />}
            title="Get a Pick"
            description="Our algorithm finds a personalized recommendation with ratings, trailers, and streaming info."
          />
          <FeatureCard
            icon={<Bookmark className="h-8 w-8" />}
            title="Save & Track"
            description="Build your watchlist, rate what you've seen, and never forget a recommendation again."
          />
        </div>
      </section>

      {/* More Features */}
      <section className="container mx-auto px-4 py-16 border-t">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MiniFeature
            icon={<TrendingUp className="h-5 w-5" />}
            title="Rich Data"
            description="IMDb, Rotten Tomatoes, trailers & streaming availability"
          />
          <MiniFeature
            icon={<Zap className="h-5 w-5" />}
            title="Quick Mode"
            description="3-question wizard for instant recommendations"
          />
          <MiniFeature
            icon={<Users className="h-5 w-5" />}
            title="Group Decisions"
            description="Can't agree? Create a room and merge preferences"
          />
          <MiniFeature
            icon={<Film className="h-5 w-5" />}
            title="All Formats"
            description="Movies, TV shows, anime, documentaries & shorts"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">
          Ready to find your next watch?
        </h2>
        <Link href="/discover">
          <Button size="xl" className="gap-2 rounded-full">
            <Compass className="h-5 w-5" />
            Start Now
          </Button>
        </Link>
      </section>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="text-center">
      <CardContent className="pt-6 space-y-3">
        <div className="mx-auto w-fit rounded-full bg-primary/10 p-4 text-primary">
          {icon}
        </div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

function MiniFeature({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-lg border p-4">
      <div className="rounded-md bg-primary/10 p-2 text-primary">{icon}</div>
      <div>
        <p className="font-medium text-sm">{title}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
