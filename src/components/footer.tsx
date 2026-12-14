import React from "react";
import { ExternalLink } from "lucide-react";
import { AgoraLogo } from "@/components/ui/logo";

export function Footer() {
  return (
    <footer className="bg-dark text-ivory/80 border-t border-primary/20 pt-16 pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-8">
          
          {/* Logo & Pitch */}
          <div className="col-span-2 flex flex-col gap-4">
            <a href="#" className="flex items-start">
              {/* The logo is full-colour so we use a subtle drop-shadow to make it
                  pop on the dark background without colour-inverting the gradient */}
              <div className="drop-shadow-[0_0_12px_rgba(200,106,75,0.25)]">
                <AgoraLogo layout="horizontal" size="lg" />
              </div>
            </a>
            <p className="text-sm text-ivory/60 max-w-sm leading-relaxed mt-2">
              The premium B2B ecosystem where companies discover, evaluate, and collaborate with specialized global service providers.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a href="#" className="text-ivory/40 hover:text-white transition-colors" aria-label="LinkedIn">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href="#" className="text-ivory/40 hover:text-white transition-colors" aria-label="Twitter">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a href="#" className="text-ivory/40 hover:text-white transition-colors" aria-label="GitHub">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 1: Services */}
          <div className="flex flex-col gap-3.5">
            <h4 className="text-xs font-bold text-white tracking-widest uppercase">Services</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><a href="#services" className="hover:text-white transition-colors">CNC Machining</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">PCB Fabrication</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Injection Molding</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Software Dev</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">AI & ML Sourcing</a></li>
            </ul>
          </div>

          {/* Column 2: Industries */}
          <div className="flex flex-col gap-3.5">
            <h4 className="text-xs font-bold text-white tracking-widest uppercase">Industries</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Healthcare</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Heavy Industry</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Clean Energy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Retail Automation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Aerospace</a></li>
            </ul>
          </div>

          {/* Column 3: Legal & Support */}
          <div className="flex flex-col gap-3.5">
            <h4 className="text-xs font-bold text-white tracking-widest uppercase">Legal & Company</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><a href="#case-studies" className="hover:text-white transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
            </ul>
          </div>

        </div>

        <div className="h-px bg-ivory/10 w-full my-12" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/40">
          <p>© {new Date().getFullYear()} Agora Marketspace Inc. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built for enterprise-grade B2B resilience <ExternalLink className="h-3 w-3" />
          </p>
        </div>
      </div>
    </footer>
  );
}
