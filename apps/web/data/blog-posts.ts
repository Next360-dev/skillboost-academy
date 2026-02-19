export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: "Media" | "Marketing" | "Trading" | "Development";
  author: {
    name: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  image: string;
  slug: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "The Future of AI in Content Creation",
    excerpt: "Explore how generative AI is shifting the landscape for media professionals and creators in 2026.",
    category: "Media",
    author: {
      name: "Alex Rivera",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
    },
    date: "Feb 15, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    slug: "future-of-ai-content-creation"
  },
  {
    id: "2",
    title: "Mastering Performance Marketing with Data",
    excerpt: "Learn the core metrics that actually drive growth in the modern attention economy.",
    category: "Marketing",
    author: {
      name: "Sarah Chen",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
    },
    date: "Feb 12, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    slug: "mastering-performance-marketing"
  },
  {
    id: "3",
    title: "Algorithmic Trading for Beginners",
    excerpt: "A deep dive into building your first trading bot using Python and real-time market APIs.",
    category: "Trading",
    author: {
      name: "Marcus Thorne",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus"
    },
    date: "Feb 10, 2026",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1611974717483-58572793a16e?auto=format&fit=crop&q=80&w=800",
    slug: "algorithmic-trading-beginners"
  },
  {
    id: "4",
    title: "React Server Components: The Next Frontier",
    excerpt: "Why RSCs are the biggest shift in web development since the introduction of hooks.",
    category: "Development",
    author: {
      name: "Elena Rodriguez",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena"
    },
    date: "Feb 08, 2026",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
    slug: "react-server-components-frontier"
  },
  {
    id: "5",
    title: "Photography in the Age of Computational Optics",
    excerpt: "How mobile sensors and AI are challenging the dominance of traditional DSLR systems.",
    category: "Media",
    author: {
      name: "Alex Rivera",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
    },
    date: "Feb 05, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800",
    slug: "photography-computational-optics"
  },
  {
    id: "6",
    title: "Building Scalable Microservices with Go",
    excerpt: "Best practices for architecting high-concurrency systems in the cloud-native era.",
    category: "Development",
    author: {
      name: "Elena Rodriguez",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena"
    },
    date: "Feb 01, 2026",
    readTime: "15 min read",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800",
    slug: "scalable-microservices-go"
  }
];
