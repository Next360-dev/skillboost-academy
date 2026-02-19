/**
 * components/ds/motion/
 *
 * Animation primitives — reactbits.dev patterns, CSS-first.
 * All transitions use design token durations and easings.
 * All components respect prefers-reduced-motion via globals.css override.
 *
 * Exports:
 * - FadeIn         — single element fade (+ optional translate)
 * - StaggerGroup   — wraps children with staggered delays
 * - SlideIn        — directional slide entrance
 * - ScaleIn        — scale entrance (modals, cards)
 * - CountUp        — animated number (marketing stats)
 * - Skeleton        — loading placeholder shimmer
 */

"use client";

import * as React from "react";
import { cn } from "@/lib/ds-utils";

// ── FadeIn ────────────────────────────────────────────────────────────────────

interface FadeInProps {
  /** Delay in ms before animation starts */
  delay?:     number;
  /** Direction of translate. "none" = pure fade */
  from?:      "none" | "up" | "down" | "left" | "right";
  /** Duration key from token scale */
  duration?:  "fast" | "normal" | "slow" | "slower";
  className?: string;
  children:   React.ReactNode;
  /** Trigger on scroll instead of mount */
  onScroll?:  boolean;
}

const translateMap = {
  none:  "",
  up:    "translate-y-3",
  down:  "-translate-y-3",
  left:  "translate-x-3",
  right: "-translate-x-3",
};

const durationMap = {
  fast:   "--duration-fast",
  normal: "--duration-normal",
  slow:   "--duration-slow",
  slower: "--duration-slower",
};

export const FadeIn = ({
  delay    = 0,
  from     = "up",
  duration = "normal",
  className,
  children,
}: FadeInProps) => {
  return (
    <div
      className={cn(
        "animate-[fadeUp_var(--anim-duration,0.4s)_var(--ease-out)_both]",
        className
      )}
      style={
        {
          "--anim-duration": `var(${durationMap[duration]})`,
          animationDelay: `${delay}ms`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
};

// ── StaggerGroup ──────────────────────────────────────────────────────────────
// Wraps children with staggered animation delays.
// Each direct child gets an incrementally higher delay.

interface StaggerGroupProps {
  /** Base delay before first child animates */
  baseDelay?: number;
  /** Ms between each child's animation start */
  stagger?:   number;
  className?: string;
  children:   React.ReactNode;
}

export const StaggerGroup = ({
  baseDelay = 0,
  stagger   = 80,
  className,
  children,
}: StaggerGroupProps) => {
  const items = React.Children.toArray(children);
  return (
    <div className={className}>
      {items.map((child, i) => (
        <FadeIn key={i} delay={baseDelay + i * stagger}>
          {child}
        </FadeIn>
      ))}
    </div>
  );
};

// ── SlideIn ───────────────────────────────────────────────────────────────────
// Used for: sidebar panels, notification drawers, toast messages

type SlideDirection = "left" | "right" | "up" | "down";

const slideKeyframes: Record<SlideDirection, string> = {
  left:  "slideInRight",  // comes from right
  right: "slideInRight",  // comes from left (override below)
  up:    "fadeUp",
  down:  "fadeUp",        // inverse handled by scale
};

interface SlideInProps {
  from?:      SlideDirection;
  delay?:     number;
  className?: string;
  children:   React.ReactNode;
}

export const SlideIn = ({
  from    = "right",
  delay   = 0,
  className,
  children,
}: SlideInProps) => (
  <div
    className={cn(
      "animate-[slideInRight_var(--duration-normal)_var(--ease-out)_both]",
      className
    )}
    style={{ animationDelay: `${delay}ms` }}
  >
    {children}
  </div>
);

// ── ScaleIn ───────────────────────────────────────────────────────────────────
// Used for: modals, dropdowns, tooltips, popovers

interface ScaleInProps {
  delay?:     number;
  className?: string;
  children:   React.ReactNode;
}

export const ScaleIn = ({ delay = 0, className, children }: ScaleInProps) => (
  <div
    className={cn(
      "animate-[scaleIn_var(--duration-normal)_var(--ease-spring)_both]",
      className
    )}
    style={{ animationDelay: `${delay}ms` }}
  >
    {children}
  </div>
);

// ── CountUp ───────────────────────────────────────────────────────────────────
// Marketing-only: animated number counter on scroll into view.
// Integrates with Magic UI NumberTicker or runs pure CSS/JS fallback.

interface CountUpProps {
  value:      number;
  prefix?:    string;
  suffix?:    string;
  duration?:  number; // ms
  className?: string;
}

export const CountUp = ({
  value,
  prefix = "",
  suffix = "",
  duration = 1500,
  className,
}: CountUpProps) => {
  const [displayed, setDisplayed] = React.useState(0);
  const [started,   setStarted]   = React.useState(false);
  const ref = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  React.useEffect(() => {
    if (!started) return;
    const steps    = 60;
    const interval = duration / steps;
    const step     = value / steps;
    let current    = 0;
    let frame      = 0;

    const timer = setInterval(() => {
      frame++;
      // Ease out: slow down near the end
      const eased = value * (1 - Math.pow(1 - frame / steps, 3));
      setDisplayed(Math.round(Math.min(eased, value)));
      if (frame >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, [started, value, duration]);

  return (
    <span
      ref={ref}
      className={cn(
        "text-[--text-4xl] font-[--weight-bold] tracking-[--tracking-tight] text-[--text-primary]",
        className
      )}
      aria-label={`${prefix}${value}${suffix}`}
    >
      {prefix}{displayed.toLocaleString()}{suffix}
    </span>
  );
};

// ── Skeleton ──────────────────────────────────────────────────────────────────
// Reusable shimmer skeleton — consistent across all loading states.

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Shape variant */
  shape?: "rect" | "circle" | "text";
}

export const Skeleton = ({
  className,
  shape = "rect",
  style,
  ...props
}: SkeletonProps) => (
  <div
    className={cn(
      "bg-[--surface-float]",
      "animate-[shimmer_1.5s_ease-in-out_infinite]",
      "[background-size:200%_100%]",
      "[background-image:linear-gradient(90deg,var(--surface-float)_0%,var(--surface-interactive)_50%,var(--surface-float)_100%)]",
      shape === "circle" ? "rounded-full" : "",
      shape === "text"   ? "rounded-[--radius-sm] h-4" : "rounded-[--radius-md]",
      className
    )}
    style={style}
    aria-hidden="true"
    {...props}
  />
);
