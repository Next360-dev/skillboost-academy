# Integration Checklist & Usage Examples
## LMS Design System — Magic UI Controlled Integration

---

## Phase 1: Foundation (Week 1)
Estimated time: 1–2 days

- [ ] Copy `styles/tokens.css` → project `styles/tokens.css`
- [ ] Copy `styles/animations.css` → project `styles/animations.css`
- [ ] Import both in `app/globals.css` at the top (before Tailwind directives)
- [ ] Replace `tailwind.config.ts` with the provided config
- [ ] Install dependencies:
  ```bash
  pnpm add clsx tailwind-merge class-variance-authority
  pnpm add @radix-ui/react-dialog  # if not already installed via shadcn
  pnpm add lucide-react            # if not already installed
  ```
- [ ] Copy `lib/ds-utils.ts` and `lib/course-categories.ts`
- [ ] Copy `eslint-plugin-ds.js` and wire into ESLint config
- [ ] Create `components/ds/` directory structure

---

## Phase 2: Primitives (Week 1–2)
Replace in this order — each is independently testable.

- [ ] **Button** — replace `@/components/ui/button` imports in ONE test route first
- [ ] **Badge** — lowest risk, purely additive
- [ ] **Card** — medium risk, verify padding isn't doubled with noPadding prop
- [ ] **Modal** — test open/close/focus trap before shipping

For each replacement:
```bash
# Search for all usages of old component
grep -r "from \"@/components/ui/button\"" --include="*.tsx" .

# Check count before migrating
# Replace import in one route, run locally, verify visuals
# Then batch-replace remaining
```

---

## Phase 3: Composite Components (Week 2–3)

- [ ] **CourseCard** — audit existing CourseCard, map props to new interface
- [ ] **DashboardWidget** — check all stat displays for data shape compatibility
- [ ] **CategoryGrid** — verify category keys match `CATEGORY_TOKENS` registry
- [ ] **HeroSection** — marketing pages only; test with existing hero copy

---

## Phase 4: Animation Layer (Week 3)

- [ ] Add `FadeIn` to page headings in marketing routes
- [ ] Add `StaggerGroup` to course grid and category grid in catalog
- [ ] Add `CountUp` to stats sections on landing page
- [ ] Add `Skeleton` to all async-loaded content

---

## Usage Examples

### Button

```tsx
import { Button } from "@/components/ds";

// Standard CTA
<Button variant="primary" size="md" onClick={handleEnroll}>
  Enroll Now
</Button>

// Hero CTA with Magic UI shimmer
<Button variant="primary" size="xl" shimmer onClick={handleStart}>
  Start Learning Free
</Button>

// Icon button
<Button variant="ghost" size="icon" aria-label="Close">
  <X size={16} />
</Button>

// Loading state
<Button variant="primary" loading>
  Processing...
</Button>

// Link pattern (Next.js Link as button)
<Button variant="secondary" asChild>
  <Link href="/courses">Browse Courses</Link>
</Button>
```

---

### Card

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ds";

// Standard card
<Card>
  <CardTitle>React Fundamentals</CardTitle>
</Card>

// Interactive (clickable) card
<Card variant="interactive" onClick={handleClick}>
  content
</Card>

// Nested card (inside a modal = layer up)
<Card layer="overlay">
  deeper content
</Card>

// Marketing card with glass + borderBeam highlight
// (marketing routes only)
<Card variant="glass" borderBeam>
  featured content
</Card>
```

---

### CourseCard

```tsx
import { CourseCard, CourseCardSkeleton } from "@/components/ds";

// Catalog mode (no progress prop)
<CourseCard
  id="react-101"
  title="React Fundamentals"
  description="Master the core concepts of React development."
  category="development"
  level="beginner"
  instructor="Jane Smith"
  duration={480}
  lessonCount={24}
  enrollCount={12500}
  onAction={(id) => router.push(`/courses/${id}`)}
/>

// Enrolled/dashboard mode (with progress)
<CourseCard
  id="react-101"
  title="React Fundamentals"
  description="Master the core concepts of React development."
  category="development"
  level="beginner"
  instructor="Jane Smith"
  duration={480}
  lessonCount={24}
  progress={67}
  lastAccessed="2 days ago"
  onAction={(id) => router.push(`/learn/${id}`)}
/>

// Loading state
<CourseCardSkeleton />
```

---

### DashboardWidget

```tsx
import { DashboardWidget } from "@/components/ds";
import { BookOpen, Clock, Award } from "lucide-react";

<DashboardWidget
  title="Courses Enrolled"
  value={12}
  icon={<BookOpen size={20} />}
  trend={{ direction: "up", label: "+3 this month" }}
