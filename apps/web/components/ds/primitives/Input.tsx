/**
 * components/ds/primitives/Input.tsx
 */

"use client";

import * as React from "react";
import { cn } from "@/lib/ds-utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Optional icon to display on the left */
  leftIcon?: React.ReactNode;
  /** Optional icon to display on the right */
  rightIcon?: React.ReactNode;
  /** Error state */
  error?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, leftIcon, rightIcon, error, disabled, ...props }, ref) => {
    return (
      <div className="relative w-full group">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[--text-muted] transition-colors group-focus-within:text-[--brand-primary]">
            {leftIcon}
          </div>
        )}
        <input
          type={type}
          className={cn(
            "flex h-10 w-full rounded-[--radius-md] border border-[--surface-border] bg-[--surface-raised] px-4 py-2 text-base text-[--text-primary] ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[--text-muted]",
            "transition-all duration-[--duration-fast] ease-[--ease-out]",
            "focus-visible:outline-none focus-visible:[box-shadow:--shadow-focus] focus-visible:border-[--brand-primary]/20",
            "disabled:cursor-not-allowed disabled:opacity-40",
            leftIcon && "pl-10",
            rightIcon && "pr-10",
            error && "border-[--color-error] focus-visible:[box-shadow:0_0_0_2px_var(--surface-base),0_0_0_4px_var(--color-error)]",
            className
          )}
          ref={ref}
          disabled={disabled}
          {...props}
        />
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[--text-muted]">
            {rightIcon}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = "DSInput";
