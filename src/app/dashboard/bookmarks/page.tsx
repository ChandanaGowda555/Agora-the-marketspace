"use client";

import React, { useEffect, useState } from "react";
import { OrganizationCard } from "@/components/dashboard/organization-card";
import { CapabilityCard } from "@/components/dashboard/capability-card";
import { OpportunityCard } from "@/components/dashboard/opportunity-card";
import { useOrganization } from "@/hooks/use-organization";
import {
  fetchBookmarks,
  fetchOrganizations,
  fetchCapabilities,
  fetchOpportunities,
} from "@/lib/dashboard/queries";
import type { Bookmark, Organization, OrganizationCapability, Opportunity } from "@/types/database";
import { cn } from "@/lib/utils";
import { Bookmark as BookmarkIcon } from "lucide-react";

type Tab = "all" | "organizations" | "capabilities" | "opportunities";

export default function BookmarksPage() {
  const { orgId } = useOrganization();
  const [tab, setTab] = useState<Tab>("all");
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [capabilities, setCapabilities] = useState<OrganizationCapability[]>([]);
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orgId) return;
    setLoading(true);
    fetchBookmarks(orgId).then(async (bms) => {
      setBookmarks(bms);
      const orgIds = bms.filter((b) => b.bookmark_type === "organization").map((b) => b.target_id ?? b.bookmarked_organization);
      const capIds = bms.filter((b) => b.bookmark_type === "service").map((b) => b.target_id);
      const oppIds = bms.filter((b) => b.bookmark_type === "project").map((b) => b.target_id);

      const [allOrgs, allCaps, allOpps] = await Promise.all([
        fetchOrganizations(),
        fetchCapabilities(),
        fetchOpportunities(),
      ]);

      setOrganizations(allOrgs.filter((o) => orgIds.includes(o.id)));
      setCapabilities(allCaps.filter((c) => capIds.includes(c.id)));
      setOpportunities(allOpps.filter((o) => oppIds.includes(o.id)));
      setLoading(false);
    });
  }, [orgId]);

  const TABS: { id: Tab; label: string; count: number }[] = [
    { id: "all", label: "All", count: bookmarks.length },
    { id: "organizations", label: "Organizations", count: organizations.length },
    { id: "capabilities", label: "Services", count: capabilities.length },
    { id: "opportunities", label: "Projects", count: opportunities.length },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-serif text-2xl lg:text-3xl text-dark tracking-tight">Bookmarks</h1>
        <p className="text-sm text-dark/55 font-light mt-1">
          Your saved organizations, services, and projects.
        </p>
      </div>

      <div className="flex gap-1 p-1 bg-primary/5 rounded-xl border border-primary/10 w-fit flex-wrap">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer",
              tab === t.id ? "bg-ivory text-primary shadow-sm border border-primary/10" : "text-dark/50 hover:text-primary"
            )}
          >
            {t.label} ({t.count})
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-xs text-dark/40 animate-pulse py-16">Loading bookmarks...</div>
      ) : bookmarks.length === 0 ? (
        <div className="text-center py-16 rounded-xl border border-dashed border-primary/15">
          <BookmarkIcon className="h-8 w-8 text-dark/20 mx-auto mb-3" />
          <p className="text-xs text-dark/45">No bookmarks saved yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(tab === "all" || tab === "organizations") &&
            organizations.map((org) => (
              <OrganizationCard key={org.id} organization={org} currentOrgId={orgId ?? undefined} />
            ))}
          {(tab === "all" || tab === "capabilities") &&
            capabilities.map((cap) => (
              <CapabilityCard
                key={cap.id}
                capability={cap}
                currentOrgId={orgId ?? undefined}
                onDelete={(id) => setCapabilities((prev) => prev.filter((c) => c.id !== id))}
              />
            ))}
          {(tab === "all" || tab === "opportunities") &&
            opportunities.map((opp) => (
              <OpportunityCard
                key={opp.id}
                opportunity={opp}
                currentOrgId={orgId ?? undefined}
                onDelete={(id) => setOpportunities((prev) => prev.filter((o) => o.id !== id))}
              />
            ))}
        </div>
      )}
    </div>
  );
}
