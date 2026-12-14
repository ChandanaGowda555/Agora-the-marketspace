"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layers, Library, Compass, Cpu } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatItem {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
  description: string;
}

const stats: StatItem[] = [
  {
    icon: Layers,
    value: "3,000+",
    label: "Specialized Services",
    description: "From micro-precision 5-axis CNC runs to custom enterprise neural network layers.",
  },
  {
    icon: Library,
    value: "150+",
    label: "Service Categories",
    description: "Granular sub-categories ensuring you match directly with optimal equipment setups.",
  },
  {
    icon: Compass,
    value: "50+",
    label: "Sourced Industries",
    description: "Active procurement nodes across life sciences, heavy industry, aerospace, and clean grid technologies.",
  },
  {
    icon: Cpu,
    value: "1,000+",
    label: "Machinery & Tech Tokens",
    description: "Sourced equipment catalogs matching specific vendor toolings, controllers, and packages.",
  },
];

export function Stats() {
  return (
    <section className="py-24 bg-dark text-ivory relative border-t border-primary/20 overflow-hidden">
      {/* Visual Design Background Grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(250,249,245,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(250,249,245,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Statistics Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-secondary">
            Global Marketplace Scale
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Agora Sourcing Infrastructure by the Numbers
          </h2>
          <p className="font-sans text-base text-ivory/60 leading-relaxed">
            Our multi-tenant catalog updates in real-time, mapping capabilities and hardware assets across our distributed vendor network.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="group relative"
              >
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none" />
                <Card glow={false} className="bg-dark-muted/40 border border-ivory/10 hover:border-primary/30 p-6 flex flex-col justify-between h-full transition-all duration-300">
                  <div>
                    <div className="p-3 rounded-xl bg-ivory/5 border border-ivory/10 text-secondary w-fit mb-6 group-hover:bg-secondary/10 transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    
                    {/* Big Numbers */}
                    <div className="font-sans text-4xl font-extrabold tracking-tight text-white mb-2">
                      {item.value}
                    </div>
                    
                    <h3 className="font-sans text-sm font-bold text-ivory">
                      {item.label}
                    </h3>
                  </div>

                  <p className="font-sans text-xs text-ivory/50 leading-relaxed mt-4 pt-4 border-t border-ivory/5">
                    {item.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
