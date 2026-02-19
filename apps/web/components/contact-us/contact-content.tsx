"use client";

import {
  Clock,
  Mail,
  MapPin,
  MessageCircleQuestion,
  Phone,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { motion } from "motion/react";
import ContactForm from "@/components/contact-us/contact-form";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import HighlightText from "@/components/home/highlighted-text";

export default function ContactContent() {
  return (
    <div className="min-h-screen bg-background">
      {/* Premium Cinematic Hero */}
      <section className="relative overflow-hidden bg-neutral-950 pt-32 pb-24 dark:bg-black">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08),transparent_70%)]" />
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />
        
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-1.5 text-emerald-500 text-xs font-bold uppercase tracking-widest"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Support & Inquiries
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl font-black tracking-tight text-white md:text-7xl"
            >
              Let's Build Your <br />
              <HighlightText text="Next Chapter" />
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mx-auto max-w-2xl text-lg text-neutral-400"
            >
              Whether you're looking for technical support, corporate training, or just want to say hi, our team of experts is ready to help you navigate your journey.
            </motion.p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-5 py-24">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left Column: Premium Contact Information */}
          <div className="flex flex-col gap-12 lg:col-span-5">
            <div className="space-y-8">
              <h2 className="font-bold text-3xl text-neutral-900 dark:text-white tracking-tight">
                Connect With Us
              </h2>
              
              <div className="space-y-6">
                {[
                  {
                    icon: Mail,
                    label: "Email Us",
                    value: "contactskillboostacademy@gmail.com",
                    desc: "For general inquiries and support.",
                    href: "mailto:contactskillboostacademy@gmail.com"
                  },
                  {
                    icon: Phone,
                    label: "Call Us",
                    value: "+509 43732988",
                    desc: "Mon-Fri from 9am to 6pm.",
                    href: "tel:+50943732988"
                  },
                  // {
                  //   icon: MapPin,
                  //   label: "Visit Us",
                  //   value: "123 Education Lane, Learning City, ED 12345",
                  //   desc: "Our global headquarters.",
                  //   href: "#"
                  // }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + (i * 0.1) }}
                    className="flex items-start gap-5 p-4 rounded-2xl transition-colors hover:bg-neutral-50 dark:hover:bg-white/5 group"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-bold text-neutral-900 dark:text-white">{item.label}</h3>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">{item.desc}</p>
                      <a href={item.href} className="block font-semibold text-emerald-500 hover:text-emerald-600 transition-colors">
                        {item.value}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <Separator className="bg-neutral-200 dark:bg-white/10" />

            {/* Office Hours */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-emerald-500" />
                <h2 className="font-bold text-xl text-neutral-900 dark:text-white">Office Hours</h2>
              </div>
              <div className="space-y-3 pl-8">
                {[
                  { day: "Monday - Friday", time: "9:00 AM - 6:00 PM" },
                  { day: "Saturday", time: "10:00 AM - 2:00 PM" },
                  { day: "Sunday", time: "Closed", closed: true }
                ].map((row, i) => (
                  <div key={i} className="flex justify-between max-w-xs text-sm">
                    <span className="text-neutral-500 dark:text-neutral-400">{row.day}</span>
                    <span className={`font-bold ${row.closed ? 'text-neutral-400' : 'text-neutral-900 dark:text-white'}`}>
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* FAQ Teaser */}
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: 0.7 }}
               className="rounded-3xl border border-emerald-500/10 bg-emerald-500/5 p-8 relative overflow-hidden group"
            >
              <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <MessageCircleQuestion className="h-24 w-24 text-emerald-500" />
              </div>
              <div className="relative z-10 space-y-4">
                <h3 className="font-bold text-xl text-neutral-900 dark:text-white">Quick Question?</h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  Our comprehensive FAQ center has instant answers for common billing, access, and course inquiries.
                </p>
                <Button variant="link" className="p-0 h-auto font-bold text-emerald-500 hover:text-emerald-600 group">
                  Explore FAQ Center <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Premium Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
