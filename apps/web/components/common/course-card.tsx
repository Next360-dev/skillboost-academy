"use client";

import { BookOpen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { RatingStars } from "@/components/ui/rating-stars";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { CourseDetails } from "@/types/course";
import getAvgRating from "@/utils/avg-rating";

import { CourseModal } from "./course-modal";

interface CourseCardProps {
  course: CourseDetails;
  className?: string;
}

export function CourseCard({ course, className }: CourseCardProps) {
  const [avgReviewCount, setAvgReviewCount] = useState(0);

  useEffect(() => {
    const count = getAvgRating(course.ratingAndReviews);
    setAvgReviewCount(count);
  }, [course]);

  // Helper to format price
  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <CourseModal course={course}>
      <div
        className={cn("block h-full outline-hidden cursor-pointer", className)}
      >
        <Card className="group relative flex h-full flex-col overflow-hidden border-white/10 bg-black/5 transition-all duration-500 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10">
          {/* --- Image Section --- */}
          <div className="relative aspect-video w-full overflow-hidden">
            <Image
              alt={course.courseName}
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              src={course.thumbnail}
            />
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40" />

            {/* Category Badge (Top Left) */}
            {course.category?.name && (
              <div className="absolute top-4 left-4">
                <Badge
                  className="border-emerald-500/20 bg-emerald-500/10 text-emerald-500 backdrop-blur-md hover:bg-emerald-500/20"
                  variant="outline"
                >
                  {course.category.name}
                </Badge>
              </div>
            )}
          </div>

          {/* --- Content Section --- */}
          <CardContent className="relative flex flex-1 flex-col gap-4 p-6">
            {/* Title Area */}
            <div className="space-y-2">
              <h3 className="line-clamp-2 text-xl font-bold leading-tight tracking-tight text-neutral-800 transition-colors group-hover:text-emerald-500 dark:text-neutral-100 dark:group-hover:text-emerald-400">
                {course.courseName}
              </h3>
              <div className="flex items-center gap-2 text-neutral-500 dark:text-neutral-400 font-medium text-xs uppercase tracking-wider">
                <BookOpen className="h-3.5 w-3.5 text-emerald-500" />
                <span>{course.courseContent?.length || 0} Modules</span>
              </div>
            </div>

            {/* Instructor Info */}
            <div className="mt-auto flex items-center gap-3">
              <div className="relative">
                <Avatar className="h-9 w-9 border-2 border-emerald-500/20 transition-all duration-500 group-hover:border-emerald-500">
                  <AvatarImage
                    alt={course.instructor?.firstName}
                    src={course.instructor?.image}
                  />
                  <AvatarFallback className="bg-emerald-500/10 text-emerald-500 text-xs font-bold">
                    {course.instructor?.firstName?.[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-background bg-emerald-500" />
              </div>
              <div>
                <p className="line-clamp-1 text-sm font-bold text-neutral-700 dark:text-neutral-300">
                  {course.instructor.firstName} {course.instructor.lastName}
                </p>
                <p className="text-[10px] uppercase tracking-widest text-neutral-400">Expert Mentor</p>
              </div>
            </div>
          </CardContent>

          <div className="mx-6 h-px bg-white/10" />

          {/* --- Footer Section --- */}
          <CardFooter className="flex items-center justify-between p-6 pt-4">
            {/* Ratings */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-neutral-800 dark:text-neutral-100">
                  {avgReviewCount.toFixed(1)}
                </span>
                <RatingStars rating={avgReviewCount} size={14} className="text-amber-400" />
              </div>
              <span className="text-[10px] font-medium text-neutral-400 uppercase tracking-widest">
                {course.ratingAndReviews.length} Reviews
              </span>
            </div>

            {/* Price Tag */}
            <div className="flex flex-col items-end">
              <p className="text-xl font-black tracking-tight text-emerald-500 dark:text-emerald-400">
                {course.price === 0 ? "FREE" : formatPrice(course.price)}
              </p>
              <p className="text-[10px] font-medium text-neutral-400 uppercase tracking-widest">Lifetime Access</p>
            </div>
          </CardFooter>

          {/* Premium Inner Glow & Ring */}
          <div className="pointer-events-none absolute inset-0 z-0 ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:ring-emerald-500/30" />
        </Card>
      </div>
    </CourseModal>
  );
}
