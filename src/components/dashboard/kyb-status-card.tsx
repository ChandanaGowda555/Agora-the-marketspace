"use client";

import React from "react";
import { ShieldCheck, Clock, XCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { KybStatus } from "@/types/database";

interface KYBStatusCardProps {
  status: KybStatus | string;
  submittedAt?: string | null;
  reviewedAt?: string | null;
  reviewNotes?: string | null;
  onStart?: () => void;
}

export function KYBStatusCard({ status = "pending", submittedAt, reviewedAt, reviewNotes, onStart }: KYBStatusCardProps) {
  const label =
    status === "verified" ? "KYB Verified" : status === "rejected" ? "KYB Rejected" : status === "in_review" ? "Pending Review" : "Not Submitted";

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-dark">KYB Verification</h3>
          <p className="text-xs text-dark/55 mt-1">{label}</p>
          {reviewNotes && <p className="mt-2 text-xs text-red-600">Reason: {reviewNotes}</p>}
        </div>
        <div className="flex flex-col items-end gap-2">
          {status === "verified" ? (
            <div className="flex items-center gap-2 text-emerald-600 font-semibold">
              <ShieldCheck className="h-5 w-5" />
              <span>Verified</span>
            </div>
          ) : status === "rejected" ? (
            <div className="flex items-center gap-2 text-red-500 font-semibold">
              <XCircle className="h-5 w-5" />
              <span>Rejected</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-secondary font-semibold">
              <Clock className="h-5 w-5" />
              <span>Pending</span>
            </div>
          )}

          <div className="mt-2 text-[11px] text-dark/45">
            {submittedAt && <div>Submitted: {new Date(submittedAt).toLocaleDateString()}</div>}
            {reviewedAt && <div>Reviewed: {new Date(reviewedAt).toLocaleDateString()}</div>}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <p className="text-[11px] text-dark/45">Complete your business verification to improve trust and visibility across the Agora ecosystem.</p>
      </div>

      <div className="mt-4">
        <button onClick={onStart} className="text-sm font-semibold text-primary hover:text-primary-light">
          Complete KYB →
        </button>
      </div>
    </Card>
  );
}

export default KYBStatusCard;
