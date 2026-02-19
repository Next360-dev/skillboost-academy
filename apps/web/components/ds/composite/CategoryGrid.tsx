/**
 * components/ds/composite/CategoryGrid.tsx
 *
 * STRATEGY:
 * - Renders the full category filter/browse grid.
 * - Category colors auto-derived from CATEGORY_TOKENS — no custom CSS.
 * - Selection state managed externally (controlled component).
 * - Magic UI integration: animated border on selected card using
 *   the same borderBeam approach as Card primitive.
 * - Responsive grid is token-aware (gap uses spacing scale).
 * - Two display modes:
 *   "filter" — compact horizontal chip list (dashboard/catalog filter bar)
 *   "grid"   — full card grid with icon + course count (marketing browse page)
 */

"use client";

import * as React from "react";
import * as LucideIcons from "lucide-react";
import { cn, categoryStyle } from "@/lib/ds-utils";
import { CATEGORY_TOKENS, CATEGORY_KEYS, type CategoryKey } from "@/lib/course-categories";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface CategoryGridProps {
  mode?:         "filter" | "grid";
  selected?:     CategoryKey | CategoryKey[] | null;
  /** If true, multiple categories can be selected */
  multiSelect?:  boolean;
  /** Course count per category for display in "grid" mode */
  counts?:       Partial<Record<CategoryKey, number>>;
  onSelect?:     (keys: CategoryKey[]) => void;
  /** Subset of categories to show — defaults to all */
  categories?:   CategoryKey[];
  className?:    string;
}

// ── Icon resolver ─────────────────────────────────────────────────────────────
// Resolves icon name string → Lucide component at runtime

const resolveIcon = (name: string): React.ElementType => {
  const icon = (LucideIcons as Record<string, unknown>)[name];
  if (typeof icon === "function" || (typeof icon === "object" && icon !== null)) {
    return icon as React.ElementType;
  }
  return LucideIcons.BookOpen;
};

// ── Filter Chip (compact mode) ────────────────────────────────────────────────

const FilterChip = ({
  categoryKey,
  isSelected,
  onToggle,
}: {
  categoryKey:  CategoryKey;
  isSelected:   boolean;
  onToggle:     (key: CategoryKey) => void;
}) => {
  const meta = CATEGORY_TOKENS[categoryKey];
  const Icon = resolveIcon(meta.icon);

  return (
    <button
      type="button"
      onClick={() => onToggle(categoryKey)}
      aria-pressed={isSelected}
      className={cn(
        "inline-flex items-center gap-[--gap-xs]",
        "px-[--space-3] h-8",
        "text-[--text-xs] font-[--weight-semibold] tracking-[--tracking-wide]",
        "rounded-[--radius-full]",
        "border",
        "transition-[background-color,border-color,color,transform]",
        "duration-[--duration-fast] ease-[--ease-out]",
        "focus-visible:outline-none focus-visible:[box-shadow:--shadow-focus]",
        "hover:scale-[1.02] active:scale-[0.98]",
        isSelected
          ? "border-[--brand-primary]/40 bg-[--brand-subtle] text-[--brand-primary]"
          : "border-[--surface-border]/60 bg-[--surface-raised] text-[--text-muted] hover:text-[--text-secondary]"
      )}
    >
      <Icon size={12} aria-hidden="true" />
      {meta.label}
    </button>
  );
};

// ── Category Card (grid mode) ─────────────────────────────────────────────────

