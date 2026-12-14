"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface AuthCardProps {
  children: React.ReactNode;
  className?: string;
}

export function AuthCard({ children, className }: AuthCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <Card
        glow={true}
        className={cn(
          "w-full bg-ivory/40 border border-primary/10 shadow-xl shadow-primary/5 rounded-2xl p-8 backdrop-blur-lg relative overflow-hidden",
          className
        )}
      >
        {/* Subtle decorative glow overlay */}
        <div className="absolute -top-[150px] -right-[150px] w-[300px] h-[300px] bg-secondary/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-[150px] -left-[150px] w-[300px] h-[300px] bg-accent/5 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative z-10 flex flex-col gap-6">
          {children}
        </div>
      </Card>
    </motion.div>
  );
}
