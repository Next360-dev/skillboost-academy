import { BlogPost } from "@/data/blog-posts";
import { motion } from "motion/react";
import { Clock, User, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-500 hover:border-emerald-500/40 hover:bg-white/10 hover:shadow-2xl hover:shadow-emerald-500/5"
    >
      {/* Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
        
        <Badge className="absolute top-4 left-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold border-none shadow-lg">
          {post.category}
        </Badge>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6 space-y-4">
        <div className="flex items-center gap-4 text-xs text-neutral-400 font-medium">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {post.readTime}
          </span>
          <span className="h-1 w-1 rounded-full bg-neutral-600" />
          <span>{post.date}</span>
        </div>

        <h3 className="text-xl font-bold leading-tight text-white group-hover:text-emerald-500 transition-colors line-clamp-2">
          {post.title}
        </h3>

        <p className="text-sm text-neutral-400 leading-relaxed line-clamp-3">
          {post.excerpt}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full overflow-hidden border border-white/20">
              <img src={post.author.avatar} alt={post.author.name} className="h-full w-full object-cover" />
            </div>
            <span className="text-xs font-bold text-neutral-300">{post.author.name}</span>
          </div>

          <Link 
            href={`/blogs/${post.slug}`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white transition-all scale-0 group-hover:scale-100 duration-300"
          >
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
