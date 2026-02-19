/**
 * components/ds/primitives/Modal.tsx
 *
 * STRATEGY:
 * - Built on Radix UI Dialog (same as shadcn) for accessibility.
 * - Token-mapped surfaces, shadows, and animation.
 * - Magic UI integration point: optional AnimatedBeam in overlay backdrop.
 * - Size variants enforce consistent content width constraints.
 * - Exports composable sub-components matching shadcn Dialog API
 *   so existing usage can be migrated with minimal import changes.
 *
 * ANIMATION:
 * - Overlay: fadeIn (--duration-normal)
 * - Content: scaleIn (--duration-normal) via Tailwind animation class
 *
 * MIGRATION:
 * Replace: import { Dialog, DialogContent... } from "@/components/ui/dialog"
 * With:    import { Modal, ModalContent... } from "@/components/ds/primitives/Modal"
 */

"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/ds-utils";

// ── Aliases for clean external API ───────────────────────────────────────────

export const Modal       = DialogPrimitive.Root;
export const ModalTrigger = DialogPrimitive.Trigger;
export const ModalPortal  = DialogPrimitive.Portal;
export const ModalClose   = DialogPrimitive.Close;

// ── Modal Overlay ─────────────────────────────────────────────────────────────

export const ModalOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50",
      "bg-black/70 backdrop-blur-[2px]",
      // Animate in/out
      "data-[state=open]:animate-[fadeIn_var(--duration-normal)_var(--ease-out)_both]",
      "data-[state=closed]:animate-[fadeIn_var(--duration-fast)_var(--ease-in)_reverse_both]",
      className
    )}
    {...props}
  />
));
ModalOverlay.displayName = "DSModalOverlay";

// ── Modal Content ─────────────────────────────────────────────────────────────

type ModalSize = "sm" | "md" | "lg" | "xl" | "full";

const sizeClasses: Record<ModalSize, string> = {
  sm:   "max-w-sm",
  md:   "max-w-lg",
  lg:   "max-w-2xl",
  xl:   "max-w-4xl",
  full: "max-w-[calc(100vw-2rem)] max-h-[calc(100vh-2rem)]",
};

export interface ModalContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  size?:        ModalSize;
  /** Hides the default close button */
  hideClose?:   boolean;
  /** Forces overlay to pass through (for nested, non-blocking use) */
  noOverlay?:   boolean;
}

export const ModalContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  ModalContentProps
>(
  (
    {
      className,
      size = "md",
      hideClose = false,
      noOverlay = false,
      children,
      ...props
    },
    ref
  ) => (
    <ModalPortal>
      {!noOverlay && <ModalOverlay />}
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          // Positioning
          "fixed left-[50%] top-[50%] z-50",
          "translate-x-[-50%] translate-y-[-50%]",
          "w-full",
          sizeClasses[size],
          // Surface
          "bg-[--surface-overlay]",
          "border border-[--surface-border]/60",
          "rounded-[--radius-xl]",
          "[box-shadow:--shadow-xl]",
          // Padding
          "p-[--padding-card]",
          // Animation
          "data-[state=open]:animate-[scaleIn_var(--duration-normal)_var(--ease-spring)_both]",
          "data-[state=closed]:animate-[scaleIn_var(--duration-fast)_var(--ease-in)_reverse_both]",
          // Overflow
          "overflow-y-auto max-h-[85vh]",
          className
        )}
        {...props}
      >
        {children}
        {!hideClose && (
          <DialogPrimitive.Close
            className={cn(
              "absolute right-[--space-4] top-[--space-4]",
              "inline-flex items-center justify-center",
              "w-8 h-8 rounded-[--radius-md]",
              "text-[--text-muted]",
              "hover:bg-[--surface-interactive] hover:text-[--text-primary]",
              "transition-[background-color,color] duration-[--duration-fast]",
              "focus-visible:outline-none focus-visible:[box-shadow:--shadow-focus]",
            )}
            aria-label="Close modal"
          >
            <X size={16} aria-hidden="true" />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </ModalPortal>
  )
);
ModalContent.displayName = "DSModalContent";

// ── Modal Header ──────────────────────────────────────────────────────────────

export const ModalHeader = ({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("flex flex-col gap-[--gap-xs] mb-[--gap-lg]", className)}
    {...props}
  >
    {children}
  </div>
);
ModalHeader.displayName = "DSModalHeader";

// ── Modal Title ───────────────────────────────────────────────────────────────

export const ModalTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "text-[--text-xl] font-[--weight-semibold]",
      "tracking-[--tracking-tight] text-[--text-primary]",
      className
    )}
    {...props}
  />
));
ModalTitle.displayName = "DSModalTitle";

// ── Modal Description ─────────────────────────────────────────────────────────

export const ModalDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn(
      "text-sm text-[--text-muted] leading-[--leading-normal]",
      className
    )}
    {...props}
  />
));
ModalDescription.displayName = "DSModalDescription";

// ── Modal Footer ──────────────────────────────────────────────────────────────

export const ModalFooter = ({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex items-center justify-end gap-[--gap-md]",
      "mt-[--gap-xl] pt-[--gap-md]",
      "border-t border-[--surface-border]/60",
      className
    )}
    {...props}
  >
    {children}
  </div>
);
ModalFooter.displayName = "DSModalFooter";
