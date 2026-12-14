"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useOrganization } from "@/hooks/use-organization";
import { fetchServiceById } from "@/lib/dashboard/service-queries";
import { formatPriceRange } from "@/lib/dashboard/mappers";
import type { OrganizationService } from "@/types/database";

export default function CapabilityViewPage() {
  const params = useParams() as { id?: string };
  const { orgId } = useOrganization();
  const [service, setService] = useState<OrganizationService | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!params?.id) return;
    setLoading(true);
    fetchServiceById(params.id).then((s) => {
      setService(s);
      setLoading(false);
    });
  }, [params?.id]);

  useEffect(() => {
    if (!service || !params?.id) return;
    const viewerOrgId = orgId;
    const serviceOrgId = service.organization_id ?? service.org_id;
    if (viewerOrgId && viewerOrgId === serviceOrgId) return;

    fetch(`/api/services/${params.id}/view`, {
      method: "POST",
    }).catch((error) => {
      console.error("Failed to increment service view count", error);
    });
  }, [service, params?.id, orgId]);

  if (loading) return <div className="text-xs text-dark/40 py-8">Loading service…</div>;
  if (!service) return <div className="text-xs text-dark/40 py-8">Service not found.</div>;

  const isOwner = (service.organization_id ?? service.org_id) === orgId;
  const priceRange = formatPriceRange(service.minimum_price, service.maximum_price, service.currency ?? "INR");
  const availability = [
    service.remote_available ? "Remote" : null,
    service.onsite_available ? "Onsite" : null,
    service.hybrid_available ? "Hybrid" : null,
  ]
    .filter(Boolean)
    .join(" • ");

  const details = [
    { label: "Category", value: service.category_name },
    { label: "Subcategory", value: service.subcategory_name },
    { label: "Pricing", value: service.pricing_model ?? priceRange },
    { label: "Budget range", value: priceRange },
    { label: "Engagement size", value: service.minimum_engagement_size && service.maximum_engagement_size ? `${service.minimum_engagement_size} – ${service.maximum_engagement_size}` : service.minimum_engagement_size ?? service.maximum_engagement_size },
    { label: "Duration", value: service.minimum_duration && service.maximum_duration ? `${service.minimum_duration} – ${service.maximum_duration}` : service.minimum_duration ?? service.maximum_duration },
    { label: "Availability", value: availability },
    { label: "Countries served", value: service.countries_served },
    { label: "Years of experience", value: service.years_experience?.toString() },
    { label: "Projects completed", value: service.projects_completed?.toString() },
    { label: "Active clients", value: service.active_clients?.toString() },
    { label: "Largest project value", value: service.largest_project_value != null ? `${service.currency === "INR" ? "₹" : service.currency} ${service.largest_project_value}` : undefined },
    { label: "Average project value", value: service.average_project_value != null ? `${service.currency === "INR" ? "₹" : service.currency} ${service.average_project_value}` : undefined },
    { label: "Portfolio summary", value: service.portfolio_description },
    { label: "Portfolio URL", value: service.portfolio_url },
    { label: "GitHub URL", value: service.github_url },
    { label: "Behance URL", value: service.behance_url },
    { label: "Dribbble URL", value: service.dribbble_url },
    { label: "Brochure PDF", value: service.brochure_pdf },
    { label: "Presentation PDF", value: service.presentation_pdf },
    { label: "Intro video", value: service.intro_video_url },
    { label: "Company registration number", value: service.company_registration_number },
    { label: "GST number", value: service.gst_number },
    { label: "PAN number", value: service.pan_number },
    { label: "Year established", value: service.year_established?.toString() },
    { label: "Head office", value: service.head_office },
    { label: "Branch offices", value: service.branch_offices },
    { label: "Website", value: service.website },
    { label: "LinkedIn", value: service.linkedin },
    { label: "Trust score", value: service.trust_score != null ? `${service.trust_score}` : undefined },
  ];

  const badgeItems = [
    { condition: service.kyb_completed, label: "KYB" },
    { condition: service.nda_available, label: "NDA" },
    { condition: service.sla_available, label: "SLA" },
    { condition: service.insurance_coverage, label: "Insurance" },
    { condition: service.export_experience, label: "Export" },
    { condition: service.import_experience, label: "Import" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div className="max-w-3xl">
          <div className="space-y-3">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-secondary/70">Service details</p>
              <h1 className="font-serif text-3xl text-dark">{service.service_title ?? service.title}</h1>
              <p className="text-sm text-dark/55 mt-2">{service.short_description}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {badgeItems.filter((item) => item.condition).map((item) => (
                <Badge key={item.label} variant="default" className="text-[11px]">{item.label}</Badge>
              ))}
              {service.trust_score != null && (
                <Badge variant="secondary" className="text-[11px]">Trust {service.trust_score}</Badge>
              )}
            </div>
          </div>
        </div>

        {isOwner ? (
          <Link href={`/dashboard/capabilities/${service.id}/edit`}>
            <Button size="sm" variant="primary">Edit service</Button>
          </Link>
        ) : null}
      </div>

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <Card glow={false} className="p-6">
            <h2 className="text-lg font-semibold text-dark">About this service</h2>
            <p className="text-sm text-dark/70 mt-3 leading-relaxed">{service.detailed_description ?? service.short_description}</p>
          </Card>

          <Card glow={false} className="p-6">
            <h2 className="text-lg font-semibold text-dark">Service overview</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {details.filter((item) => item.value).map((item) => (
                <div key={item.label} className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-dark/50">{item.label}</p>
                  <p className="text-sm text-dark/75 break-words">{item.value}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card glow={false} className="p-6">
            <h2 className="text-lg font-semibold text-dark">Organization</h2>
            <div className="mt-4 space-y-3 text-sm text-dark/75">
              {service.organization?.name && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-dark/50">Name</p>
                  <p>{service.organization.name}</p>
                </div>
              )}
              {service.organization?.description && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-dark/50">Description</p>
                  <p>{service.organization.description}</p>
                </div>
              )}
              {service.organization?.website && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-dark/50">Website</p>
                  <p>{service.organization.website}</p>
                </div>
              )}
            </div>
          </Card>

          <Card glow={false} className="p-6">
            <h2 className="text-lg font-semibold text-dark">Key tags</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.sector_name && <Badge variant="outline">{service.sector_name}</Badge>}
              {service.category_name && <Badge variant="outline">{service.category_name}</Badge>}
              {service.subcategory_name && <Badge variant="outline">{service.subcategory_name}</Badge>}
            </div>
          </Card>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-start">
        { (service.organization_id ?? service.org_id) && (
          <>
            <Link href={`/dashboard/messages?to=${service.organization_id ?? service.org_id}`}>
              <Button size="md" variant="primary">
                Send message
              </Button>
            </Link>
            <Link href={`/dashboard/organizations/${service.organization_id ?? service.org_id}`}>
              <Button size="md" variant="outline">
                View organization profile
              </Button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
