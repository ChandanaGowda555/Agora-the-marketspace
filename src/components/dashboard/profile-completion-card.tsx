"use client";

import React from "react";
import { ProfileCompletion } from "./profile-completion";
import type { KybStatus } from "@/types/database";
import { cn } from "@/lib/utils";

interface ProfileCompletionCardProps {
  percentage: number;
  kybStatus?: KybStatus;
  label?: string;
  className?: string;
}

export function ProfileCompletionCard({
  percentage,
  kybStatus = "pending",
  label = "Profile Completion",
  className,
}: ProfileCompletionCardProps) {
  return (
    <div className={cn("rounded-xl border border-primary/10 bg-ivory/50 p-5", className)}>
      <h3 className="text-xs font-bold uppercase tracking-wider text-dark/60 mb-4">{label}</h3>
      <ProfileCompletion percentage={percentage} kybStatus={kybStatus} />
      {percentage < 100 && (
        <p className="text-[11px] text-dark/45 mt-4 leading-relaxed">
          Complete all steps to improve discoverability and trust across the ecosystem.
        </p>
      )}
    </div>
  );
}
