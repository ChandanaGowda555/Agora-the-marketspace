"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export function FinalCta() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-ivory border-t border-primary/5">
      {/* Visual background accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] bg-secondary/5 rounded-full blur-[80px] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10 text-center">
        
        {/* Core elements */}
        <Badge variant="secondary" className="py-1 px-3.5 mb-6 bg-secondary/5 border-secondary/15 animate-pulse-slow">
          <Sparkles className="h-3 w-3 text-secondary" />
          Immediate Matching Enabled
        </Badge>
        
        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-dark leading-[1.1] max-w-3xl mx-auto">
          One Market.<br />
          Many Services.<br />
          <span className="text-secondary bg-gradient-to-r from-secondary to-secondary-light bg-clip-text text-transparent">
            Endless Possibilities.
          </span>
        </h2>
        
        <p className="font-sans text-sm md:text-base text-dark/75 mt-6 max-w-xl mx-auto leading-relaxed">
          Create your corporate account in minutes to start drafting AI-scored project requests or apply to list your manufacturing, engineering, AI, or consulting services.
        </p>

        {/* CTA Button */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/register" className="w-full sm:w-auto">
            <Button variant="primary" size="lg" className="w-full group">
              Join Agora
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <a
            href="#services"
            className="text-sm font-bold text-primary hover:text-primary-light transition-colors px-6 py-3 border border-primary/10 rounded-xl bg-ivory/60 hover:bg-primary/5"
          >
            Browse Directory
          </a>
        </div>

      </div>
    </section>
  );
}
