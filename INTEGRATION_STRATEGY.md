# Magic UI — Controlled Integration Strategy
## LMS Design System · App Router · TypeScript · Tailwind · shadcn

---

## Guiding Principles

1. **Wrap, never use directly** — No Magic UI import appears in a page or route file.
2. **One source of style truth** — All visual decisions flow from `styles/tokens.css`.
3. **Gradual replacement** — Old components are deprecated (not deleted) until verified safe.
4. **Variant parity** — Every Magic UI wrapper exposes the same variant API as its shadcn equivalent.
5. **No inline styles** — CSS custom properties via `className` or `style={{ ['--token']: value }}` for dynamic-only values.
6. **Typed contracts** — Every wrapper has a strict TypeScript interface. No `any`, no style prop passthrough.

---

## File System Contract

```
src/
  styles/
    tokens.css              ← Design tokens (single source of truth)
    animations.css          ← Keyframe definitions only

  components/
    ui/                     ← shadcn originals (DO NOT MODIFY)
    ds/                     ← Design System wrappers (YOUR components)
      primitives/
        Button.tsx
        Card.tsx
        Badge.tsx
        Modal.tsx
        Input.tsx
      composite/
        CourseCard.tsx
        CategoryBadge.tsx
        DashboardWidget.tsx
        CategoryGrid.tsx
      marketing/
        HeroSection.tsx
      motion/
        FadeIn.tsx
        StaggerGroup.tsx
        CountUp.tsx
      _deprecated/          ← Old components moved here during migration
        OldButton.tsx       ← Re-exports new Button with console.warn
    magicui/                ← Raw Magic UI installs (DO NOT MODIFY)

  lib/
    ds-utils.ts             ← cn() + token helpers
    course-categories.ts    ← Category map
```

---

## Migration Protocol (Per Component)

For each component being replaced:

```
Step 1: Build new ds/ wrapper
Step 2: Test in isolation (Storybook or test route)
Step 3: Move old component to _deprecated/ with re-export warning
Step 4: Replace imports in routes — ONE ROUTE AT A TIME
Step 5: Verify no visual regression
Step 6: After 2 sprint cycles, delete _deprecated/ version
```

Deprecation shim pattern:
```tsx
// components/_deprecated/OldCourseCard.tsx
export { CourseCard as OldCourseCard } from "@/components/ds/composite/CourseCard";
// Remove after: Sprint 4
```

---

## Spacing Enforcement Rules

All spacing values must come from the scale. No arbitrary Tailwind values (e.g. `p-[13px]`).

| Token         | Tailwind class | px value |
|---------------|----------------|----------|
| `--space-1`   | `p-1`          | 4px      |
| `--space-2`   | `p-2`          | 8px      |
| `--space-3`   | `p-3`          | 12px     |
| `--space-4`   | `p-4`          | 16px     |
| `--space-6`   | `p-6`          | 24px     |
| `--space-8`   | `p-8`          | 32px     |
| `--space-12`  | `p-12`         | 48px     |
| `--space-16`  | `p-16`         | 64px     |

ESLint rule to enforce this: see `eslint-ds-spacing.js` in this output.

---

## Typography Enforcement Rules

| Use case              | Class combination                                       |
|-----------------------|---------------------------------------------------------|
| Dashboard page title  | `text-xl font-semibold tracking-tight text-primary`    |
| Dashboard section head| `text-lg font-semibold text-primary`                   |
| Card title            | `text-md font-semibold text-primary`                   |
| Body text             | `text-base font-normal text-secondary`                 |
| Muted/helper text     | `text-sm font-normal text-muted`                       |
| Labels / caps         | `text-xs font-semibold tracking-wider uppercase text-muted` |
| Marketing H1          | `text-4xl font-bold tracking-tight text-primary`       |
| Marketing H2          | `text-3xl font-bold tracking-tight text-primary`       |
| Marketing subtext     | `text-lg font-normal text-secondary`                   |

Map `text-primary`, `text-secondary`, `text-muted` via Tailwind config to CSS tokens.
