import React from "react";
import { Navigation } from "@/components/sections/navigation";
import { Hero } from "@/components/sections/hero";
import { Trust } from "@/components/sections/trust";
import { Capabilities } from "@/components/sections/capabilities";
import { HowItWorks } from "@/components/sections/how-it-works";
import { CaseStudies } from "@/components/sections/case-studies";
import { Stats } from "@/components/sections/stats";
import { SplitCta } from "@/components/sections/split-cta";
import { FinalCta } from "@/components/sections/final-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      {/* Navigation Header */}
      <Navigation />

      {/* Main Sections */}
      <main className="flex-1">
        {/* Section 1: Hero */}
        <Hero />

        {/* Section 2: Why Businesses Trust Agora */}
        <Trust />

        {/* Section 3: What Can You Build */}
        <Capabilities />

        {/* Section 4: How Agora Works */}
        <HowItWorks />

        {/* Section 5: Featured Business Journeys (Case Studies) */}
        <CaseStudies />

        {/* Section 6: Marketplace Scale Stats */}
        <Stats />

        {/* Section 7: Split CTA */}
        <SplitCta />

        {/* Section 8: Final CTA */}
        <FinalCta />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
