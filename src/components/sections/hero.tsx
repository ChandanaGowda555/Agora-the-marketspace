"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Search, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

interface SearchScenario {
  phrase: string;
  tags: string[];
  vendorCount: number;
  matchScore: string;
}

const scenarios: SearchScenario[] = [
  {
    phrase: "Need an ERP implementation",
    tags: ["SAP Integration", "NetSuite Customization", "Data Migration", "ERP Audits"],
    vendorCount: 95,
    matchScore: "99.2%",
  },
  {
    phrase: "Need PCB design",
    tags: ["Multilayer PCB Layout", "Gerber Verification", "High-Speed Assembly", "ISO 13485"],
    vendorCount: 150,
    matchScore: "98.6%",
  },
  {
    phrase: "Need injection molding",
    tags: ["Rapid Prototyping Molds", "Waterproof Enclosures", "High-Volume Stamps", "Taiwanese Fab"],
    vendorCount: 120,
    matchScore: "97.9%",
  },
  {
    phrase: "Need AI quality inspection",
    tags: ["Computer Vision Network", "YOLOv8 Edge ML", "Facial Redaction", "GDPR-by-Design"],
    vendorCount: 180,
    matchScore: "99.5%",
  },
  {
    phrase: "Need a logistics partner",
    tags: ["Cross-Border Customs", "Bonded Warehousing", "Freight Forwarding", "Export Docs"],
    vendorCount: 320,
    matchScore: "98.1%",
  },
  {
    phrase: "Need CNC machining",
    tags: ["Aerospace Milling", "5-Axis CNC Precision", "Waterjet Cutting", "深圳 Sourcing"],
    vendorCount: 310,
    matchScore: "99.0%",
  },
  {
    phrase: "Need cybersecurity experts",
    tags: ["SOC2 Auditing", "Penetration Testing", "Threat Vector Scan", "ISO 27001 Code Review"],
    vendorCount: 140,
    matchScore: "99.8%",
  },
];

export function Hero() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [showTags, setShowTags] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentScenario = scenarios[scenarioIndex];
    const fullText = currentScenario.phrase;

    if (isDeleting) {
      // Deleting text
      timer = setTimeout(() => {
        setDisplayedText((prev) => prev.slice(0, -1));
      }, 30);
    } else {
      // Typing text
      timer = setTimeout(() => {
        setDisplayedText((prev) => fullText.slice(0, prev.length + 1));
      }, 65);
    }

    // Handle typing state transitions
    if (!isDeleting && displayedText === fullText) {
      // Finished typing. Wait, show tags, then start deleting
      setShowTags(true);
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, 2500); // Hold the phrase for 2.5 seconds
    } else if (isDeleting && displayedText === "") {
      // Finished deleting. Move to next scenario
      setIsDeleting(false);
      setShowTags(false);
      setScenarioIndex((prev) => (prev + 1) % scenarios.length);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, scenarioIndex]);

  const activeScenario = scenarios[scenarioIndex];

  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-ivory bg-grid-pattern">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ivory/50 to-ivory pointer-events-none" />

      {/* Subtle background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-secondary/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-center lg:text-left">
            <Badge variant="secondary" className="w-fit mx-auto lg:mx-0 py-1 px-3.5 flex items-center gap-1.5 bg-secondary/5 border-secondary/15 animate-pulse-slow">
              <Sparkles className="h-3 w-3 text-secondary" />
              Next-Gen B2B Sourcing Ecosystem
            </Badge>
            
            <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-dark leading-[1.1]">
              Find the Right Partner for{" "}
              <span className="text-primary bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
                Any Business Project.
              </span>
            </h1>
            
            <p className="font-sans text-lg text-dark/75 leading-relaxed max-w-xl mx-auto lg:mx-0">
              One marketplace for software, manufacturing, engineering, AI, logistics, consulting, and thousands of specialized services.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-4">
              <Link href="/login" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full group">
                  Explore Marketplace
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/register" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full">
                  Become a Vendor
                </Button>
              </Link>
            </div>

            {/* Micro Trust Stats */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-3 mt-6 text-xs text-dark/60 font-semibold border-t border-primary/5 pt-6">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-primary" /> KYB Verified</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-primary" /> AI Match Scored</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-primary" /> Escrow Protected</span>
            </div>
          </div>

          {/* Interactive Search Experience Card */}
          <div className="lg:col-span-6 w-full max-w-xl mx-auto">
            <div className="relative rounded-3xl border border-primary/10 bg-ivory-dark/40 p-6 shadow-2xl backdrop-blur-sm">
              <div className="absolute top-4 right-4 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-secondary animate-ping" />
                <span className="text-[10px] font-bold tracking-widest text-dark/40 uppercase">Agora Engine v1.0</span>
              </div>
              
              {/* Search Bar Frame */}
              <div className="mt-4 flex items-center gap-3 bg-ivory border border-primary/15 rounded-2xl px-4 py-3.5 shadow-inner">
                <Search className="h-5 w-5 text-primary/40 flex-shrink-0" />
                <div className="flex-1 font-mono text-sm sm:text-base text-dark font-medium flex items-center overflow-hidden">
                  <span>{displayedText}</span>
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
                    className="inline-block h-5 w-1.5 bg-secondary ml-0.5"
                  />
                </div>
                <div className="h-7 w-px bg-primary/10" />
                <Badge variant="accent" className="flex items-center gap-1 bg-primary/5 border-primary/10 text-primary">
                  <Sparkles className="h-3 w-3 text-secondary" />
                  AI Match
                </Badge>
              </div>

              {/* Matched Vendors Overlay Dropdown */}
              <div className="mt-4 min-h-[190px] rounded-2xl bg-ivory border border-primary/5 p-5 flex flex-col justify-between shadow-lg">
                <AnimatePresence mode="wait">
                  {showTags ? (
                    <motion.div
                      key={scenarioIndex}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="flex flex-col gap-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold tracking-widest text-dark/40 uppercase">Matched Services</span>
                        <span className="text-xs font-bold text-primary flex items-center gap-1">
                          Score: <span className="text-secondary font-extrabold">{activeScenario.matchScore}</span>
                        </span>
                      </div>
                      
                      {/* Tags Grid */}
                      <div className="flex flex-wrap gap-2">
                        {activeScenario.tags.map((tag, idx) => (
                          <motion.div
                            key={tag}
                            initial={{ scale: 0.85, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: idx * 0.08, type: "spring", stiffness: 300, damping: 15 }}
                          >
                            <Badge variant="default" className="py-1 px-2.5 font-medium bg-primary/5 hover:bg-primary/10 transition-colors text-primary border-primary/10">
                              {tag}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between border-t border-primary/5 pt-3 mt-1 text-xs text-dark/50">
                        <span>Available Vendors: <strong>{activeScenario.vendorCount}+ Pre-Vetted</strong></span>
                        <a href="#services" className="text-secondary font-bold hover:underline flex items-center gap-0.5">
                          View details <ArrowRight className="h-3 w-3" />
                        </a>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center py-8 text-center"
                    >
                      <div className="h-10 w-10 rounded-full bg-primary/5 flex items-center justify-center text-primary mb-3">
                        <Sparkles className="h-5 w-5 animate-pulse" />
                      </div>
                      <p className="text-xs font-bold text-dark/40 uppercase tracking-widest">
                        Evaluating Project Intent...
                      </p>
                      <p className="text-xs text-dark/50 mt-1 max-w-[280px]">
                        Agora matches requirements against our database of 3,000+ specialized service partners.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
