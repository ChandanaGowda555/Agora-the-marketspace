"use client";

import React from "react";
import Link from "next/link";
import { Building2, Globe, MapPin, Users, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookmarkButton } from "./bookmark-button";
import type { Organization } from "@/types/database";

interface OrganizationCardProps {
  organization: Organization;
  currentOrgId?: string;
  disableInternalLink?: boolean;
  showBookmark?: boolean;
}

export function OrganizationCard({
  organization,
  currentOrgId,
  showBookmark = true,
  disableInternalLink = false,
}: OrganizationCardProps) {
  return (
    <Card glow={false} className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/10 flex-shrink-0">
            <Building2 className="h-4 w-4 text-primary" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-dark truncate">{organization.name}</h3>
              {organization.kyb_status === "verified" && (
                <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" />
                  <span>Verified</span>
                </span>
              )}
            </div>
            {organization.industry && (
              <Badge variant="default" className="mt-1 capitalize">
                {organization.industry.replace(/_/g, " ")}
              </Badge>
            )}
          </div>
        </div>
        {showBookmark && currentOrgId && organization.id !== currentOrgId && (
          <BookmarkButton orgId={currentOrgId} targetId={organization.id} type="organization" />
        )}
      </div>

      {organization.description && (
        <p className="text-xs text-dark/55 leading-relaxed mt-3 line-clamp-2 font-light">
          {organization.description}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 mt-4 pt-3 border-t border-primary/5 text-[11px] text-dark/45">
        {organization.country && (
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {organization.country}
          </span>
        )}
        {organization.team_size && (
          <span className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            {organization.team_size}
          </span>
        )}
        {organization.website && (
          !disableInternalLink ? (
            <a
              href={organization.website}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1 text-primary hover:text-primary-light transition-colors"
            >
              <Globe className="h-3 w-3" />
              Website
            </a>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (organization.website) window.open(organization.website, "_blank", "noopener,noreferrer");
              }}
              className="flex items-center gap-1 text-primary hover:text-primary-light transition-colors"
            >
              <Globe className="h-3 w-3" />
              Website
            </button>
          )
        )}
      </div>

      <div className="mt-3">
        {!disableInternalLink ? (
          <Link
            href={`/dashboard/organizations/${organization.id}`}
            className="text-[11px] font-semibold text-primary hover:text-primary-light transition-colors"
          >
            View organization →
          </Link>
        ) : (
          <span className="text-[11px] font-semibold text-primary">View organization →</span>
        )}
      </div>
    </Card>
  );
}
