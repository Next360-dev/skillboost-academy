"use client";

import {
  ArrowRight,
  Code2,
  Cpu,
  Globe,
  Layout,
  Loader2,
  Search,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useDebounceValue } from "usehooks-ts";
import { CourseCard } from "@/components/common/course-card";
import { cn } from "@/lib/utils";
// Components
import { CourseSlider } from "@/components/common/course-slider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

// Types & Utils
import { COURSE_STATUS } from "@/data/constants";
import type { Category, CourseDetails } from "@/types/course";
import { apiConnector } from "@/utils/api-connector";
import { categories as categoryApis, courseEndpoints } from "@/utils/apis";

// --- Helper for Category Icons ---
const getCategoryStyle = (name: string) => {
  const lower = name.toLowerCase();
  if (lower.includes("blockchain") || lower.includes("web3"))
    return {
      icon: Globe,
      color: "text-indigo-600 dark:text-indigo-400",
      bg: "bg-indigo-50 dark:bg-indigo-900/20",
    };
  if (lower.includes("web"))
    return {
      icon: Layout,
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-50 dark:bg-blue-900/20",
    };
  if (lower.includes("ai") || lower.includes("intelligence"))
    return {
      icon: Cpu,
      color: "text-purple-600 dark:text-purple-400",
      bg: "bg-purple-50 dark:bg-purple-900/20",
    };
  return { icon: Code2, color: "text-primary", bg: "bg-primary/10" };
};

import HighlightText from "@/components/home/highlighted-text";

