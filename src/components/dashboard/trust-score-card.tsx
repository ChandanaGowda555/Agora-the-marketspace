"use client";

import React from "react";
import { Shield, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrustScoreCardProps {
  score: number;
  className?: string;
}

export function TrustScoreCard({ score, className }: TrustScoreCardProps) {
  const level = score >= 70 ? "High" : score >= 40 ? "Growing" : "Building";

  return (
    <div className={cn("rounded-xl border border-primary/10 bg-ivory/50 p-5", className)}>
      <div className="flex items-center gap-2 mb-3">
        <Shield className="h-4 w-4 text-primary" />
        <h3 className="text-xs font-bold uppercase tracking-wider text-dark/60">Agora Trust Score</h3>
      </div>
      <div className="flex items-end gap-2">
        <span className="text-3xl font-bold text-dark">{score}</span>
        <span className="text-sm text-dark/40 mb-1">/ 100</span>
      </div>
      <p className="text-[11px] text-dark/50 mt-2 flex items-center gap-1">
        <TrendingUp className="h-3 w-3 text-secondary" />
        {level} — complete certifications, showcases, and KYB to improve.
      </p>
      <div className="mt-3 h-1.5 rounded-full bg-primary/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500"
          style={{ width: `${Math.min(score, 100)}%` }}
        />
      </div>
    </div>
  );
}
