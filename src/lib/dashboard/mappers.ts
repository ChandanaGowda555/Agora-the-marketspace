import type {
  OrganizationService,
  Project,
  Organization,
  Sector,
  Category,
  Subcategory,
  Industry,
  Technology,
  Skill,
  TaxonomyService,
} from "@/types/database";

function parseDelimitedNames(value: unknown): string[] | undefined {
  if (value == null) return undefined;
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  const text = String(value).trim();
  if (!text) return undefined;
  return text
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

/** Normalize organization_capabilities row → OrganizationService */
export function mapServiceRow(row: Record<string, unknown>): OrganizationService {
  const organization_id = String(row.organization_id ?? row.org_id ?? "");
  const service_title = String(row.service_title ?? row.title ?? "");
  const sector = row.sector as Sector | undefined;
  const category = row.category as Category | undefined;
  const subcategory = row.subcategory as Subcategory | undefined;
  return {
    ...(row as unknown as OrganizationService),
    organization_id,
    service_title,
    title: service_title,
    org_id: organization_id,
    description: String(row.detailed_description ?? row.description ?? ""),
    trust_score: Number(row.trust_score ?? 0),
    created_at: String(row.created_at ?? new Date().toISOString()),
    sector_name: String(row.sector_name ?? sector?.sector_name ?? ""),
    category_name: String(row.category_name ?? category?.category_name ?? ""),
    subcategory_name: String(row.subcategory_name ?? subcategory?.subcategory_name ?? ""),
    sector_names: parseDelimitedNames(row.sector_names ?? row.sector_name) ?? (sector ? [sector.sector_name] : undefined),
    category_names: parseDelimitedNames(row.category_names ?? row.category_name) ?? (category ? [category.category_name] : undefined),
    subcategory_names: parseDelimitedNames(row.subcategory_names ?? row.subcategory_name) ?? (subcategory ? [subcategory.subcategory_name] : undefined),
    views_count: Number(row.views_count ?? 0),
  };
}

/** Normalize opportunities row → Project */
export function mapProjectRow(row: Record<string, unknown>): Project {
  const organization_id = String(row.organization_id ?? row.org_id ?? "");
  const title = String(row.title ?? "");
  const sector = row.sector as Sector | undefined;
  const category = row.category as Category | undefined;
    const projectSectors = row.opportunity_sectors
      ? (row.opportunity_sectors as { sector: Sector }[]).map((os) => os.sector)
      : undefined;
    const projectCategories = row.opportunity_categories
      ? (row.opportunity_categories as { category: Category }[]).map((oc) => oc.category)
      : undefined;
    const projectSubcategories = row.opportunity_subcategories
      ? (row.opportunity_subcategories as { subcategory: Subcategory }[]).map((osc) => osc.subcategory)
      : undefined;
  
    return {
      ...(row as unknown as Project),
      organization_id,
      title,
      org_id: organization_id,
      status: (row.status as Project["status"]) ?? "open",
      created_at: String(row.created_at ?? new Date().toISOString()),
      sector_name: projectSectors?.[0]?.sector_name ?? String(row.sector_name ?? ""),
      category_name: projectCategories?.[0]?.category_name ?? String(row.category_name ?? ""),
      subcategory_name: projectSubcategories?.[0]?.subcategory_name ?? String(row.subcategory_name ?? ""),
      sector_ids: projectSectors?.map((s) => s.id) ?? (row.sector_ids as number[] | undefined),
      category_ids: projectCategories?.map((c) => c.id) ?? (row.category_ids as number[] | undefined),
      subcategory_ids: projectSubcategories?.map((s) => s.id) ?? (row.subcategory_ids as number[] | undefined),
      sector_names: projectSectors?.map((s) => s.sector_name) ?? parseDelimitedNames(row.sector_names ?? row.sector_name) ?? undefined,
      category_names: projectCategories?.map((c) => c.category_name) ?? parseDelimitedNames(row.category_names ?? row.category_name) ?? undefined,
      subcategory_names: projectSubcategories?.map((s) => s.subcategory_name) ?? parseDelimitedNames(row.subcategory_names ?? row.subcategory_name) ?? undefined,
      views_count: Number(row.views_count ?? 0),
    };
}

export function mapOrganizationRow(row: Record<string, unknown>): Organization {
  return {
    ...(row as unknown as Organization),
    id: String(row.id),
    linkedin: String(row.linkedin_url ?? row.linkedin ?? ""),
    created_at: String(row.created_at ?? new Date().toISOString()),
    updated_at: String(row.updated_at ?? row.created_at ?? new Date().toISOString()),
    onboarded: Boolean(row.onboarded ?? true),
    onboarding_step: Number(row.onboarding_step ?? 4),
  };
}

export function mapSectorRow(row: Record<string, unknown>): Sector {
  return {
    id: Number(row.id),
    sector_code: String(row.sector_code ?? ""),
    sector_name: String(row.sector_name ?? row.name ?? ""),
  };
}

export function mapCategoryRow(row: Record<string, unknown>): Category {
  return {
    id: Number(row.id),
    sector_id: Number(row.sector_id),
    category_name: String(row.category_name ?? row.name ?? ""),
  };
}

export function mapSubcategoryRow(row: Record<string, unknown>): Subcategory {
  return {
    id: Number(row.id),
    category_id: Number(row.category_id),
    subcategory_name: String(row.subcategory_name ?? row.name ?? ""),
  };
}

export function mapIndustryRow(row: Record<string, unknown>): Industry {
  return {
    id: Number(row.id),
    industry_name: String(row.industry_name ?? row.name ?? ""),
  };
}

export function mapTechnologyRow(row: Record<string, unknown>): Technology {
  return {
    id: Number(row.id),
    technology_name: String(row.technology_name ?? row.name ?? ""),
  };
}

export function mapSkillRow(row: Record<string, unknown>): Skill {
  return {
    id: Number(row.id),
    skill_name: String(row.skill_name ?? row.name ?? ""),
  };
}

export function mapTaxonomyServiceRow(row: Record<string, unknown>): TaxonomyService {
  return {
    id: Number(row.id),
    subcategory_id: Number(row.subcategory_id),
    service_name: String(row.service_name ?? row.name ?? ""),
    normalized_slug: row.normalized_slug ? String(row.normalized_slug) : null,
  };
}

export function formatPriceRange(
  min?: number | null,
  max?: number | null,
  currency = "INR"
): string | null {
  if (min == null && max == null) return null;
  const sym = currency === "INR" ? "₹" : currency === "USD" ? "$" : currency === "EUR" ? "€" : currency + " ";
  if (min != null && max != null) return `${sym}${min.toLocaleString()} – ${sym}${max.toLocaleString()}`;
  if (min != null) return `From ${sym}${min.toLocaleString()}`;
  return `Up to ${sym}${max!.toLocaleString()}`;
}
