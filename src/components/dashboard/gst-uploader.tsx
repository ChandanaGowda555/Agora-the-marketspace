"use client";

import React, { useCallback, useState } from "react";
import { Upload, FileText } from "lucide-react";

interface GSTUploaderProps {
  onUploaded: (url: string | null) => void;
}

export function GSTUploader({ onUploaded }: GSTUploaderProps) {
  const [dragOver, setDragOver] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFile = useCallback((file?: File) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    // Caller should upload via Supabase helper; we only provide preview here
    onUploaded(url);
  }, [onUploaded]);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  }, [handleFile]);

  return (
    <div>
      <label className={`flex flex-col items-center justify-center gap-3 p-6 rounded-xl border border-dashed ${dragOver ? "border-primary/40 bg-ivory/50" : "border-primary/10"}`} onDragOver={(e) => { e.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)} onDrop={onDrop}>
        <Upload className="h-6 w-6 text-primary" />
        <div className="text-sm font-semibold text-dark">Drag & drop GST certificate (PDF, JPG, PNG)</div>
        <div className="text-[11px] text-dark/45">Or select a file</div>
        <input type="file" accept="application/pdf,image/*" onChange={(e) => handleFile(e.target.files?.[0])} className="hidden" />
      </label>

      {preview && (
        <div className="mt-3 flex items-center gap-3">
          <FileText className="h-5 w-5 text-primary/60" />
          <a href={preview} target="_blank" rel="noreferrer" className="text-[11px] text-primary">Preview document</a>
        </div>
      )}
    </div>
  );
}

export default GSTUploader;