/>

<DashboardWidget
  title="Hours Learned"
  value="46.5"
  unit="hrs"
  icon={<Clock size={20} />}
  variant="progress"
  progress={74}
  trend={{ direction: "up", label: "On track" }}
/>

<DashboardWidget
  title="Current Course"
  value="67%"
  icon={<Award size={20} />}
  variant="action"
  actionLabel="Continue → React Hooks"
  onAction={() => router.push("/learn/react-101")}
/>
```

---

### CategoryGrid

```tsx
import { CategoryGrid } from "@/components/ds";

// Filter bar (dashboard/catalog)
<CategoryGrid
  mode="filter"
  selected={activeCategory}
  onSelect={(keys) => setActiveCategory(keys[0] ?? null)}
/>

// Browse grid (marketing/catalog page)
<CategoryGrid
  mode="grid"
  multiSelect={false}
  counts={{ development: 48, design: 32, marketing: 19 }}
  selected={selectedCategory}
  onSelect={(keys) => handleCategoryChange(keys)}
/>
```

---

### Modal

```tsx
import {
  Modal, ModalTrigger, ModalContent,
  ModalHeader, ModalTitle, ModalDescription, ModalFooter
} from "@/components/ds";
import { Button } from "@/components/ds";

<Modal>
  <ModalTrigger asChild>
    <Button variant="secondary">View Details</Button>
  </ModalTrigger>
  <ModalContent size="md">
    <ModalHeader>
      <ModalTitle>Course Preview</ModalTitle>
      <ModalDescription>
        Get a preview of what you'll learn in this course.
      </ModalDescription>
    </ModalHeader>
    {/* content */}
    <ModalFooter>
      <Button variant="ghost" asChild>
        <ModalClose>Cancel</ModalClose>
      </Button>
      <Button variant="primary" onClick={handleEnroll}>
        Enroll Now
      </Button>
    </ModalFooter>
  </ModalContent>
</Modal>
```

---

### HeroSection

```tsx
import { HeroSection } from "@/components/ds";

// app/(marketing)/page.tsx ONLY
<HeroSection
  eyebrow="Now with AI-powered learning paths"
  headline="Learn faster with "
  accentText="structured courses"
  subheadline="Master in-demand skills with expert-led courses, hands-on projects, and personalized progress tracking."
  actions={[
    { label: "Start Learning Free", shimmer: true, href: "/signup" },
    { label: "Browse Courses", variant: "secondary", href: "/courses" },
  ]}
  stats={[
    { value: "50K+", label: "Learners" },
    { value: "200+", label: "Courses" },
    { value: "98%",  label: "Completion Rate" },
  ]}
/>
```

---

### Animation Primitives

```tsx
import { FadeIn, StaggerGroup, CountUp, Skeleton } from "@/components/ds";

// Single element fade
<FadeIn from="up" delay={200}>
  <h2>Section Title</h2>
</FadeIn>

// Staggered list (each child gets +80ms delay)
<StaggerGroup baseDelay={100} stagger={80} className="grid grid-cols-3 gap-4">
  <CourseCard {...course1} />
  <CourseCard {...course2} />
  <CourseCard {...course3} />
</StaggerGroup>

// Marketing stat counter
<CountUp value={50000} suffix="+" duration={1500} />

// Loading placeholder
<Skeleton className="h-6 w-48" />  {/* text line */}
<Skeleton shape="circle" className="w-10 h-10" />  {/* avatar */}
```

---

## Common Mistakes to Avoid

```tsx
// ❌ WRONG: Direct Magic UI import in a page
import { ShimmerButton } from "@/components/magicui/shimmer-button";

// ✅ CORRECT: Use design system wrapper
import { Button } from "@/components/ds";
<Button shimmer>CTA Text</Button>

// ❌ WRONG: Arbitrary spacing
<div className="p-[13px] mt-[7px]">

// ✅ CORRECT: Token scale
<div className="p-3 mt-2">   {/* or p-[--space-3] */}

// ❌ WRONG: Glass in dashboard
// app/(dashboard)/dashboard/page.tsx
<Card variant="glass">  // ESLint error: ds/no-glass-in-dashboard

// ✅ CORRECT: Solid surface
<Card variant="default">

// ❌ WRONG: Hardcoded color
<span style={{ color: "#2ec97a" }}>

// ✅ CORRECT: Token variable
<span className="text-brand-primary">
// or: style={{ color: "var(--brand-primary)" }}

// ❌ WRONG: transition-all
<div className="transition hover:opacity-80">

// ✅ CORRECT: specific property
<div className="transition-opacity duration-fast ease-out hover:opacity-80">
```
