import { supabase, isMockMode } from "@/lib/supabase";

export type StorageBucket =
  | "organization-logos"
  | "service-media"
  | "service-documents"
  | "service-certificates"
  | "project-documents"
  | "project-media"
  | "chat-attachments";

export async function uploadFile(
  bucket: StorageBucket,
  path: string,
  file: File
): Promise<{ url: string | null; error: string | null }> {
  if (isMockMode || !supabase) {
    return { url: URL.createObjectURL(file), error: null };
  }

  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    upsert: true,
    cacheControl: "3600",
  });

  if (error) return { url: null, error: error.message };

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return { url: data.publicUrl, error: null };
}

export function buildStoragePath(
  orgId: string,
  entityId: string,
  fileName: string
): string {
  const safe = fileName.replace(/[^a-zA-Z0-9._-]/g, "_");
  return `${orgId}/${entityId}/${Date.now()}-${safe}`;
}

export function mediaBucketForType(mediaType: string): StorageBucket {
  if (mediaType.includes("certificate")) return "service-certificates";
  if (mediaType.includes("brochure") || mediaType.includes("presentation") || mediaType.includes("pdf"))
    return "service-documents";
  if (mediaType.includes("video")) return "service-media";
  return "service-media";
}

export function projectBucketForType(fileType: string): StorageBucket {
  if (fileType.includes("image") || fileType.includes("video")) return "project-media";
  return "project-documents";
}
