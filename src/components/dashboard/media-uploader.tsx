"use client";

import React, { useRef, useState } from "react";
import { Upload, X, FileText, Image as ImageIcon, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { uploadFile, buildStoragePath, mediaBucketForType, type StorageBucket } from "@/lib/supabase/storage";
import type { ServiceMedia } from "@/types/database";

interface MediaUploaderProps {
  orgId: string;
  serviceId?: string;
  items: ServiceMedia[];
  onChange: (items: ServiceMedia[]) => void;
  accept?: string;
  mediaType?: string;
  bucket?: StorageBucket;
  label?: string;
  className?: string;
}

export function MediaUploader({
  orgId,
  serviceId = "draft",
  items,
  onChange,
  accept = "image/*,video/*,application/pdf",
  mediaType = "image",
  bucket,
  label = "Upload files",
  className,
}: MediaUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    setError(null);
    const newItems: ServiceMedia[] = [...items];

    for (const file of Array.from(files)) {
      const type = file.type.includes("video") ? "video" : file.type.includes("pdf") ? "pdf" : "image";
      const b = bucket ?? mediaBucketForType(type);
      const path = buildStoragePath(orgId, serviceId, file.name);
      const { url, error: err } = await uploadFile(b, path, file);
      if (err || !url) {
        setError(err ?? "Upload failed");
        continue;
      }
      newItems.push({
        media_type: mediaType || type,
        file_url: url,
        title: file.name,
      });
    }

    onChange(newItems);
    setUploading(false);
  };

  const remove = (idx: number) => onChange(items.filter((_, i) => i !== idx));

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="flex flex-col items-center justify-center gap-2 p-8 rounded-xl border-2 border-dashed border-primary/15 hover:border-primary/30 bg-ivory/40 transition-colors cursor-pointer"
      >
        <Upload className="h-6 w-6 text-primary/50" />
        <span className="text-xs font-semibold text-dark/60">{uploading ? "Uploading..." : label}</span>
        <span className="text-[10px] text-dark/35">Images, PDFs, videos supported</span>
      </button>
      <input ref={inputRef} type="file" accept={accept} multiple className="hidden" onChange={(e) => handleFiles(e.target.files)} />

      {error && <p className="text-xs text-secondary">{error}</p>}

      {items.length > 0 && (
        <ul className="flex flex-col gap-2">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-center gap-3 p-3 rounded-lg border border-primary/10 bg-ivory/50">
              {item.media_type?.includes("video") ? (
                <Video className="h-4 w-4 text-primary/50" />
              ) : item.media_type?.includes("pdf") ? (
                <FileText className="h-4 w-4 text-primary/50" />
              ) : (
                <ImageIcon className="h-4 w-4 text-primary/50" />
              )}
              <span className="text-xs text-dark/70 flex-1 truncate">{item.title ?? item.file_url}</span>
              <button type="button" onClick={() => remove(idx)} className="text-dark/30 hover:text-secondary cursor-pointer">
                <X className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
