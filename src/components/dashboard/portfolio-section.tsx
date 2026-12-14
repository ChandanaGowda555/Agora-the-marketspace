"use client";

import React from "react";
import { ExternalLink, Code2, Globe, FileText, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import type { OrganizationService } from "@/types/database";

interface PortfolioSectionProps {
  services: OrganizationService[];
  className?: string;
}

export function PortfolioSection({ services, className }: PortfolioSectionProps) {
  const items = services.flatMap((service) => {
    const title = service.service_title ?? service.title ?? "Service";
    const links: { label: string; url: string; icon: React.ReactNode }[] = [];

    if (service.portfolio_url) {
      links.push({ label: "Portfolio", url: service.portfolio_url, icon: <Globe className="h-3.5 w-3.5" /> });
    }
    if (service.github_url) {
      links.push({ label: "GitHub", url: service.github_url, icon: <Code2 className="h-3.5 w-3.5" /> });
    }
    if (service.behance_url) {
      links.push({ label: "Behance", url: service.behance_url, icon: <ExternalLink className="h-3.5 w-3.5" /> });
    }
    if (service.dribbble_url) {
      links.push({ label: "Dribbble", url: service.dribbble_url, icon: <ExternalLink className="h-3.5 w-3.5" /> });
    }
    if (service.brochure_pdf) {
      links.push({ label: "Brochure", url: service.brochure_pdf, icon: <FileText className="h-3.5 w-3.5" /> });
    }
    if (service.presentation_pdf) {
      links.push({ label: "Presentation", url: service.presentation_pdf, icon: <FileText className="h-3.5 w-3.5" /> });
    }
    if (service.intro_video_url) {
      links.push({ label: "Intro Video", url: service.intro_video_url, icon: <Video className="h-3.5 w-3.5" /> });
    }

    return links.map((link) => ({ ...link, serviceTitle: title }));
  });

  if (items.length === 0) {
    return (
      <p className={cn("text-xs text-dark/40 font-light", className)}>
        No portfolio links published yet.
      </p>
    );
  }

  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-2 gap-3", className)}>
      {items.map((item, idx) => (
        <a
          key={`${item.url}-${idx}`}
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 p-3 rounded-xl border border-primary/10 bg-ivory/40 hover:border-primary/25 transition-colors group"
        >
          <span className="p-2 rounded-lg bg-primary/5 text-primary group-hover:bg-primary/10 transition-colors">
            {item.icon}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-dark truncate">{item.label}</p>
            <p className="text-[10px] text-dark/45 truncate">{item.serviceTitle}</p>
          </div>
        </a>
      ))}
    </div>
  );
}
