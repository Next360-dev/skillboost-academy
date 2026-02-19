/**
 * components/ds/index.ts
 *
 * Barrel export for the LMS Design System.
 * Import from this file — never from individual component paths in pages/routes.
 *
 * @example
 * import { Button, Card, CourseCard, DashboardWidget } from "@/components/ds"
 */

// ── Primitives ────────────────────────────────────────────────────────────────

export {
  Button,
  buttonVariants,
  type ButtonProps,
} from "./primitives/Button";

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardBody,
  CardFooter,
  type CardProps,         // re-export from declaration if you add it
} from "./primitives/Card";

export {
  Badge,
  CategoryBadge,
  LevelBadge,
  badgeVariants,
  type BadgeProps,
} from "./primitives/Badge";

export {
  Input,
  type InputProps,
} from "./primitives/Input";

export {
  Textarea,
  type TextareaProps,
} from "./primitives/Textarea";

export {
  Checkbox,
  type CheckboxProps,
} from "./primitives/Checkbox";

export {
  Modal,
  ModalTrigger,
  ModalPortal,
  ModalClose,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalFooter,
  type ModalContentProps,
} from "./primitives/Modal";

// ── Composite ─────────────────────────────────────────────────────────────────

export {
  CourseCard,
  CourseCardSkeleton,
  type CourseCardProps,
} from "./composite/CourseCard";

export {
  DashboardWidget,
  DashboardWidgetSkeleton,
  type DashboardWidgetProps,
} from "./composite/DashboardWidget";

export {
  CategoryGrid,
  CategoryGridSkeleton,
  type CategoryGridProps,
} from "./composite/CategoryGrid";

// ── Marketing ─────────────────────────────────────────────────────────────────

export {
  HeroSection,
  type HeroSectionProps,
} from "./marketing/HeroSection";

// ── Motion ────────────────────────────────────────────────────────────────────

export {
  FadeIn,
  StaggerGroup,
  SlideIn,
  ScaleIn,
  CountUp,
  Skeleton,
} from "./motion/animations";
