"use client";

import React from "react";
import { motion } from "framer-motion";
import { FilePlus2, Cpu, BadgeCheck, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Step {
  number: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  badge: string;
}

const steps: Step[] = [
  {
    number: "01",
    icon: FilePlus2,
    title: "Post Project Specifications",
    badge: "Requirements Sourcing",
    description: "Upload your functional specification sheets, CAD blueprints, Gerber schematics, or software mockups in our secure cleanroom escrow.",
  },
  {
    number: "02",
    icon: Cpu,
    title: "AI Translates & Matches",
    badge: "Neural Analysis",
    description: "Agora's AI translates technical requirements, validates component bills of materials (BOM), and matches you with ISO-certified vendors.",
  },
  {
    number: "03",
    icon: BadgeCheck,
    title: "Discover Verified Partners",
    badge: "Audited Selection",
    description: "Review detailed bids compiled with pre-negotiated freight rates, KYB verification indices, prior audit logs, and compliance scorecards.",
  },
  {
    number: "04",
    icon: Zap,
    title: "Build & Ship Together",
    badge: "Escrow Pipeline",
    description: "Fund milestones securely. Track precision quality inspections on the factory floor, export customs, and final shipping logistics in real-time.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-ivory border-t border-primary/5 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-secondary">
            Process Timeline
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-dark">
            From Blueprint to Final Delivery
          </h2>
          <p className="font-sans text-base text-dark/70 leading-relaxed">
            Agora maps your global supply chain coordinates automatically. Discover how our system accelerates secure multi-vendor procurement pipelines.
          </p>
        </div>

        {/* Steps Grid with Connectors */}
        <div className="relative">
          
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[45px] left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-primary/10 via-secondary/25 to-primary/10 z-0">
            {/* Animated Flow Dot */}
            <motion.div
              animate={{ left: ["0%", "100%"] }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              className="absolute top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-secondary shadow-md shadow-secondary/50"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  className="flex flex-col items-center text-center lg:items-start lg:text-left group"
                >
                  {/* Step Bubble */}
                  <div className="relative mb-6">
                    <div className="h-20 w-20 rounded-2xl bg-ivory border-2 border-primary/15 group-hover:border-secondary group-hover:shadow-md group-hover:shadow-secondary/5 flex items-center justify-center text-primary group-hover:text-secondary transition-all duration-300">
                      <Icon className="h-8 w-8" />
                    </div>
                    
                    {/* Index Bubble */}
                    <div className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-secondary text-white text-[10px] font-extrabold flex items-center justify-center shadow-sm">
                      {step.number}
                    </div>
                  </div>

                  {/* Step Content */}
                  <span className="text-[10px] font-extrabold tracking-widest text-dark/40 uppercase">
                    {step.badge}
                  </span>
                  <h3 className="font-sans text-base font-bold text-dark mt-2.5 group-hover:text-secondary transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="font-sans text-xs text-dark/60 leading-relaxed mt-2 max-w-xs">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
