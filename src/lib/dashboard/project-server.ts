import { isMockMode, supabase } from "@/lib/supabase";
import type { Project, ProjectFormData } from "@/types/database";
import { mapProjectRow } from "./mappers";
import { MOCK_OPPORTUNITIES } from "./mock-data";

function projectToDbPayload(data: ProjectFormData, organizationId: string): Record<string, unknown> {
  return {
    organization_id: organizationId,
    title: data.title,
    description: data.description ?? data.short_summary,
    short_summary: data.short_summary,
    budget: data.estimated_budget ?? data.budget,
    estimated_budget: data.estimated_budget,
    budget_range: data.budget_range,
    currency: data.currency ?? "INR",
    pricing_model: data.pricing_model,
    timeline: data.timeline,
    start_date: data.start_date || null,
    expected_end_date: data.expected_end_date || null,
    deadline: data.deadline || null,
    urgency: data.urgency,
    project_objectives: data.project_objectives,
    business_problem: data.business_problem,
    technical_requirements: data.technical_requirements,
    functional_requirements: data.functional_requirements,
    non_functional_requirements: data.non_functional_requirements,
    expected_deliverables: data.expected_deliverables,
    success_criteria: data.success_criteria,
    preferred_country: data.preferred_country,
    preferred_team_size: data.preferred_team_size,
    preferred_experience: data.preferred_experience,
    preferred_certifications: data.preferred_certifications,
    preferred_language: data.preferred_language,
    remote_allowed: data.remote_allowed ?? true,
    onsite_required: data.onsite_required ?? false,
    nda_required: data.nda_required ?? false,
    ip_ownership_terms: data.ip_ownership_terms,
    compliance_requirements: data.compliance_requirements,
    contract_type: data.contract_type,
    primary_contact: data.primary_contact,
    designation: data.designation,
    business_email: data.business_email,
    phone: data.phone,
    preferred_communication: data.preferred_communication,
    status: data.status ?? "open",
    visibility: data.visibility ?? "public",
    sector_name: data.sector_names?.join(", "),
    category_name: data.category_names?.join(", "),
    subcategory_name: data.subcategory_names?.join(", "),
    sector_ids: data.sector_ids,
    category_ids: data.category_ids,
    subcategory_ids: data.subcategory_ids,
  };
}

async function attachProjectRelations(project: Project): Promise<Project> {
  if (isMockMode || !supabase) return project;
  const [attachments, certs, services, technologies] = await Promise.all([
    supabase.from("project_attachments").select("*").eq("project_id", project.id),
    supabase.from("project_required_certifications").select("*").eq("project_id", project.id),
    supabase.from("opportunity_services").select("*, service:services(*)").eq("opportunity_id", project.id),
    supabase.from("opportunity_technologies").select("*, technology:technologies(*)").eq("opportunity_id", project.id),
  ]);

  return {
    ...project,
    attachments: attachments.data ?? [],
    required_certifications: certs.data ?? [],
    services: (services.data ?? []).map((row) => row.service).filter(Boolean),
    technologies: (technologies.data ?? []).map((row) => row.technology).filter(Boolean),
  };
}

export async function fetchProjectsServer(filters?: {
  organizationId?: string;
  status?: string;
  search?: string;
}): Promise<Project[]> {
  if (isMockMode) {
    let rows = [...MOCK_OPPORTUNITIES];
    if (filters?.organizationId) rows = rows.filter((p) => (p.org_id ?? p.organization_id) === filters.organizationId);
    if (filters?.status) rows = rows.filter((p) => p.status === filters.status);
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      rows = rows.filter((p) => (p.title ?? "").toLowerCase().includes(q));
    }
    return rows;
  }
  if (!supabase) return [];

  let q = supabase.from("opportunities").select("*, organization:organizations(*)").order("created_at", { ascending: false });
  if (filters?.organizationId) q = q.eq("organization_id", filters.organizationId);
  if (filters?.status) q = q.eq("status", filters.status);
  if (filters?.search) q = q.ilike("title", `%${filters.search}%`);

  const { data } = await q;
  return Promise.all((data ?? []).map((r) => attachProjectRelations(mapProjectRow(r))));
}

