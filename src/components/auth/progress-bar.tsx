"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ProgressBarProps {
  currentStep: number; // 0, 1, 2, 3
  totalSteps?: number; // default 4
  stepsLabels?: string[];
}

export function ProgressBar({
  currentStep,
  totalSteps = 4,
  stepsLabels = ["Objectives", "Organization", "Interests", "Profile"],
}: ProgressBarProps) {
  const percentage = Math.min(
    100,
    Math.round(((currentStep + 1) / totalSteps) * 100)
  );

  return (
    <div className="w-full flex flex-col gap-4 font-sans select-none">
      {/* Percentage Header */}
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider">
        <span className="text-dark/50">Setup Progress</span>
        <span className="text-secondary font-mono font-bold">{percentage}%</span>
      </div>

      {/* Track bar segments */}
      <div className="flex gap-2 w-full">
        {Array.from({ length: totalSteps }).map((_, idx) => {
          const isCompleted = idx < currentStep;
          const isActive = idx === currentStep;

          return (
            <div
              key={idx}
              className="h-1 flex-1 bg-primary/5 rounded-full overflow-hidden relative"
            >
              {(isCompleted || isActive) && (
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className={cn(
                    "absolute top-0 left-0 h-full rounded-full",
                    isCompleted ? "bg-primary" : "bg-secondary"
                  )}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Step description labels */}
      <div className="flex justify-between items-center text-[10px] text-dark/40 font-medium tracking-wide">
        {stepsLabels.map((label, idx) => {
          const isCompleted = idx < currentStep;
          const isActive = idx === currentStep;

          return (
            <span
              key={idx}
              className={cn(
                "transition-all duration-300",
                isActive && "text-secondary font-semibold scale-105",
                isCompleted && "text-primary font-medium"
              )}
            >
              {label}
            </span>
          );
        })}
      </div>
    </div>
  );
}
