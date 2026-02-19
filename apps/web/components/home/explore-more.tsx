"use client";

import { BarChart, BookOpen, Layers } from "lucide-react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HomePageExplore } from "@/data/homepage-explore";
import { cn } from "@/lib/utils";
import HighlightText from "./highlighted-text";

const tabsName = [
  "Media & Content",
  "Business & Marketing",
  "Trading & Finance",
  "Development",
];

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
  exit: { opacity: 0 },
};

const cardVariants = {
  hidden: { y: 10, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export default function ExploreMore({ initialTab }: { initialTab?: string }) {
  const [currentTab, setCurrentTab] = useState(initialTab || tabsName[0]);
  const [courses, setCourses] = useState(() => {
    const tabToUse = initialTab || tabsName[0];
    const result = HomePageExplore.find((course) => course.tag === tabToUse);
    return result?.courses || HomePageExplore[0]?.courses;
  });

  // Synchronize state with initialTab if it changes (e.g., via query param in parent)
  useEffect(() => {
    if (initialTab && tabsName.includes(initialTab)) {
      setMyCards(initialTab);
    }
  }, [initialTab]);

  const setMyCards = (value: string) => {
    setCurrentTab(value);
    const result = HomePageExplore.filter((course) => course.tag === value);
    setCourses(result[0]?.courses);
  };

  return (
    <section className="relative w-full overflow-hidden bg-background py-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(131,122,255,0.05),transparent_50%)]" />

      <div className="container mx-auto flex flex-col items-center px-4">
        {/* Header Section */}
        <div className="mb-14 max-w-3xl space-y-4 text-center">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-primary text-xs tracking-widest uppercase"
            initial={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.5 }}
          >
            Explore the Catalog
          </motion.div>
          <h2 className="text-balance font-bold text-4xl text-foreground tracking-tight md:text-5xl">
            Choose Your <HighlightText text="Learning Path" />
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed md:text-xl">
            Expert-led courses designed for the next generation of digital professionals. 
            Select a category to see top-rated programs.
          </p>
        </div>

        {/* Premium Segmented Tabs */}
        <div className="mb-16 flex flex-wrap items-center justify-center gap-2 rounded-2xl bg-muted/50 p-2 backdrop-blur-md md:rounded-full">
          {tabsName.map((tab) => {
            const isActive = currentTab === tab;
            return (
              <button
                className={cn(
                  "relative rounded-full px-6 py-2.5 font-semibold text-sm transition-all duration-300 focus-visible:outline-none",
                  isActive
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
                key={tab}
                onClick={() => setMyCards(tab)}
              >
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-primary shadow-lg shadow-primary/20"
                    layoutId="activeTab"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        <div className="relative z-10 w-full max-w-7xl">
          <AnimatePresence mode="wait">
            <motion.div
              animate="visible"
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
              exit="exit"
              initial="hidden"
              key={currentTab}
              variants={containerVariants}
            >
              {courses?.map((course, index) => (
                <motion.div key={index} variants={cardVariants as Variants}>
                  <Card className="group flex h-full flex-col overflow-hidden border border-white/10 bg-white/5 shadow-2xl backdrop-blur-md transition-all duration-500 hover:border-primary/40 hover:bg-white/10 hover:shadow-primary/5">
                    <CardHeader className="pb-3">
                      <div className="mb-4 flex items-center justify-between">
                        <Badge
                          className="rounded-full bg-primary/10 font-bold text-primary text-xs uppercase hover:bg-primary/20"
                          variant="secondary"
                        >
                          {course.level}
                        </Badge>
                        <div className="flex items-center gap-1.5 font-semibold text-muted-foreground/60 text-[10px] tracking-widest uppercase">
                          <Layers className="h-3 w-3" />
                          <span>Certification Path</span>
                        </div>
                      </div>
                      <CardTitle className="font-bold text-foreground text-xl transition-colors group-hover:text-primary">
                        {course.heading}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="flex grow flex-col justify-between gap-6">
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {course.description}
                      </p>

                      {/* Meta Data Divider */}
                      <div className="mt-auto border-white/5 border-t pt-5">
                        <div className="flex items-center justify-between text-muted-foreground text-xs">
                          <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/5 group-hover:bg-primary/10">
                              <BookOpen className="h-4 w-4 text-primary" />
                            </div>
                            <span className="font-medium">{course.lessionNumber} Lessons</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/5 group-hover:bg-emerald-500/10">
                              <BarChart className="h-4 w-4 text-emerald-500" />
                            </div>
                            <span className="font-medium uppercase tracking-tighter">Verified</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
