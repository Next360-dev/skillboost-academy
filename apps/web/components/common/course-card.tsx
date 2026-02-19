"use client";

import { useRouter } from "next/navigation";
import React from "react";
import { CourseCard as DSCourseCard } from "@/components/ds";
import type { CourseDetails } from "@/types/course";

interface CourseCardProps {
  course: CourseDetails;
  className?: string;
  /** Optional: progress percentage (0-100) */
  progress?: number;
}

/**
 * CourseCard (Common Wrapper)
 * 
 * Bridges the existing CourseDetails data model with the new 
 * Design System CourseCard composite.
 * 
 * MIGRATION: 
 * This component should eventually be replaced by direct usage of 
 * @/components/ds CourseCard if the data fetching can be moved higher up.
 */
export function CourseCard({ course, className, progress }: CourseCardProps) {
  const router = useRouter();

  // --- Data Mapping ---
  const lessonCount = React.useMemo(() => {
    return course.courseContent?.reduce(
      (acc, section) => acc + (section.subSection?.length || 0),
      0
    ) || 0;
  }, [course.courseContent]);

  // Handle navigation
  const handleAction = () => {
    router.push(`/courses/${course._id}`);
  };

  return (
    <DSCourseCard
      id={course._id}
      title={course.courseName}
      description={course.courseDescription}
      category={course.category?.name || "Uncategorized"}
      level="intermediate" // Fallback as CourseDetails doesn't have level yet
      instructor={`${course.instructor?.firstName} ${course.instructor?.lastName}`}
      thumbnail={course.thumbnail}
      duration={0} // Placeholder until data includes course duration
      lessonCount={lessonCount}
      enrollCount={course.studentsEnrolled?.length}
      progress={progress}
      className={className}
      onAction={handleAction}
    />
  );
}
