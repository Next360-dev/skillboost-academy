/**
 * components/ds/primitives/Textarea.tsx
 */

"use client";

import * as React from "react";
import { cn } from "@/lib/ds-utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Error state */
  error?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, disabled, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[100px] w-full rounded-[--radius-md] border border-[--surface-border] bg-[--surface-raised] px-4 py-3 text-base text-[--text-primary] ring-offset-background placeholder:text-[--text-muted]",
          "transition-all duration-[--duration-fast] ease-[--ease-out]",
          "focus-visible:outline-none focus-visible:[box-shadow:--shadow-focus] focus-visible:border-[--brand-primary]/20",
          "disabled:cursor-not-allowed disabled:opacity-40",
          error && "border-[--color-error] focus-visible:[box-shadow:0_0_0_2px_var(--surface-base),0_0_0_4px_var(--color-error)]",
          className
        )}
        ref={ref}
        disabled={disabled}
        {...props}
      />
    );
  }
);

Textarea.displayName = "DSTextarea";
