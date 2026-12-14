"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ActionCard } from "@/components/dashboard/action-card";
import { StatCard } from "@/components/dashboard/stat-card";
import { SearchBar } from "@/components/dashboard/search-bar";
import { ProfileCompletion } from "@/components/dashboard/profile-completion";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { Card } from "@/components/ui/card";
import { useOrganization } from "@/hooks/use-organization";
import {
  fetchDashboardStats,
  fetchRecentActivity,
} from "@/lib/dashboard/queries";
import type { DashboardStats, ActivityItem } from "@/types/database";
import {
  Compass,
  Rocket,
  Briefcase,
  Share2,
  MessageSquare,
  Sparkles,
  Bookmark,
  ShieldCheck,
  FolderOpen,
} from "lucide-react";

const PRIMARY_ACTIONS = [
  {
    title: "Find Services",
    description: "Search the ecosystem for specialized services from trusted organizations.",
    href: "/dashboard/marketplace?tab=capabilities",
    icon: Compass,
    accent: "primary" as const,
  },
  {
    title: "List Services",
    description: "Add your organization's services and become discoverable to peers.",
    href: "/dashboard/capabilities/new",
    icon: Rocket,
    accent: "secondary" as const,
  },
  {
    title: "Post Project",
    description: "Share business requirements and open collaboration projects.",
    href: "/dashboard/opportunities/new",
    icon: Briefcase,
    accent: "primary" as const,
  },
  {
    title: "Browse Projects",
    description: "Browse open projects and find alignment with your organization.",
    href: "/dashboard/marketplace?tab=opportunities",
    icon: Share2,
    accent: "accent" as const,
  },
];

export default function DashboardPage() {
  const { organization, profile, orgId } = useOrganization();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activities, setActivities] = useState<ActivityItem[]>([]);

  useEffect(() => {
    if (!orgId) return;
    fetchDashboardStats(orgId).then(setStats);
    fetchRecentActivity().then(setActivities);
  }, [orgId]);

  return (
    <div className="flex flex-col gap-8">
      {/* Welcome header */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-secondary">
            Welcome Back
          </span>
          <h1 className="font-serif text-3xl lg:text-4xl text-dark font-normal tracking-tight">
            <span className="italic text-primary font-medium">{organization?.name}</span>
          </h1>
          <p className="text-sm text-dark/55 font-light max-w-xl mt-1">
            Your organization workspace — find services, list services, post projects, and collaborate across the Agora ecosystem.
          </p>
        </div>
        {stats && profile && (
          <ProfileCompletion
            percentage={stats.profileCompletion}
            kybStatus={stats.kybStatus}
          />
        )}
      </motion.section>

      {/* Global search */}
      <section>
        <SearchBar size="large" />
      </section>

      {/* KPI stats */}
      {stats && (
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <StatCard label="Profile" value={`${stats.profileCompletion}%`} icon={ShieldCheck} />
          <StatCard
            label="KYB Status"
            value={stats.kybStatus.replace("_", " ")}
            icon={ShieldCheck}
            className="capitalize"
          />
          <StatCard label="Unread Messages" value={stats.unreadMessages} icon={MessageSquare} />
          <StatCard label="Open Projects" value={stats.openOpportunities} icon={FolderOpen} />
          <StatCard label="Listed Services" value={stats.publishedCapabilities} icon={Sparkles} />
          <StatCard label="Saved Organizations" value={stats.savedOrganizations} icon={Bookmark} />
        </section>
      )}

      {/* Primary actions */}
      <section className="flex flex-col gap-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-dark/50">Primary Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRIMARY_ACTIONS.map((action, idx) => (
            <motion.div
              key={action.href}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <ActionCard {...action} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recent activity */}
      <section>
        <Card glow={false} className="p-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-dark/50 mb-4">
            Recent Activity
          </h2>
          <RecentActivity activities={activities} />
        </Card>
      </section>
    </div>
  );
}
