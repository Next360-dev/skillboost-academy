/**
 * components/ds/primitives/Checkbox.tsx
 * 
 * STRATEGY:
 * - Wraps Radix UI Checkbox primitive.
 * - Uses token-mapped styling for premium feel.
 */

"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { cn } from "@/lib/ds-utils";

export interface CheckboxProps
  extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {}

export const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(
      "peer h-5 w-5 shrink-0 rounded-[--radius-sm] border border-[--surface-border] bg-[--surface-raised]",
      "transition-all duration-[--duration-fast] ease-[--ease-out]",
      "focus-visible:outline-none focus-visible:[box-shadow:--shadow-focus]",
      "disabled:cursor-not-allowed disabled:opacity-40",
      "data-[state=checked]:bg-[--brand-primary] data-[state=checked]:text-[--text-inverse] data-[state=checked]:border-[--brand-primary]",
      className
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator
      className={cn("flex items-center justify-center text-current")}
    >
      <Check className="h-3.5 w-3.5 stroke-3" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
));

Checkbox.displayName = "DSCheckbox";
