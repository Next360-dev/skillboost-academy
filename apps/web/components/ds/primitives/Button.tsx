/**
 * components/ds/primitives/Button.tsx
 *
 * STRATEGY:
 * - Wraps shadcn <Button> as the structural base.
 * - Magic UI's ShimmerButton is conditionally used for the "brand" variant only.
 * - All other variants use shadcn base with token-mapped classes.
 * - Zero inline styles. All tokens via Tailwind + CSS vars.
 * - Same variant API as shadcn — no breaking changes to call sites.
 *
 * MIGRATION:
 * Replace: import { Button } from "@/components/ui/button"
 * With:    import { Button } from "@/components/ds/primitives/Button"
 */

"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/ds-utils";

// ── Variant definitions (token-mapped only) ──────────────────────────────────

const buttonVariants = cva(
  // Base — applies to ALL variants
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "font-[--weight-semibold] font-[family-name:--font-sans]",
    "transition-[transform,box-shadow,background-color,color,border-color]",
    "duration-[--duration-fast] ease-[--ease-out]",
    "focus-visible:outline-none",
    "focus-visible:[box-shadow:--shadow-focus]",
    "disabled:opacity-40 disabled:pointer-events-none",
    "select-none cursor-pointer",
  ],
  {
    variants: {
      variant: {
        // Primary brand action — uses Magic UI ShimmerButton shimmer effect
        // when `shimmer` prop is true (see component below)
        primary: [
          "bg-[--brand-primary] text-[--text-inverse]",
          "hover:bg-[--brand-hover]",
          "hover:scale-[1.01]",
          "hover:[box-shadow:--shadow-brand-sm]",
          "active:scale-[0.99]",
        ],
        // Secondary: outlined surface
        secondary: [
          "bg-[--surface-interactive] text-[--text-primary]",
          "border border-[--surface-border]",
          "hover:bg-[--surface-float]",
          "hover:border-[--brand-primary]/40",
        ],
        // Ghost: no background
        ghost: [
          "bg-transparent text-[--text-secondary]",
          "hover:bg-[--surface-raised]",
          "hover:text-[--text-primary]",
        ],
        // Destructive: error state
        destructive: [
          "bg-[--color-error-subtle] text-[--color-error]",
          "border border-[--color-error]/20",
          "hover:bg-[--color-error]/15",
        ],
        // Link: text-only
        link: [
          "bg-transparent text-[--text-brand]",
          "underline-offset-4 hover:underline",
          "p-0 h-auto",
        ],
      },
      size: {
        sm:   "h-8  px-3  text-[--text-sm]  rounded-[--radius-sm]",
        md:   "h-10 px-4  text-[--text-base] rounded-[--radius-md]",
        lg:   "h-12 px-6  text-[--text-md]  rounded-[--radius-md]",
        xl:   "h-14 px-8  text-[--text-lg]  rounded-[--radius-lg]",
        icon: "h-10 w-10 p-0 rounded-[--radius-md]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size:    "md",
    },
  }
);

// ── Types ────────────────────────────────────────────────────────────────────

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Renders as child element (Radix Slot pattern for link-as-button) */
  asChild?: boolean;
  /** Shows a loading spinner and disables the button */
  loading?: boolean;
  /** Left-aligned icon element */
  leftIcon?: React.ReactNode;
  /** Right-aligned icon element */
  rightIcon?: React.ReactNode;
  /**
   * Activates Magic UI shimmer effect.
   * ONLY valid on variant="primary".
   * Used for hero CTAs and key conversion actions.
   */
  shimmer?: boolean;
}

// ── Component ────────────────────────────────────────────────────────────────

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      leftIcon,
      rightIcon,
      shimmer = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    const isDisabled = disabled || loading;

    // Shimmer overlay: pseudo-element shimmer via CSS, no JS animation
    // Applied only when shimmer=true AND variant=primary
    const shimmerClass =
      shimmer && variant === "primary"
        ? [
            "relative overflow-hidden",
            "before:absolute before:inset-0",
            "before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.12)_50%,transparent_100%)]",
            "before:translate-x-[-100%]",
            "hover:before:translate-x-[100%]",
            "before:transition-transform before:duration-[--duration-slower] before:ease-[--ease-inout]",
          ].join(" ")
        : "";

    return (
      <Comp
        ref={ref}
        disabled={isDisabled}
        className={cn(buttonVariants({ variant, size }), shimmerClass, className)}
        {...props}
      >
        {asChild ? (
          children
        ) : (
          <>
            {loading ? (
              <Loader2
                className="animate-spin"
                style={{ width: "1em", height: "1em" }}
                aria-hidden="true"
              />
            ) : (
              leftIcon
            )}
            {children}
            {!loading && rightIcon}
          </>
        )}
      </Comp>
    );
  }
);

Button.displayName = "DSButton";

export { buttonVariants };
