"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { FilterPanel, type ActiveFilters } from "@/components/dashboard/filter-panel";
import { OrganizationCard } from "@/components/dashboard/organization-card";
import { CapabilityCard } from "@/components/dashboard/capability-card";
import { OpportunityCard } from "@/components/dashboard/opportunity-card";
import { useOrganization } from "@/hooks/use-organization";
import {
  fetchFilterOptions,
  fetchOrganizations,
  fetchCapabilities,
  fetchOpportunities,
} from "@/lib/dashboard/queries";
import type { FilterOptions, Organization, OrganizationCapability, Opportunity } from "@/types/database";
import { cn } from "@/lib/utils";

type Tab = "organizations" | "capabilities" | "opportunities";

const TABS: { id: Tab; label: string }[] = [
  { id: "organizations", label: "Organizations" },
  { id: "capabilities", label: "Services" },
  { id: "opportunities", label: "Projects" },
];

export default function MarketplacePage() {
  const searchParams = useSearchParams();
  const { orgId } = useOrganization();
  const [tab, setTab] = useState<Tab>((searchParams.get("tab") as Tab) || "organizations");
  const [filterOptions, setFilterOptions] = useState<FilterOptions | null>(null);
  const [filters, setFilters] = useState<ActiveFilters>({});
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [capabilities, setCapabilities] = useState<OrganizationCapability[]>([]);
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFilterOptions().then(setFilterOptions);
  }, []);

  useEffect(() => {
    setLoading(true);
    const load = async () => {
      const [orgs, caps, opps] = await Promise.all([
        fetchOrganizations({
          country: filters.country,
        }),
        fetchCapabilities(),
        fetchOpportunities({ status: "open" }),
      ]);
      setOrganizations(orgs);
      setCapabilities(caps);
      setOpportunities(opps);
      setLoading(false);
    };
    load();
  }, [filters]);

  useEffect(() => {
    const t = searchParams.get("tab") as Tab;
    if (t && TABS.some((tab) => tab.id === t)) setTab(t);
  }, [searchParams]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-serif text-2xl lg:text-3xl text-dark tracking-tight">Marketplace</h1>
        <p className="text-sm text-dark/55 font-light mt-1">
          Discover organizations, services, and projects across the ecosystem.
        </p>
      </div>

      <div className="flex gap-1 p-1 bg-primary/5 rounded-xl border border-primary/10 w-fit">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer",
              tab === t.id
                ? "bg-ivory text-primary shadow-sm border border-primary/10"
                : "text-dark/50 hover:text-primary"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {filterOptions && (
          <aside className="lg:w-56 flex-shrink-0">
            <div className="sticky top-24 p-4 rounded-xl border border-primary/10 bg-ivory/50">
              <FilterPanel options={filterOptions} filters={filters} onChange={setFilters} />
            </div>
          </aside>
        )}

        <div className="flex-1">
          {loading ? (
            <div className="text-center py-16 text-xs text-dark/40 animate-pulse">Loading marketplace...</div>
          ) : (
            <motion.div
              key={tab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {tab === "organizations" &&
                organizations.map((org) => (
                  <OrganizationCard key={org.id} organization={org} currentOrgId={orgId ?? undefined} />
                ))}
              {tab === "capabilities" &&
                capabilities.map((cap) => (
                  <CapabilityCard
                    key={cap.id}
                    capability={cap}
                    currentOrgId={orgId ?? undefined}
                    onDelete={(id) => setCapabilities((prev) => prev.filter((c) => c.id !== id))}
                  />
                ))}
              {tab === "opportunities" &&
                opportunities.map((opp) => (
                  <OpportunityCard
                    key={opp.id}
                    opportunity={opp}
                    currentOrgId={orgId ?? undefined}
                    onDelete={(id) => setOpportunities((prev) => prev.filter((o) => o.id !== id))}
                  />
                ))}
              {((tab === "organizations" && organizations.length === 0) ||
                (tab === "capabilities" && capabilities.length === 0) ||
                (tab === "opportunities" && opportunities.length === 0)) && (
                <div className="col-span-full text-center py-16 text-xs text-dark/40">
                  No results found. Try adjusting your filters.
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
