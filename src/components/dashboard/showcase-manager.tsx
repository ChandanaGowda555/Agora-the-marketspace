"use client";

import React from "react";
import { Plus, Trash2 } from "lucide-react";
import type { ServiceShowcase } from "@/types/database";
import { WizardField, wizardInputClass, wizardTextareaClass } from "./wizard-shell";

const EMPTY: ServiceShowcase = {
  project_title: "",
  project_description: "",
  industry: "",
  technologies: "",
  services_delivered: "",
  project_duration: "",
  project_budget_range: "",
  challenge: "",
  solution: "",
  results: "",
};

interface ShowcaseManagerProps {
  items: ServiceShowcase[];
  onChange: (items: ServiceShowcase[]) => void;
}

export function ShowcaseManager({ items, onChange }: ShowcaseManagerProps) {
  const add = () => onChange([...items, { ...EMPTY }]);
  const update = (idx: number, field: keyof ServiceShowcase, value: string) => {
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
            <span className="text-xs font-bold text-dark/60">Showcase {idx + 1}</span>
            <button type="button" onClick={() => remove(idx)} className="text-dark/30 hover:text-secondary cursor-pointer">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <WizardField label="Project Title" required>
            <input className={wizardInputClass} value={item.project_title ?? ""} onChange={(e) => update(idx, "project_title", e.target.value)} />
          </WizardField>
          <WizardField label="Description">
            <textarea className={wizardTextareaClass} rows={2} value={item.project_description ?? ""} onChange={(e) => update(idx, "project_description", e.target.value)} />
          </WizardField>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <WizardField label="Industry">
              <input className={wizardInputClass} value={item.industry ?? ""} onChange={(e) => update(idx, "industry", e.target.value)} />
            </WizardField>
            <WizardField label="Technologies">
              <input className={wizardInputClass} value={item.technologies ?? ""} onChange={(e) => update(idx, "technologies", e.target.value)} placeholder="Comma-separated" />
            </WizardField>
            <WizardField label="Services Delivered">
              <input className={wizardInputClass} value={item.services_delivered ?? ""} onChange={(e) => update(idx, "services_delivered", e.target.value)} />
            </WizardField>
            <WizardField label="Duration">
              <input className={wizardInputClass} value={item.project_duration ?? ""} onChange={(e) => update(idx, "project_duration", e.target.value)} />
            </WizardField>
            <WizardField label="Budget Range">
              <input className={wizardInputClass} value={item.project_budget_range ?? ""} onChange={(e) => update(idx, "project_budget_range", e.target.value)} />
            </WizardField>
          </div>
          <WizardField label="Challenge">
            <textarea className={wizardTextareaClass} rows={2} value={item.challenge ?? ""} onChange={(e) => update(idx, "challenge", e.target.value)} />
          </WizardField>
          <WizardField label="Solution">
            <textarea className={wizardTextareaClass} rows={2} value={item.solution ?? ""} onChange={(e) => update(idx, "solution", e.target.value)} />
          </WizardField>
          <WizardField label="Results">
            <textarea className={wizardTextareaClass} rows={2} value={item.results ?? ""} onChange={(e) => update(idx, "results", e.target.value)} />
          </WizardField>
        </div>
      ))}
      <button type="button" onClick={add} className="flex items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-primary/20 text-xs font-semibold text-primary hover:bg-primary/5 cursor-pointer">
        <Plus className="h-4 w-4" />
        Add project showcase
      </button>
    </div>
  );
}
