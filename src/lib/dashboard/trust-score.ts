import type { OrganizationService, ServiceFormData } from "@/types/database";

const SERVICE_COMPLETION_FIELDS: (keyof OrganizationService)[] = [
  "service_title",
  "short_description",
  "detailed_description",
  "pricing_model",
  "minimum_price",
  "maximum_price",
  "years_experience",
  "projects_completed",
  "portfolio_description",
  "portfolio_url",
  "website",
  "linkedin",
  "kyb_completed",
  "nda_available",
  "trust_score",
];

export function calculateServiceCompletion(service: Partial<OrganizationService>): number {
  const filled = SERVICE_COMPLETION_FIELDS.filter((f) => {
    const v = service[f];
    if (v === null || v === undefined) return false;
    if (typeof v === "string") return v.trim().length > 0;
    if (typeof v === "boolean") return v;
    if (typeof v === "number") return v > 0;
    return true;
  }).length;
  return Math.round((filled / SERVICE_COMPLETION_FIELDS.length) * 100);
}

export function calculateServiceTrustScore(
  service: Partial<OrganizationService>,
  extras?: {
    showcaseCount?: number;
    certificationCount?: number;
    testimonialCount?: number;
    mediaCount?: number;
  }
): number {
  let score = 0;
  if (service.kyb_completed) score += 20;
  if (service.nda_available) score += 5;
  if (service.sla_available) score += 5;
  if (service.insurance_coverage) score += 10;
  if (service.years_experience && service.years_experience >= 3) score += 10;
  if (service.projects_completed && service.projects_completed >= 5) score += 10;
  if (service.portfolio_url || service.github_url) score += 5;
  if (service.company_registration_number) score += 10;
  if (extras?.showcaseCount) score += Math.min(extras.showcaseCount * 5, 15);
  if (extras?.certificationCount) score += Math.min(extras.certificationCount * 5, 15);
  if (extras?.testimonialCount) score += Math.min(extras.testimonialCount * 3, 10);
  if (extras?.mediaCount) score += Math.min(extras.mediaCount * 2, 10);
  return Math.min(score, 100);
}

export function serviceToDbPayload(data: ServiceFormData, organizationId: string): Record<string, unknown> {
  return {
    organization_id: organizationId,
    service_id: data.service_id ?? null,
    service_title: data.service_title,
    short_description: data.short_description,
    detailed_description: data.detailed_description,
    description: data.detailed_description ?? data.short_description,
    sector_name: data.sector_names?.join(", ") ?? data.sector_name,
    category_name: data.category_names?.join(", ") ?? data.category_name,
    subcategory_name: data.subcategory_names?.join(", ") ?? data.subcategory_name,
    years_experience: data.years_experience,
    portfolio_url: data.portfolio_url,
    pricing_model: data.pricing_model,
    minimum_price: data.minimum_price,
    maximum_price: data.maximum_price,
    currency: data.currency ?? "INR",
    minimum_engagement_size: data.minimum_engagement_size,
    maximum_engagement_size: data.maximum_engagement_size,
    minimum_duration: data.minimum_duration,
    maximum_duration: data.maximum_duration,
    remote_available: data.remote_available ?? true,
    onsite_available: data.onsite_available ?? false,
    hybrid_available: data.hybrid_available ?? false,
    countries_served: data.countries_served,
    projects_completed: data.projects_completed,
    active_clients: data.active_clients,
    largest_project_value: data.largest_project_value,
    average_project_value: data.average_project_value,
    portfolio_description: data.portfolio_description,
    github_url: data.github_url,
    behance_url: data.behance_url,
    dribbble_url: data.dribbble_url,
    brochure_pdf: data.brochure_pdf,
    presentation_pdf: data.presentation_pdf,
    intro_video_url: data.intro_video_url,
    company_registration_number: data.company_registration_number,
    gst_number: data.gst_number,
    pan_number: data.pan_number,
    year_established: data.year_established,
    head_office: data.head_office,
    branch_offices: data.branch_offices,
    website: data.website,
    linkedin: data.linkedin,
    kyb_completed: data.kyb_completed ?? false,
    nda_available: data.nda_available ?? false,
    sla_available: data.sla_available ?? false,
    insurance_coverage: data.insurance_coverage ?? false,
    export_experience: data.export_experience ?? false,
    import_experience: data.import_experience ?? false,
    trust_score: data.trust_score ?? 0,
  };
}
