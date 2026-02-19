import { 
  ArrowRight, 
  BarChart3, 
  LineChart as LineChartIcon, 
  Play, 
  Search, 
  Video 
} from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { Highlight, themes } from "prism-react-renderer";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import HighlightText from "./highlighted-text";

type ExperienceType = "code" | "media" | "marketing" | "trading";

type CTAButton = {
  active: boolean;
  linkto: string;
  btnText: React.ReactNode;
};

type ExperienceShowcaseProps = {
  position: "flex-row" | "flex-row-reverse";
  heading: React.ReactNode;
  subheading: React.ReactNode;
  ctabtn1: CTAButton;
  ctabtn2: CTAButton;
  content: string; // Used for code or labels
  displayType: ExperienceType;
  backgroundGradient?: string;
};

export function ExperienceShowcase({
  position,
  heading,
  subheading,
  ctabtn1,
  ctabtn2,
  content,
  displayType,
  backgroundGradient = "from-blue-500/20 via-purple-500/20 to-pink-500/20",
}: ExperienceShowcaseProps) {
  const [displayedCode, setDisplayedCode] = useState("");

  // --- Typing Logic (Used for code type) ---
  useEffect(() => {
    if (displayType !== "code") return;
    
    let timeout: NodeJS.Timeout;
    let currentIndex = 0;
    const typingSpeed = 20;

    const typeCharacter = () => {
      if (currentIndex < content.length) {
        setDisplayedCode(content.slice(0, currentIndex + 1));
        currentIndex++;
        timeout = setTimeout(typeCharacter, typingSpeed);
      }
    };

    typeCharacter();
    return () => clearTimeout(timeout);
  }, [content, displayType]);

  const lineCount = displayedCode.split("\n").length;

  return (
    <section className="container px-5 py-24">
      <div
        className={cn(
          "flex flex-col items-center gap-12 lg:gap-20",
          position === "flex-row" ? "lg:flex-row" : "lg:flex-row-reverse"
        )}
      >
        {/* --- Text Section --- */}
        <motion.div
          className="flex flex-col gap-6 lg:w-[45%]"
          initial={{ opacity: 0, x: position === "flex-row" ? -50 : 50 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center gap-2">
            <span className="h-px w-8 bg-primary/50" />
            <span className="font-semibold text-primary text-xs tracking-wider uppercase">
              {displayType} Mastery
            </span>
          </div>
          <h2 className="font-bold text-3xl text-neutral-900 leading-[1.15] tracking-tight sm:text-4xl md:text-5xl dark:text-neutral-50">
            {heading}
          </h2>
          <div className="text-lg text-neutral-600 leading-relaxed dark:text-neutral-400">
            {subheading}
          </div>

          <div className="mt-4 flex flex-wrap gap-4">
            <Button
              asChild
              className={cn(
                "rounded-full font-semibold shadow-lg transition-all hover:scale-105 active:scale-95",
                ctabtn1.active && "shadow-primary/25"
              )}
              size="lg"
              variant={ctabtn1.active ? "default" : "outline"}
            >
              <Link href={ctabtn1.linkto}>
                {ctabtn1.btnText}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button
              asChild
              className="rounded-full font-semibold transition-all hover:scale-105 active:scale-95"
              size="lg"
              variant={ctabtn2.active ? "default" : "secondary"}
            >
              <Link href={ctabtn2.linkto}>{ctabtn2.btnText}</Link>
            </Button>
          </div>
        </motion.div>

        {/* --- Visual Showcase Section --- */}
        <motion.div
          className="relative w-full lg:w-[50%]"
          initial={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, scale: 1 }}
        >
          {/* Background Glow Effect */}
          <div
            className={cn(
              "-inset-4 absolute animate-pulse rounded-full opacity-40 blur-3xl",
              backgroundGradient
            )}
          />

          {/* The Console Window */}
          <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white/10 shadow-2xl backdrop-blur-2xl dark:border-white/10 dark:bg-black/40">
            {/* Window Top Bar */}
            <div className="flex items-center justify-between border-b border-white/5 bg-white/5 px-4 py-3">
              <div className="flex space-x-2">
                <div className="h-3 w-3 rounded-full bg-red-500/50" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/50" />
                <div className="h-3 w-3 rounded-full bg-green-500/50" />
              </div>
              <div className="font-medium font-mono text-neutral-400 text-xs">
                {displayType === "code" ? "main.tsx" : `${displayType}_workspace`}
              </div>
            </div>

            {/* Dynamic Content Body */}
            <div className="relative min-h-[320px] p-6 font-mono text-sm leading-6">
              {displayType === "code" && (
                <div className="flex h-full">
                   <div className="flex select-none flex-col border-white/5 border-r pr-4 text-right text-neutral-600 transition-all duration-300">
                    {Array.from({ length: Math.max(12, lineCount) }).map((_, i) => (
                      <span className="leading-6" key={i}>{i + 1}</span>
                    ))}
                  </div>
                  <div className="flex-1 pl-4">
                    <Highlight code={displayedCode} language="tsx" theme={themes.nightOwl}>
                      {({ tokens, getLineProps, getTokenProps }) => (
                        <div className="whitespace-pre-wrap wrap-break-word">
                          {tokens.map((line, i) => (
                            <div key={i} {...getLineProps({ line })}>
                              {line.map((token, key) => (
                                <span key={key} {...getTokenProps({ token, key })} />
                              ))}
                            </div>
                          ))}
                          <span className="inline-block h-4 w-1.5 animate-caret-blink bg-emerald-400 align-middle" />
                        </div>
                      )}
                    </Highlight>
                  </div>
                </div>
              )}

              {displayType === "media" && (
                <div className="flex flex-col gap-4">
                  <div className="aspect-video w-full rounded-lg bg-black/40 p-1 ring-1 ring-white/10">
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-md bg-neutral-900">
                      <Video className="size-12 animate-pulse text-primary/20" />
                      <div className="absolute top-2 left-2 flex items-center gap-2 rounded bg-black/60 px-2 py-1 text-[10px]">
                        <div className="h-1.5 w-1.5 animate-ping rounded-full bg-red-500" />
                        REC: 00:42:15
                      </div>
                      <Play className="size-10 text-white/40" />
                    </div>
                  </div>
                  {/* Mock Timeline */}
                  <div className="flex h-12 w-full gap-1 overflow-hidden">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div 
                        key={i} 
                        className={cn(
                          "h-full rounded-sm bg-neutral-800",
                          i % 5 === 0 ? "w-16 bg-blue-500/40" : "flex-1",
                          i === 12 && "border-l-2 border-red-500 bg-blue-400/50"
                        )} 
                      />
                    ))}
                  </div>
                </div>
              )}

              {displayType === "marketing" && (
                <div className="flex flex-col gap-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-neutral-900/50 p-4 ring-1 ring-white/10">
                      <div className="text-neutral-500 text-xs">Reach</div>
                      <div className="font-bold text-2xl text-emerald-400">+128%</div>
                    </div>
                    <div className="rounded-lg bg-neutral-900/50 p-4 ring-1 ring-white/10">
                      <div className="text-neutral-500 text-xs">Conversion</div>
                      <div className="font-bold text-2xl text-green-400">4.2%</div>
                    </div>
                  </div>
                  {/* Mock Chart */}
                  <div className="relative flex h-32 w-full items-end gap-2">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div 
                        key={i} 
                        className="flex-1 rounded-t-sm bg-primary/20 transition-all duration-500" 
                        style={{ height: `${Math.sin(i) * 30 + 50}%` }}
                      >
                        <div className="h-full w-full animate-pulse bg-primary/30" 
                             style={{ animationDelay: `${i * 100}ms` }} />
                      </div>
                    ))}
                    <div className="absolute inset-0 flex items-center justify-center opacity-10">
                      <BarChart3 className="size-20" />
                    </div>
                  </div>
                </div>
              )}

              {displayType === "trading" && (
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between border-white/5 border-b pb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm">BTC / USDT</span>
                      <span className="text-green-400 text-xs">+4.25%</span>
                    </div>
                    <LineChartIcon className="size-4 text-neutral-500" />
                  </div>
                  {/* Mock Candles */}
                  <div className="flex h-40 w-full items-center justify-center gap-2">
                    {Array.from({ length: 15 }).map((_, i) => {
                      const isUp = Math.random() > 0.4;
                      return (
                        <div key={i} className="flex flex-col items-center gap-0.5">
                          <div className="h-4 w-px bg-neutral-700" />
                          <div 
                            className={cn(
                              "w-2 rounded-sm",
                              isUp ? "bg-green-500/60" : "bg-red-500/60"
                            )} 
                            style={{ height: `${Math.random() * 60 + 20}px` }} 
                          />
                          <div className="h-4 w-px bg-neutral-700" />
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


export const ExperienceSection = () => (
  <div className="flex flex-col gap-24 py-20">
    {/* Media & Content */}
    <ExperienceShowcase
      backgroundGradient="from-pink-500/20 via-rose-500/20 to-orange-500/20"
      content="media_workspace"
      ctabtn1={{
        active: true,
        btnText: "Explore Media Courses",
        linkto: "/catalog?category=media",
      }}
      ctabtn2={{
        active: false,
        btnText: "Watch Demo",
        linkto: "/about",
      }}
      displayType="media"
      heading={
        <>
          Produce <HighlightText text="Stunning Content" /> that captures attention
        </>
      }
      position="flex-row"
      subheading="Master Video Editing, Graphic Design, and Photography. Learn the tools used by world-class creators to build your digital presence."
    />

    {/* Marketing & Growth */}
    <ExperienceShowcase
      backgroundGradient="from-emerald-500/20 via-green-500/20 to-teal-500/20"
      content="marketing_workspace"
      ctabtn1={{
        active: true,
        btnText: "Master Marketing",
        linkto: "/catalog?category=marketing",
      }}
      ctabtn2={{
        active: false,
        btnText: "Case Studies",
        linkto: "/about",
      }}
      displayType="marketing"
      heading={
        <>
          Scale Brands with <HighlightText text="Growth Marketing" />
        </>
      }
      position="flex-row-reverse"
      subheading="From SEO to Paid Ads. Understand consumer behavior and master the digital marketing ecosystem to drive massive results."
    />

    {/* Trading & Finance */}
    <ExperienceShowcase
      backgroundGradient="from-green-500/20 via-emerald-500/20 to-teal-500/20"
      content="trading_workspace"
      ctabtn1={{
        active: true,
        btnText: "Start Trading",
        linkto: "/catalog?category=trading",
      }}
      ctabtn2={{
        active: false,
        btnText: "Free Guide",
        linkto: "/about",
      }}
      displayType="trading"
      heading={
        <>
          Master the <HighlightText text="Financial Markets" />
        </>
      }
      position="flex-row"
      subheading="Learn to navigate the markets with precision. Master technical analysis, risk management, and trading psychology."
    />

    {/* Development */}
    <ExperienceShowcase
      backgroundGradient="from-green-500/20 via-emerald-500/20 to-lime-500/20"
      content={`import { CreateSkill } from "skillboost";

const newEra = new Skillboost();
newEra.enroll({
  user: "Future Expert",
  field: "Full-Stack Development",
  speed: "Accelerated"
});`}
      ctabtn1={{
        active: true,
        btnText: "Start Coding",
        linkto: "/catalog?category=development",
      }}
      ctabtn2={{
        active: false,
        btnText: "Curriculum",
        linkto: "/about",
      }}
      displayType="code"
      heading={
        <>
          Build the <HighlightText text="Modern Web" />
        </>
      }
      position="flex-row-reverse"
      subheading="From basic HTML to complex AI-integrated applications. Build real-world projects that get you hired or help you launch your own SaaS."
    />
  </div>
);

