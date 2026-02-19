/**
 * tailwind.config.ts
 *
 * STRATEGY:
 * - Maps CSS token variables into Tailwind's design system.
 * - Allows using token values as Tailwind classes without inline vars.
 * - Only extends — never overrides Tailwind defaults globally.
 * - All color keys map to CSS variables so single-source-of-truth is maintained.
 *
 * Usage:
 *   text-primary   → color: var(--text-primary)
 *   bg-surface     → background: var(--surface-raised)  [etc]
 *   shadow-brand   → box-shadow: var(--shadow-brand-sm)
 */

import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {

      // ── Font Families ───────────────────────────────────────────────────────
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
        mono: ["var(--font-mono)", ...fontFamily.mono],
      },

      // ── Colors → Token Variables ─────────────────────────────────────────────
      // Allows: text-primary, bg-brand-primary, border-surface-border, etc.
      colors: {
        // Text
        primary:   "var(--text-primary)",
        secondary: "var(--text-secondary)",
        muted:     "var(--text-muted)",
        disabled:  "var(--text-disabled)",
        brand:     "var(--text-brand)",
        inverse:   "var(--text-inverse)",

        // Surface
        surface: {
          base:        "var(--surface-base)",
          raised:      "var(--surface-raised)",
          overlay:     "var(--surface-overlay)",
          float:       "var(--surface-float)",
          interactive: "var(--surface-interactive)",
          border:      "var(--surface-border)",
        },

        // Brand
        "brand-primary": "var(--brand-primary)",
        "brand-hover":   "var(--brand-hover)",
        "brand-muted":   "var(--brand-muted)",
        "brand-subtle":  "var(--brand-subtle)",
        "brand-glow":    "var(--brand-glow)",

        // States
        success: "var(--color-success)",
        warning: "var(--color-warning)",
        error:   "var(--color-error)",
        info:    "var(--color-info)",
      },

      // ── Spacing → Token Variables ─────────────────────────────────────────────
      spacing: {
        "0":  "var(--space-0)",
        "1":  "var(--space-1)",
        "2":  "var(--space-2)",
        "3":  "var(--space-3)",
        "4":  "var(--space-4)",
        "5":  "var(--space-5)",
        "6":  "var(--space-6)",
        "8":  "var(--space-8)",
        "10": "var(--space-10)",
        "12": "var(--space-12)",
        "16": "var(--space-16)",
        "20": "var(--space-20)",
        "24": "var(--space-24)",
        "32": "var(--space-32)",
      },

      // ── Border Radius → Token Variables ──────────────────────────────────────
      borderRadius: {
        none:  "var(--radius-none)",
        sm:    "var(--radius-sm)",
        md:    "var(--radius-md)",
        lg:    "var(--radius-lg)",
        xl:    "var(--radius-xl)",
        "2xl": "var(--radius-2xl)",
        full:  "var(--radius-full)",
      },

      // ── Font Size → Token Variables ───────────────────────────────────────────
      fontSize: {
        xs:    ["var(--text-xs)",   { lineHeight: "var(--leading-normal)" }],
        sm:    ["var(--text-sm)",   { lineHeight: "var(--leading-normal)" }],
        base:  ["var(--text-base)", { lineHeight: "var(--leading-normal)" }],
        md:    ["var(--text-md)",   { lineHeight: "var(--leading-snug)"   }],
        lg:    ["var(--text-lg)",   { lineHeight: "var(--leading-snug)"   }],
        xl:    ["var(--text-xl)",   { lineHeight: "var(--leading-tight)"  }],
        "2xl": ["var(--text-2xl)",  { lineHeight: "var(--leading-tight)"  }],
        "3xl": ["var(--text-3xl)",  { lineHeight: "var(--leading-tight)"  }],
        "4xl": ["var(--text-4xl)",  { lineHeight: "var(--leading-tight)"  }],
      },

      // ── Font Weight → Token Variables ─────────────────────────────────────────
      fontWeight: {
        regular:  "var(--weight-regular)",
        medium:   "var(--weight-medium)",
        semibold: "var(--weight-semibold)",
        bold:     "var(--weight-bold)",
      },

      // ── Box Shadow → Token Variables ──────────────────────────────────────────
      boxShadow: {
        sm:       "var(--shadow-sm)",
        md:       "var(--shadow-md)",
        lg:       "var(--shadow-lg)",
        xl:       "var(--shadow-xl)",
        "brand":  "var(--shadow-brand-sm)",
        "brand-md":"var(--shadow-brand-md)",
        "focus":  "var(--shadow-focus)",
      },

      // ── Transition Duration → Token Variables ─────────────────────────────────
      transitionDuration: {
        instant: "var(--duration-instant)",
        fast:    "var(--duration-fast)",
        normal:  "var(--duration-normal)",
        slow:    "var(--duration-slow)",
        slower:  "var(--duration-slower)",
      },

      // ── Transition Timing → Token Variables ───────────────────────────────────
      transitionTimingFunction: {
        "ease-out":    "var(--ease-out)",
        "ease-in":     "var(--ease-in)",
        "ease-inout":  "var(--ease-inout)",
        "ease-spring": "var(--ease-spring)",
      },

      // ── Keyframes ─────────────────────────────────────────────────────────────
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to:   { opacity: "1", transform: "translateY(0)"    },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(24px)" },
          to:   { opacity: "1", transform: "translateX(0)"    },
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.95)" },
          to:   { opacity: "1", transform: "scale(1)"    },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition:  "200% 0" },
        },
        progressFill: {
          from: { width: "0%" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 12px rgba(46, 201, 122, 0.15)" },
          "50%":      { boxShadow: "0 0 24px rgba(46, 201, 122, 0.30)" },
        },
      },

      // ── Animation ─────────────────────────────────────────────────────────────
      animation: {
        "fade-in":      "fadeIn var(--duration-normal) var(--ease-out) both",
        "fade-up":      "fadeUp var(--duration-normal) var(--ease-out) both",
        "slide-in":     "slideInRight var(--duration-normal) var(--ease-out) both",
        "scale-in":     "scaleIn var(--duration-normal) var(--ease-spring) both",
        "shimmer":      "shimmer 1.5s ease-in-out infinite",
        "pulse-glow":   "pulseGlow 2s ease-in-out infinite",
      },

    },
  },
  plugins: [],
};

export default config;
