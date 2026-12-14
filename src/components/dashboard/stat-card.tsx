"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  className?: string;
}

export function StatCard({ label, value, icon: Icon, trend, className }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "flex items-center gap-4 p-4 rounded-xl border border-primary/10 bg-ivory/50 backdrop-blur-sm",
        className
      )}
    >
      <div className="flex-shrink-0 p-2.5 rounded-lg bg-primary/5 border border-primary/10">
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div className="flex flex-col min-w-0">
        <span className="text-[10px] font-bold uppercase tracking-wider text-dark/45 truncate">
          {label}
        </span>
        <span className="text-lg font-semibold text-dark leading-tight">{value}</span>
        {trend && (
          <span className="text-[10px] text-dark/40 font-medium mt-0.5">{trend}</span>
        )}
      </div>
    </motion.div>
  );
}
