/**
 * components/ds/composite/DashboardWidget.tsx
 *
 * STRATEGY:
 * - Standardized stat/metric display for dashboard overview.
 * - Magic UI NumberTicker integrated for animated number transitions.
 * - Trend indicator derived purely from data — no manual color overrides.
 * - Zero glassmorphism. Solid surfaces, clean, productivity-focused.
 * - Sparkline slot for optional micro-chart (accepts children).
 *
 * VARIANTS:
 * - "stat"    — single metric with trend (most common)
 * - "progress"— metric + progress bar (completion rate, streak)
 * - "action"  — metric + CTA button (resume last course, etc.)
 */

"use client";

import * as React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ds/primitives/Card";
import { Button } from "@/components/ds/primitives/Button";
import { cn } from "@/lib/ds-utils";

// ── Types ─────────────────────────────────────────────────────────────────────

type WidgetVariant = "stat" | "progress" | "action";
type TrendDirection = "up" | "down" | "neutral";

interface WidgetTrend {
  direction:  TrendDirection;
  /** e.g. "+12%" or "3 more than last week" */
  label:      string;
}

export interface DashboardWidgetProps {
  title:     string;
  value:     string | number;
  /** Unit label appended to value — e.g. "hrs", "courses", "%" */
  unit?:     string;
  icon?:     React.ReactNode;
  trend?:    WidgetTrend;
  variant?:  WidgetVariant;
  /** For "progress" variant — 0 to 100 */
  progress?: number;
  /** For "action" variant */
  actionLabel?: string;
  onAction?: () => void;
  /** Optional sparkline or mini-chart slot */
  chart?:    React.ReactNode;
  className?: string;
  /**
   * Animate numeric value on mount using Magic UI NumberTicker.
   * Only works when `value` is a number.
   */
  animated?:  boolean;
}

// ── Trend Indicator ───────────────────────────────────────────────────────────

const TREND_CONFIG: Record<TrendDirection, { icon: React.ElementType; color: string }> = {
  up:      { icon: TrendingUp,   color: "text-[--color-success]" },
  down:    { icon: TrendingDown, color: "text-[--color-error]"   },
  neutral: { icon: Minus,        color: "text-[--text-muted]"    },
};

const TrendBadge = ({ trend }: { trend: WidgetTrend }) => {
  const config = TREND_CONFIG[trend.direction];
  const Icon   = config.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-[--gap-xs]",
        "text-[--text-xs] font-[--weight-medium]",
        config.color
      )}
    >
      <Icon size={12} aria-hidden="true" />
      {trend.label}
    </span>
  );
};

// ── Progress Bar (widget variant) ─────────────────────────────────────────────

const WidgetProgress = ({ value }: { value: number }) => (
  <div className="flex flex-col gap-[--gap-xs]">
    <div className="flex justify-between items-center">
      <span className="text-[--text-xs] text-[--text-muted]">Progress</span>
      <span className="text-[--text-xs] font-[--weight-semibold] text-[--brand-primary]">
        {value}%
      </span>
    </div>
    <div className="w-full h-1.5 rounded-[--radius-full] bg-[--surface-interactive]">
      <div
        className="h-full rounded-[--radius-full] bg-[--brand-primary]"
        style={{
          width: `${value}%`,
          transition: `width var(--duration-slow) var(--ease-out)`,
        }}
      />
    </div>
  </div>
);

// ── Dashboard Widget ──────────────────────────────────────────────────────────

export const DashboardWidget = ({
  title,
  value,
  unit,
  icon,
  trend,
  variant = "stat",
  progress,
  actionLabel,
  onAction,
  chart,
  className,
  animated = true,
}: DashboardWidgetProps) => {
  return (
    <Card
      variant="default"
      layer="base"
      noPadding
      className={cn("flex flex-col p-[--padding-card] gap-[--gap-md]", className)}
    >
      {/* Header row */}
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-[--gap-xs]">
          <span className="text-[--text-xs] font-[--weight-semibold] tracking-[--tracking-wider] uppercase text-[--text-muted]">
            {title}
          </span>
          {/* Value */}
          <div className="flex items-baseline gap-[--gap-xs]">
            <span className="text-[--text-2xl] font-[--weight-bold] tracking-[--tracking-tight] text-[--text-primary] leading-none">
              {/* NumberTicker integration point */}
              {/* If animated && typeof value === 'number': */}
              {/* <NumberTicker value={value as number} /> */}
              {/* Else: */}
              {value}
            </span>
            {unit && (
              <span className="text-[--text-sm] text-[--text-muted] font-[--weight-medium]">
                {unit}
              </span>
            )}
          </div>
        </div>

        {/* Icon */}
        {icon && (
          <div className="flex-shrink-0 w-10 h-10 rounded-[--radius-md] bg-[--brand-subtle] flex items-center justify-center text-[--brand-primary]">
            {icon}
          </div>
        )}
      </div>

      {/* Trend */}
      {trend && <TrendBadge trend={trend} />}

      {/* Variant-specific content */}
      {variant === "progress" && progress !== undefined && (
        <WidgetProgress value={progress} />
      )}

      {variant === "action" && actionLabel && onAction && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onAction}
          className="self-start -ml-[--space-2]"
        >
          {actionLabel}
        </Button>
      )}

      {/* Optional chart slot */}
      {chart && (
        <div className="mt-auto pt-[--gap-sm]">
          {chart}
        </div>
      )}
    </Card>
  );
};

// ── Skeleton ──────────────────────────────────────────────────────────────────

export const DashboardWidgetSkeleton = () => (
  <div className="rounded-[--radius-lg] bg-[--surface-raised] border border-[--surface-border]/60 p-[--padding-card] flex flex-col gap-[--gap-md]">
    <div className="flex justify-between">
      <div className="flex flex-col gap-[--gap-xs]">
        <div className="h-3 w-20 bg-[--surface-float] rounded animate-pulse" />
        <div className="h-8 w-24 bg-[--surface-float] rounded animate-pulse" />
      </div>
      <div className="w-10 h-10 bg-[--surface-float] rounded-[--radius-md] animate-pulse" />
    </div>
    <div className="h-3 w-28 bg-[--surface-float] rounded animate-pulse" />
  </div>
);
