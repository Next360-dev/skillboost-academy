"use client";

import {
  ArrowRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Twitter,
  Youtube,
  Zap
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const footerSections = [
  {
    title: "Curriculum",
    links: [
      { name: "Media & Content", href: "/catalog?category=media" },
      { name: "Growth Marketing", href: "/catalog?category=marketing" },
      { name: "Trading & Finance", href: "/catalog?category=trading" },
      { name: "Web Development", href: "/catalog?category=development" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Digital Blog", href: "/" },
      { name: "Expert Podcasts", href: "/" },
      { name: "Free Skill Guides", href: "/" },
      { name: "Success Stories", href: "/" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Skillboost", href: "/about" },
      { name: "Instructor Program", href: "/about" },
      { name: "Partner With Us", href: "/about" },
      { name: "Get in Touch", href: "/contact" },
    ],
  },
];

const legalLinks = [
  { name: "Privacy", href: "/privacy-policy" },
  { name: "Terms", href: "/terms-of-service" },
  { name: "Cookies", href: "/cookie-policy" },
];

const socialLinks = [
  { Icon: Twitter, href: "https://twitter.com", name: "Twitter" },
  { Icon: Youtube, href: "https://youtube.com", name: "YouTube" },
  { Icon: Instagram, href: "https://instagram.com", name: "Instagram" },
  { Icon: Linkedin, href: "https://linkedin.com", name: "LinkedIn" },
];

export default function Footer() {
  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Welcome to the community! Check your inbox.");
  };

  return (
    <footer className="relative mt-20 w-full overflow-hidden border-t border-white/5 bg-black text-neutral-400">
      {/* Background glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />
      
      <div className="container mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Newsletter Section */}
          <div className="lg:col-span-4">
            <Link className="mb-6 flex items-center gap-3 group" href="/">
              <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl bg-white/5 p-1 transition-all group-hover:bg-white/10 group-hover:scale-110">
                <img 
                  src="/logo.png" 
                  alt="Skillboost Logo" 
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="font-bold text-3xl text-white tracking-tight">Skillboost Academy</span>
            </Link>
            <p className="mb-8 max-w-sm text-base leading-relaxed">
              Empowering the next generation of digital builders, traders, and creators with world-class education.
            </p>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-white">Join our newsletter</h4>
              <form onSubmit={submitHandler} className="flex max-w-md items-center gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
                  <Input
                    placeholder="Enter your email"
                    className="h-11 border-white/10 bg-white/5 pl-10 text-white placeholder:text-neutral-600 focus-visible:ring-primary/50"
                    type="email"
                    required
                  />
                </div>
                <Button type="submit" className="h-11 px-5 shadow-lg shadow-primary/20">
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </form>
            </div>
          </div>

          {/* Navigation Sections */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:ml-12">
            {footerSections.map((section) => (
              <div className="hidden sm:block" key={section.title}>
                <h3 className="mb-6 font-bold text-sm text-white uppercase tracking-widest">{section.title}</h3>
                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        className="text-sm transition-all duration-300 hover:pl-1 hover:text-primary"
                        href={link.href}
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Mobile View Accordion */}
            <Accordion className="col-span-2 sm:hidden" collapsible type="single">
              {footerSections.map((section) => (
                <AccordionItem className="border-white/5" key={section.title} value={section.title}>
                  <AccordionTrigger className="font-bold text-white text-sm uppercase tracking-widest hover:no-underline">
                    {section.title}
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-4 pt-2">
                      {section.links.map((link) => (
                        <li key={link.name}>
                          <Link
                            className="text-base transition-colors hover:text-primary"
                            href={link.href}
                          >
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>

        <Separator className="my-12 bg-white/5" />

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <p className="text-sm">
              © {new Date().getFullYear()} Skillboost Academy. Crafted for the ambitious.
            </p>
            <div className="flex gap-6">
              {legalLinks.map((link) => (
                <Link
                  className="text-xs transition-colors hover:text-white"
                  href={link.href}
                  key={link.name}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map(({ Icon, href, name }) => (
              <a
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-neutral-400 transition-all duration-300 hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                href={href}
                key={name}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon className="h-5 w-5" />
                <span className="sr-only">{name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

