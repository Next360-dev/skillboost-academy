"use client";

import { Menu, ShoppingCart, Sparkles } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import ProfileDropdown from "@/components/auth/profile-drop-down";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/use-auth-store";
import { useCartStore } from "@/store/use-cart-store";
import { useProfileStore } from "@/store/use-profile-store";
import { ACCOUNT_TYPE } from "../../../data/constants";
import { ModeToggle } from "../mode-toggle";
import DesktopMenu from "./desktop-menu";
import MobileMenu from "./mobile-menu";

// --- Simplified Icons and Data ---
import { 
  Video, 
  Palette, 
  Camera, 
  TrendingUp, 
  Search, 
  Megaphone, 
  Share2, 
  ShoppingBag, 
  Users2, 
  UserCircle, 
  MessageSquare, 
  PenTool, 
  Languages, 
  Code2, 
  MonitorPlay, 
  Music, 
  Award, 
  LineChart 
} from "lucide-react";

export const NAV_DATA = [
  {
    id: "home",
    label: "Home",
    href: "/",
    type: "link",
  },
  {
    id: "catalog",
    label: "Catalog",
    type: "menu",
    description: "Explore 18+ high-demand course categories",
    items: [
      {
        title: "Media & Content",
        href: "/learning-path?category=media-content",
        description: "Content Creation, Design, Photography.",
        icon: Video,
      },
      {
        title: "Marketing & Growth",
        href: "/learning-path?category=business-marketing",
        description: "SEO, Ads, Affiliate, Influencer.",
        icon: Megaphone,
      },
      {
        title: "Service & Writing",
        href: "/learning-path?category=service",
        description: "Consulting, Community, Copywriting.",
        icon: UserCircle,
      },
      {
        title: "Products & Dev",
        href: "/learning-path?category=development",
        description: "App/Web Dev, E-learning, Trading.",
        icon: Code2,
      },
    ],
  },
  {
    id: "blogs",
    label: "Blogs",
    href: "/blogs",
    type: "link",
  },
  {
    id: "about",
    label: "About Us",
    href: "/about",
    type: "link",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
    type: "link",
  },
];

export default function Navbar() {
  const { token } = useAuthStore();
  const { totalItems } = useCartStore();
  const { user } = useProfileStore();
  const [isClient, setIsClient] = useState(false);

  // Scroll Logic
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (current) => {
    const diff = current - (scrollY.getPrevious() ?? 0);
    setVisible(current < 50 || diff < 0);
  });

  useEffect(() => {
    setIsClient(true);
  }, []);

  const isHomepage = pathname === "/";

  return (
    <motion.header
      animate={{ 
        y: visible ? 0 : -100,
        opacity: visible ? 1 : 0
      }}
      className="fixed inset-x-0 top-6 z-50 flex justify-center px-4"
      initial={{ y: -100, opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <nav className="flex items-center gap-4 rounded-full border border-white/10 bg-black/50 px-4 py-2 shadow-2xl backdrop-blur-xl md:gap-8 md:px-6">
        {/* Logo Icon */}
        <Link 
          className="flex items-center gap-2" 
          href="/"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          <span className="font-bold text-xl tracking-tight text-white">
            Skillboost
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden border-white/10 border-x px-2 md:block">
          <DesktopMenu navData={NAV_DATA} />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {isClient && (
            <CartAndProfile
              isStudent={user?.accountType === ACCOUNT_TYPE.STUDENT}
              token={token}
              totalItems={totalItems}
            />
          )}

          <div className="hidden border-white/10 border-l pl-2 sm:block">
            <ModeToggle />
          </div>

          {/* Mobile Menu Trigger */}
          <Sheet>
            <SheetTrigger asChild>
              <Button className="h-8 w-8 rounded-full md:hidden" size="icon" variant="ghost">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[320px] p-0" side="right">
              <MobileMenu navData={NAV_DATA} token={token} />
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}

function CartAndProfile({
  token,
  totalItems,
  isStudent,
}: {
  token: string | null;
  totalItems: number;
  isStudent: boolean;
}) {
  if (!token) {
    return (
      <div className="flex items-center gap-2">
        <Button
          asChild
          className="hidden font-medium text-sm sm:inline-flex"
          variant="ghost"
        >
          <Link href="/login">Log in</Link>
        </Button>
        <Button
          asChild
          className="hidden shadow-md transition-all hover:shadow-lg sm:inline-flex"
          size="sm"
        >
          <Link href="/signup">Sign up</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {isStudent && (
        <Button asChild className="relative" size="icon" variant="ghost">
          <Link href="/dashboard/cart">
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="-top-1 -right-1 absolute flex h-4 w-4 items-center justify-center rounded-full bg-destructive font-bold text-[10px] text-white ring-2 ring-background">
                {totalItems}
              </span>
            )}
          </Link>
        </Button>
      )}
      <ProfileDropdown />
    </div>
  );
}
