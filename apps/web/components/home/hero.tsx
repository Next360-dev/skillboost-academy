"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import NextImage from "next/image";
import { Sparkles, TrendingUp } from "lucide-react";
import { Button } from "../ui/button";
import HighlightText from "./highlighted-text";
import { CourseModal } from "../common/course-modal";

const TRADING_COURSE: any = {
  _id: "trading-hero",
  courseName: "The Integrated Market Blueprint",
  thumbnail: "https://images.unsplash.com/photo-1611974714316-0158a1837856?auto=format&fit=crop&q=80&w=1600",
  price: 149,
  instructor: { firstName: "Arjun", lastName: "Mehra", image: "https://i.pravatar.cc/150?u=arjun" },
  ratingAndReviews: [1, 1, 1, 1, 1],
  category: { name: "Trading & Finance" },
  courseContent: [1, 2, 3, 4, 5, 6, 7, 8],
  courseDescription: "The most elite trading community in the world. Access institutional-grade strategies, live analysis, and our signature risk framework.",
  studentsEnrolled: [],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  whatYouWillLearn: "Master the markets with institutional strategies.",
  courseTags: ["trading", "finance"]
};

export default function Hero() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return <div className="min-h-[900px]" />;

  return (
    <div className="relative min-h-[900px] w-full overflow-hidden bg-background pt-32 pb-20 md:min-h-[1000px] md:pt-40">
      {/* --- Background Aesthetics --- */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {/* Subtle Grid */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" 
             style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        
        {/* Radial Glows */}
        <div className="absolute top-1/4 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/20 blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-green-500/10 blur-[100px]" />
      </div>

      <div className="container relative z-10 mx-auto px-5">
        {/* --- Text Content (Centered) --- */}
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 backdrop-blur-md"
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            <Sparkles className="size-4 text-primary" />
            <span className="font-medium text-xs tracking-wide uppercase">The Future of Digital Learning</span>
          </motion.div>

          <motion.h1
            animate={{ opacity: 1, y: 0 }}
            className="text-balance font-bold text-5xl tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Master Modern <br />
            <HighlightText text="Digital Skills" />
          </motion.h1>

          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 max-w-2xl text-balance text-lg text-muted-foreground md:text-xl"
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            The ultimate platform to master Content Creation, Marketing, Trading, and Development. 
            Join 10,000+ students building careers in the digital economy.
          </motion.p>

          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button asChild className="h-12 rounded-full px-8 text-base shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95" size="lg">
              <Link href="/catalog">Explore Catalog</Link>
            </Button>
            <Button asChild className="h-12 rounded-full px-8 text-base backdrop-blur-md transition-all hover:bg-muted/50" size="lg" variant="outline">
              <Link href="/about">Learn More</Link>
            </Button>
          </motion.div>
        </div>

        {/* --- Trending Showcase (Floating Glassmorphism Card) --- */}
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="relative mx-auto mt-20 max-w-5xl"
          initial={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div 
            onClick={() => window.location.href = '/catalog/trading'}
            className="group relative cursor-pointer overflow-hidden rounded-[2.5rem] border border-emerald-500/20 bg-neutral-900/40 p-3 shadow-2xl backdrop-blur-3xl transition-all duration-500 hover:border-emerald-500/40"
          >
            {/* Unified Unified Module */}
            <div className="relative flex min-h-[500px] flex-col items-center justify-center overflow-hidden rounded-4xl bg-neutral-950 p-8 text-center shadow-2xl md:p-16">
              {/* Background Media */}
              <NextImage 
                src="https://images.unsplash.com/photo-1611974714316-0158a1837856?auto=format&fit=crop&q=80&w=1600" 
                alt="Trending Trading"
                fill
                className="object-cover opacity-30 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-neutral-950/60 to-transparent" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.15),transparent_70%)]" />

              {/* Content Overlay */}
              <div className="relative z-10 flex flex-col items-center space-y-8 max-w-3xl">
                {/* Hot Badge */}
                <div className="flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/20 px-4 py-2 backdrop-blur-md">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-orange-500" />
                  <span className="text-xs font-black uppercase tracking-widest text-orange-500">Trading is Trending</span>
                </div>

                <div className="space-y-4">
                  <h2 className="text-4xl font-black text-white leading-tight md:text-6xl tracking-tight">
                    Master the <HighlightText text="Market Blueprint" />
                  </h2>
                  <p className="text-neutral-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                    Join the most elite trading community in the world. Access institutional-grade strategies and start your journey today.
                  </p>
                </div>

                <div className="flex flex-col items-center gap-6">
                  <Button size="lg" className="h-16 rounded-2xl bg-emerald-500 px-12 text-xl font-black text-white shadow-2xl shadow-emerald-500/40 transition-all hover:bg-emerald-600 hover:scale-105 active:scale-95">
                    Explore the Course Now
                  </Button>

                  <div className="flex flex-col items-center gap-3">
                    <div className="flex -space-x-3">
                      {[1,2,3,4,5].map((i) => (
                        <div key={i} className="h-12 w-12 rounded-full border-2 border-neutral-950 bg-neutral-800 flex items-center justify-center overflow-hidden shadow-lg">
                          <NextImage src={`https://i.pravatar.cc/48?img=${i+20}`} alt="User" width={48} height={48}/>
                        </div>
                      ))}
                      <div className="h-12 w-12 rounded-full border-2 border-neutral-950 bg-emerald-500 flex items-center justify-center text-xs font-black text-white shadow-lg">
                        +850
                      </div>
                    </div>
                    <p className="text-xs text-neutral-400 font-bold uppercase tracking-[0.2em]">New traders joined this week</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Glass Shine Effect */}
            <div className="pointer-events-none absolute inset-0 z-20 rounded-[2.5rem] ring-1 ring-inset ring-white/10" />
          </div>

          {/* Decorative Background Elements */}
          <div className="absolute -top-12 -right-12 -z-10 h-48 w-48 rounded-full bg-emerald-500/10 blur-[80px] animate-pulse" />
          <div className="absolute -bottom-12 -left-12 -z-10 h-48 w-48 rounded-full bg-emerald-500/10 blur-[80px] animate-pulse" />
        </motion.div>
      </div>
    </div>
  );
}
