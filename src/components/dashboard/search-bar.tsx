"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sparkles, Building2, Layers, Cpu, Factory, Briefcase, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { globalSearch } from "@/lib/dashboard/queries";
import type { SearchResult } from "@/types/database";

const typeIcons: Record<SearchResult["type"], React.ReactNode> = {
  organization: <Building2 className="h-3.5 w-3.5" />,
  service: <Layers className="h-3.5 w-3.5" />,
  capability: <Sparkles className="h-3.5 w-3.5" />,
  project: <Briefcase className="h-3.5 w-3.5" />,
  technology: <Cpu className="h-3.5 w-3.5" />,
  industry: <Factory className="h-3.5 w-3.5" />,
  opportunity: <Briefcase className="h-3.5 w-3.5" />,
};

const typeLabels: Record<SearchResult["type"], string> = {
  organization: "Organization",
  service: "Service",
  capability: "Service",
  project: "Project",
  technology: "Technology",
  industry: "Industry",
  opportunity: "Project",
};

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  size?: "default" | "large";
}

export function SearchBar({
  placeholder = "Search organizations, services, projects, technologies, industries…",
  className,
  size = "default",
}: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const performSearch = useCallback(async (q: string) => {
    if (!q.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const data = await globalSearch(q);
      setResults(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => performSearch(query), 250);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query, performSearch]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navigate = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open || results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      navigate(results[activeIndex].href);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <div
        className={cn(
          "relative flex items-center gap-3 rounded-xl border border-primary/10 bg-ivory/70 backdrop-blur-sm transition-all",
          open && "border-primary/25 shadow-md shadow-primary/5",
          size === "large" ? "px-5 py-3.5" : "px-4 py-2.5"
        )}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 text-primary/50 animate-spin flex-shrink-0" />
        ) : (
          <Search className="h-4 w-4 text-primary/50 flex-shrink-0" />
        )}
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={cn(
            "flex-1 bg-transparent outline-none text-dark placeholder:text-dark/35 font-sans",
            size === "large" ? "text-sm" : "text-xs"
          )}
        />
        <div className="hidden sm:flex items-center gap-1.5 text-[10px] text-dark/30 font-medium">
          <Sparkles className="h-3 w-3" />
          <span>AI-ready</span>
        </div>
      </div>

      <AnimatePresence>
        {open && query.trim() && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-2 z-50 rounded-xl border border-primary/10 bg-ivory shadow-xl shadow-primary/5 overflow-hidden"
          >
            {results.length === 0 && !loading ? (
              <div className="px-4 py-6 text-center text-xs text-dark/45">
                No results for &ldquo;{query}&rdquo;
              </div>
            ) : (
              <ul className="max-h-72 overflow-y-auto py-1">
                {results.map((result, idx) => (
                  <li key={`${result.type}-${result.id}`}>
                    <button
                      onClick={() => navigate(result.href)}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors",
                        idx === activeIndex ? "bg-primary/5" : "hover:bg-primary/5"
                      )}
                    >
                      <span className="text-primary/60">{typeIcons[result.type]}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-dark truncate">{result.title}</p>
                        {result.subtitle && (
                          <p className="text-[10px] text-dark/45 truncate">{result.subtitle}</p>
                        )}
                      </div>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-dark/30">
                        {typeLabels[result.type]}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
