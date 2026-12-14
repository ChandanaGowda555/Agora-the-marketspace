"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { KybStatus } from "@/types/database";
import { ShieldCheck, AlertCircle } from "lucide-react";

interface ProfileCompletionProps {
  percentage: number;
  kybStatus: KybStatus;
  className?: string;
}

const kybLabels: Record<KybStatus, { label: string; color: string }> = {
  pending: { label: "KYB Pending", color: "text-accent" },
  in_review: { label: "KYB In Review", color: "text-secondary" },
  verified: { label: "KYB Verified", color: "text-emerald-600" },
  rejected: { label: "KYB Rejected", color: "text-red-500" },
};

export function ProfileCompletion({ percentage, kybStatus, className }: ProfileCompletionProps) {
  const kyb = kybLabels[kybStatus];
  const circumference = 2 * Math.PI * 36;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className={cn("flex items-center gap-5", className)}>
      <div className="relative flex-shrink-0">
        <svg width="88" height="88" viewBox="0 0 88 88" className="-rotate-90">
          <circle cx="44" cy="44" r="36" fill="none" stroke="rgba(44,74,62,0.08)" strokeWidth="6" />
          <motion.circle
            cx="44"
            cy="44"
            r="36"
            fill="none"
            stroke="#2C4A3E"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-bold text-dark">{percentage}%</span>
          <span className="text-[9px] text-dark/40 font-medium uppercase tracking-wider">Complete</span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h4 className="text-xs font-bold text-dark/70 uppercase tracking-wider">Profile Status</h4>
        <div className={cn("flex items-center gap-1.5 text-xs font-semibold", kyb.color)}>
          {kybStatus === "verified" ? (
            <ShieldCheck className="h-3.5 w-3.5" />
          ) : (
            <AlertCircle className="h-3.5 w-3.5" />
          )}
          <span>{kyb.label}</span>
        </div>
        {percentage < 100 && (
          <p className="text-[11px] text-dark/45 leading-relaxed max-w-[200px]">
            Complete your profile to improve discoverability across the ecosystem.
          </p>
        )}
      </div>
    </div>
  );
}
