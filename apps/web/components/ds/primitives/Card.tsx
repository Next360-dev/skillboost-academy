/**
 * components/ds/primitives/Card.tsx
 *
 * STRATEGY:
 * - Extends shadcn Card with surface layering system.
 * - Adds "glass" variant for marketing pages (enforced via layer prop).
 * - Interactive variant adds hover state for clickable cards.
 * - Sub-components (Header, Body, Footer) enforce padding scale.
 * - Magic UI's BorderBeam is integrated as an optional prop — never on
 *   by default, only for featured/highlighted cards.
 *
 * RULE: "glass" variant must ONLY be used in (marketing) routes.
 * Lint guard: see eslint-ds-glass.js
 */

import * as React from "react";
import { cn } from "@/lib/ds-utils";

// ── Card Variants ─────────────────────────────────────────────────────────────

type CardVariant = "default" | "raised" | "interactive" | "glass" | "brand";
type CardLayer   = "base" | "overlay" | "float";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?:     CardVariant;
  /** Surface layer context — determines background depth */
  layer?:       CardLayer;
  /** Removes internal padding — use when composing sub-components */
  noPadding?:   boolean;
  /**
   * Activates Magic UI BorderBeam (animated border shimmer).
   * Reserved for: featured courses, pricing cards, highlighted widgets.
   * Never use for standard list cards.
   */
  borderBeam?:  boolean;
  asChild?:     boolean;
}

const layerBackground: Record<CardLayer, string> = {
  base:    "bg-[--surface-raised]",
  overlay: "bg-[--surface-overlay]",
  float:   "bg-[--surface-float]",
};

const variantClasses: Record<CardVariant, string> = {
  default: [
    "border border-[--surface-border]/60",
    "rounded-[--radius-lg]",
    "[box-shadow:--shadow-sm]",
  ].join(" "),

  raised: [
    "border border-[--surface-border]/60",
    "rounded-[--radius-lg]",
    "[box-shadow:--shadow-md]",
  ].join(" "),

  interactive: [
    "border border-[--surface-border]/60",
    "rounded-[--radius-lg]",
    "[box-shadow:--shadow-sm]",
    "cursor-pointer",
    "transition-[transform,box-shadow,border-color]",
    "duration-[--duration-normal] ease-[--ease-out]",
    "hover:-translate-y-[2px]",
    "hover:[box-shadow:--shadow-md]",
    "hover:border-[--brand-primary]/20",
    "focus-visible:outline-none",
    "focus-visible:[box-shadow:--shadow-focus]",
  ].join(" "),

  glass: [
    // MARKETING ONLY — enforced by eslint rule
    "border border-white/[0.06]",
    "rounded-[--radius-xl]",
    "backdrop-blur-[12px] saturate-[180%]",
    "[background:rgba(17,17,17,0.55)]",
    "[box-shadow:--shadow-lg]",
  ].join(" "),

  brand: [
    "border border-[--brand-primary]/20",
    "rounded-[--radius-lg]",
    "[background:--brand-subtle]",
    "[box-shadow:--shadow-brand-sm]",
  ].join(" "),
};

// ── Card Root ─────────────────────────────────────────────────────────────────

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = "default",
      layer   = "base",
      noPadding = false,
      borderBeam = false,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative",
          variant !== "glass" ? layerBackground[layer] : "",
          variantClasses[variant],
          !noPadding && "p-[--padding-card]",
          className
        )}
        {...props}
      >
        {/* BorderBeam integration point */}
        {/* When Magic UI BorderBeam is installed: */}
        {/* borderBeam && <BorderBeam size={80} duration={8} borderWidth={1.5} colorFrom="var(--brand-primary)" colorTo="transparent" /> */}
        {children}
      </div>
    );
  }
);
Card.displayName = "DSCard";

// ── Card Header ───────────────────────────────────────────────────────────────

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Adds a bottom border separator */
  divided?: boolean;
}

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, divided = false, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex flex-col gap-[--gap-xs] pb-[--gap-md]",
        divided && "border-b border-[--surface-border]/60 mb-[--gap-md]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);
CardHeader.displayName = "DSCardHeader";

// ── Card Title ────────────────────────────────────────────────────────────────

export const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, children, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-[--text-md] font-[--weight-semibold]",
      "tracking-[--tracking-tight] text-[--text-primary]",
      "leading-[--leading-snug]",
      className
    )}
    {...props}
  >
    {children}
  </h3>
));
CardTitle.displayName = "DSCardTitle";

// ── Card Description ──────────────────────────────────────────────────────────

export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => (
  <p
    ref={ref}
    className={cn(
      "text-sm text-[--text-muted]",
      "leading-[--leading-normal]",
      className
    )}
    {...props}
  >
    {children}
  </p>
));
CardDescription.displayName = "DSCardDescription";

// ── Card Body ────────────────────────────────────────────────────────────────

export const CardBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex-1", className)}
      {...props}
    >
      {children}
    </div>
  )
);
CardBody.displayName = "DSCardBody";

// ── Card Footer ───────────────────────────────────────────────────────────────

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  divided?: boolean;
}

export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, divided = false, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex items-center pt-[--gap-md]",
        divided && "border-t border-[--surface-border]/60 mt-[--gap-md]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);
CardFooter.displayName = "DSCardFooter";
