"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { AgoraLogo } from "@/components/ui/logo";
import {
  LayoutDashboard,
  Store,
  Building2,
  ShieldCheck,
  Sparkles,
  Briefcase,
  MessageSquare,
  Bookmark,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/marketplace", label: "Marketplace", icon: Store },
  { href: "/dashboard/organizations", label: "Organizations", icon: Building2 },
  { href: "/dashboard/capabilities", label: "Services", icon: Sparkles },
  { href: "/dashboard/opportunities", label: "Projects", icon: Briefcase },
  { href: "/dashboard/messages", label: "Messages", icon: MessageSquare },
  { href: "/dashboard/bookmarks", label: "Bookmarks", icon: Bookmark },
  { href: "/dashboard/settings", label: "Profile", icon: Settings },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const [isAdmin, setIsAdmin] = React.useState(false);

  React.useEffect(() => {
    async function checkAdmin() {
      const getAdminList = () => {
        const raw = process.env.NEXT_PUBLIC_ADMIN_USERS ?? "";
        return raw.split(",").map((s) => s.trim()).filter(Boolean);
      };

      const { isMockMode, mockAuth } = await import("@/lib/supabase");
      if (isMockMode) {
        const s = mockAuth.getSession();
        setIsAdmin(!!s && getAdminList().includes(s.email));
      } else {
        const { supabase } = await import("@/lib/supabase");
        if (supabase) {
          const { data: { session } } = await supabase.auth.getSession();
          const email = session?.user?.email ?? "";
          setIsAdmin(getAdminList().includes(email));
        }
      }
    }
    checkAdmin();
  }, []);

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  };

  const items = [...NAV_ITEMS];
  if (isAdmin) {
    items.push({ href: "/dashboard/admin", label: "Admin Panel", icon: ShieldCheck });
  }

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 bottom-0 z-40 flex flex-col border-r border-primary/10 bg-ivory/95 backdrop-blur-lg transition-all duration-300",
        collapsed ? "w-[84px]" : "w-[280px]"
      )}
    >
      {/* Brand header — generous space for the lockup */}
      <div
        className={cn(
          "flex items-center border-b border-primary/8 transition-all duration-300",
          collapsed ? "h-[84px] justify-center px-2" : "h-[96px] px-5"
        )}
      >
        <AnimatePresence mode="wait">
          {!collapsed ? (
            <motion.div
              key="logo-full"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -6 }}
              transition={{ duration: 0.2 }}
              className="w-full"
            >
              <Link
                href="/dashboard"
                className="group inline-flex items-center rounded-xl py-2 pr-2 -ml-1 transition-opacity hover:opacity-90"
              >
                <AgoraLogo layout="horizontal" size="lg" />
              </Link>
            </motion.div>
          ) : (
            <motion.div
              key="logo-icon"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <Link
                href="/dashboard"
                className="group flex items-center justify-center rounded-xl p-2 transition-opacity hover:opacity-90"
                title="Agora Marketspace"
              >
                <AgoraLogo layout="icon" size="lg" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <nav className="flex-1 py-4 px-2 flex flex-col gap-0.5 overflow-y-auto">
        {items.map((item) => {
          const active = isActive(item.href, item.exact);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all",
                active
                  ? "bg-primary/8 text-primary border border-primary/12"
                  : "text-dark/55 hover:text-primary hover:bg-primary/5 border border-transparent",
                collapsed && "justify-center px-2"
              )}
            >
              <Icon className={cn("h-4 w-4 flex-shrink-0", active && "text-primary")} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-2 border-t border-primary/8">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-dark/40 hover:text-primary hover:bg-primary/5 transition-all cursor-pointer"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4" />
              <span className="text-[10px] font-semibold">Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
