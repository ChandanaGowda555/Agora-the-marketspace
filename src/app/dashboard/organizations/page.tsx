"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { OrganizationCard } from "@/components/dashboard/organization-card";
import { Search } from "lucide-react";
import { useOrganization } from "@/hooks/use-organization";
import { fetchOrganizations } from "@/lib/dashboard/queries";
import type { Organization } from "@/types/database";

export default function OrganizationsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const selectedId = searchParams.get("id");
  const { orgId } = useOrganization();
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (selectedId) {
      router.replace(`/dashboard/organizations/${selectedId}`);
      return;
    }
    setLoading(true);
    fetchOrganizations({ search: search || undefined }).then((orgs) => {
      setOrganizations(orgs);
      setLoading(false);
    });
  }, [search, selectedId, router]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-serif text-2xl lg:text-3xl text-dark tracking-tight">Organizations</h1>
        <p className="text-sm text-dark/55 font-light mt-1">
          Browse and connect with organizations across the Agora ecosystem.
        </p>
      </div>

      <div className="relative max-w-lg">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search organizations..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-primary/10 bg-ivory/70 text-sm text-dark outline-none focus:border-primary/30 transition-colors"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {loading ? (
            <div className="col-span-full text-center py-16 text-xs text-dark/40 animate-pulse">
              Loading organizations...
            </div>
          ) : organizations.length === 0 ? (
            <div className="col-span-full text-center py-16 text-xs text-dark/40">
              No organizations found.
            </div>
          ) : (
            organizations.map((org) => (
              <Link key={org.id} href={`/dashboard/organizations/${org.id}`}>
                <OrganizationCard organization={org} currentOrgId={orgId ?? undefined} disableInternalLink />
              </Link>
            ))
          )}
      </div>
    </div>
  );
}
