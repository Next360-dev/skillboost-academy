"use client";

import { BLOG_POSTS } from "@/data/blog-posts";
import BlogCard from "@/components/blog/blog-card";
import { motion } from "motion/react";
import HighlightText from "@/components/home/highlighted-text";
import { Sparkles, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function BlogsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  
  const filteredPosts = BLOG_POSTS.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Cinematic Header */}
      <section className="relative overflow-hidden bg-neutral-950 pt-32 pb-24 dark:bg-black">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08),transparent_70%)]" />
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />

        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-1.5 text-emerald-500 text-xs font-bold uppercase tracking-widest"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Latest Insights & News
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl font-black tracking-tight text-white md:text-7xl"
            >
              The Academy <br />
              <HighlightText text="Journal" />
            </motion.h1>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="relative mx-auto max-w-xl group"
            >
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-500 group-focus-within:text-emerald-500 transition-colors" />
              <Input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics, categories, or trends..." 
                className="h-14 w-full rounded-full border-white/10 bg-white/5 pl-12 pr-6 text-white backdrop-blur-md focus-visible:ring-emerald-500 focus-visible:border-emerald-500 transition-all font-medium"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <div className="container mx-auto px-4 py-16">
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center space-y-4">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-neutral-900 border border-white/5 text-neutral-500">
              <Search className="h-10 w-10" />
            </div>
            <h2 className="text-2xl font-bold text-white">No insights found</h2>
            <p className="text-neutral-400">Try adjusting your search terms to find what you're looking for.</p>
          </div>
        )}
      </div>
    </div>
  );
}
