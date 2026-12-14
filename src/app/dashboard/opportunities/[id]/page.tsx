"use client";

import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useOrganization } from "@/hooks/use-organization";
import { fetchProjectById } from "@/lib/dashboard/project-queries";
import type { Project } from "@/types/database";

export default function OpportunityViewPage() {
  const params = useParams() as { id?: string };
  const { orgId } = useOrganization();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!params?.id) return;
    setLoading(true);
    fetchProjectById(params.id).then((p) => {
      setProject(p);
      setLoading(false);
    });
  }, [params?.id]);

  useEffect(() => {
    if (!project || !params?.id) return;
    const viewerOrgId = orgId;
    const projectOrgId = project.organization_id ?? project.org_id;
    if (viewerOrgId && viewerOrgId === projectOrgId) return;

    fetch(`/api/projects/${params.id}/view`, {
      method: "POST",
    }).catch((error) => {
      console.error("Failed to increment project view count", error);
    });
  }, [project, params?.id, orgId]);

  if (loading) return <div className="text-xs text-dark/40 py-8">Loading project…</div>;
  if (!project) return <div className="text-xs text-dark/40 py-8">Project not found.</div>;

  const isOwner = (project.organization_id ?? project.org_id) === orgId;

  const badgeItems = [
    { condition: project.remote_allowed, label: "Remote" },
    { condition: project.onsite_required, label: "Onsite" },
    { condition: project.nda_required, label: "NDA" },
  ];

  const details = [
    { label: "Sector", value: project.sector_name },
    { label: "Category", value: project.category_name },
    { label: "Subcategory", value: project.subcategory_name },
    { 
      label: "Estimated budget", 
      value: project.estimated_budget != null 
        ? `${project.currency === "INR" ? "₹" : project.currency === "USD" ? "$" : project.currency === "EUR" ? "€" : project.currency ?? ""} ${project.estimated_budget.toLocaleString()}` 
        : undefined 
    },
    { 
      label: "Budget range", 
      value: (() => {
        if (!project.budget_range) return undefined;
        const sym = project.currency === "INR" ? "₹" : project.currency === "USD" ? "$" : project.currency === "EUR" ? "€" : project.currency ? `${project.currency} ` : "";
        const cleanSym = sym.trim();
        const range = project.budget_range.trim();
        if (cleanSym && !range.startsWith(cleanSym) && !range.startsWith("$") && !range.startsWith("₹") && !range.startsWith("€")) {
          return `${cleanSym} ${range}`;
        }
        return range;
      })() 
    },
    { label: "Pricing model", value: project.pricing_model },
    { label: "Timeline", value: project.timeline },
    { label: "Start date", value: project.start_date },
    { label: "Expected end date", value: project.expected_end_date },
    { label: "Deadline", value: project.deadline },
    { label: "Urgency", value: project.urgency },
    { label: "Preferred country", value: project.preferred_country },
    { label: "Preferred team size", value: project.preferred_team_size },
    { label: "Preferred experience", value: project.preferred_experience },
    { label: "Preferred language", value: project.preferred_language },
    { label: "Contract type", value: project.contract_type },
    { label: "Preferred communication", value: project.preferred_communication },
    { label: "Primary contact Name", value: project.primary_contact },
    { label: "Designation", value: project.designation },
    { label: "Business email", value: project.business_email },
    { label: "Phone", value: project.phone },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div className="max-w-3xl">
          <div className="space-y-3">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-secondary/70">Project details</p>
              <h1 className="font-serif text-3xl text-dark">{project.title}</h1>
              <p className="text-sm text-dark/55 mt-2">{project.short_summary}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="default" className="text-[11px] capitalize">{project.status}</Badge>
              {badgeItems.filter((item) => item.condition).map((item) => (
                <Badge key={item.label} variant="secondary" className="text-[11px]">{item.label}</Badge>
              ))}
              {project.urgency && (
                <Badge variant="outline" className="text-[11px]">{project.urgency} urgency</Badge>
              )}
            </div>
          </div>
        </div>

        {isOwner ? (
          <Link href={`/dashboard/opportunities/${project.id}/edit`}>
            <Button size="sm" variant="primary">Edit project</Button>
          </Link>
        ) : null}
      </div>

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <Card glow={false} className="p-6">
            <h2 className="text-lg font-semibold text-dark">About this project</h2>
            <p className="text-sm text-dark/70 mt-3 leading-relaxed">{project.description ?? project.short_summary}</p>
          </Card>

          <Card glow={false} className="p-6">
            <h2 className="text-lg font-semibold text-dark">Project overview</h2>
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
            <h2 className="text-lg font-semibold text-dark">Core requirements</h2>
            <div className="mt-4 space-y-4 text-sm text-dark/75">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-dark/50">Technical requirements</p>
                <p className="mt-2">{project.technical_requirements ?? "Not specified"}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-dark/50">Functional requirements</p>
                <p className="mt-2">{project.functional_requirements ?? "Not specified"}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-dark/50">Non-functional requirements</p>
                <p className="mt-2">{project.non_functional_requirements ?? "Not specified"}</p>
              </div>
            </div>
          </Card>

          <Card glow={false} className="p-6">
            <h2 className="text-lg font-semibold text-dark">Project tags</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.sector_names && project.sector_names.length > 0 ? (
                project.sector_names.map((name) => (
                  <Badge key={`sector-${name}`} variant="outline">{name}</Badge>
                ))
              ) : (
                project.sector_name && <Badge variant="outline">{project.sector_name}</Badge>
              )}

              {project.category_names && project.category_names.length > 0 ? (
                project.category_names.map((name) => (
                  <Badge key={`category-${name}`} variant="outline">{name}</Badge>
                ))
              ) : (
                project.category_name && <Badge variant="outline">{project.category_name}</Badge>
              )}

              {project.subcategory_names && project.subcategory_names.length > 0 ? (
                project.subcategory_names.map((name) => (
                  <Badge key={`subcat-${name}`} variant="outline">{name}</Badge>
                ))
              ) : (
                project.subcategory_name && <Badge variant="outline">{project.subcategory_name}</Badge>
              )}

              {project.services?.map((svc) => (
                <Badge key={svc.id} variant="secondary" className="text-[11px]">{svc.service_name}</Badge>
              ))}
              {project.technologies?.map((tech) => (
                <Badge key={tech.id} variant="accent" className="text-[11px]">{tech.technology_name}</Badge>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {(project.attachments?.length || project.required_certifications?.length) && (
        <Card glow={false} className="p-6">
          <h2 className="text-lg font-semibold text-dark">Attachments & certifications</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {project.attachments?.length ? (
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-dark/50">Attachments</p>
                <ul className="mt-2 list-disc list-inside text-sm text-dark/75">
                  {project.attachments.map((attachment) => (
                    <li key={attachment.id}>
                      <a 
                        href={attachment.file_url ?? "#"} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-primary hover:underline transition-all"
                      >
                        {attachment.file_name ?? "Download attachment"}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {project.required_certifications?.length ? (
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-dark/50">Required certifications</p>
                <ul className="mt-2 list-disc list-inside text-sm text-dark/75">
                  {project.required_certifications.map((cert) => (
                    <li key={cert.id}>{cert.certification_name}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </Card>
      )}

      {!isOwner && (project.organization_id ?? project.org_id) && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-start">
          <Link href={`/dashboard/messages?to=${project.organization_id ?? project.org_id}`}>
            <Button size="md" variant="primary">
              Send message
            </Button>
          </Link>
          <Link href={`/dashboard/organizations/${project.organization_id ?? project.org_id}`}>
            <Button size="md" variant="outline">
              View organization profile
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
