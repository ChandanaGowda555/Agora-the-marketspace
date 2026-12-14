"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, Quote, MapPin, Activity, ShieldCheck, TrendingDown, RefreshCcw } from "lucide-react";
import { caseStudies, CaseStudy } from "@/data/caseStudies";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function CaseStudies() {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  return (
    <section id="case-studies" className="py-24 bg-ivory border-t border-primary/5 relative">
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-secondary">
              Case Studies
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-dark mt-2">
              Featured Business Journeys
            </h2>
            <p className="font-sans text-sm text-dark/70 mt-3 leading-relaxed">
              Explore how global enterprise clients leveraged Agora to streamline procurement, optimize capital expenditures, and mitigate operational risks.
            </p>
          </div>
          <Button variant="outline" className="hidden md:flex items-center gap-2">
            View All Reports <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {caseStudies.map((cs) => (
            <Card
              key={cs.id}
              className="glass-card hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 group cursor-pointer transition-all duration-300 flex flex-col justify-between"
              onClick={() => setSelectedCase(cs)}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <Badge variant="secondary" className="bg-secondary/5 text-secondary border-secondary/15">
                    {cs.industry}
                  </Badge>
                  <div className="text-[10px] font-extrabold text-dark/40 uppercase flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-primary" /> {cs.location.split("/")[0]}
                  </div>
                </div>

                <h3 className="font-sans text-xl font-bold text-dark group-hover:text-primary transition-colors duration-200">
                  {cs.title}
                </h3>
                
                <p className="font-sans text-xs text-dark/75 leading-relaxed mt-3">
                  {cs.summary}
                </p>

                {/* Key Metrics Widgets */}
                <div className="grid grid-cols-3 gap-2.5 my-6 border-y border-primary/5 py-4">
                  {cs.metrics.map((m, idx) => (
                    <div key={idx} className="text-center">
                      <p className="text-lg font-extrabold text-secondary">{m.value}</p>
                      <p className="text-[9px] font-bold text-dark/50 uppercase mt-0.5">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-bold text-primary pt-2">
                <div className="flex flex-wrap gap-1 max-w-[70%]">
                  {cs.servicesUsed.slice(0, 3).map((s) => (
                    <span key={s} className="text-[9px] bg-primary/5 text-primary px-2 py-0.5 rounded-full border border-primary/5">
                      {s}
                    </span>
                  ))}
                  {cs.servicesUsed.length > 3 && (
                    <span className="text-[9px] text-dark/40 px-1.5 py-0.5">
                      +{cs.servicesUsed.length - 3} more
                    </span>
                  )}
                </div>
                <span className="group-hover:translate-x-1.5 transition-transform text-secondary flex items-center gap-0.5">
                  Read Report →
                </span>
              </div>
            </Card>
          ))}
        </div>

      </div>

      {/* Slide-over Full Screen Modal Drawer (Deloitte Style) */}
      <AnimatePresence>
        {selectedCase && (
          <div className="fixed inset-0 z-50 flex justify-end overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCase(null)}
              className="absolute inset-0 bg-dark"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className="relative w-full max-w-4xl bg-ivory h-full shadow-2xl flex flex-col z-10 border-l border-primary/20"
            >
              
              {/* Modal Header */}
              <div className="border-b border-primary/10 px-6 py-4 flex items-center justify-between bg-ivory-dark/40 backdrop-blur-md sticky top-0 z-20">
                <div className="flex items-center gap-2">
                  <svg className="h-5 w-5 text-primary" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" className="opacity-20" />
                    <path d="M50 15 L80 75 H20 Z" stroke="currentColor" strokeWidth="8" strokeLinejoin="round" />
                    <circle cx="50" cy="48" r="8" fill="#C86A4B" />
                  </svg>
                  <span className="text-xs font-extrabold tracking-widest text-dark/40 uppercase">
                    Agora Executive Report
                  </span>
                </div>
                <button
                  onClick={() => setSelectedCase(null)}
                  className="p-2 text-dark/60 hover:text-dark rounded-full hover:bg-primary/5 transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable Report Content */}
              <div className="flex-1 overflow-y-auto px-6 py-8 md:px-10 md:py-12 space-y-10">
                
                {/* Editorial Cover Details */}
                <div className="space-y-4">
                  <Badge variant="secondary" className="bg-secondary/5 text-secondary border-secondary/15 font-bold uppercase tracking-wider">
                    Deloitte Sourcing Methodology
                  </Badge>
                  <h1 className="font-serif text-3xl md:text-4xl font-bold text-dark leading-tight">
                    {selectedCase.title}
                  </h1>
                  <p className="font-sans text-sm text-dark/70 italic leading-relaxed border-l-2 border-secondary pl-4 py-1">
                    {selectedCase.tagline}
                  </p>
                  
                  {/* Meta Stats Panel */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-primary/5 rounded-2xl p-5 border border-primary/5 text-xs mt-6">
                    <div>
                      <span className="block text-dark/40 uppercase font-bold tracking-wider mb-1">Industry</span>
                      <strong className="text-dark font-sans">{selectedCase.industry}</strong>
                    </div>
                    <div>
                      <span className="block text-dark/40 uppercase font-bold tracking-wider mb-1">Corporate Client</span>
                      <strong className="text-dark font-sans">{selectedCase.clientName}</strong>
                    </div>
                    <div>
                      <span className="block text-dark/40 uppercase font-bold tracking-wider mb-1">Geographic Coordinates</span>
                      <strong className="text-dark font-sans">{selectedCase.location}</strong>
                    </div>
                    <div>
                      <span className="block text-dark/40 uppercase font-bold tracking-wider mb-1">Report Version</span>
                      <strong className="text-dark font-sans">Deloitte.Intel.v4</strong>
                    </div>
                  </div>
                </div>

                {/* Challenge & Solution Side-by-side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-primary/10 pt-8">
                  <div>
                    <h3 className="font-sans text-xs font-bold text-secondary uppercase tracking-widest mb-3 flex items-center gap-1.5">
                      <TrendingDown className="h-4 w-4" /> Operational Impasse
                    </h3>
                    <p className="font-sans text-xs text-dark/80 leading-relaxed">
                      {selectedCase.challenge}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-sans text-xs font-bold text-primary uppercase tracking-widest mb-3 flex items-center gap-1.5">
                      <Activity className="h-4 w-4" /> Sourcing Resolution
                    </h3>
                    <p className="font-sans text-xs text-dark/80 leading-relaxed">
                      {selectedCase.solution}
                    </p>
                  </div>
                </div>

                {/* Sourcing Services List */}
                <div className="border-t border-primary/10 pt-8">
                  <h3 className="font-sans text-xs font-bold text-dark uppercase tracking-widest mb-4">
                    Procured Services Ledger
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCase.servicesUsed.map((service) => (
                      <span
                        key={service}
                        className="text-[11px] font-bold bg-ivory-dark border border-primary/10 text-dark px-3 py-1.5 rounded-xl"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Deloitte Methodological Deep Dives */}
                <div className="border-t border-primary/10 pt-8 space-y-8">
                  <h3 className="font-serif text-lg font-bold text-dark border-b border-primary/5 pb-2">
                    Methodology & Risk Frameworks
                  </h3>
                  
                  {/* Sourcing Process */}
                  <div className="space-y-3">
                    <h4 className="font-sans text-xs font-extrabold text-primary uppercase tracking-wider flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-primary" /> Sourcing Process & Timeline
                    </h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs text-dark/75">
                      {selectedCase.sourcingProcess.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Risk Management */}
                  <div className="space-y-3">
                    <h4 className="font-sans text-xs font-extrabold text-primary uppercase tracking-wider flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-primary" /> Geopolitical & Supply Risk Management
                    </h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs text-dark/75">
                      {selectedCase.riskManagement.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Vendor Verification */}
                  <div className="space-y-3">
                    <h4 className="font-sans text-xs font-extrabold text-primary uppercase tracking-wider flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-primary" /> Rigorous Vendor Verification Protocols
                    </h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs text-dark/75">
                      {selectedCase.vendorVerification.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Cost Optimization */}
                  <div className="space-y-3">
                    <h4 className="font-sans text-xs font-extrabold text-primary uppercase tracking-wider flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-primary" /> Cost Optimization Matrix
                    </h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs text-dark/75">
                      {selectedCase.costOptimization.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Supply Chain Resilience */}
                  <div className="space-y-3">
                    <h4 className="font-sans text-xs font-extrabold text-primary uppercase tracking-wider flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-primary" /> Long-Term Supply Chain Resilience
                    </h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs text-dark/75">
                      {selectedCase.supplyChainResilience.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Client Testimonial (Deloitte Editorial Quote Callout) */}
                <div className="bg-secondary/5 rounded-2xl p-6 border border-secondary/15 relative overflow-hidden mt-6">
                  <Quote className="absolute right-4 bottom-2 h-20 w-20 text-secondary/5 -rotate-12 pointer-events-none" />
                  <p className="font-serif text-sm italic text-dark/95 leading-relaxed relative z-10">
                    "{selectedCase.testimonial.quote}"
                  </p>
                  <div className="mt-4 flex items-center gap-3 relative z-10">
                    <div className="h-9 w-9 rounded-full bg-secondary text-white font-serif font-bold text-xs flex items-center justify-center">
                      {selectedCase.testimonial.author.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-dark">{selectedCase.testimonial.author}</h5>
                      <p className="text-[10px] text-dark/50">{selectedCase.testimonial.role}, <strong className="text-secondary">{selectedCase.testimonial.company}</strong></p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Modal Footer */}
              <div className="border-t border-primary/10 px-6 py-4 bg-ivory-dark/40 backdrop-blur-md sticky bottom-0 z-20 flex justify-end gap-3">
                <Button variant="outline" size="sm" onClick={() => setSelectedCase(null)}>
                  Close Report
                </Button>
                <Button variant="primary" size="sm" onClick={() => setSelectedCase(null)}>
                  Download PDF Brief
                </Button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
