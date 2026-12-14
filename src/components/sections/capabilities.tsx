"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code,
  Brain,
  Cpu,
  Layers,
  Settings,
  Cloud,
  ShieldAlert,
  Database,
  FileText,
  Truck,
  Shuffle,
  Briefcase,
  Coins,
  Wrench,
  Users,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  Search,
  Sparkles,
} from "lucide-react";
import { capabilities, Capability } from "@/data/capabilities";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

// Map icon string to Lucide component
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code,
  Brain,
  Cpu,
  CircuitBoard: Cpu, // fallback to Cpu if CircuitBoard is not imported
  Layers,
  Settings,
  Microchip: Settings, // fallback
  Cloud,
  ShieldAlert,
  Database,
  FileText,
  Truck,
  Shuffle,
  Briefcase,
  Coins,
  Wrench,
  Users,
  GraduationCap,
};

export function Capabilities() {
  const [activeTab, setActiveTab] = useState<"all" | "technology" | "industrial" | "business">("all");
  const [expanded, setExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCapabilities = useMemo(() => {
    return capabilities.filter((cap) => {
      const matchesCategory = activeTab === "all" || cap.category === activeTab;
      const matchesSearch = cap.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            cap.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  // If collapsed and no search query active, show only 8 items
  const displayedCapabilities = useMemo(() => {
    if (expanded || searchQuery !== "") {
      return filteredCapabilities;
    }
    return filteredCapabilities.slice(0, 8);
  }, [filteredCapabilities, expanded, searchQuery]);

  const hasMore = filteredCapabilities.length > 8 && searchQuery === "";

  return (
    <section id="services" className="py-24 bg-ivory bg-dot-pattern border-t border-primary/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-secondary">
              Capabilities Grid
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-dark mt-2">
              Explore Our Comprehensive Service Matrix
            </h2>
            <p className="font-sans text-sm text-dark/75 mt-3 leading-relaxed">
              Find best-in-class partners across primary vectors. Filter by domain or search by specific business needs. The grid expands to accommodate thousands of specialized categories.
            </p>
          </div>
          
          {/* Search bar inside capabilities */}
          <div className="relative w-full md:max-w-xs">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-primary/40" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services (e.g. CNC, PCB)..."
              className="block w-full pl-10 pr-4 py-2 border border-primary/10 rounded-xl bg-ivory/60 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm placeholder:text-dark/40"
            />
          </div>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-primary/5 pb-4">
          {[
            { id: "all", label: "All Sectors" },
            { id: "technology", label: "Technology & Software" },
            { id: "industrial", label: "Industrial & Manufacturing" },
            { id: "business", label: "Corporate & Consulting" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setExpanded(false); // reset expanded when category changes
              }}
              className={`px-4 py-2 text-xs font-bold tracking-wider uppercase rounded-xl transition-all cursor-pointer border ${
                activeTab === tab.id
                  ? "bg-primary text-ivory border-primary"
                  : "bg-ivory border-primary/10 text-dark/70 hover:bg-primary/5"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Capabilities Grid */}
        <motion.div 
          layout="position"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {displayedCapabilities.map((cap) => {
              const Icon = iconMap[cap.iconName] || Code;
              return (
                <motion.div
                  key={cap.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="glass-card h-full flex flex-col hover:border-primary/30 hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-start justify-between gap-2">
                      <div className="p-2.5 rounded-lg bg-primary/5 border border-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex flex-col items-end text-[10px] font-extrabold text-dark/40">
                        <span>{cap.vendorCount} VENDORS</span>
                        <span className="text-secondary">{cap.projectCount} RUNS</span>
                      </div>
                    </div>
                    <div className="mt-4 flex-1">
                      <h3 className="font-sans text-sm font-bold text-dark">{cap.name}</h3>
                      <p className="font-sans text-xs text-dark/70 leading-relaxed mt-2">
                        {cap.description}
                      </p>
                    </div>
                    <div className="border-t border-primary/5 pt-3.5 mt-4 flex items-center justify-between text-[11px] font-bold text-primary">
                      <span className="capitalize text-[10px] text-dark/40 tracking-wider">
                        {cap.category} SOURCING
                      </span>
                      <Link href="/login" className="hover:underline flex items-center gap-0.5 text-secondary">
                        Succeed →
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Empty Search State */}
        {filteredCapabilities.length === 0 && (
          <div className="text-center py-16">
            <p className="text-sm font-bold text-dark/40 uppercase">No matched capabilities</p>
            <p className="text-xs text-dark/50 mt-1">Try another search or reset category tabs.</p>
          </div>
        )}

        {/* Expand / Collapse Button */}
        {hasMore && (
          <div className="flex justify-center mt-10">
            <Button
              variant="outline"
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-2 py-2.5"
            >
              {expanded ? (
                <>
                  Collapse Services Matrix
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  Expand All Services ({capabilities.length})
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        )}

      </div>
    </section>
  );
}
