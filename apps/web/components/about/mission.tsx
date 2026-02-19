"use client";

import { Award, GraduationCap, Users, Zap, Target, Heart } from "lucide-react";
import { motion } from "motion/react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "../ui/badge";

export default function Mission() {
  return (
    <section className="py-24 sm:py-32 bg-background relative overflow-hidden">
      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/5 text-emerald-500 font-bold px-4 py-1">
            Our Purpose & Impact
          </Badge>
          <h2 className="font-black text-4xl tracking-tight sm:text-5xl text-neutral-900 dark:text-white">
            Driven by <span className="text-emerald-500 text-glow">Vision</span>, Defined by Values
          </h2>
          <p className="text-lg text-neutral-500 dark:text-neutral-400">
            We are more than an education platform. We are a community dedicated to lowering the barriers to elite digital mastery.
          </p>
        </div>

        <Tabs className="mt-16" defaultValue="values">
          <div className="flex justify-center">
            <TabsList className="bg-neutral-100 dark:bg-white/5 p-1 rounded-full border border-white/5 backdrop-blur-md">
              <TabsTrigger 
                value="values" 
                className="rounded-full px-8 py-2.5 font-bold data-[state=active]:bg-emerald-500 data-[state=active]:text-white transition-all duration-300"
              >
                Core Values
              </TabsTrigger>
              <TabsTrigger 
                value="mission" 
                className="rounded-full px-8 py-2.5 font-bold data-[state=active]:bg-emerald-500 data-[state=active]:text-white transition-all duration-300"
              >
                Our Mission
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent className="mt-12 focus-visible:outline-none" value="mission">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="mx-auto max-w-4xl border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl group overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Target className="h-32 w-32 text-emerald-500" />
                </div>
                <CardHeader className="relative z-10 p-8 sm:p-12">
                  <CardTitle className="text-3xl font-bold text-white mb-4">Empowering Global Learning</CardTitle>
                  <CardDescription className="text-xl text-neutral-400 leading-relaxed font-medium">
                    Our mission is to democratize education by providing accessible, 
                    industry-vetted learning paths that transform ambitious individuals 
                    into world-class digital professionals.
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10 p-8 sm:p-12 pt-0 sm:pt-0">
                  <div className="prose prose-invert max-w-none text-neutral-400">
                    <p>
                      We've built a vibrant ecosystem where knowledge isn't just consumed—it's shared and amplified. 
                      Through our proprietary digital curriculum, cinematic production quality, and mentor-led support tracks, 
                      we're rewriting the rules of modern skill acquisition. 
                      At Skillboost, collaboration isn't a feature; it's our foundational architecture.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent className="mt-12 focus-visible:outline-none" value="values">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Users,
                  title: "Community First",
                  description: "Building a global network built on collaboration and peer support.",
                  color: "emerald"
                },
                {
                  icon: GraduationCap,
                  title: "Uncompromising Excellence",
                  description: "Setting the gold standard for digital educational content.",
                  color: "blue"
                },
                {
                  icon: Zap,
                  title: "Radical Innovation",
                  description: "Pioneering new ways to learn, retain, and apply digital skills.",
                  color: "purple"
                },
                {
                  icon: Heart,
                  title: "Universal Access",
                  description: "Ensuring world-class education is available to everyone, everywhere.",
                  color: "rose"
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card className="h-full border-white/10 bg-white/5 backdrop-blur-md transition-all duration-500 hover:border-emerald-500/40 hover:bg-white/10 hover:shadow-emerald-500/5 group text-center p-6">
                    <CardHeader className="flex flex-col items-center gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all duration-500">
                        <item.icon className="h-8 w-8" />
                      </div>
                      <CardTitle className="text-xl font-bold text-white transition-colors group-hover:text-emerald-500">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-neutral-400 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