const CategoryCard = ({
  categoryKey,
  count,
  isSelected,
  onToggle,
}: {
  categoryKey: CategoryKey;
  count?:      number;
  isSelected:  boolean;
  onToggle:    (key: CategoryKey) => void;
}) => {
  const meta  = CATEGORY_TOKENS[categoryKey];
  const Icon  = resolveIcon(meta.icon);
  const style = categoryStyle(meta.hue);

  return (
    <button
      type="button"
      onClick={() => onToggle(categoryKey)}
      aria-pressed={isSelected}
      className={cn(
        "flex flex-col items-start gap-[--gap-sm]",
        "p-[--padding-card]",
        "rounded-[--radius-lg]",
        "border",
        "text-left",
        "transition-[transform,box-shadow,border-color,background-color]",
        "duration-[--duration-normal] ease-[--ease-out]",
        "focus-visible:outline-none focus-visible:[box-shadow:--shadow-focus]",
        "hover:-translate-y-[2px]",
        "group",
        isSelected
          ? [
              "bg-[--surface-overlay]",
              "border-[--brand-primary]/30",
              "[box-shadow:--shadow-brand-sm]",
            ]
          : [
              "bg-[--surface-raised]",
              "border-[--surface-border]/60",
              "[box-shadow:--shadow-sm]",
              "hover:[box-shadow:--shadow-md]",
              "hover:border-[--surface-border]",
            ]
      )}
    >
      {/* Icon container */}
      <div
        className="w-10 h-10 rounded-[--radius-md] flex items-center justify-center flex-shrink-0 transition-transform duration-[--duration-fast] group-hover:scale-[1.05]"
        style={style}
        aria-hidden="true"
      >
        <Icon size={18} />
      </div>

      {/* Text */}
      <div className="flex flex-col gap-[--space-1]">
        <span className="text-[--text-sm] font-[--weight-semibold] text-[--text-primary] leading-none">
          {meta.label}
        </span>
        {count !== undefined && (
          <span className="text-[--text-xs] text-[--text-muted]">
            {count} {count === 1 ? "course" : "courses"}
          </span>
        )}
      </div>

      {/* Selected indicator */}
      {isSelected && (
        <span
          className="ml-auto self-start mt-[--space-1] w-2 h-2 rounded-full bg-[--brand-primary]"
          aria-hidden="true"
        />
      )}
    </button>
  );
};

// ── Category Grid ─────────────────────────────────────────────────────────────

export const CategoryGrid = ({
  mode        = "grid",
  selected,
  multiSelect = false,
  counts      = {},
  onSelect,
  categories  = CATEGORY_KEYS,
  className,
}: CategoryGridProps) => {
  // Normalize selected to array
  const selectedKeys: CategoryKey[] = React.useMemo(() => {
    if (!selected) return [];
    if (Array.isArray(selected)) return selected;
    return [selected];
  }, [selected]);

  const handleToggle = React.useCallback(
    (key: CategoryKey) => {
      if (!onSelect) return;
      if (multiSelect) {
        const isSelected = selectedKeys.includes(key);
        const next = isSelected
          ? selectedKeys.filter((k) => k !== key)
          : [...selectedKeys, key];
        onSelect(next);
      } else {
        // Single select — deselect if already selected
        onSelect(selectedKeys[0] === key ? [] : [key]);
      }
    },
    [onSelect, selectedKeys, multiSelect]
  );

  if (mode === "filter") {
    return (
      <div
        role="group"
        aria-label="Filter by category"
        className={cn(
          "flex flex-wrap gap-[--gap-xs]",
          className
        )}
      >
        {categories.map((key) => (
          <FilterChip
            key={key}
            categoryKey={key}
            isSelected={selectedKeys.includes(key)}
            onToggle={handleToggle}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Browse by category"
      className={cn(
        "grid gap-[--gap-md]",
        "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
        className
      )}
    >
      {categories.map((key) => (
        <CategoryCard
          key={key}
          categoryKey={key}
          count={counts[key]}
          isSelected={selectedKeys.includes(key)}
          onToggle={handleToggle}
        />
      ))}
    </div>
  );
};

// ── Skeleton ──────────────────────────────────────────────────────────────────

export const CategoryGridSkeleton = ({
  count  = 8,
  mode   = "grid",
}: {
  count?: number;
  mode?:  "filter" | "grid";
}) => {
  if (mode === "filter") {
    return (
      <div className="flex flex-wrap gap-[--gap-xs]">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="h-8 rounded-[--radius-full] bg-[--surface-raised] border border-[--surface-border]/60 animate-pulse"
            style={{ width: `${60 + (i % 3) * 20}px` }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-[--gap-md] grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="h-28 rounded-[--radius-lg] bg-[--surface-raised] border border-[--surface-border]/60 animate-pulse"
        />
      ))}
    </div>
  );
};
