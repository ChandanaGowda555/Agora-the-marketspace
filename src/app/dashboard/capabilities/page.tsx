"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { CapabilityCard } from "@/components/dashboard/capability-card";
import { Button } from "@/components/ui/button";
import { useOrganization } from "@/hooks/use-organization";
import { fetchCapabilities } from "@/lib/dashboard/queries";
import type { OrganizationCapability } from "@/types/database";

export default function CapabilitiesPage() {
  const { orgId } = useOrganization();
  const [ownCapabilities, setOwnCapabilities] = useState<OrganizationCapability[]>([]);
  const [allCapabilities, setAllCapabilities] = useState<OrganizationCapability[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orgId) return;
    setLoading(true);
    Promise.all([
      fetchCapabilities({ organizationId: orgId }),
      fetchCapabilities(),
    ]).then(([own, all]) => {
      setOwnCapabilities(own);
      setAllCapabilities(all.filter((c) => (c.organization_id ?? c.org_id) !== orgId));
      setLoading(false);
    });
  }, [orgId]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl lg:text-3xl text-dark tracking-tight">Services</h1>
          <p className="text-sm text-dark/55 font-light mt-1">
            Manage and list your organization&apos;s services.
          </p>
        </div>
        <Link href="/dashboard/capabilities/new">
          <Button variant="primary" size="sm">
            <Plus className="h-3.5 w-3.5" />
            Add Service
          </Button>
        </Link>
      </div>

      <section className="flex flex-col gap-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-dark/50">Your Services</h2>
        {loading ? (
          <div className="text-xs text-dark/40 animate-pulse py-8">Loading...</div>
        ) : ownCapabilities.length === 0 ? (
          <div className="text-center py-12 rounded-xl border border-dashed border-primary/15">
            <p className="text-xs text-dark/45 mb-4">No services listed yet.</p>
            <Link href="/dashboard/capabilities/new">
              <Button variant="outline" size="sm">Add your first service</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ownCapabilities.map((cap) => (
              <CapabilityCard
                key={cap.id}
                capability={cap}
                currentOrgId={orgId ?? undefined}
                showOrg={false}
                showBookmark={false}
                onDelete={(id) => setOwnCapabilities((prev) => prev.filter((c) => c.id !== id))}
              />
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-dark/50">Find Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allCapabilities.map((cap) => (
            <CapabilityCard key={cap.id} capability={cap} currentOrgId={orgId ?? undefined} />
          ))}
        </div>
      </section>
    </div>
  );
}
