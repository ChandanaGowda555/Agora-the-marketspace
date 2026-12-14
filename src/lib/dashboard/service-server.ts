import { isMockMode, supabase } from "@/lib/supabase";
import type { OrganizationService, ServiceFormData } from "@/types/database";
import { mapServiceRow } from "./mappers";
import { serviceToDbPayload, calculateServiceTrustScore } from "./trust-score";
import { MOCK_CAPABILITIES } from "./mock-data";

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

export async function fetchServicesServer(filters?: {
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

  if (!supabase) return [];

  let q = supabase.from("organization_capabilities").select("*, organization:organizations(*)").order("created_at", { ascending: false });
  if (filters?.organizationId) q = q.eq("organization_id", filters.organizationId);
  if (filters?.search) q = q.ilike("service_title", `%${filters.search}%`);

  const { data } = await q;
  if (!data) return [];
  return Promise.all((data ?? []).map((r) => attachServiceRelations(mapServiceRow(r))));
}

export async function fetchServiceByIdServer(id: string): Promise<OrganizationService | null> {
  if (isMockMode) return MOCK_CAPABILITIES.find((c) => c.id === id) ?? null;
  if (!supabase) return null;

  const { data } = await supabase
    .from("organization_capabilities")
    .select(`*, organization:organizations(*)`)
    .eq("id", id)
    .single();

  if (!data) return null;
  return attachServiceRelations(mapServiceRow(data));
}

export async function saveServiceServer(
  organizationId: string,
  data: ServiceFormData,
  id?: string
): Promise<OrganizationService | null> {
  if (isMockMode) {
    if (id) {
      const idx = MOCK_CAPABILITIES.findIndex((c) => c.id === id);
      if (idx >= 0) {
        MOCK_CAPABILITIES[idx] = { ...MOCK_CAPABILITIES[idx], ...data, trust_score: data.trust_score ?? 0, title: data.service_title ?? undefined };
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
      trust_score: data.trust_score ?? 0,
      created_at: new Date().toISOString(),
    };
    MOCK_CAPABILITIES.unshift(created);
    return created;
  }

  if (!supabase) return null;

  const trust = data.trust_score ?? calculateServiceTrustScore(data, {
    showcaseCount: data.showcases?.length,
    certificationCount: data.certifications?.length,
    testimonialCount: data.testimonials?.length,
    mediaCount: data.media?.length,
  });

  const payload = { ...serviceToDbPayload(data, organizationId), trust_score: trust };
  let serviceId = id;

  if (id) {
    const { error } = await supabase.from("organization_capabilities").update(payload).eq("id", id).eq("organization_id", organizationId);
    if (error) {
      console.error("saveServiceServer update error", { organizationId, id, payload, error });
      return null;
    }
  } else {
    const { data: created, error } = await supabase.from("organization_capabilities").insert(payload).select().single();
    if (error || !created) {
      console.error("saveServiceServer create error", { organizationId, payload, error, created });
      return null;
    }
    serviceId = created.id;
  }

  if (!serviceId) {
    console.error("saveServiceServer missing serviceId after insert/update", { organizationId, id, payload });
    return null;
  }

  await saveServiceRelations(serviceId, data);
  return fetchServiceByIdServer(serviceId);
}

async function saveServiceRelations(serviceId: string, data: ServiceFormData) {
  if (!supabase) return;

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

export async function incrementServiceViewsServer(id: string): Promise<boolean> {
  if (isMockMode) return true;
  if (!supabase) return false;

  const { data, error: selectError } = await supabase
    .from("organization_capabilities")
    .select("views_count")
    .eq("id", id)
    .single();
  if (selectError) {
    console.error("incrementServiceViewsServer select error", { id, selectError });
    return false;
  }

  const currentCount = Number((data as { views_count?: number }).views_count ?? 0);
  const { error } = await supabase
    .from("organization_capabilities")
    .update({ views_count: currentCount + 1 })
    .eq("id", id);

  if (error) {
    console.error("incrementServiceViewsServer update error", { id, error });
    return false;
  }

  return true;
}

export async function deleteServiceServer(organizationId: string, id: string): Promise<boolean> {
  if (isMockMode) {
    const idx = MOCK_CAPABILITIES.findIndex((c) => c.id === id);
    if (idx >= 0) MOCK_CAPABILITIES.splice(idx, 1);
    return idx >= 0;
  }

  if (!supabase) return false;

  await supabase.from("service_showcases").delete().eq("organization_service_id", id);
  await supabase.from("service_media").delete().eq("organization_service_id", id);
  await supabase.from("service_certifications").delete().eq("organization_service_id", id);
  await supabase.from("service_testimonials").delete().eq("organization_service_id", id);

  const { error } = await supabase.from("organization_capabilities").delete().eq("id", id).eq("organization_id", organizationId);
  return !error;
}
