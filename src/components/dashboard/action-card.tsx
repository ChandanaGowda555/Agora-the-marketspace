"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { LucideIcon, ArrowRight } from "lucide-react";

interface ActionCardProps {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  accent?: "primary" | "secondary" | "accent";
  className?: string;
}

const accentStyles = {
  primary: "group-hover:border-primary/30 group-hover:bg-primary/5",
  secondary: "group-hover:border-secondary/30 group-hover:bg-secondary/5",
  accent: "group-hover:border-accent/30 group-hover:bg-accent/5",
};

const iconAccent = {
  primary: "text-primary bg-primary/10 border-primary/15",
  secondary: "text-secondary bg-secondary/10 border-secondary/15",
  accent: "text-accent bg-accent/10 border-accent/15",
};

export function ActionCard({
  title,
  description,
  href,
  icon: Icon,
  accent = "primary",
  className,
}: ActionCardProps) {
  return (
    <Link href={href} className={cn("block group", className)}>
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        className={cn(
          "relative flex flex-col gap-4 p-6 rounded-2xl border border-primary/10 bg-ivory/60 backdrop-blur-md transition-all duration-300 h-full",
          accentStyles[accent]
        )}
      >
        <div className={cn("p-3 rounded-xl border w-fit", iconAccent[accent])}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex flex-col gap-1.5 flex-1">
          <h3 className="text-sm font-bold text-dark group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-xs text-dark/55 leading-relaxed font-light">{description}</p>
        </div>
        <div className="flex items-center gap-1 text-[11px] font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
          <span>Get started</span>
          <ArrowRight className="h-3 w-3" />
        </div>
      </motion.div>
    </Link>
  );
}
