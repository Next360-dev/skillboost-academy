"use client";

import { motion } from "motion/react";
import HighlightText from "../home/highlighted-text";
import { Button } from "../ui/button";
import { Sparkles, ArrowRight } from "lucide-react";

export default function HeroAbout() {
  return (
    <section className="relative overflow-hidden bg-neutral-950 pt-32 pb-24 dark:bg-black">
      {/* Cinematic Background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08),transparent_70%)]" />
      <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto max-w-5xl text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-1.5 text-emerald-500 text-xs font-bold uppercase tracking-widest"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Our Story & Vision
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl font-black tracking-tight text-white md:text-7xl lg:text-8xl"
          >
            Redefining the <br />
            <HighlightText text="Learning Paradigm" />
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto max-w-3xl text-lg text-neutral-400 md:text-xl leading-relaxed"
          >
            Skillboost Academy isn't just a platform—it's a launchpad for the next generation of digital architects. 
            We bridge the gap between academic theory and industry mastery through a cinematic, 
            high-impact educational experience.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button size="lg" className="rounded-full bg-emerald-500 px-8 font-bold text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/20">
              Start Your Journey
            </Button>
            <Button size="lg" variant="outline" className="rounded-full border-white/10 bg-white/5 px-8 font-bold text-white backdrop-blur-md hover:bg-white/10">
              Meet the Instructors <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
