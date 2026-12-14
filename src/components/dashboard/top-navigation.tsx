"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { LogOut, Bell, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { SearchBar } from "./search-bar";
import { isMockMode, mockAuth } from "@/lib/supabase";
import type { Organization } from "@/types/database";

interface TopNavigationProps {
  organization: Organization | null;
  unreadMessages?: number;
  sidebarCollapsed: boolean;
}

export function TopNavigation({ organization, unreadMessages = 0, sidebarCollapsed }: TopNavigationProps) {
  const router = useRouter();

  const handleSignOut = async () => {
    if (isMockMode) {
      await mockAuth.signOut();
    } else {
      const { supabase } = await import("@/lib/supabase");
      if (supabase) await supabase.auth.signOut();
    }
    router.push("/login");
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex items-center gap-4 h-16 px-6 border-b border-primary/10 bg-ivory/80 backdrop-blur-md transition-all duration-300",
      )}
    >
      <div className="flex-1 max-w-xl">
        <SearchBar size="default" />
      </div>

      <div className="flex items-center gap-3 flex-shrink-0">
        <button
          className="relative p-2 rounded-lg border border-primary/10 text-dark/50 hover:text-primary hover:border-primary/20 transition-all cursor-pointer"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          {unreadMessages > 0 && (
            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-secondary text-ivory text-[9px] font-bold flex items-center justify-center">
              {unreadMessages > 9 ? "9+" : unreadMessages}
            </span>
          )}
        </button>

        {organization && (
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-primary/10 bg-primary/3">
            <ShieldCheck className="h-3.5 w-3.5 text-primary/60" />
            <span className="text-xs font-semibold text-dark truncate max-w-[140px]">
              {organization.name}
            </span>
          </div>
        )}

        <button
          onClick={handleSignOut}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-secondary hover:text-secondary-light border border-secondary/15 hover:border-secondary/30 bg-secondary/5 transition-all cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Sign Out</span>
        </button>
      </div>
    </header>
  );
}
