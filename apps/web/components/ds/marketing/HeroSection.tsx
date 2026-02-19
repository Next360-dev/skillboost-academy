/**
 * components/ds/marketing/HeroSection.tsx
 *
 * STRATEGY:
 * - Marketing layer ONLY — never imported in (dashboard) routes.
 * - Uses Magic UI's AnimatedGridPattern as the background layer.
 * - Uses reactbits.dev FadeIn + StaggerGroup for text reveal animations.
 * - Glassmorphism allowed here — NOT on the entire layout, only specific
 *   decorative elements (stat chips, trust badges).
 * - Zero animation on core semantic content if prefers-reduced-motion.
 * - No hardcoded color values — all via tokens.
 * - TypeScript-strict: no `any`, no loose props.
 *
 * ANIMATION SEQUENCE (200ms stagger):
 * 1. Badge/eyebrow label
 * 2. Headline
 * 3. Subheadline
 * 4. CTA buttons
 * 5. Trust/stat row
 */

"use client";

import * as React from "react";
import { Button } from "@/components/ds/primitives/Button";
import { CountUp } from "@/components/ds/motion/animations";
import { cn } from "@/lib/ds-utils";

// ── Types ─────────────────────────────────────────────────────────────────────

interface HeroAction {
  label:    string;
  href?:    string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  shimmer?: boolean;
}

interface HeroStat {
  value:  number;
  label:  string;
  prefix?: string;
  suffix?: string;
}

export interface HeroSectionProps {
  /** Small label above the headline — e.g. "New in 2025" */
  eyebrow?:    string;
  headline:    string;
  /** Emphasized part of headline wrapped in brand color */
  accentText?: string;
  subheadline: string;
  actions?:    HeroAction[];
  stats?:      HeroStat[];
  /** Passed directly to the section element */
  className?:  string;
  children?:   React.ReactNode;
}

// ── Animated wrapper (CSS-only, respects prefers-reduced-motion) ───────────────

const Reveal = ({
  delay = 0,
  children,
  className,
}: {
  delay?:    number;
  children:  React.ReactNode;
  className?: string;
}) => (
  <div
    className={cn("animate-[fadeUp_0.6s_var(--ease-out)_both]", className)}
    style={{ animationDelay: `${delay}ms` }}
  >
    {children}
  </div>
);

// ── Eyebrow Badge ─────────────────────────────────────────────────────────────

const EyebrowBadge = ({ label }: { label: string }) => (
  <div className="inline-flex items-center gap-[--gap-xs] px-[--space-3] py-[--space-2] rounded-[--radius-full] bg-[--brand-subtle] border border-[--brand-primary]/20">
    <span className="w-1.5 h-1.5 rounded-full bg-[--brand-primary] animate-pulse" aria-hidden />
    <span className="text-[--text-xs] font-[--weight-semibold] tracking-[--tracking-wider] uppercase text-[--brand-primary]">
      {label}
    </span>
  </div>
);

// ── Stat Chip ─────────────────────────────────────────────────────────────────

const StatChip = ({ value, label, prefix, suffix }: HeroStat) => (
  <div className="flex flex-col items-center gap-[--space-1] px-[--space-6] py-[--space-3] rounded-[--radius-lg] bg-[rgba(17,17,17,0.55)] backdrop-blur-[12px] border border-white/[0.06]">
    <CountUp 
      className="text-inherit" 
      prefix={prefix} 
      suffix={suffix} 
      value={value} 
    />
    <span className="text-[--text-xs] text-[--text-muted] font-[--weight-medium]">
      {label}
    </span>
  </div>
);

// ── Hero Section ──────────────────────────────────────────────────────────────

export const HeroSection = ({
  eyebrow,
  headline,
  accentText,
  subheadline,
  actions = [],
  stats   = [],
  className,
  children,
}: HeroSectionProps) => {
  // Split headline at accentText for inline brand coloring
  const headlineParts = React.useMemo(() => {
    if (!accentText || !headline.includes(accentText)) {
      return { before: headline, accent: null, after: "" };
    }
    const idx = headline.indexOf(accentText);
    return {
      before: headline.slice(0, idx),
      accent: accentText,
      after:  headline.slice(idx + accentText.length),
    };
  }, [headline, accentText]);

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden",
        "flex flex-col items-center text-center",
        "px-[--padding-page] py-[--padding-section]",
        className
      )}
    >
      {/* Background grid — Magic UI AnimatedGridPattern integration point */}
      {/* <AnimatedGridPattern className="absolute inset-0 opacity-[0.04] -z-10" /> */}
      {/* Fallback: subtle dot pattern via CSS */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle, var(--brand-primary) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      {/* Radial glow behind content */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full -z-10 opacity-[0.07]"
        style={{
          background: `radial-gradient(circle, var(--brand-primary), transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Content stack */}
      <div className="flex flex-col items-center gap-[--gap-lg] max-w-4xl w-full">

        {/* Eyebrow */}
        {eyebrow && (
          <Reveal delay={0}>
            <EyebrowBadge label={eyebrow} />
          </Reveal>
        )}

        {/* Headline */}
        <Reveal delay={100}>
          <h1 className="text-[--text-4xl] font-[--weight-bold] tracking-[--tracking-tight] text-[--text-primary] leading-[--leading-tight]">
            {headlineParts.before}
            {headlineParts.accent && (
              <span className="text-[--brand-primary]">
                {headlineParts.accent}
              </span>
            )}
            {headlineParts.after}
          </h1>
        </Reveal>

        {/* Subheadline */}
        <Reveal delay={200}>
          <p className="text-[--text-lg] text-[--text-secondary] leading-[--leading-relaxed] max-w-2xl">
            {subheadline}
          </p>
        </Reveal>

        {/* Actions */}
        {actions.length > 0 && (
          <Reveal delay={300}>
            <div className="flex flex-wrap items-center justify-center gap-[--gap-md]">
              {actions.map((action, i) => (
                <Button
                  key={i}
                  variant={action.variant ?? (i === 0 ? "primary" : "secondary")}
                  size="lg"
                  shimmer={action.shimmer ?? i === 0}
                  onClick={action.onClick}
                  asChild={Boolean(action.href)}
                >
                  {action.href ? (
                    <a href={action.href}>{action.label}</a>
                  ) : (
                    action.label
                  )}
                </Button>
              ))}
            </div>
          </Reveal>
        )}

        {/* Stats */}
        {stats.length > 0 && (
          <Reveal delay={400}>
            <div className="flex flex-wrap items-center justify-center gap-[--gap-md] pt-[--gap-md]">
              {stats.map((stat, i) => (
                <StatChip key={i} {...stat} />
              ))}
            </div>
          </Reveal>
        )}

        {/* Custom content slot */}
        {children && (
          <Reveal delay={500} className="w-full">
            {children}
          </Reveal>
        )}

      </div>
    </section>
  );
};
