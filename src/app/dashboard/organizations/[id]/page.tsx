"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { OrganizationProfileView } from "@/components/dashboard/organization-profile-view";
import { useOrganization } from "@/hooks/use-organization";
import { fetchOrganizationPublicProfile } from "@/lib/dashboard/queries";
import type { OrganizationProfileData } from "@/components/dashboard/organization-profile-view";

export default function OrganizationProfilePage() {
  const params = useParams();
  const id = params.id as string;
  const { orgId } = useOrganization();
  const [data, setData] = useState<OrganizationProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchOrganizationPublicProfile(id).then((result) => {
      if (!result) setNotFound(true);
      else setData(result);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return <div className="text-xs text-dark/40 animate-pulse py-16">Loading organization profile...</div>;
  }

  if (notFound || !data) {
    return (
      <div className="text-center py-16">
        <p className="text-sm text-dark/50">Organization not found.</p>
        <Link href="/dashboard/organizations" className="text-xs text-primary mt-3 inline-block">
          ← Back to organizations
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/dashboard/organizations"
        className="flex items-center gap-1.5 text-xs font-semibold text-dark/50 hover:text-primary transition-colors w-fit"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All organizations
      </Link>
      <OrganizationProfileView data={data} currentOrgId={orgId ?? undefined} />
    </div>
  );
}
