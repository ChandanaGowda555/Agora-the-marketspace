"use client";

import React from "react";
import { Plus, Trash2 } from "lucide-react";
import type { ServiceTestimonial } from "@/types/database";
import { WizardField, wizardInputClass, wizardTextareaClass } from "./wizard-shell";

const EMPTY: ServiceTestimonial = {
  client_name: "",
  designation: "",
  organization_name: "",
  testimonial: "",
  rating: 5,
  logo_url: "",
};

interface TestimonialManagerProps {
  items: ServiceTestimonial[];
  onChange: (items: ServiceTestimonial[]) => void;
}

export function TestimonialManager({ items, onChange }: TestimonialManagerProps) {
  const add = () => onChange([...items, { ...EMPTY }]);
  const update = (idx: number, field: keyof ServiceTestimonial, value: string | number) => {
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
            <span className="text-xs font-bold text-dark/60">Testimonial {idx + 1}</span>
            <button type="button" onClick={() => remove(idx)} className="text-dark/30 hover:text-secondary cursor-pointer">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <WizardField label="Client Name" required>
              <input className={wizardInputClass} value={item.client_name ?? ""} onChange={(e) => update(idx, "client_name", e.target.value)} />
            </WizardField>
            <WizardField label="Designation">
              <input className={wizardInputClass} value={item.designation ?? ""} onChange={(e) => update(idx, "designation", e.target.value)} />
            </WizardField>
            <WizardField label="Organization">
              <input className={wizardInputClass} value={item.organization_name ?? ""} onChange={(e) => update(idx, "organization_name", e.target.value)} />
            </WizardField>
            <WizardField label="Rating (1–5)">
              <input type="number" min={1} max={5} className={wizardInputClass} value={item.rating ?? 5} onChange={(e) => update(idx, "rating", Number(e.target.value))} />
            </WizardField>
          </div>
          <WizardField label="Testimonial" required>
            <textarea className={wizardTextareaClass} rows={3} value={item.testimonial ?? ""} onChange={(e) => update(idx, "testimonial", e.target.value)} />
          </WizardField>
        </div>
      ))}
      <button type="button" onClick={add} className="flex items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-primary/20 text-xs font-semibold text-primary hover:bg-primary/5 cursor-pointer">
        <Plus className="h-4 w-4" />
        Add testimonial
      </button>
    </div>
  );
}
