import { isMockMode } from "@/lib/supabase";
import { apiFetch } from "@/lib/api-client";
import type { Project, ProjectFormData } from "@/types/database";
import { MOCK_OPPORTUNITIES } from "./mock-data";

export async function fetchProjects(filters?: {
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

  const params = new URLSearchParams();
  if (filters?.organizationId) params.set("orgId", filters.organizationId);
  if (filters?.status) params.set("status", filters.status);
  if (filters?.search) params.set("search", filters.search);

  const response = await apiFetch(`/api/projects?${params.toString()}`);
  if (!response.ok) return [];

  const payload = (await response.json()) as { success: boolean; data?: { projects: Project[]; count: number } };
  if (!payload.success || !payload.data) return [];

  return payload.data.projects ?? [];
}

export async function fetchProjectById(id: string): Promise<Project | null> {
  if (isMockMode) return MOCK_OPPORTUNITIES.find((o) => o.id === id) ?? null;

  const response = await apiFetch(`/api/projects/${id}`);
  if (!response.ok) return null;

  const payload = (await response.json()) as { success: boolean; data?: Project };
  if (!payload.success || !payload.data) return null;

  return payload.data;
}

export async function saveProject(
  organizationId: string,
  data: ProjectFormData,
  id?: string
): Promise<Project | null> {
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

  const method = id ? "PUT" : "POST";
  const url = id ? `/api/projects/${id}` : "/api/projects";
  const response = await apiFetch(url, {
    method,
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const body = await response.text();
    console.error("saveProject API request failed", {
      url,
      method,
      status: response.status,
      statusText: response.statusText,
      body,
    });
    return null;
  }

  const payloadResponse = (await response.json()) as { success: boolean; data?: Project };
  if (!payloadResponse.success || !payloadResponse.data) {
    console.error("saveProject API response invalid", {
      url,
      method,
      payloadResponse,
    });
    return null;
  }

  return payloadResponse.data;
}

export async function deleteProject(organizationId: string, id: string): Promise<boolean> {
  if (isMockMode) {
    const idx = MOCK_OPPORTUNITIES.findIndex((o) => o.id === id);
    if (idx >= 0) MOCK_OPPORTUNITIES.splice(idx, 1);
    return idx >= 0;
  }

  const response = await apiFetch(`/api/projects/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) return false;
  const payload = (await response.json()) as { success: boolean };
  return payload.success;
}

// Legacy aliases
export const fetchOpportunities = (f?: { orgId?: string; status?: string; search?: string }) =>
  fetchProjects({ organizationId: f?.orgId, status: f?.status, search: f?.search });
export const fetchOpportunityById = fetchProjectById;
export const saveOpportunity = (orgId: string, data: ProjectFormData, id?: string) => saveProject(orgId, data, id);
export const deleteOpportunity = deleteProject;
