import { ComponentPropsWithoutRef, ReactNode } from "react"
import { ArrowRightIcon } from "@radix-ui/react-icons"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface BentoGridProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode
  className?: string
}

interface BentoCardProps extends ComponentPropsWithoutRef<"div"> {
  name: string
  className: string
  background: ReactNode
  Icon: React.ElementType
  description: string
  href: string
  cta: string
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div
      className={cn(
        "grid w-full auto-rows-[18rem] grid-cols-3 gap-4",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  ...props
}: BentoCardProps) => (
  <div
    key={name}
    className={cn(
      "group relative col-span-3 flex flex-col justify-between overflow-hidden rounded-4xl border border-white/10 bg-black/5 p-6 transition-all duration-500 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10",
      className
    )}
    {...props}
  >
    <div className="absolute inset-0 z-0 transition-transform duration-700 group-hover:scale-110">
      {background}
    </div>
    
    <div className="pointer-events-none relative z-10 flex transform-gpu flex-col gap-1 transition-all duration-500 lg:group-hover:-translate-y-8">
      <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500 ring-1 ring-emerald-500/20 transition-all duration-500 group-hover:bg-emerald-500 group-hover:text-white group-hover:ring-emerald-500">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-2xl font-bold tracking-tight text-neutral-800 dark:text-neutral-100">
        {name}
      </h3>
      <p className="max-w-xs text-base font-medium text-neutral-500 dark:text-neutral-400">
        {description}
      </p>
    </div>

    <div
      className={cn(
        "pointer-events-none relative z-10 flex w-full translate-y-0 transform-gpu flex-row items-center transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 lg:hidden"
      )}
    >
      <Button
        variant="link"
        asChild
        size="sm"
        className="pointer-events-auto p-0 font-bold text-emerald-500 hover:text-emerald-600"
      >
        <a href={href}>
          {cta}
          <ArrowRightIcon className="ms-2 h-4 w-4 rtl:rotate-180" />
        </a>
      </Button>
    </div>

    <div
      className={cn(
        "pointer-events-none absolute bottom-6 left-6 hidden translate-y-10 transform-gpu flex-row items-center opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 lg:flex"
      )}
    >
      <Button
        variant="link"
        asChild
        size="sm"
        className="pointer-events-auto p-0 font-bold text-emerald-500 hover:text-emerald-600"
      >
        <a href={href}>
          {cta}
          <ArrowRightIcon className="ms-2 h-4 w-4 rtl:rotate-180" />
        </a>
      </Button>
    </div>

    {/* Subtle Inner Glow */}
    <div className="pointer-events-none absolute inset-0 z-0 bg-linear-to-t from-background/80 via-transparent to-transparent opacity-100 transition-opacity duration-500 group-hover:opacity-60" />
    <div className="pointer-events-none absolute inset-0 z-0 ring-1 ring-inset ring-white/10" />
  </div>
)

export { BentoCard, BentoGrid }
