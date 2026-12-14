"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ActivityItem } from "@/types/database";
import {
  MessageSquare,
  Bookmark,
  Sparkles,
  Briefcase,
  User,
  ArrowRight,
} from "lucide-react";

const typeIcons: Record<ActivityItem["type"], React.ReactNode> = {
  message: <MessageSquare className="h-3.5 w-3.5" />,
  bookmark: <Bookmark className="h-3.5 w-3.5" />,
  service: <Sparkles className="h-3.5 w-3.5" />,
  project: <Briefcase className="h-3.5 w-3.5" />,
  capability: <Sparkles className="h-3.5 w-3.5" />,
  opportunity: <Briefcase className="h-3.5 w-3.5" />,
  profile: <User className="h-3.5 w-3.5" />,
};

function formatRelativeTime(timestamp: string): string {
  const diff = Date.now() - new Date(timestamp).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString();
}

interface RecentActivityProps {
  activities: ActivityItem[];
  className?: string;
}

export function RecentActivity({ activities, className }: RecentActivityProps) {
  if (activities.length === 0) {
    return (
      <div className={cn("text-center py-8 text-xs text-dark/40", className)}>
        No recent activity yet.
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {activities.map((activity, idx) => (
        <motion.div
          key={activity.id}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.05 }}
        >
          {activity.href ? (
            <Link
              href={activity.href}
              className="flex items-start gap-3 p-3 rounded-xl hover:bg-primary/5 transition-colors group"
            >
              <div className="p-2 rounded-lg bg-primary/5 border border-primary/10 text-primary flex-shrink-0">
                {typeIcons[activity.type]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-dark group-hover:text-primary transition-colors truncate">
                  {activity.title}
                </p>
                <p className="text-[11px] text-dark/50 truncate">{activity.description}</p>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <span className="text-[10px] text-dark/35">{formatRelativeTime(activity.timestamp)}</span>
                <ArrowRight className="h-3 w-3 text-dark/20 group-hover:text-primary transition-colors" />
              </div>
            </Link>
          ) : (
            <div className="flex items-start gap-3 p-3">
              <div className="p-2 rounded-lg bg-primary/5 border border-primary/10 text-primary flex-shrink-0">
                {typeIcons[activity.type]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-dark truncate">{activity.title}</p>
                <p className="text-[11px] text-dark/50 truncate">{activity.description}</p>
              </div>
              <span className="text-[10px] text-dark/35 flex-shrink-0">
                {formatRelativeTime(activity.timestamp)}
              </span>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
