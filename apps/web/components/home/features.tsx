import { 
  CalendarIcon, 
  FileTextIcon, 
  GlobeIcon, 
  InputIcon, 
  RocketIcon 
} from "@radix-ui/react-icons";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
import { Globe } from "@/components/ui/globe";
import HighlightText from "./highlighted-text";

const features = [
  {
    Icon: CalendarIcon,
    name: "Flexible Learning",
    description: "Master modern skills on your own schedule with lifetime access to all course materials.",
    href: "/catalog",
    cta: "Start Your Journey",
    background: (
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&auto=format&fit=crop&q=80" 
          alt="Learning" 
          className="h-full w-full object-cover opacity-20 transition-all duration-700 group-hover:opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent" />
      </div>
    ),
    className: "lg:col-span-2",
  },
  {
    Icon: InputIcon,
    name: "Build Proof",
    description: "Turn theory into practice with real-world projects and portfolio-ready builds.",
    href: "/catalog",
    cta: "View Projects",
    background: (
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1573497491208-6b1acb260507?w=800&auto=format&fit=crop&q=80" 
          alt="Projects" 
          className="h-full w-full object-cover opacity-20 transition-all duration-700 group-hover:opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent" />
      </div>
    ),
    className: "lg:col-span-1",
  },
  {
    Icon: RocketIcon,
    name: "Expert Mentors",
    description: "Learn directly from practitioners who have built what you want to learn.",
    href: "/about",
    cta: "Meet The Team",
    background: (
      <div className="absolute inset-0">
        <img 
          src="https://plus.unsplash.com/premium_photo-1661277604122-4324e519402a?w=800&auto=format&fit=crop&q=80" 
          alt="Mentors" 
          className="h-full w-full object-cover opacity-20 transition-all duration-700 group-hover:opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent" />
      </div>
    ),
    className: "lg:col-span-1",
  },
  {
    Icon: FileTextIcon,
    name: "Verified Skills",
    description: "Earn industry-recognized certifications and showcase your expertise to global employers.",
    href: "/catalog",
    cta: "Get Certified",
    background: (
      <div className="absolute inset-0">
        <img 
          src="https://plus.unsplash.com/premium_photo-1682765673084-a37ffa743012?w=800&auto=format&fit=crop&q=80" 
          alt="Certification" 
          className="h-full w-full object-cover opacity-20 transition-all duration-700 group-hover:opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent" />
      </div>
    ),
    className: "lg:col-span-2",
  },
  {
    Icon: GlobeIcon,
    name: "Global Influence",
    description: "Network with thousands of students worldwide and launch your career on a global stage.",
    href: "/about",
    cta: "Access Platform",
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <Globe className="top-10 scale-[1.3] opacity-60 transition-all duration-700 group-hover:scale-[1.4] group-hover:opacity-80" />
        <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent" />
      </div>
    ),
    className: "lg:col-span-3",
  },
];

export function Features() {
  return (
    <section className="container relative my-24 px-4 sm:px-6">
      <div className="mx-auto mb-16 max-w-3xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 text-emerald-600 text-sm dark:border-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="font-semibold text-xs uppercase tracking-wider">
            Features Overview
          </span>
        </div>

        <h2 className="mb-4 font-bold text-4xl text-neutral-900 leading-tight tracking-tight md:text-5xl dark:text-neutral-100">
          Maximize Your <HighlightText text="Learning Experience" />
        </h2>
        <p className="text-lg text-neutral-600 dark:text-neutral-400">
          We provide the tools and resources you need to master new skills
          effectively in a global digital economy.
        </p>
      </div>

      <div className="mx-auto max-w-5xl">
        <BentoGrid>
          {features.map((feature) => (
            <BentoCard key={feature.name} {...feature} />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
