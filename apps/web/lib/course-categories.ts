/**
 * course-categories.ts
 * Central registry for all LMS course categories.
 * Add a new category here — zero additional CSS required.
 * The hue drives the entire color scheme via HSL generation.
 */

export const CATEGORY_TOKENS = {
  development: { hue: "142", label: "Development",  icon: "Code2"       },
  design:      { hue: "217", label: "Design",       icon: "Palette"     },
  marketing:   { hue: "38",  label: "Marketing",    icon: "TrendingUp"  },
  business:    { hue: "280", label: "Business",     icon: "Briefcase"   },
  data:        { hue: "199", label: "Data & AI",    icon: "BrainCircuit"},
  devops:      { hue: "25",  label: "DevOps",       icon: "Server"      },
  security:    { hue: "0",   label: "Security",     icon: "ShieldCheck" },
  product:     { hue: "160", label: "Product",      icon: "Layers"      },
} as const;

export type CategoryKey = keyof typeof CATEGORY_TOKENS;
export type CategoryMeta = (typeof CATEGORY_TOKENS)[CategoryKey];

/** Returns metadata for a category key. Falls back gracefully. */
export function getCategoryMeta(key: string): CategoryMeta {
  return (
    CATEGORY_TOKENS[key as CategoryKey] ?? {
      hue: "0",
      label: key,
      icon: "BookOpen",
    }
  );
}

/** All category keys as array — useful for filters/grids. */
export const CATEGORY_KEYS = Object.keys(CATEGORY_TOKENS) as CategoryKey[];
