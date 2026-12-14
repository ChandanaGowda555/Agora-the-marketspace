"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Sidebar } from "./sidebar";
import { TopNavigation } from "./top-navigation";
import { AgoraLogo } from "@/components/ui/logo";
import { useOrganization } from "@/hooks/use-organization";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const { organization, loading } = useOrganization();

  if (loading) {
    return (
      <div className="min-h-screen bg-ivory bg-grid-pattern flex flex-col items-center justify-center gap-5 font-sans">
        <AgoraLogo layout="horizontal" size="lg" />
        <span className="text-[11px] font-bold text-secondary uppercase tracking-widest animate-pulse">
          Loading workspace...
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory bg-grid-pattern text-dark font-sans">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />

      <div
        className={cn(
          "flex flex-col min-h-screen transition-all duration-300",
          collapsed ? "ml-[84px]" : "ml-[280px]"
        )}
      >
        <TopNavigation
          organization={organization}
          sidebarCollapsed={collapsed}
        />

        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
