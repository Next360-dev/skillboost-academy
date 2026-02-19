"use client";

import { BookOpen, Box, CheckCircle2, Clock, Globe, GraduationCap, Layout, MessageSquare, ShieldCheck, Sparkles, TrendingUp, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { CourseDetails } from "@/types/course";
import { cn } from "@/lib/utils";

interface CourseModalProps {
  course: CourseDetails;
  children: React.ReactNode;
}

export function CourseModal({ course, children }: CourseModalProps) {
  const isTrading = course.category?.name?.toLowerCase().includes("trading");
  
  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-3xl p-0 overflow-hidden border-white/10 bg-neutral-950 text-white backdrop-blur-2xl sm:rounded-4xl">
        <div className="relative flex flex-col items-center justify-center p-8 text-center min-h-[450px] md:p-12">
          {/* Background Image */}
          <Image
            src={course.thumbnail}
            alt={course.courseName}
            fill
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-neutral-950/40 to-transparent" />

          {/* Integrated Content */}
          <div className="relative z-10 w-full space-y-8">
            <div className="space-y-4">
              <div className="flex flex-col items-center gap-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-500">
                  <Sparkles className="h-3 w-3" />
                  Premium Learning
                </div>
                <h2 className="text-3xl font-black tracking-tight leading-tight md:text-5xl">
                  {course.courseName}
                </h2>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 px-4 py-1.5 font-bold uppercase tracking-widest text-[10px]" variant="outline">
                  {course.category?.name || "Premium Track"}
                </Badge>
                <div className="flex items-center gap-2 text-neutral-400 font-bold text-[10px] uppercase tracking-widest">
                  <Users className="h-4 w-4 text-emerald-500" />
                  <span>{course.instructor?.firstName} {course.instructor?.lastName}</span>
                </div>
                <div className="flex items-center gap-2 text-white font-black text-xs uppercase tracking-widest">
                  <span className="text-emerald-500 font-black">$</span>
                  <span>{course.price}</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-400 font-bold text-[10px] uppercase tracking-widest">
                  <BookOpen className="h-4 w-4 text-emerald-500" />
                  <span>{course.courseContent?.length || 0} Modules</span>
                </div>
              </div>

              <p className="max-w-2xl mx-auto text-neutral-400 text-base leading-relaxed">
                {course.courseDescription || "Elevate your skills with our signature blueprint designed for high-impact results."}
              </p>
            </div>

            <div className="mx-auto max-w-md w-full space-y-6">
              {isTrading ? (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-left">
                    <ul className="grid grid-cols-2 gap-2">
                      {[
                        "Pro Strategies",
                        "Risk Framework",
                        "Live Analysis",
                        "Elite Access"
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-[11px] font-bold text-neutral-300 uppercase tracking-wider">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button asChild className="w-full h-14 rounded-2xl bg-emerald-500 text-white font-black text-lg hover:bg-emerald-600 shadow-xl shadow-emerald-500/20 transition-all active:scale-95">
                    <a href={`https://wa.me/50943732988?text=Hi!%20I'm%20interested%20in%20joining%20the%20${encodeURIComponent(course.courseName)}%20at%20Skillboost%20Academy.`} target="_blank" rel="noopener noreferrer">
                      Join the Course
                    </a>
                  </Button>
                </div>
              ) : (
                <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-8 space-y-6 text-center">
                  <div className="space-y-2">
                    <Clock className="h-10 w-10 text-amber-500 mx-auto" />
                    <h4 className="font-bold text-amber-500 text-lg uppercase tracking-widest">Coming Soon</h4>
                    <p className="text-sm text-neutral-400">
                      We're currently perfecting this curriculum. Be the first to join.
                    </p>
                  </div>
                  <Button asChild className="w-full h-12 rounded-xl bg-white text-black font-black text-sm hover:bg-neutral-200 transition-all active:scale-95">
                    <a href={`https://wa.me/50943732988?text=Hi!%20I'd%20like%20to%20be%20notified%20when%20the%20${encodeURIComponent(course.courseName)}%20is%20available.`} target="_blank" rel="noopener noreferrer">
                      Notify Me
                    </a>
                  </Button>
                </div>
              )}
            </div>

            <div className="flex items-center justify-center gap-8 pt-4 grayscale opacity-30">
              <ShieldCheck className="h-5 w-5" />
              <Globe className="h-5 w-5" />
              <Users className="h-5 w-5" />
              <GraduationCap className="h-5 w-5" />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
