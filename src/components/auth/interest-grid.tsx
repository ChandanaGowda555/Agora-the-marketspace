"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface InterestGridProps {
  selectedInterests: string[];
  onChange: (interests: string[]) => void;
}

export const INTERESTS_OPTIONS = [
  "Software Development",
  "Artificial Intelligence",
  "Manufacturing",
  "PCB Design",
  "Injection Molding",
  "Industrial Automation",
  "Cloud",
  "Cybersecurity",
  "ERP",
  "Consulting",
  "Logistics",
  "Supply Chain",
  "Engineering",
  "Embedded Systems",
  "Legal",
  "Finance",
  "Education",
  "HR",
];

export function InterestGrid({ selectedInterests, onChange }: InterestGridProps) {
  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      onChange(selectedInterests.filter((item) => item !== interest));
    } else {
      onChange([...selectedInterests, interest]);
    }
  };

  return (
    <div className="grid grid-cols-2 gap-3 w-full font-sans select-none max-h-[300px] overflow-y-auto pr-1.5 custom-scrollbar">
      {INTERESTS_OPTIONS.map((interest) => {
        const isSelected = selectedInterests.includes(interest);

        return (
          <motion.div
            key={interest}
            whileHover={{ scale: 1.02, y: -0.5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => toggleInterest(interest)}
            className={cn(
              "flex items-center gap-3 p-3.5 rounded-xl border transition-all duration-200 cursor-pointer text-xs font-medium",
              isSelected
                ? "bg-primary/5 border-primary text-primary shadow-sm shadow-primary/5"
                : "bg-ivory/40 border-primary/10 text-dark/70 hover:border-primary/20 hover:text-dark"
            )}
          >
            {/* Custom Checkbox circle */}
            <div
              className={cn(
                "h-4 w-4 rounded flex items-center justify-center border transition-all duration-200",
                isSelected
                  ? "bg-primary border-primary text-ivory"
                  : "border-primary/20 bg-ivory/50"
              )}
            >
              {isSelected && <Check size={10} strokeWidth={3} />}
            </div>
            <span className="truncate">{interest}</span>
          </motion.div>
        );
      })}
    </div>
  );
}
