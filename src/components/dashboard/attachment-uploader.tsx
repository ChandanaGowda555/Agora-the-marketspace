"use client";

import React, { useRef, useState } from "react";
import { Upload, X, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { uploadFile, buildStoragePath, projectBucketForType } from "@/lib/supabase/storage";
import type { ProjectAttachment } from "@/types/database";

interface AttachmentUploaderProps {
  orgId: string;
  projectId?: string;
  items: ProjectAttachment[];
  onChange: (items: ProjectAttachment[]) => void;
  label?: string;
  className?: string;
}

export function AttachmentUploader({
  orgId,
  projectId = "draft",
  items,
  onChange,
  label = "Upload project documents",
  className,
}: AttachmentUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    const newItems: ProjectAttachment[] = [...items];

    for (const file of Array.from(files)) {
      const bucket = projectBucketForType(file.type);
      const path = buildStoragePath(orgId, projectId, file.name);
      const { url } = await uploadFile(bucket, path, file);
      if (url) {
        newItems.push({ file_type: file.type, file_name: file.name, file_url: url });
      }
    }

    onChange(newItems);
    setUploading(false);
  };

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="flex flex-col items-center justify-center gap-2 p-8 rounded-xl border-2 border-dashed border-primary/15 hover:border-primary/30 bg-ivory/40 cursor-pointer"
      >
        <Upload className="h-6 w-6 text-primary/50" />
        <span className="text-xs font-semibold text-dark/60">{uploading ? "Uploading..." : label}</span>
        <span className="text-[10px] text-dark/35 text-center px-4">
          PDF, Word, Excel, PowerPoint, images, videos, CAD, BOQ, RFP, RFQ, SOW
        </span>
      </button>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,image/*,video/*"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      {items.length > 0 && (
        <ul className="flex flex-col gap-2">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-center gap-3 p-3 rounded-lg border border-primary/10 bg-ivory/50">
              <FileText className="h-4 w-4 text-primary/50" />
              <span className="text-xs text-dark/70 flex-1 truncate">{item.file_name}</span>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                className="text-dark/30 hover:text-secondary cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
