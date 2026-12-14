"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => Promise<void> | void;
  onClose: () => void;
  loading?: boolean;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  onConfirm,
  onClose,
  loading = false,
}: ConfirmDialogProps) {
  if (!open) return null;

  const el = (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 py-6">
      <div className="fixed inset-0 bg-black/25 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md rounded-[28px] border border-primary/10 bg-ivory/95 shadow-2xl shadow-black/10 p-6 backdrop-blur-md">
        <button
          type="button"
          className="absolute right-4 top-4 text-dark/50 hover:text-dark"
          onClick={onClose}
          aria-label="Close confirmation dialog"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="space-y-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] font-semibold text-secondary">Confirmation</p>
            <h3 className="mt-2 text-lg font-bold text-dark">{title}</h3>
          </div>
          <p className="text-sm leading-6 text-dark/75">{description}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Button variant="outline" size="sm" onClick={onClose} className="w-full sm:w-auto">
              {cancelLabel}
            </Button>
            <Button variant="primary" size="sm" onClick={onConfirm} disabled={loading} className="w-full sm:w-auto">
              {loading ? "Deleting..." : confirmLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(el, document.body);
}
