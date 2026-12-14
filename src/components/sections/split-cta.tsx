"use client";

import React from "react";
import { ArrowRight, Search, Landmark, Scale, Cpu, Globe, Coins, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function SplitCta() {
  return (
    <section className="py-24 bg-ivory bg-grid-pattern border-t border-primary/5 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Card Left: I Need a Partner */}
          <Card className="glass-card hover:border-primary/30 p-8 md:p-10 flex flex-col justify-between h-full bg-ivory/80 backdrop-blur-md border border-primary/10 transition-all duration-300">
            <div>
              <div className="p-3 bg-primary/5 rounded-2xl w-fit text-primary border border-primary/10 mb-6">
                <Search className="h-6 w-6" />
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
                For Procurement Leaders
              </span>
              <h3 className="font-sans text-2xl font-bold text-dark mt-3 leading-tight">
                I Need a Partner
              </h3>
              <p className="font-sans text-sm text-dark/70 leading-relaxed mt-3 max-w-md">
                Accelerate custom manufacturing, software development, AI models, engineering blueprints, or logistics. Match with verified global teams in under 24 hours.
              </p>

              {/* Bullet list */}
              <ul className="space-y-3 mt-8">
                <li className="flex items-center gap-3 text-xs text-dark/75">
                  <ShieldCheck className="h-4.5 w-4.5 text-primary flex-shrink-0" />
                  <span>Only pre-vetted vendors holding verified ISO/KYB credentials.</span>
                </li>
                <li className="flex items-center gap-3 text-xs text-dark/75">
                  <Scale className="h-4.5 w-4.5 text-primary flex-shrink-0" />
                  <span>Enforceable cross-border IP and contract protections.</span>
                </li>
                <li className="flex items-center gap-3 text-xs text-dark/75">
                  <Landmark className="h-4.5 w-4.5 text-primary flex-shrink-0" />
                  <span>Pay via automated milestone escrow based on independent inspection audits.</span>
                </li>
              </ul>
            </div>

            <div className="mt-10 pt-6 border-t border-primary/5">
              <Button variant="primary" size="lg" className="w-full sm:w-auto group">
                Post a Project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </Card>

          {/* Card Right: I Provide Services */}
          <Card className="glass-card hover:border-secondary/30 p-8 md:p-10 flex flex-col justify-between h-full bg-ivory/80 backdrop-blur-md border border-primary/10 transition-all duration-300">
            <div>
              <div className="p-3 bg-secondary/5 rounded-2xl w-fit text-secondary border border-secondary/10 mb-6">
                <Cpu className="h-6 w-6" />
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-secondary">
                For Service Providers
              </span>
              <h3 className="font-sans text-2xl font-bold text-dark mt-3 leading-tight">
                I Provide Services
              </h3>
              <p className="font-sans text-sm text-dark/70 leading-relaxed mt-3 max-w-md">
                Grow your business by bidding on validated high-volume contracts from European and North American buyers. Secure stable pipelines with automatic disbursements.
              </p>

              {/* Bullet list */}
              <ul className="space-y-3 mt-8">
                <li className="flex items-center gap-3 text-xs text-dark/75">
                  <Globe className="h-4.5 w-4.5 text-secondary flex-shrink-0" />
                  <span>Direct exposure to global mid-market and enterprise buyers.</span>
                </li>
                <li className="flex items-center gap-3 text-xs text-dark/75">
                  <Coins className="h-4.5 w-4.5 text-secondary flex-shrink-0" />
                  <span>Guaranteed payment lines via verified escrow credit deposits.</span>
                </li>
                <li className="flex items-center gap-3 text-xs text-dark/75">
                  <Globe className="h-4.5 w-4.5 text-secondary flex-shrink-0" />
                  <span>Access pre-negotiated logistics, freight, and cargo clearances.</span>
                </li>
              </ul>
            </div>

            <div className="mt-10 pt-6 border-t border-primary/5">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto group">
                Apply as a Vendor
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </Card>

        </div>
      </div>
    </section>
  );
}
