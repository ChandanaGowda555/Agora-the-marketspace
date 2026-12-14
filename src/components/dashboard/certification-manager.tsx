"use client";

import React from "react";
import { Plus, Trash2 } from "lucide-react";
import type { ServiceCertification } from "@/types/database";
import { WizardField, wizardInputClass } from "./wizard-shell";

const EMPTY: ServiceCertification = {
  certification_name: "",
  issuing_organization: "",
  certificate_number: "",
  issue_date: "",
  expiry_date: "",
  certificate_url: "",
  verification_url: "",
};

interface CertificationManagerProps {
  items: ServiceCertification[];
  onChange: (items: ServiceCertification[]) => void;
}

export function CertificationManager({ items, onChange }: CertificationManagerProps) {
  const add = () => onChange([...items, { ...EMPTY }]);
  const update = (idx: number, field: keyof ServiceCertification, value: string) => {
    const next = [...items];
    next[idx] = { ...next[idx], [field]: value };
    onChange(next);
  };
  const remove = (idx: number) => onChange(items.filter((_, i) => i !== idx));

  return (
    <div className="flex flex-col gap-4">
      {items.map((item, idx) => (
        <div key={idx} className="p-5 rounded-xl border border-primary/10 bg-ivory/40 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-dark/60">Certification {idx + 1}</span>
            <button type="button" onClick={() => remove(idx)} className="text-dark/30 hover:text-secondary cursor-pointer">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <WizardField label="Certification Name" required>
            <input className={wizardInputClass} value={item.certification_name ?? ""} onChange={(e) => update(idx, "certification_name", e.target.value)} />
          </WizardField>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <WizardField label="Issuing Organization">
              <input className={wizardInputClass} value={item.issuing_organization ?? ""} onChange={(e) => update(idx, "issuing_organization", e.target.value)} />
            </WizardField>
            <WizardField label="Certificate Number">
              <input className={wizardInputClass} value={item.certificate_number ?? ""} onChange={(e) => update(idx, "certificate_number", e.target.value)} />
            </WizardField>
            <WizardField label="Issue Date">
              <input type="date" className={wizardInputClass} value={item.issue_date ?? ""} onChange={(e) => update(idx, "issue_date", e.target.value)} />
            </WizardField>
            <WizardField label="Expiry Date">
              <input type="date" className={wizardInputClass} value={item.expiry_date ?? ""} onChange={(e) => update(idx, "expiry_date", e.target.value)} />
            </WizardField>
            <WizardField label="Certificate URL">
              <input className={wizardInputClass} value={item.certificate_url ?? ""} onChange={(e) => update(idx, "certificate_url", e.target.value)} />
            </WizardField>
            <WizardField label="Verification URL">
              <input className={wizardInputClass} value={item.verification_url ?? ""} onChange={(e) => update(idx, "verification_url", e.target.value)} />
            </WizardField>
          </div>
        </div>
      ))}
      <button type="button" onClick={add} className="flex items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-primary/20 text-xs font-semibold text-primary hover:bg-primary/5 cursor-pointer">
        <Plus className="h-4 w-4" />
        Add certification
      </button>
    </div>
  );
}
