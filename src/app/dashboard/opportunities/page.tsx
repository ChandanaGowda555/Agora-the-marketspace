"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { OpportunityCard } from "@/components/dashboard/opportunity-card";
import { Button } from "@/components/ui/button";
import { useOrganization } from "@/hooks/use-organization";
import { fetchOpportunities } from "@/lib/dashboard/queries";
import type { Opportunity } from "@/types/database";

export default function OpportunitiesPage() {
  const { orgId } = useOrganization();
  const [ownOpportunities, setOwnOpportunities] = useState<Opportunity[]>([]);
  const [allOpportunities, setAllOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orgId) return;
    setLoading(true);
    Promise.all([
      fetchOpportunities({ organizationId: orgId }),
      fetchOpportunities({ status: "open" }),
    ]).then(([own, all]) => {
      setOwnOpportunities(own);
      setAllOpportunities(all.filter((o) => (o.organization_id ?? o.org_id) !== orgId));
      setLoading(false);
    });
  }, [orgId]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl lg:text-3xl text-dark tracking-tight">Projects</h1>
          <p className="text-sm text-dark/55 font-light mt-1">
            Post and browse projects across the ecosystem.
          </p>
        </div>
        <Link href="/dashboard/opportunities/new">
          <Button variant="primary" size="sm">
            <Plus className="h-3.5 w-3.5" />
            Post Project
          </Button>
        </Link>
      </div>

      <section className="flex flex-col gap-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-dark/50">Your Projects</h2>
        {loading ? (
          <div className="text-xs text-dark/40 animate-pulse py-8">Loading...</div>
        ) : ownOpportunities.length === 0 ? (
          <div className="text-center py-12 rounded-xl border border-dashed border-primary/15">
            <p className="text-xs text-dark/45 mb-4">No projects posted yet.</p>
            <Link href="/dashboard/opportunities/new">
              <Button variant="outline" size="sm">Post your first project</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ownOpportunities.map((opp) => (
              <OpportunityCard
                key={opp.id}
                opportunity={opp}
                currentOrgId={orgId ?? undefined}
                showOrg={false}
                showBookmark={false}
                onDelete={(id) => setOwnOpportunities((prev) => prev.filter((o) => o.id !== id))}
              />
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-dark/50">Browse Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allOpportunities.map((opp) => (
            <OpportunityCard key={opp.id} opportunity={opp} currentOrgId={orgId ?? undefined} />
          ))}
        </div>
      </section>
    </div>
  );
}
