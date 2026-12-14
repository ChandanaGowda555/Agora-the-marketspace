"use client";

import React from "react";
import { ShieldCheck, Sparkles, Boxes, Eye, Target, Briefcase } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TrustItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  badge: string;
  description: string;
}

const trustItems: TrustItem[] = [
  {
    icon: ShieldCheck,
    title: "KYB Verified Vendors",
    badge: "Risk Control",
    description: "Every provider undergoes rigid Know Your Business audits, financial solvency checks, and ISO standard compliance reviews before joining our network.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Discovery",
    badge: "Matching Engine",
    description: "Agora's NLP engine reviews your functional specifications, project drawings, and files to instantly match you with the top 3 optimal vendors.",
  },
  {
    icon: Boxes,
    title: "Multi-Service Ecosystem",
    badge: "Consolidated Supply",
    description: "Manage complex hardware projects requiring CNC machining, custom PCB production, plastic molding, software code, and final logistics in one portal.",
  },
  {
    icon: Eye,
    title: "Transparent Engagement",
    badge: "Milestone Escrow",
    description: "Secure payments tied to verified quality audits and custom milestones. Inspect parts before disbursements are released to vendors.",
  },
  {
    icon: Target,
    title: "Project-Based Matching",
    badge: "Precision Sourcing",
    description: "Bypass generic RFPs. Agora routes queries exclusively to vendors with verified capacity, direct machinery fits, and matching capabilities.",
  },
  {
    icon: Briefcase,
    title: "Vendor Portfolios",
    badge: "Audited Ledger",
    description: "Examine past client reviews, quality inspector reports, tariff-optimized routes, and codebases from verified historical engagements.",
  },
];

export function Trust() {
  return (
    <section id="about" className="py-24 bg-ivory relative border-t border-primary/5">
      <div className="absolute top-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-secondary">
            Enterprise Security
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-dark">
            Why Leading Businesses Sourced on Agora
          </h2>
          <p className="font-sans text-base text-dark/70 leading-relaxed">
            Agora eliminates global procurement friction. We combine the security protocols of McKinsey Digital audits with the transaction speeds of Stripe.
          </p>
        </div>

        {/* Grid of Trust Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card key={index} className="glass-card hover:border-primary/20 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-primary/5 border border-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <Badge variant="outline" className="border-primary/10 text-primary font-semibold">
                    {item.badge}
                  </Badge>
                </div>
                <CardHeader className="p-0">
                  <CardTitle className="text-lg font-bold text-dark group-hover:text-primary transition-colors">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 pt-3 text-sm text-dark/70 leading-relaxed">
                  {item.description}
                </CardContent>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
}
