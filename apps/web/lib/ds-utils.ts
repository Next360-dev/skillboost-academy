/**
 * ds-utils.ts
 * Design System utility functions.
 * Single import point for component authors.
 */

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Standard className merger — always use this, never clsx/twMerge directly. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Resolves a CSS token value to a CSS var() string.
 * Use ONLY for dynamic inline styles where a static class is impossible.
 *
 * @example
 * style={{ color: token('--brand-primary') }}
 */
export function token(name: string): string {
  return `var(${name})`;
}

/**
 * Returns inline style for dynamic hue-based category theming.
 * Do NOT use for static categories — use CategoryBadge instead.
 */
export function categoryStyle(hue: string) {
  return {
    background: `hsl(${hue} 70% 45% / 0.12)`,
    color:      `hsl(${hue} 70% 65%)`,
    border:     `1px solid hsl(${hue} 70% 45% / 0.20)`,
  } as React.CSSProperties;
}

/** Clamps a number between min and max. Used for progress values. */
export function clamp(value: number, min = 0, max = 100): number {
  return Math.min(Math.max(value, min), max);
}

/** Formats duration in minutes to readable string. */
export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}
