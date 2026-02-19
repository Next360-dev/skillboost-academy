"use client";

import { AlertCircle, Home, SearchX, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// Components
import { CourseSlider } from "@/components/common/course-slider";
import ReviewsCarousel from "@/components/common/review-carousel";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

// Services & Utils
import { getCatalogaPageData } from "@/services/catalog-service";
import type { Category, CourseDetails } from "@/types/course";
import { apiConnector } from "@/utils/api-connector";
import { categories } from "@/utils/apis";

import HighlightText from "@/components/home/highlighted-text";
import { CourseCard } from "@/components/common/course-card";

const MOCK_CATEGORIES = [
  { _id: "1", name: "Media & Content", slug: "media", description: "Master the art of storytelling, video production, and digital presence." },
  { _id: "2", name: "Modern Marketing", slug: "marketing", description: "Scale brands with data-driven performance and growth marketing." },
  { _id: "3", name: "Trading & Finance", slug: "trading", description: "Master the financial markets with institutional-grade strategies." },
  { _id: "4", name: "Software Development", slug: "development", description: "Build the future with full-stack engineering and architecture." },
];

const MOCK_COURSES: Record<string, any[]> = {
  trading: [
    {
      _id: "t2",
      courseName: "Options Mastery Elite",
      thumbnail: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=800",
      price: 149,
      instructor: { firstName: "Sara", lastName: "Khan", image: "https://i.pravatar.cc/150?u=sara" },
      ratingAndReviews: [{ rating: 5 }, { rating: 5 }, { rating: 5 }, { rating: 5 }],
      category: { name: "Trading & Finance" },
      courseContent: [1, 2, 3, 4, 5],
      courseDescription: "Complex options strategies made simple for consistent income generation."
    }
  ],
  media: [
    { _id: "m1", courseName: "Cinematic Storytelling", thumbnail: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=800", price: 99, instructor: { firstName: "Vikram", lastName: "Roy" }, ratingAndReviews: [{ rating: 5 }], category: { name: "Media & Content" }, courseContent: [1,2,3] }
  ],
  marketing: [
    { _id: "mk1", courseName: "Growth Hacking 101", thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800", price: 79, instructor: { firstName: "Ananya", lastName: "Verma" }, ratingAndReviews: [{ rating: 5 }], category: { name: "Modern Marketing" }, courseContent: [1,2,3] }
  ],
  development: [
    { _id: "d1", courseName: "Next.js Architecture", thumbnail: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=800", price: 129, instructor: { firstName: "Rohan", lastName: "Sharma" }, ratingAndReviews: [{ rating: 5 }], category: { name: "Software Development" }, courseContent: [1,2,3,4,5] }
  ]
};

export default function CatalogPageContent() {
  const { catalogName } = useParams();
  const catalogSlug = catalogName as string;

  const [category, setCategory] = useState<Category | null>(null);
  const [catalogPageData, setCatalogPageData] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState<string>("popular");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      
      // DISCONNECTED FROM BACKEND: Use Mock Data Exclusively
      const foundCategory = MOCK_CATEGORIES.find((item) => item.slug === catalogSlug);

      if (!foundCategory) {
        setError(`The "${catalogSlug}" track is not currently in our database.`);
        setIsLoading(false);
        return;
      }
      
      setCategory(foundCategory);

      // Check if we have mock courses for this slug
      const mockItems = MOCK_COURSES[catalogSlug] || [];
      setCatalogPageData({ 
        success: true, 
        selectedCourses: mockItems, 
        differentCourses: mockItems, 
        mostSellingCourses: catalogSlug === "trading" ? mockItems : [] 
      });

      setIsLoading(false);
    };

    if (catalogSlug) {
      fetchData();
    }
  }, [catalogSlug]);

  if (isLoading) return <CatalogSkeleton />;

  if (error || !category)
    return <ErrorState message={error || "Category navigation failed."} />;

  const hasNoCourses = !(
    catalogPageData?.selectedCourses?.length ||
    catalogPageData?.differentCourses?.length ||
    catalogPageData?.mostSellingCourses?.length
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* ================= PREMIUM HEADER ================= */}
      <div className="relative overflow-hidden border-b border-white/5 bg-neutral-950 pt-32 pb-16 dark:bg-black">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05),transparent_70%)]" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="flex flex-col gap-8">
            <Breadcrumb>
              <BreadcrumbList className="text-neutral-500">
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link className="flex items-center gap-1 hover:text-emerald-500 transition-colors" href="/">
                      <Home className="h-3.5 w-3.5" />
                      Home
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="opacity-30" />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link className="hover:text-emerald-500 transition-colors" href="/catalog">
                      Catalog
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="opacity-30" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="font-bold text-emerald-500">
                    {category.name}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-black text-5xl text-white tracking-tight lg:text-7xl"
              >
                {category.name.split(' ')[0]} <HighlightText text={category.name.split(' ').slice(1).join(' ') || "Track"} />
              </motion.h1>
              <div className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-[0.3em] text-emerald-500/30">
                <span>V2 Standalone Mode Active</span>
              </div>
              <p className="max-w-3xl text-neutral-400 text-xl leading-relaxed">
                {category.description ||
                  `Deep dive into the world of ${category.name}. Master the latest tools, techniques, and methodologies from industry veterans.`}
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-20 md:px-6">
        {hasNoCourses ? (
          <NoCourses categoryName={category.name} />
        ) : (
          <div className="fade-in-50 animate-in space-y-32 duration-500">
            <section className="space-y-12">
              <div className="flex flex-col gap-3">
                <h2 className="font-extrabold text-4xl text-neutral-900 tracking-tight dark:text-white">
                  Begin Your <span className="text-emerald-500">Mastery</span>
                </h2>
                <p className="max-w-2xl text-lg text-neutral-500 dark:text-neutral-400">
                  Select from our most popular tracks or newest additions to the {category.name} curriculum.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 rounded-2xl bg-neutral-100 dark:bg-white/5 p-2 backdrop-blur-md md:rounded-full max-w-fit border border-white/5 shadow-sm">
                {[
                  { id: "popular", label: "Most Popular" },
                  { id: "new", label: "New Arrivals" }
                ].map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      className={cn(
                        "relative rounded-full px-8 py-2.5 font-bold text-sm transition-all duration-500 focus-visible:outline-none",
                        isActive
                          ? "text-white"
                          : "text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                      )}
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {isActive && (
                        <motion.div
                          className="absolute inset-0 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/20"
                          layoutId="categoryTab"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  <CourseSlider
                    courses={(activeTab === "popular" ? catalogPageData?.selectedCourses : catalogPageData?.differentCourses) || []}
                  />
                </motion.div>
              </AnimatePresence>
            </section>

            <Separator className="bg-white/5 opacity-10" />

            {catalogPageData?.mostSellingCourses?.length > 0 && (
              <section className="space-y-12">
                <div className="flex items-center gap-4">
                  <h2 className="font-extrabold text-4xl text-neutral-900 tracking-tight dark:text-white">
                    Frequently <span className="text-emerald-500">Bought</span>
                  </h2>
                  <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 px-4 py-1.5 font-bold uppercase tracking-widest text-[10px]" variant="outline">
                    Trending Now
                  </Badge>
                </div>
                <CourseSlider courses={catalogPageData?.mostSellingCourses} />
              </section>
            )}

            <Separator className="bg-white/5 opacity-10" />

            <div className="pt-8 rounded-[3rem] bg-emerald-500/5 p-12 border border-emerald-500/10 shadow-2xl shadow-emerald-500/5">
              <div className="mb-12 text-center space-y-4">
                <h2 className="text-3xl font-black tracking-tight">Community <span className="text-emerald-500">Voices</span></h2>
                <p className="text-neutral-500 font-medium">Hear from students who have transformed their careers.</p>
              </div>
              <ReviewsCarousel />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// --- Sub Components ---

function NoCourses({ categoryName }: { categoryName: string }) {
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center py-40 text-center">
      <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-4xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shadow-xl shadow-emerald-500/5">
        <SearchX className="h-10 w-10" />
      </div>
      <h2 className="mb-4 font-black text-4xl">No courses found</h2>
      <p className="mb-10 max-w-md text-lg text-neutral-500 italic">
        "The best time to learn was yesterday. The second best time is today." 
        We are currently curating the best content for <span className="text-emerald-500 font-bold">{categoryName}</span>.
      </p>
      <div className="flex gap-4">
        <Button onClick={() => router.push("/")} size="lg" variant="outline" className="rounded-full px-10 border-neutral-300 dark:border-neutral-700">
          Go Home
        </Button>
        <Button onClick={() => router.push("/catalog")} size="lg" className="rounded-full px-10 bg-emerald-500 hover:bg-emerald-600 shadow-lg shadow-emerald-500/20">
          Explore Catalog
        </Button>
      </div>
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  const router = useRouter();
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-8 px-4 text-center">
      <div className="rounded-4xl bg-red-500/10 p-6 border border-red-500/20 shadow-xl shadow-red-500/5">
        <AlertCircle className="h-12 w-12 text-red-500" />
      </div>
      <div className="space-y-4 max-w-md">
        <h2 className="font-black text-4xl tracking-tight">System Outage</h2>
        <p className="text-neutral-500 text-lg leading-relaxed">{message}</p>
      </div>
      <Button onClick={() => router.back()} variant="outline" className="rounded-full px-10 h-12 text-lg border-neutral-300 dark:border-neutral-700">
        Go Back
      </Button>
    </div>
  );
}

function CatalogSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      <div className="w-full border-b bg-neutral-900/50 pt-32 pb-16">
        <div className="container mx-auto space-y-6 px-4">
          <Skeleton className="h-5 w-48 bg-neutral-800" />
          <Skeleton className="h-16 w-3/4 max-w-xl bg-neutral-800" />
          <Skeleton className="h-6 w-full max-w-2xl bg-neutral-800" />
        </div>
      </div>

      <div className="container mx-auto space-y-20 px-4 py-20">
        {[1, 2].map((section) => (
          <div className="space-y-8" key={section}>
            <div className="space-y-3">
              <Skeleton className="h-10 w-64" />
              {section === 1 && (
                <Skeleton className="h-12 w-[400px] rounded-full" />
              )}
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[1, 2, 3, 4].map((card) => (
                <div className="flex flex-col space-y-4" key={card}>
                  <Skeleton className="h-[220px] w-full rounded-2xl" />
                  <div className="space-y-2 px-1">
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
