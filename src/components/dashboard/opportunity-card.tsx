"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Briefcase, Clock, Banknote, Shield, Trash2, Eye } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { BookmarkButton } from "./bookmark-button";
import { deleteProject } from "@/lib/dashboard/project-queries";
import type { Project } from "@/types/database";
import { formatPriceRange } from "@/lib/dashboard/mappers";

interface OpportunityCardProps {
  opportunity: Project;
  currentOrgId?: string;
  showBookmark?: boolean;
  showOrg?: boolean;
  onDelete?: (id: string) => void;
}

const statusVariant: Record<string, "default" | "secondary" | "accent" | "outline"> = {
  open: "default",
  filled: "secondary",
  closed: "outline",
  draft: "accent",
};

const urgencyColor: Record<string, string> = {
  Low: "text-dark/50",
  Medium: "text-secondary",
  High: "text-orange-600",
  Critical: "text-red-600",
};

export function OpportunityCard({
  opportunity,
  currentOrgId,
  showBookmark = true,
  showOrg = true,
  onDelete,
}: OpportunityCardProps) {
  const [deleting, setDeleting] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const orgId = opportunity.organization_id ?? opportunity.org_id;
  const isOwner = currentOrgId === orgId;

  const getCurrencySymbol = (currency: string) => {
    switch (currency?.toUpperCase()) {
      case "INR": return "₹";
      case "USD": return "$";
      case "EUR": return "€";
      default: return currency ? `${currency} ` : "";
    }
  };

  const getBudgetDisplay = () => {
    if (!opportunity.budget_range) {
      return formatPriceRange(opportunity.estimated_budget, null, opportunity.currency ?? "INR");
    }
    
    const range = opportunity.budget_range.trim();
    const currencySymbol = getCurrencySymbol(opportunity.currency ?? "INR").trim();
    
    if (currencySymbol && !range.startsWith(currencySymbol) && !range.startsWith("$") && !range.startsWith("₹") && !range.startsWith("€")) {
      return `${currencySymbol} ${range}`;
    }
    return range;
  };

  const budgetDisplay = getBudgetDisplay();

  const handleDelete = async () => {
    if (!orgId || !opportunity.id) return;
    setDeleting(true);
    const ok = await deleteProject(orgId, opportunity.id);
    setDeleting(false);
    setConfirmVisible(false);
    if (ok && onDelete) onDelete(opportunity.id);
  };

  return (
    <Card glow={false} className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/10 flex-shrink-0">
            <Briefcase className="h-4 w-4 text-primary" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-sm font-bold text-dark truncate">{opportunity.title}</h3>
              <Badge variant={statusVariant[opportunity.status] ?? "outline"} className="text-[9px] capitalize">{opportunity.status}</Badge>
              {opportunity.remote_allowed && (
                <Badge variant="secondary" className="text-[9px]">Remote</Badge>
              )}
              {opportunity.onsite_required && (
                <Badge variant="secondary" className="text-[9px]">Onsite</Badge>
              )}
              {opportunity.nda_required && (
                <Badge variant="secondary" className="text-[9px] gap-1">
                  <Shield className="h-3 w-3" />
                  NDA
                </Badge>
              )}
              {opportunity.views_count != null && (
                <Badge variant="outline" className="text-[9px] gap-1">
                  <Eye className="h-3 w-3" />
                  {opportunity.views_count} views
                </Badge>
              )}
            </div>
            {showOrg && opportunity.organization && (
              <p className="text-[11px] text-dark/45 mt-0.5 truncate">{opportunity.organization.name}</p>
            )}
          </div>
        </div>
        {isOwner && (
          <>
            <button
              type="button"
              disabled={deleting}
              onClick={() => setConfirmVisible(true)}
              className="text-dark/40 hover:text-red-600 p-1 rounded-md"
              aria-label="Delete project"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <ConfirmDialog
              open={confirmVisible}
              title="Delete project"
              description="This action cannot be undone. Do you want to delete this project?"
              confirmLabel="Delete project"
              onConfirm={handleDelete}
              onClose={() => setConfirmVisible(false)}
              loading={deleting}
            />
          </>
        )}
        {showBookmark && currentOrgId && !isOwner && orgId && (
          <BookmarkButton orgId={currentOrgId} targetId={opportunity.id} type="project" />
        )}
      </div>

      <p className="text-xs text-dark/55 leading-relaxed mt-3 line-clamp-2 font-light">
        {opportunity.short_summary ?? opportunity.description}
      </p>

      <div className="flex flex-wrap items-center gap-3 mt-3 text-[11px] text-dark/45">
        {budgetDisplay && <span className="flex items-center gap-1"><Banknote className="h-3 w-3" />{budgetDisplay}</span>}
        {(opportunity.timeline || opportunity.deadline) && (
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{opportunity.timeline ?? opportunity.deadline}</span>
        )}
        {opportunity.urgency && (
          <span className={`font-semibold ${urgencyColor[opportunity.urgency] ?? ""}`}>{opportunity.urgency} urgency</span>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5 mt-3">
        {opportunity.services?.slice(0, 3).map((svc) => (
          <Badge key={svc.id} variant="outline" className="text-[10px]">{svc.service_name ?? (svc as { name?: string }).name}</Badge>
        ))}
        {opportunity.technologies?.slice(0, 2).map((tech) => (
          <Badge key={tech.id} variant="accent" className="text-[10px]">{tech.technology_name}</Badge>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-primary/5">
        <Link href={isOwner ? `/dashboard/opportunities/${opportunity.id}/edit` : `/dashboard/opportunities/${opportunity.id}`} className="text-[11px] font-semibold text-primary hover:text-primary-light transition-colors">
          {isOwner ? "Edit project →" : "View details →"}
        </Link>
      </div>
    </Card>
  );
}

export { OpportunityCard as ProjectCard };
