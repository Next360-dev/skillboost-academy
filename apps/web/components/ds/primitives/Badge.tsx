/**
 * components/ds/primitives/Badge.tsx
 *
 * STRATEGY:
 * - Replaces shadcn Badge with a token-mapped version.
 * - Adds "status" badges (progress, completion states).
 * - Adds "level" badges (beginner/intermediate/advanced).
 * - CategoryBadge is a separate composite — this is the generic primitive.
 * - No Magic UI dependency. Purely CSS token-driven.
 *
 * MIGRATION: 1:1 shadcn API — drop-in replacement.
 */

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/ds-utils";

const badgeVariants = cva(
  [
    "inline-flex items-center gap-[--gap-xs]",
    "px-[--space-2] py-[--space-1]",
    "text-[--text-xs] font-[--weight-semibold]",
    "tracking-[--tracking-wider] uppercase",
    "rounded-[--radius-sm]",
    "border",
    "leading-none whitespace-nowrap",
  ],
  {
    variants: {
      variant: {
        default: [
          "bg-[--surface-interactive] text-[--text-secondary]",
          "border-[--surface-border]/60",
        ],
        brand: [
          "bg-[--brand-subtle] text-[--brand-primary]",
          "border-[--brand-primary]/20",
        ],
        success: [
          "bg-[--color-success-subtle] text-[--color-success]",
          "border-[--color-success]/20",
        ],
        warning: [
          "bg-[--color-warning-subtle] text-[--color-warning]",
          "border-[--color-warning]/20",
        ],
        error: [
          "bg-[--color-error-subtle] text-[--color-error]",
          "border-[--color-error]/20",
        ],
        info: [
          "bg-[--color-info-subtle] text-[--color-info]",
          "border-[--color-info]/20",
        ],
        // Pill variant — for tags, no border, softer
        pill: [
          "bg-[--surface-float] text-[--text-muted]",
          "border-transparent",
          "rounded-[--radius-full]",
        ],
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  /** Optional leading dot indicator */
  dot?: boolean;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, dot, children, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    >
      {dot && (
        <span
          className="inline-block w-1.5 h-1.5 rounded-full bg-current opacity-70 flex-shrink-0"
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  )
);
Badge.displayName = "DSBadge";

// ── Level Badge ───────────────────────────────────────────────────────────────
// Specialized badge for course difficulty levels

type Level = "beginner" | "intermediate" | "advanced";

const levelConfig: Record<Level, { label: string; variant: BadgeProps["variant"] }> = {
  beginner:     { label: "Beginner",     variant: "success" },
  intermediate: { label: "Intermediate", variant: "warning" },
  advanced:     { label: "Advanced",     variant: "error"   },
};

interface LevelBadgeProps extends Omit<BadgeProps, "variant"> {
  level: Level;
}

export const LevelBadge = ({ level, className, ...props }: LevelBadgeProps) => {
  const config = levelConfig[level];
  return (
    <Badge variant={config.variant} className={className} {...props}>
      {config.label}
    </Badge>
  );
};

// ── Category Badge ─────────────────────────────────────────────────────────────
// Dynamic hue-based category coloring

import { getCategoryMeta } from "@/lib/course-categories";
import { categoryStyle } from "@/lib/ds-utils";

interface CategoryBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  category: string;
}

export const CategoryBadge = ({ category, className, ...props }: CategoryBadgeProps) => {
  const meta = getCategoryMeta(category);
  return (
    <span
      className={cn(
        "inline-flex items-center",
        "px-[--space-2] py-[--space-1]",
        "text-[--text-xs] font-[--weight-semibold]",
        "tracking-[--tracking-wider] uppercase",
        "rounded-[--radius-sm]",
        "leading-none whitespace-nowrap",
        className
      )}
      style={categoryStyle(meta.hue)}
      {...props}
    >
      {meta.label}
    </span>
  );
};

export { badgeVariants };
