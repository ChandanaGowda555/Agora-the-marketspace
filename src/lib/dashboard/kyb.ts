import { isMockMode, mockAuth, supabase } from "@/lib/supabase";
import type { KybStatus } from "@/types/database";

const BUCKET = "kyb-documents";

export interface KybSubmission {
  id?: string;
  organization_id: string;
  legal_business_name: string;
  authorized_representative: string;
  gst_number?: string | null;
  business_website?: string | null;
  gst_document_url?: string | null;
  status?: string;
  review_notes?: string | null;
  submitted_at?: string | null;
  reviewed_at?: string | null;
  reviewed_by?: string | null;
  company_registration_number?: string | null;
  registered_address?: string | null;
  incorporation_date?: string | null;
  coi_document_url?: string | null;
}

export async function uploadKybDocument(file: File, organizationId: string, docType: "gst" | "coi" = "gst"): Promise<string | null> {
  if (isMockMode) {
    // Create a mock blob URL
    return URL.createObjectURL(file);
  }

  if (!supabase) return null;

  const ext = file.name.split(".").pop();
  const key = `org-${organizationId}/${docType}-${Date.now()}.${ext}`;

  const { data, error } = await supabase.storage
    .from(BUCKET)
    .upload(key, file, { cacheControl: "3600", upsert: true });

  if (error) {
    console.error("Upload error", error);
    return null;
  }

  const { data: publicUrl } = supabase.storage.from(BUCKET).getPublicUrl(key);
  return publicUrl.publicUrl;
}

export async function createKybSubmission(payload: KybSubmission): Promise<KybSubmission | null> {
  if (isMockMode) {
    return { ...payload, id: `mock-${Date.now()}`, status: "pending", submitted_at: new Date().toISOString() };
  }

  if (!supabase) return null;

  const insert = {
    organization_id: payload.organization_id,
    legal_business_name: payload.legal_business_name,
    authorized_representative: payload.authorized_representative,
    gst_number: payload.gst_number ?? null,
    business_website: payload.business_website ?? null,
    gst_document_url: payload.gst_document_url ?? null,
    status: payload.status ?? "pending",
    review_notes: payload.review_notes ?? null,
    submitted_at: new Date().toISOString(),
    company_registration_number: payload.company_registration_number ?? null,
    registered_address: payload.registered_address ?? null,
    incorporation_date: payload.incorporation_date ?? null,
    coi_document_url: payload.coi_document_url ?? null,
  } as Record<string, unknown>;

  const { data, error } = await supabase.from("kyb_submissions").insert(insert).select().single();
  if (error) {
    console.error("createKybSubmission error", error);
    return null;
  }

  // Update organizations kyb_status to in_review
  await supabase.from("organizations").update({ kyb_status: "in_review", kyb_submitted_at: new Date().toISOString() }).eq("id", payload.organization_id);

  return data as KybSubmission;
}

export async function fetchKybForOrg(orgId: string): Promise<KybSubmission | null> {
  if (isMockMode) return null;
  if (!supabase) return null;

  const { data } = await supabase.from("kyb_submissions").select("*").eq("organization_id", orgId).order("submitted_at", { ascending: false }).limit(1).maybeSingle();
  return data as KybSubmission | null;
}

export async function fetchPendingSubmissions(): Promise<KybSubmission[]> {
  if (isMockMode) return [];
  if (!supabase) return [];

  const { data } = await supabase.from("kyb_submissions").select("*").eq("status", "pending").order("submitted_at", { ascending: false });
  return (data as KybSubmission[]) ?? [];
}

export async function updateKybSubmissionStatus(submissionId: string, status: string, reviewedBy?: string, notes?: string): Promise<boolean> {
  if (isMockMode) return true;
  if (!supabase) return false;

  const updates: Record<string, unknown> = {
    status,
    reviewed_at: new Date().toISOString(),
    reviewed_by: reviewedBy ?? null,
    review_notes: notes ?? null,
  };

  const { error } = await supabase.from("kyb_submissions").update(updates).eq("id", submissionId);
  if (error) {
    console.error("updateKybSubmissionStatus error", error);
    return false;
  }

  // Fetch submission to get organization id
  const { data } = await supabase.from("kyb_submissions").select("organization_id").eq("id", submissionId).maybeSingle();
  const orgId = data?.organization_id;
  if (orgId) {
    const orgStatus: Record<string, unknown> = {
      kyb_status: status === "verified" ? "verified" : status === "rejected" ? "rejected" : "pending",
      kyb_reviewed_at: new Date().toISOString(),
    };
    await supabase.from("organizations").update(orgStatus).eq("id", orgId);
  }

  return true;
}

export async function fetchAllSubmissions(): Promise<KybSubmission[]> {
  if (isMockMode) return [];
  if (!supabase) return [];

  const { data } = await supabase.from("kyb_submissions").select("*").order("submitted_at", { ascending: false });
  return (data as KybSubmission[]) ?? [];
}

export default {};