export async function fetchProjectByIdServer(id: string): Promise<Project | null> {
  if (isMockMode) return MOCK_OPPORTUNITIES.find((o) => o.id === id) ?? null;
  if (!supabase) return null;

  const { data } = await supabase
    .from("opportunities")
    .select(`
      *,
      organization:organizations(*)
    `)
    .eq("id", id)
    .single();

  if (!data) return null;
  const project = mapProjectRow(data);
  return attachProjectRelations(project);
}

export async function saveProjectServer(
  organizationId: string,
  data: ProjectFormData,
  id?: string
): Promise<Project | null> {
  const payload = projectToDbPayload(data, organizationId);

  if (isMockMode) {
    if (id) {
      const idx = MOCK_OPPORTUNITIES.findIndex((o) => o.id === id);
      if (idx >= 0) {
        MOCK_OPPORTUNITIES[idx] = { ...MOCK_OPPORTUNITIES[idx], ...data, title: data.title ?? MOCK_OPPORTUNITIES[idx].title };
        return MOCK_OPPORTUNITIES[idx];
      }
    }
    const created: Project = {
      id: `proj-${Date.now()}`,
      organization_id: organizationId,
      org_id: organizationId,
      title: data.title ?? "Untitled Project",
      description: data.description ?? "",
      status: (data.status as Project["status"]) ?? "open",
      created_at: new Date().toISOString(),
      ...data,
    };
    MOCK_OPPORTUNITIES.unshift(created);
    return created;
  }

  if (!supabase) return null;

  let projectId = id;
  if (id) {
    const { error } = await supabase.from("opportunities").update(payload).eq("id", id).eq("organization_id", organizationId);
    if (error) {
      console.error("saveProjectServer update error:", error);
      return null;
    }
  } else {
    const { data: created, error } = await supabase.from("opportunities").insert(payload).select().single();
    if (error || !created) {
      console.error("saveProjectServer insert error:", error);
      return null;
    }
    projectId = created.id;
  }

  if (!projectId) return null;

  const updateRelations = async (tableName: string, fkName: string, ids: number[]) => {
    if (!supabase) return; // Add this check
    await supabase.from(tableName).delete().eq(fkName, projectId);
    if (ids?.length) {
      await supabase.from(tableName).insert(
        ids.map((id) => ({ [fkName]: projectId, [`${tableName.slice(0, -1)}_id`]: id }))
      );
    }
  };

  await Promise.all([
    updateRelations("opportunity_services", "opportunity_id", data.service_ids ?? []),
    updateRelations("opportunity_technologies", "opportunity_id", data.technology_ids ?? []),
  ]);

  if (data.attachments?.length) {
    await supabase.from("project_attachments").delete().eq("project_id", projectId);
    await supabase.from("project_attachments").insert(
      data.attachments.map((a) => ({ ...a, project_id: projectId }))
    );
  }
  if (data.required_certifications?.length) {
    await supabase.from("project_required_certifications").delete().eq("project_id", projectId);
    await supabase.from("project_required_certifications").insert(
      data.required_certifications.map((c) => ({ ...c, project_id: projectId }))
    );
  }

  return fetchProjectByIdServer(projectId);
}

export async function deleteProjectServer(organizationId: string, id: string): Promise<boolean> {
  if (isMockMode) {
    const idx = MOCK_OPPORTUNITIES.findIndex((o) => o.id === id);
    if (idx >= 0) MOCK_OPPORTUNITIES.splice(idx, 1);
    return idx >= 0;
  }
  if (!supabase) return false;
  const { error } = await supabase.from("opportunities").delete().eq("id", id).eq("organization_id", organizationId);
  return !error;
}

export async function incrementProjectViewsServer(id: string): Promise<boolean> {
  if (isMockMode) return true;
  if (!supabase) return false;

  const { data, error: selectError } = await supabase
    .from("opportunities")
    .select("views_count")
    .eq("id", id)
    .single();
  if (selectError) {
    console.error("incrementProjectViewsServer select error", { id, selectError });
    return false;
  }

  const currentCount = Number((data as { views_count?: number }).views_count ?? 0);
  const { error } = await supabase
    .from("opportunities")
    .update({ views_count: currentCount + 1 })
    .eq("id", id);

  if (error) {
    console.error("incrementProjectViewsServer update error", { id, error });
    return false;
  }

  return true;
}
