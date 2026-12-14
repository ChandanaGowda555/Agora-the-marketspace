"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";
import { isBookmarked, toggleBookmark } from "@/lib/dashboard/queries";
import type { BookmarkType } from "@/types/database";

interface BookmarkButtonProps {
  orgId: string;
  targetId: string;
  type: BookmarkType;
  className?: string;
  size?: "sm" | "md";
}

export function BookmarkButton({
  orgId,
  targetId,
  type,
  className,
  size = "sm",
}: BookmarkButtonProps) {
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    isBookmarked(orgId, targetId, type).then(setSaved);
  }, [orgId, targetId, type]);

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (loading) return;
    setLoading(true);
    try {
      const nowSaved = await toggleBookmark(orgId, targetId, type);
      setSaved(nowSaved);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={handleToggle}
      disabled={loading}
      aria-label={saved ? "Remove bookmark" : "Save bookmark"}
      className={cn(
        "rounded-lg border transition-all cursor-pointer flex items-center justify-center",
        saved
          ? "bg-secondary/10 border-secondary/25 text-secondary"
          : "bg-ivory/60 border-primary/10 text-dark/40 hover:text-secondary hover:border-secondary/20",
        size === "sm" ? "p-1.5" : "p-2",
        className
      )}
    >
      <Bookmark className={cn(size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4", saved && "fill-current")} />
    </motion.button>
  );
}