export default function CatalogPage() {
  // Data State
  const [allCategories, setAllCategories] = useState<Category[]>([]);
  const [trendingCourses, setTrendingCourses] = useState<CourseDetails[]>([]);
  const [newCourses, setNewCourses] = useState<CourseDetails[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [loading, setLoading] = useState(true);

  // Search State
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery] = useDebounceValue(searchQuery, 500);
  const [searchResults, setSearchResults] = useState<CourseDetails[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // --- 1. Fetch Initial Data ---
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        const [catRes, coursesRes] = await Promise.all([
          apiConnector("GET", categoryApis.CATEGORIES_API),
          apiConnector("GET", courseEndpoints.GET_ALL_COURSE_API),
        ]);

        if (catRes?.data?.success) {
          setAllCategories(catRes.data.data);
        }

        if (coursesRes?.data?.success) {
          const publishedCourses = coursesRes.data.data.filter(
            (c: CourseDetails) => c.status === COURSE_STATUS.PUBLISHED
          );
          setTrendingCourses(publishedCourses);
          setNewCourses([...publishedCourses].reverse());
        }
      } catch (error) {
        console.error("Failed to fetch catalog data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  // --- 2. Search Logic ---
  useEffect(() => {
    const handleSearch = async () => {
      if (!debouncedSearchQuery || debouncedSearchQuery.trim() === "") {
        setSearchResults([]);
        setHasSearched(false);
        setIsSearching(false);
        return;
      }

      setIsSearching(true);
      setHasSearched(true);

      try {
        const res = await apiConnector(
          "POST",
          courseEndpoints.SEARCH_COURSES_API,
          {
            searchQuery: debouncedSearchQuery,
          }
        );

        if (res?.data?.success) {
          const publishedResults = res.data.data.filter(
            (c: CourseDetails) => c.status === COURSE_STATUS.PUBLISHED
          );
          setSearchResults(publishedResults);
        }
      } catch (error) {
        console.error("Search failed:", error);
      } finally {
        setIsSearching(false);
      }
    };

    handleSearch();
  }, [debouncedSearchQuery]);

  const clearSearch = () => {
    setSearchQuery("");
    setHasSearched(false);
  };

  const filteredTrending = selectedCategory === "All" 
    ? trendingCourses.slice(0, 8)
    : trendingCourses.filter(c => c.category?.name === selectedCategory).slice(0, 8);

  if (loading) return <CatalogPageSkeleton />;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden border-b border-white/5 bg-neutral-950 pt-32 pb-24 dark:bg-black">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08),transparent_70%)]" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center space-y-8">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-1.5 text-emerald-500 text-xs font-bold uppercase tracking-widest"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Academic Catalog 2026
            </motion.div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-6xl lg:text-7xl">
              Elevate Your <HighlightText text="Potential" />
            </h1>
            
            <p className="mx-auto max-w-2xl text-lg text-neutral-400 md:text-xl">
              Discover industry-leading courses taught by world-class practitioners. 
              Search our curated catalog to find your next career breakthrough.
            </p>

            {/* Premium Search Hub */}
            <div className="mx-auto max-w-2xl">
              <div className="relative group">
                <div className="absolute -inset-1 rounded-2xl bg-linear-to-r from-emerald-500 to-teal-500 opacity-20 blur-sm transition-all duration-500 group-hover:opacity-40" />
                <div className="relative flex items-center bg-neutral-900 rounded-xl border border-white/10 p-2 shadow-2xl backdrop-blur-xl transition-all group-focus-within:border-emerald-500/50">
                  <Search className="ms-3 h-5 w-5 text-neutral-500" />
                  <Input
                    className="border-0 bg-transparent py-6 text-lg text-white placeholder:text-neutral-600 focus-visible:ring-0 focus-visible:ring-offset-0"
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by topic, skill, or instructor..."
                    type="text"
                    value={searchQuery}
                  />
                  {(searchQuery || isSearching) && (
                    <div className="me-2">
                      {isSearching ? (
                        <Loader2 className="h-5 w-5 animate-spin text-emerald-500" />
                      ) : (
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-neutral-500 hover:text-white"
                          onClick={clearSearch}
                        >
                          <X className="h-5 w-5" />
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAIN CONTENT SECTION ================= */}
      <div className="container mx-auto px-4 py-16 space-y-20">
        
        {!hasSearched && (
          <>
            {/* Premium Segmented Tabs for Categories */}
            <div className="space-y-8">
              <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <h2 className="text-3xl font-bold tracking-tight">Curated <span className="text-emerald-500">Categories</span></h2>
                <p className="text-neutral-500 dark:text-neutral-400">Filter through our diverse range of specializations.</p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl bg-neutral-100 dark:bg-white/5 p-2 backdrop-blur-md md:rounded-full max-w-fit mx-auto border border-white/5 shadow-inner">
                {["All", ...allCategories.map(cat => cat.name)].map((tab) => {
                  const isActive = selectedCategory === tab;
                  return (
                    <button
                      className={cn(
                        "relative rounded-full px-6 py-2.5 font-bold text-sm transition-all duration-500 focus-visible:outline-none",
                        isActive
                          ? "text-white"
                          : "text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                      )}
                      key={tab}
                      onClick={() => setSelectedCategory(tab)}
                    >
                      {isActive && (
                        <motion.div
                          className="absolute inset-0 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/20"
                          layoutId="catalogTab"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                      <span className="relative z-10">{tab}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Trending Section */}
            <section className="space-y-8">
              <div className="flex items-end justify-between border-b border-white/10 pb-4">
                <div className="space-y-1">
                  <h3 className="text-2xl font-bold tracking-tight">
                    {selectedCategory === "All" ? "Featured Courses" : `${selectedCategory} Tracks`}
                  </h3>
                  <p className="text-sm text-neutral-500 uppercase tracking-widest font-medium">Handpicked for Excellence</p>
                </div>
                <Button variant="link" className="text-emerald-500 font-bold p-0 h-auto">View All Tracks <ArrowRight className="ms-2 h-4 w-4" /></Button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCategory}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                >
                  {filteredTrending.length > 0 ? (
                    filteredTrending.map((course) => (
                      <CourseCard course={course} key={course._id} />
                    ))
                  ) : (
                    <div className="col-span-full flex flex-col items-center justify-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
                      <p className="text-neutral-500 font-medium">No courses available in this category yet.</p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </section>

            {/* "New Arrivals" using Slider for visual variety */}
            {newCourses.length > 0 && selectedCategory === "All" && (
              <section className="space-y-8 rounded-4xl bg-emerald-500/5 p-8 md:p-12 border border-emerald-500/10">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h2 className="text-3xl font-extrabold tracking-tight">New <span className="text-emerald-500">Arrivals</span></h2>
                    <p className="text-neutral-500 font-medium">Fresh content added this week.</p>
                  </div>
                </div>
                <CourseSlider courses={newCourses.slice(0, 10)} />
              </section>
            )}
          </>
        )}

        {/* --- SEARCH RESULTS VIEW --- */}
        {hasSearched && (
          <motion.div
            animate={{ opacity: 1 }}
            className="space-y-12"
            initial={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">
                  Search Results for <span className="text-emerald-500">"{debouncedSearchQuery}"</span>
                </h2>
                <p className="text-neutral-500 font-medium">{searchResults.length} programs discovered</p>
              </div>
              <Button variant="outline" onClick={clearSearch} className="rounded-full">Clear Search</Button>
            </div>

            {searchResults.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {searchResults.map((course) => (
                  <CourseCard course={course} key={course._id} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-[3rem] border border-dashed border-white/10 bg-white/5 py-32 text-center">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-500/10 text-emerald-500">
                  <Search className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-bold">No programs match your search</h3>
                <p className="mt-2 max-w-sm text-neutral-500">
                  Try adjusting your keywords or explore our trending categories above.
                </p>
                <Button
                  className="mt-8 rounded-full px-8 bg-emerald-500 hover:bg-emerald-600"
                  onClick={clearSearch}
                >
                  Return to Catalog
                </Button>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}

// --- Skeleton Component ---
function CatalogPageSkeleton() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="container space-y-12">
        {/* Header Skeleton */}
        <div className="flex flex-col justify-between gap-4 border-b pb-6 md:flex-row">
          <div className="space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>
          <Skeleton className="h-10 w-full md:w-[320px]" />
        </div>

        {/* Categories Skeleton */}
        <div className="space-y-4">
          <Skeleton className="h-6 w-32" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton className="h-20 w-full rounded-lg border" key={i} />
            ))}
          </div>
        </div>

        {/* Courses Skeleton */}
        <div className="space-y-4">
          <Skeleton className="h-6 w-40" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Skeleton className="h-[280px] w-full rounded-xl" key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
