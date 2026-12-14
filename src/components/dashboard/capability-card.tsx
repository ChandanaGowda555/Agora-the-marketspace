"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, ExternalLink, ShieldCheck, Briefcase, Star, Eye, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { BookmarkButton } from "./bookmark-button";
import { deleteService } from "@/lib/dashboard/service-queries";
import type { OrganizationService } from "@/types/database";
import { formatPriceRange } from "@/lib/dashboard/mappers";

interface CapabilityCardProps {
  capability: OrganizationService;
  currentOrgId?: string;
  showBookmark?: boolean;
  showOrg?: boolean;
  onDelete?: (id: string) => void;
}

export function CapabilityCard({
  capability,
  currentOrgId,
  showBookmark = true,
  showOrg = true,
  onDelete,
}: CapabilityCardProps) {
  const [deleting, setDeleting] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const orgId = capability.organization_id ?? capability.org_id;
  const isOwner = currentOrgId === orgId;
  const title = capability.service_title ?? capability.title ?? "Untitled Service";
  const description = capability.short_description ?? capability.description;
  const priceRange = formatPriceRange(capability.minimum_price, capability.maximum_price, capability.currency ?? "INR");

  const handleDelete = async () => {
    if (!orgId || !capability.id) return;
    setDeleting(true);
    const ok = await deleteService(orgId, capability.id);
    setDeleting(false);
    setConfirmVisible(false);
    if (ok && onDelete) onDelete(capability.id);
  };

  return (
    <Card glow={false} className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="p-2.5 rounded-xl bg-secondary/5 border border-secondary/10 flex-shrink-0">
            <Sparkles className="h-4 w-4 text-secondary" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-dark truncate">{title}</h3>
            {showOrg && capability.organization && (
              <p className="text-[11px] text-dark/45 mt-0.5 truncate">{capability.organization.name}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {capability.kyb_completed && (
            <Badge variant="default" className="text-[9px] gap-1">
              <ShieldCheck className="h-3 w-3" />
              KYB
            </Badge>
          )}
          {capability.nda_available && (
            <Badge variant="default" className="text-[9px] gap-1">
              NDA
            </Badge>
          )}
          {capability.sla_available && (
            <Badge variant="default" className="text-[9px] gap-1">
              SLA
            </Badge>
          )}
          {capability.insurance_coverage && (
            <Badge variant="default" className="text-[9px] gap-1">
              Insurance
            </Badge>
          )}
          {capability.export_experience && (
            <Badge variant="default" className="text-[9px] gap-1">
              Export
            </Badge>
          )}
          {capability.import_experience && (
            <Badge variant="default" className="text-[9px] gap-1">
              Import
            </Badge>
          )}
          {capability.views_count != null && (
            <Badge variant="outline" className="text-[9px] gap-1">
              <Eye className="h-3 w-3" />
              {capability.views_count} views
            </Badge>
          )}

          {isOwner && (
            <>
              <button
                type="button"
                disabled={deleting}
                onClick={() => setConfirmVisible(true)}
                className="text-dark/40 hover:text-red-600 p-1 rounded-md"
                aria-label="Delete service"
              >
                <Trash2 className="h-4 w-4" />
              </button>
              <ConfirmDialog
                open={confirmVisible}
                title="Delete service"
                description="This action cannot be undone. Do you want to delete this service?"
                confirmLabel="Delete service"
                onConfirm={handleDelete}
                onClose={() => setConfirmVisible(false)}
                loading={deleting}
              />
            </>
          )}

          {showBookmark && currentOrgId && !isOwner && orgId && (
            <BookmarkButton orgId={currentOrgId} targetId={capability.id} type="service" />
          )}
        </div>
      </div>

      {description && (
        <p className="text-xs text-dark/55 leading-relaxed mt-3 line-clamp-2 font-light">{description}</p>
      )}

      <div className="flex flex-wrap items-center gap-3 mt-3 text-[11px] text-dark/45">
        {priceRange && <span>{priceRange}</span>}
        {capability.years_experience != null && <span>{capability.years_experience}+ yrs experience</span>}
        {capability.projects_completed != null && (
          <span className="flex items-center gap-1"><Briefcase className="h-3 w-3" />{capability.projects_completed} projects</span>
        )}
        {capability.trust_score != null && capability.trust_score > 0 && (
          <span className="flex items-center gap-1 text-primary font-semibold">
            <Star className="h-3 w-3" />
            Trust {capability.trust_score}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5 mt-3">
        {capability.industries?.slice(0, 3).map((ind) => (
          <Badge key={ind.id} variant="outline" className="text-[10px]">{ind.industry_name}</Badge>
        ))}
        {capability.technologies?.slice(0, 3).map((tech) => (
          <Badge key={tech.id} variant="accent" className="text-[10px]">{tech.technology_name}</Badge>
        ))}
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-primary/5">
        <Link href={isOwner ? `/dashboard/capabilities/${capability.id}/edit` : `/dashboard/capabilities/${capability.id}`} className="text-[11px] font-semibold text-primary hover:text-primary-light transition-colors">
          {isOwner ? "Edit service →" : "View details →"}
        </Link>
        {capability.portfolio_url && (
          <a href={capability.portfolio_url} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-[11px] text-dark/45 hover:text-primary transition-colors">
            <ExternalLink className="h-3 w-3" />
            Portfolio
          </a>
        )}
      </div>
    </Card>
  );
}

export { CapabilityCard as ServiceCard };
