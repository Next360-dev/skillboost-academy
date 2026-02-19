"use client";

import { useSearchParams } from "next/navigation";
import ExploreMore from "@/components/home/explore-more";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

/**
 * Mapping slugs from URL to the internal tags used in HomePageExplore
 */
const CATEGORY_MAP: Record<string, string> = {
  "media-content": "Media & Content",
  "business-marketing": "Business & Marketing",
  "trading-finance": "Trading & Finance",
  "development": "Development",
};

function LearningPathContent() {
  const searchParams = useSearchParams();
  const categorySlug = searchParams.get("category") || "media-content";
  
  // Convert slug back to the display name/tag used by the ExploreMore component
  const initialTab = CATEGORY_MAP[categorySlug] || CATEGORY_MAP["media-content"];

  return (
    <div className="pt-20">
      <ExploreMore initialTab={initialTab} />
    </div>
  );
}

export default function LearningPathPage() {
  return (
    <main className="min-h-screen bg-background">
      <Suspense fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      }>
        <LearningPathContent />
      </Suspense>
    </main>
  );
}
