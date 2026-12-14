import { isMockMode, supabase } from "@/lib/supabase";
import { apiFetch } from "@/lib/api-client";
import type {
  OrganizationService,
  ServiceFormData,
  ServiceShowcase,
  ServiceMedia,
  ServiceCertification,
  ServiceTestimonial,
} from "@/types/database";
import { mapServiceRow } from "./mappers";
import { serviceToDbPayload, calculateServiceTrustScore } from "./trust-score";
import { MOCK_CAPABILITIES, MOCK_CURRENT_ORG_ID } from "./mock-data";

async function attachServiceRelations(service: OrganizationService): Promise<OrganizationService> {
  if (isMockMode || !supabase) return service;

  const [showcases, media, certifications, testimonials] = await Promise.all([
    supabase.from("service_showcases").select("*").eq("organization_service_id", service.id),
    supabase.from("service_media").select("*").eq("organization_service_id", service.id),
    supabase.from("service_certifications").select("*").eq("organization_service_id", service.id),
    supabase.from("service_testimonials").select("*").eq("organization_service_id", service.id),
  ]);

  return {
    ...service,
    showcases: showcases.data ?? [],
    media: media.data ?? [],
    certifications: certifications.data ?? [],
    testimonials: testimonials.data ?? [],
  };
}

export async function fetchServices(filters?: {
  organizationId?: string;
  search?: string;
}): Promise<OrganizationService[]> {
  if (isMockMode) {
    let rows = [...MOCK_CAPABILITIES];
    if (filters?.organizationId) rows = rows.filter((s) => (s.org_id ?? s.organization_id) === filters.organizationId);
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      rows = rows.filter((s) => (s.title ?? s.service_title ?? "").toLowerCase().includes(q));
    }
    return rows;
  }

  const params = new URLSearchParams();
  if (filters?.organizationId) params.set("orgId", filters.organizationId);
  if (filters?.search) params.set("search", filters.search);

  const response = await apiFetch(`/api/services?${params.toString()}`);
  if (!response.ok) return [];

  const payload = (await response.json()) as { success: boolean; data?: { services: OrganizationService[]; count: number } };
  if (!payload.success || !payload.data) return [];

  return payload.data.services ?? [];
}

export async function fetchServiceById(id: string): Promise<OrganizationService | null> {
  if (isMockMode) return MOCK_CAPABILITIES.find((c) => c.id === id) ?? null;

  const response = await apiFetch(`/api/services/${id}`);
  if (!response.ok) return null;

  const payload = (await response.json()) as { success: boolean; data?: OrganizationService };
  if (!payload.success || !payload.data) return null;

  return payload.data;
}

export async function saveService(
  organizationId: string,
  data: ServiceFormData,
  id?: string
): Promise<OrganizationService | null> {
  const trust = calculateServiceTrustScore(data, {
    showcaseCount: data.showcases?.length,
    certificationCount: data.certifications?.length,
    testimonialCount: data.testimonials?.length,
    mediaCount: data.media?.length,
  });
  const payload = { ...serviceToDbPayload(data, organizationId), trust_score: trust };

  if (isMockMode) {
    if (id) {
      const idx = MOCK_CAPABILITIES.findIndex((c) => c.id === id);
      if (idx >= 0) {
        MOCK_CAPABILITIES[idx] = { ...MOCK_CAPABILITIES[idx], ...data, trust_score: trust, title: data.service_title ?? undefined };
        return MOCK_CAPABILITIES[idx];
      }
    }
    const created: OrganizationService = {
      id: `svc-${Date.now()}`,
      organization_id: organizationId,
      org_id: organizationId,
      service_title: data.service_title ?? "Untitled Service",
      title: data.service_title ?? "Untitled Service",
      ...data,
      trust_score: trust,
      created_at: new Date().toISOString(),
    };
    MOCK_CAPABILITIES.unshift(created);
    return created;
  }

  const method = id ? "PUT" : "POST";
  const url = id ? `/api/services/${id}` : "/api/services";
  const response = await apiFetch(url, {
    method,
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const body = await response.text();
    console.error("saveService API request failed", {
      url,
      method,
      status: response.status,
      statusText: response.statusText,
      body,
    });
    return null;
  }

  const payloadResponse = (await response.json()) as { success: boolean; data?: OrganizationService };
  if (!payloadResponse.success || !payloadResponse.data) {
    console.error("saveService API response invalid", {
      url,
      method,
      payloadResponse,
    });
    return null;
  }

  return payloadResponse.data;
}

async function saveServiceRelations(serviceId: string, data: ServiceFormData) {
  if (!supabase || isMockMode) return;

  await supabase.from("service_showcases").delete().eq("organization_service_id", serviceId);
  if (data.showcases?.length) {
    await supabase.from("service_showcases").insert(
      data.showcases.map((s) => ({ ...s, organization_service_id: serviceId }))
    );
  }

  await supabase.from("service_media").delete().eq("organization_service_id", serviceId);
  if (data.media?.length) {
    await supabase.from("service_media").insert(
      data.media.map((m) => ({ ...m, organization_service_id: serviceId }))
    );
  }

  await supabase.from("service_certifications").delete().eq("organization_service_id", serviceId);
  if (data.certifications?.length) {
    await supabase.from("service_certifications").insert(
      data.certifications.map((c) => ({ ...c, organization_service_id: serviceId }))
    );
  }

  await supabase.from("service_testimonials").delete().eq("organization_service_id", serviceId);
  if (data.testimonials?.length) {
    await supabase.from("service_testimonials").insert(
      data.testimonials.map((t) => ({ ...t, organization_service_id: serviceId }))
    );
  }
}

export async function deleteService(organizationId: string, id: string): Promise<boolean> {
  if (isMockMode) {
    const idx = MOCK_CAPABILITIES.findIndex((c) => c.id === id);
    if (idx >= 0) MOCK_CAPABILITIES.splice(idx, 1);
    return idx >= 0;
  }

  const response = await apiFetch(`/api/services/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) return false;
  const payload = (await response.json()) as { success: boolean };
  return payload.success;
}

// Legacy aliases
export const fetchCapabilities = (f?: { orgId?: string; search?: string }) =>
  fetchServices({ organizationId: f?.orgId, search: f?.search });
export const fetchCapabilityById = fetchServiceById;
export const saveCapability = (orgId: string, data: ServiceFormData, id?: string) => saveService(orgId, data, id);
export const deleteCapability = deleteService;
