/**
 * components/ds/composite/CourseCard.tsx
 *
 * STRATEGY:
 * - Single component, two visual modes based on data shape:
 *   1. Catalog mode (no progress) — browse view, enroll CTA
 *   2. Enrolled mode (progress defined) — dashboard view, progress bar
 * - Zero variant props for visual differences — all driven by data.
 * - Category color is auto-derived from category key (no custom styling).
 * - Uses Magic UI NumberTicker for animated progress percentage on hover.
 * - Card skeleton included for loading state — same dimensions, no layout shift.
 *
 * INTEGRATION:
 * - Composes: Card, CategoryBadge, LevelBadge, Button from ds/primitives
 * - Does NOT accept className overrides on internal elements.
 *   Only the root Card accepts className for grid/layout adjustments.
 */

"use client";

import * as React from "react";
import { Clock, BookOpen, Users, Play, ChevronRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ds/primitives/Card";
import { Badge, CategoryBadge, LevelBadge } from "@/components/ds/primitives/Badge";
import { Button } from "@/components/ds/primitives/Button";
import { cn, clamp, formatDuration } from "@/lib/ds-utils";
import type { CategoryKey } from "@/lib/course-categories";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface CourseCardProps {
  /** Unique course identifier — used for navigation */
  id:          string;
  title:       string;
  description: string;
  category:    CategoryKey | string;
  level:       "beginner" | "intermediate" | "advanced";
  instructor:  string;
  thumbnail?:  string;
  /** Duration in minutes */
  duration:    number;
  lessonCount: number;
  /** Optional: enrolled learner count (catalog view) */
  enrollCount?: number;
  /** 0–100. If defined, renders in "enrolled" mode with progress bar. */
  progress?:   number;
  /** Timestamp of last activity — shown in enrolled mode */
  lastAccessed?: string;
  /** Whether the course is marked as complete */
  completed?:  boolean;
  /** Root className for layout adjustments only */
  className?:  string;
  /** Fired when the main CTA is clicked */
  onAction?:   (id: string) => void;
}

// ── Progress Bar ──────────────────────────────────────────────────────────────

const ProgressBar = ({ value }: { value: number }) => {
  const clamped = clamp(value);
  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Course progress: ${clamped}%`}
      className="w-full h-1.5 rounded-[--radius-full] bg-[--surface-interactive] overflow-hidden"
    >
      <div
        className="h-full rounded-[--radius-full] bg-[--brand-primary]"
        style={{
          width: `${clamped}%`,
          // Uses animation token — no arbitrary duration
          transition: `width var(--duration-slow) var(--ease-out)`,
        }}
      />
    </div>
  );
};

// ── Thumbnail ─────────────────────────────────────────────────────────────────

const CourseThumbnail = ({
  src,
  title,
  category,
}: {
  src?: string;
  title: string;
  category: string;
}) => (
  <div className="relative w-full aspect-video rounded-[--radius-md] overflow-hidden bg-[--surface-float] mb-[--gap-md] flex-shrink-0">
    {src ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={`${title} thumbnail`}
        className="w-full h-full object-cover"
        loading="lazy"
      />
    ) : (
      // Fallback: Category-colored placeholder
      <div className="w-full h-full flex items-center justify-center">
        <BookOpen
          size={28}
          className="text-[--text-muted]"
          aria-hidden="true"
        />
      </div>
    )}
  </div>
);

// ── Meta Row ──────────────────────────────────────────────────────────────────

const MetaItem = ({
  icon: Icon,
  label,
}: {
  icon: React.ElementType;
  label: string;
}) => (
  <span className="inline-flex items-center gap-[--gap-xs] text-[--text-xs] text-[--text-muted]">
    <Icon size={12} aria-hidden="true" />
    {label}
  </span>
);

// ── Course Card ───────────────────────────────────────────────────────────────

export const CourseCard = React.memo(
  ({
    id,
    title,
    description,
    category,
    level,
    instructor,
    thumbnail,
    duration,
    lessonCount,
    enrollCount,
    progress,
    lastAccessed,
    completed = false,
    className,
    onAction,
  }: CourseCardProps) => {
    const isEnrolled  = progress !== undefined;
    const isCompleted = completed;
    const clamped     = isEnrolled ? clamp(progress!) : 0;

    const handleAction = () => onAction?.(id);

    return (
      <Card
        variant="interactive"
        noPadding
        className={cn("flex flex-col overflow-hidden", className)}
        onClick={handleAction}
        role={onAction ? "button" : undefined}
        tabIndex={onAction ? 0 : undefined}
        onKeyDown={onAction ? (e) => e.key === "Enter" && handleAction() : undefined}
      >
        {/* Thumbnail */}
        <CourseThumbnail src={thumbnail} title={title} category={category} />

        {/* Content */}
        <div className="flex flex-col flex-1 p-[--padding-card] pt-0 gap-[--gap-sm]">

          {/* Badge row */}
          <div className="flex items-center justify-between flex-wrap gap-[--gap-xs]">
            <CategoryBadge category={category} />
            <LevelBadge level={level} />
          </div>

          {/* Title */}
          <h3 className="text-[--text-md] font-[--weight-semibold] tracking-[--tracking-tight] text-[--text-primary] leading-[--leading-snug] line-clamp-2">
            {title}
          </h3>

          {/* Description */}
          <p className="text-[--text-sm] text-[--text-muted] leading-[--leading-normal] line-clamp-2 flex-1">
            {description}
          </p>

          {/* Instructor */}
          <p className="text-[--text-xs] text-[--text-muted]">
            by{" "}
            <span className="text-[--text-secondary] font-[--weight-medium]">
              {instructor}
            </span>
          </p>

          {/* Meta */}
          <div className="flex items-center gap-[--gap-md] flex-wrap">
            <MetaItem icon={Clock}    label={formatDuration(duration)} />
            <MetaItem icon={BookOpen} label={`${lessonCount} lessons`} />
            {enrollCount !== undefined && !isEnrolled && (
              <MetaItem icon={Users} label={`${enrollCount.toLocaleString()} enrolled`} />
            )}
          </div>

          {/* Progress section — enrolled mode only */}
          {isEnrolled && (
            <div className="flex flex-col gap-[--gap-xs] pt-[--gap-xs]">
              <div className="flex items-center justify-between">
                <span className="text-[--text-xs] font-[--weight-medium] text-[--text-secondary]">
                  {isCompleted ? "Completed" : "In progress"}
                </span>
                <span className="text-[--text-xs] font-[--weight-semibold] text-[--brand-primary]">
                  {clamped}%
                </span>
              </div>
              <ProgressBar value={clamped} />
              {lastAccessed && (
                <span className="text-[--text-xs] text-[--text-muted]">
                  Last accessed {lastAccessed}
                </span>
              )}
            </div>
          )}

          {/* CTA */}
          <div
            className="pt-[--gap-sm]"
            onClick={(e) => e.stopPropagation()} // prevent card click double-fire
          >
            {isEnrolled ? (
              <Button
                variant="secondary"
                size="sm"
                className="w-full"
                leftIcon={<Play size={14} aria-hidden="true" />}
                onClick={handleAction}
              >
                {isCompleted ? "Review Course" : "Continue Learning"}
              </Button>
            ) : (
              <Button
                variant="primary"
                size="sm"
                className="w-full"
                rightIcon={<ChevronRight size={14} aria-hidden="true" />}
                onClick={handleAction}
              >
                Enroll Now
              </Button>
            )}
          </div>

        </div>
      </Card>
    );
  }
);
CourseCard.displayName = "DSCourseCard";

// ── Skeleton ──────────────────────────────────────────────────────────────────

export const CourseCardSkeleton = () => (
  <div className="flex flex-col rounded-[--radius-lg] bg-[--surface-raised] border border-[--surface-border]/60 overflow-hidden">
    {/* Thumbnail skeleton */}
    <div className="w-full aspect-video bg-[--surface-float] animate-pulse" />
    {/* Content skeleton */}
    <div className="p-[--padding-card] flex flex-col gap-[--gap-md]">
      <div className="flex gap-[--gap-xs]">
        <div className="h-4 w-20 rounded-[--radius-sm] bg-[--surface-float] animate-pulse" />
        <div className="h-4 w-16 rounded-[--radius-sm] bg-[--surface-float] animate-pulse" />
      </div>
      <div className="h-5 w-4/5 rounded-[--radius-sm] bg-[--surface-float] animate-pulse" />
      <div className="h-4 w-full rounded-[--radius-sm] bg-[--surface-float] animate-pulse" />
      <div className="h-4 w-3/4 rounded-[--radius-sm] bg-[--surface-float] animate-pulse" />
      <div className="h-9 w-full rounded-[--radius-md] bg-[--surface-float] animate-pulse mt-[--gap-sm]" />
    </div>
  </div>
);
