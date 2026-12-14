"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { useOrganization } from "../../hooks/use-organization";
import { saveProject, fetchProjectById } from "../../lib/dashboard/project-queries";
import { fetchTaxonomyServices, fetchTechnologies } from "../../lib/dashboard/taxonomy";
import type { ProjectFormData } from "../../types/database";
import {
  WizardShell,
  WizardField,
  wizardInputClass,
  wizardTextareaClass,
  wizardSelectClass,
} from "./wizard-shell";
import { AttachmentUploader } from "./attachment-uploader";

const STEPS = ["Basic", "Budget", "Timeline", "Requirements", "Preferences", "Legal", "Attachments", "Contact"];
const URGENCIES = ["Low", "Medium", "High", "Critical"];
const PRICING_MODELS = ["Fixed Price", "Hourly", "Retainer", "T&M", "Custom"];
const CONTRACT_TYPES = ["Fixed Price", "Time & Materials", "Retainer", "Milestone-based"];

// --- EXACT HARDCODED TAXONOMY MATCHING SERVICE-WIZARD ---
const SECTORS = [
  { id: 1, label: "Healthcare" },
  { id: 2, label: "Finance" },
  { id: 3, label: "Technology" },
  { id: 4, label: "Consumer Goods & Retail" },
  { id: 5, label: "Energy & Utilities" },
  { id: 6, label: "Education & Training" },
  { id: 7, label: "Manufacturing & Logistics" },
];

const CATEGORIES = [
  { id: 1, sectorId: 1, label: "Providers & Services" },
  { id: 2, sectorId: 1, label: "Pharmaceuticals & Biotech" },
  { id: 3, sectorId: 1, label: "Medical Devices & Tech" },
  { id: 4, sectorId: 2, label: "Banking & Lending" },
  { id: 5, sectorId: 2, label: "Investment & Wealth" },
  { id: 6, sectorId: 2, label: "Insurance" },
  { id: 7, sectorId: 3, label: "Software & Cloud" },
  { id: 8, sectorId: 3, label: "Hardware & Electronics" },
  { id: 9, sectorId: 3, label: "Data & AI" },
  { id: 10, sectorId: 4, label: "E-Commerce & Retail" },
  { id: 11, sectorId: 4, label: "Food & Beverage" },
  { id: 12, sectorId: 4, label: "Apparel & Luxury" },
  { id: 13, sectorId: 5, label: "Renewable Energy" },
  { id: 14, sectorId: 5, label: "Traditional Energy" },
  { id: 15, sectorId: 5, label: "Grid Utilities" },
  { id: 16, sectorId: 6, label: "Academic Institutions" },
  { id: 17, sectorId: 6, label: "EdTech" },
  { id: 18, sectorId: 7, label: "Industrial Goods" },
  { id: 19, sectorId: 7, label: "Supply Chain" },
];

const SUBCATEGORIES = [
  { id: 1, categoryId: 1, label: "Hospitals" },
  { id: 2, categoryId: 1, label: "Clinics" },
  { id: 3, categoryId: 1, label: "Telehealth" },
  { id: 4, categoryId: 1, label: "Diagnostics" },
  { id: 5, categoryId: 1, label: "Insurance" },
  { id: 6, categoryId: 2, label: "Therapeutics" },
  { id: 7, categoryId: 2, label: "Vaccines" },
  { id: 8, categoryId: 2, label: "Genomics" },
  { id: 9, categoryId: 2, label: "Generic Drugs" },
  { id: 10, categoryId: 3, label: "Hardware" },
  { id: 11, categoryId: 3, label: "Prosthetics" },
  { id: 12, categoryId: 3, label: "Wearables" },
  { id: 13, categoryId: 3, label: "Imaging Systems" },
  { id: 14, categoryId: 4, label: "Retail Banking" },
  { id: 15, categoryId: 4, label: "Investment Banking" },
  { id: 16, categoryId: 4, label: "Microfinance" },
  { id: 17, categoryId: 4, label: "Mortgages" },
  { id: 18, categoryId: 5, label: "Asset Management" },
  { id: 19, categoryId: 5, label: "Venture Capital" },
  { id: 20, categoryId: 5, label: "Stock Brokerages" },
  { id: 21, categoryId: 5, label: "Cryptocurrencies" },
  { id: 22, categoryId: 6, label: "Life Insurance" },
  { id: 23, categoryId: 6, label: "Health Insurance" },
  { id: 24, categoryId: 6, label: "Property Insurance" },
  { id: 25, categoryId: 6, label: "Reinsurance" },
  { id: 26, categoryId: 7, label: "SaaS" },
  { id: 27, categoryId: 7, label: "Enterprise Systems" },
  { id: 28, categoryId: 7, label: "Cloud Infrastructure" },
  { id: 29, categoryId: 7, label: "Cybersecurity" },
  { id: 30, categoryId: 8, label: "Semiconductors" },
  { id: 31, categoryId: 8, label: "Consumer Devices" },
  { id: 32, categoryId: 8, label: "Networking Hardware" },
  { id: 33, categoryId: 9, label: "Machine Learning" },
  { id: 34, categoryId: 9, label: "Analytics" },
  { id: 35, categoryId: 9, label: "IoT Platforms" },
  { id: 36, categoryId: 10, label: "Marketplaces" },
  { id: 37, categoryId: 10, label: "Direct-to-Consumer" },
  { id: 38, categoryId: 10, label: "Brick-and-Mortar" },
  { id: 39, categoryId: 11, label: "Packaged Foods" },
  { id: 40, categoryId: 11, label: "Beverages" },
  { id: 41, categoryId: 11, label: "Agriculture Logistics" },
  { id: 42, categoryId: 12, label: "Fast Fashion" },
  { id: 43, categoryId: 12, label: "Luxury Goods" },
  { id: 44, categoryId: 12, label: "Cosmetics" },
  { id: 45, categoryId: 13, label: "Solar Power" },
  { id: 46, categoryId: 13, label: "Wind Energy" },
  { id: 47, categoryId: 13, label: "Hydroelectric" },
  { id: 48, categoryId: 13, label: "Battery Storage" },
  { id: 49, categoryId: 14, label: "Oil Exploration" },
  { id: 50, categoryId: 14, label: "Natural Gas" },
  { id: 51, categoryId: 14, label: "Refining" },
  { id: 52, categoryId: 15, label: "Electricity Distribution" },
  { id: 53, categoryId: 15, label: "Water Supply" },
  { id: 54, categoryId: 15, label: "Waste Management" },
  { id: 55, categoryId: 16, label: "K-12 Schools" },
  { id: 56, categoryId: 16, label: "Universities" },
  { id: 57, categoryId: 16, label: "Vocational Centers" },
  { id: 58, categoryId: 17, label: "LMS Platforms" },
  { id: 59, categoryId: 17, label: "Online Bootcamps" },
  { id: 60, categoryId: 17, label: "Language Apps" },
  { id: 61, categoryId: 18, label: "Automotive" },
  { id: 62, categoryId: 18, label: "Aerospace" },
  { id: 63, categoryId: 18, label: "Heavy Machinery" },
  { id: 64, categoryId: 19, label: "Warehousing" },
  { id: 65, categoryId: 19, label: "Freight Shipping" },
  { id: 66, categoryId: 19, label: "Last-Mile Delivery" },
];

interface ProjectWizardProps {
  projectId?: string;
}

export function ProjectWizard({ projectId }: ProjectWizardProps) {
  const router = useRouter();
  const { orgId } = useOrganization();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<ProjectFormData>({
    currency: "INR",
    remote_allowed: true,
    status: "open",
    attachments: [],
    required_certifications: [],
    technology_ids: [],
    service_ids: [],
    sector_ids: [],
    category_ids: [],
    subcategory_ids: [],
  });

  const [categories, setCategories] = useState<typeof CATEGORIES>([]);
  const [subcategories, setSubcategories] = useState<typeof SUBCATEGORIES>([]);

  // Derived state for names based on IDs
  const sectorNames = useMemo(
    () => form.sector_ids?.map((id) => SECTORS.find((s) => s.id === id)?.label ?? "") ?? [],
    [form.sector_ids]
  );
  const categoryNames = useMemo(
    () => form.category_ids?.map((id) => CATEGORIES.find((c) => c.id === id)?.label ?? "") ?? [],
    [form.category_ids]
  );
  const subcategoryNames = useMemo(
    () => form.subcategory_ids?.map((id) => SUBCATEGORIES.find((s) => s.id === id)?.label ?? "") ?? [],
    [form.subcategory_ids]
  );
  const [taxonomyServices, setTaxonomyServices] = useState<any[]>([]);
  const [technologies, setTechnologies] = useState<any[]>([]);
  const [projectLoaded, setProjectLoaded] = useState(false);

  const set = useCallback(<K extends keyof ProjectFormData>(key: K, value: ProjectFormData[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
  }, []);

  useEffect(() => {
    if (!form.sector_ids?.length) {
      setCategories([]);
      setSubcategories([]);
      setTaxonomyServices([]);
      setForm((f) => ({
        ...f,
        category_ids: [],
        subcategory_ids: [],
      }));
      return;
    }

    const nextCategories = CATEGORIES.filter((category) => form.sector_ids?.includes(category.sectorId));
    setCategories(nextCategories);
    setSubcategories([]);
    setTaxonomyServices([]);
    setForm((f) => ({
      ...f,
      category_ids: f.category_ids?.filter((categoryId) => nextCategories.some((category) => category.id === categoryId)) ?? [],
      category_names: f.category_ids
        ?.filter((categoryId) => nextCategories.some((category) => category.id === categoryId))
        .map((categoryId) => CATEGORIES.find((category) => category.id === categoryId)?.label ?? "") ?? [],
      subcategory_ids: [],
      subcategory_names: [],
    }));
  }, [form.sector_ids]);

  useEffect(() => {
    if (!form.category_ids?.length) {
      setSubcategories([]);
      setTaxonomyServices([]);
      setForm((f) => ({
        ...f,
        subcategory_ids: [],
        subcategory_names: [],
      }));
      return;
    }

    const nextSubcategories = SUBCATEGORIES.filter((subcategory) => form.category_ids?.includes(subcategory.categoryId));
    setSubcategories(nextSubcategories);
    setTaxonomyServices([]);
    setForm((f) => ({
      ...f,
      subcategory_ids: f.subcategory_ids?.filter((subcategoryId) => nextSubcategories.some((subcategory) => subcategory.id === subcategoryId)) ?? [],
      subcategory_names: f.subcategory_ids
        ?.filter((subcategoryId) => nextSubcategories.some((subcategory) => subcategory.id === subcategoryId))
        .map((subcategoryId) => SUBCATEGORIES.find((subcategory) => subcategory.id === subcategoryId)?.label ?? "") ?? [],
    }));
  }, [form.category_ids]);

  useEffect(() => {
    if (!form.subcategory_ids?.length) {
      setTaxonomyServices([]);
      return;
    }
    Promise.all(form.subcategory_ids.map((id) => fetchTaxonomyServices(id))).then((results) => {
      const combined = results.flat();
      const unique = Array.from(new Map(combined.map((item) => [item.id, item])).values());
      setTaxonomyServices(unique);
    });
  }, [form.subcategory_ids]);

  useEffect(() => {
    fetchTechnologies().then(setTechnologies);
  }, []);

  useEffect(() => {
    if (!projectId || projectLoaded) return;
    fetchProjectById(projectId).then((p) => {
      if (p) {
        const sectorIds = SECTORS.filter((item) => p.sector_names?.includes(item.label) || item.label === p.sector_name).map((item) => item.id);
        const categoryIds = CATEGORIES.filter((item) => p.category_names?.includes(item.label) || item.label === p.category_name).map((item) => item.id);
        const subcategoryIds = SUBCATEGORIES.filter((item) => p.subcategory_names?.includes(item.label) || item.label === p.subcategory_name).map((item) => item.id);

        setForm({
          ...p,
          attachments: p.attachments ?? [],
          required_certifications: p.required_certifications ?? [],
          sector_ids: p.sector_ids ?? [],
          category_ids: p.category_ids ?? [],
          subcategory_ids: p.subcategory_ids ?? [],
        });
        setProjectLoaded(true);
      }
    });
  }, [projectId, projectLoaded]);

  // Certification handlers
  const addCert = () => set("required_certifications", [...(form.required_certifications ?? []), { certification_name: "" }]);
  const updateCert = (idx: number, name: string) => {
    const next = [...(form.required_certifications ?? [])];
    next[idx] = { certification_name: name };
    set("required_certifications", next);
  };
  const removeCert = (idx: number) => set("required_certifications", (form.required_certifications ?? []).filter((_, i) => i !== idx));

 // Persistence handler
  const persist = async (final = false) => {
    if (!orgId) return false;
    setLoading(true);

    // Create a clean copy of the form data
    const cleanForm = { ...form };

    // FIX: Delete the descriptive string array properties so the database doesn't try to insert non-existent columns
    delete (cleanForm as any).sector_names;
    delete (cleanForm as any).category_names;
    delete (cleanForm as any).subcategory_names;
    delete (cleanForm as any).sector_name;
    delete (cleanForm as any).category_name;
    delete (cleanForm as any).subcategory_name;

    const result = await saveProject(orgId, cleanForm, projectId);
    setLoading(false);
    
    if (result) {
      if (final) router.push("/dashboard/opportunities");
      else if (!projectId) router.replace(`/dashboard/opportunities/${result.id}/edit`);
      return true;
    }
    return false;
  };

  // Next step handler
  const handleNext = async () => {
    if (step === 0 && !form.title?.trim()) {
      alert("Please enter a project title before continuing.");
      return;
    }
    if (step < STEPS.length - 1) {
      if (step === 0 && orgId) await persist();
      setStep((s) => s + 1);
    } else {
      await persist(true);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <Link href="/dashboard/opportunities" className="flex items-center gap-1.5 text-xs font-semibold text-primary w-fit">
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to opportunities
      </Link>

      <WizardShell
        title={projectId ? "Edit Project" : "Add Project"}
        subtitle="Provide explicit technical details to find the exact matching global capabilities."
        currentStep={step}
        totalSteps={STEPS.length}
        stepLabels={STEPS}
        onBack={() => setStep((s) => Math.max(0, s - 1))}
        onNext={handleNext}
        onSaveDraft={() => persist()}
        loading={loading}
        isLastStep={step === STEPS.length - 1}
      >
        <Card glow={false} className="p-6 flex flex-col gap-4">
          {step === 0 && (
            <>
              <WizardField label="Project Title" required>
                <input className={wizardInputClass} value={form.title ?? ""} onChange={(e) => set("title", e.target.value)} />
              </WizardField>
              <WizardField label="Short Summary" required>
                <textarea className={wizardTextareaClass} rows={2} value={form.short_summary ?? ""} onChange={(e) => set("short_summary", e.target.value)} />
              </WizardField>
              <WizardField label="Detailed Description">
                <textarea className={wizardTextareaClass} rows={4} value={form.description ?? ""} onChange={(e) => set("description", e.target.value)} />
              </WizardField>
              
              {/* Dropdowns Configuration */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <WizardField label="Sector">
                  <select
                    className={wizardSelectClass}
                    multiple
                    size={4}
                    value={form.sector_ids?.map(String) ?? []}
                    onChange={(e) => {
                      const selectedIds = Array.from(e.target.selectedOptions).map((option) => Number(option.value)).filter(Boolean);
                      const selectedLabels = SECTORS.filter((sector) => selectedIds.includes(sector.id)).map((sector) => sector.label);
                      
                      set("sector_ids", selectedIds);
                      set("sector_names", selectedLabels);
                      set("category_ids", []);
                      set("category_names", []);
                      set("subcategory_ids", []);
                      set("subcategory_names", []);
                    }}
                  >
                    {SECTORS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                  </select>
                </WizardField>

                <WizardField label="Category">
                  <select
                    className={wizardSelectClass}
                    multiple
                    size={4}
                    value={form.category_ids?.map(String) ?? []}
                    onChange={(e) => {
                      const selectedIds = Array.from(e.target.selectedOptions).map((option) => Number(option.value)).filter(Boolean);
                      const selectedLabels = CATEGORIES.filter((category) => selectedIds.includes(category.id)).map((category) => category.label);
                      
                      set("category_ids", selectedIds);
                      set("category_names", selectedLabels);
                      set("subcategory_ids", []);
                      set("subcategory_names", []);
                    }}
                  >
                    {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
                </WizardField>

                <WizardField label="Subcategory">
                  <select
                    className={wizardSelectClass}
                    multiple
                    size={4}
                    value={form.subcategory_ids?.map(String) ?? []}
                    onChange={(e) => {
                      const selectedIds = Array.from(e.target.selectedOptions).map((option) => Number(option.value)).filter(Boolean);
                      const selectedLabels = SUBCATEGORIES.filter((subcategory) => selectedIds.includes(subcategory.id)).map((subcategory) => subcategory.label);
                      
                      set("subcategory_ids", selectedIds);
                      set("subcategory_names", selectedLabels);
                    }}
                  >
                    {subcategories.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                  </select>
                </WizardField>
              </div>

              {taxonomyServices.length > 0 && (
                <WizardField label="Required Services">
                  <div className="flex flex-wrap gap-2">
                    {taxonomyServices.map((s) => (
                      <button key={s.id} type="button"
                        onClick={() => {
                          const ids = form.service_ids ?? [];
                          set("service_ids", ids.includes(s.id) ? ids.filter((x) => x !== s.id) : [...ids, s.id]);
                        }}
                        className={`text-[11px] px-2.5 py-1 rounded-lg border cursor-pointer ${form.service_ids?.includes(s.id) ? "bg-primary/10 border-primary text-primary" : "border-primary/10 text-dark/50"}`}>
                        {s.service_name}
                      </button>
                    ))}
                  </div>
                </WizardField>
              )}
              <WizardField label=" ">
                <div className="flex flex-wrap gap-2">
                  {technologies.map((t) => (
                    <button key={t.id} type="button"
                      onClick={() => {
                        const ids = form.technology_ids ?? [];
                        set("technology_ids", ids.includes(t.id) ? ids.filter((x) => x !== t.id) : [...ids, t.id]);
                      }}
                      className={`text-[11px] px-2.5 py-1 rounded-lg border cursor-pointer ${form.technology_ids?.includes(t.id) ? "bg-primary/10 border-primary text-primary" : "border-primary/10 text-dark/50"}`}>
                      {t.technology_name}
                    </button>
                  ))}
                </div>
              </WizardField>
            </>
          )}

          {step === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <WizardField label="Estimated Budget"><input type="number" className={wizardInputClass} value={form.estimated_budget ?? ""} onChange={(e) => set("estimated_budget", Number(e.target.value) || undefined)} /></WizardField>
              <WizardField label="Budget Range">
                <input 
                  className={wizardInputClass} 
                  value={form.budget_range ?? ""} 
                  onChange={(e) => set("budget_range", e.target.value)} 
                  placeholder={
                    form.currency === "USD" 
                      ? "e.g. $5k – $10k" 
                      : form.currency === "EUR" 
                        ? "e.g. €5k – €10k" 
                        : "e.g. ₹5L – ₹10L"
                  } 
                />
              </WizardField>
              <WizardField label="Currency">
                <select className={wizardSelectClass} value={form.currency ?? "INR"} onChange={(e) => set("currency", e.target.value)}>
                  <option value="INR">INR</option><option value="USD">USD</option><option value="EUR">EUR</option>
                </select>
              </WizardField>
              <WizardField label="Pricing Model">
                <select className={wizardSelectClass} value={form.pricing_model ?? ""} onChange={(e) => set("pricing_model", e.target.value)}>
                  <option value="">Select</option>
                  {PRICING_MODELS.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </WizardField>
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <WizardField label="Start Date"><input type="date" className={wizardInputClass} value={form.start_date ?? ""} onChange={(e) => set("start_date", e.target.value)} /></WizardField>
              <WizardField label="Expected End Date"><input type="date" className={wizardInputClass} value={form.expected_end_date ?? ""} onChange={(e) => set("expected_end_date", e.target.value)} /></WizardField>
              <WizardField label="Deadline"><input type="date" className={wizardInputClass} value={form.deadline ?? ""} onChange={(e) => set("deadline", e.target.value)} /></WizardField>
              <WizardField label="Urgency">
                <select className={wizardSelectClass} value={form.urgency ?? ""} onChange={(e) => set("urgency", e.target.value)}>
                  <option value="">Select</option>
                  {URGENCIES.map((u) => <option key={u} value={u}>{u}</option>)}
                </select>
              </WizardField>
            </div>
          )}

          {step === 3 && (
            <>
              {(["project_objectives", "business_problem", "technical_requirements", "functional_requirements", "non_functional_requirements", "expected_deliverables", "success_criteria"] as const).map((field) => (
                <WizardField key={field} label={field.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}>
                  <textarea className={wizardTextareaClass} rows={2} value={(form[field] as string) ?? ""} onChange={(e) => set(field, e.target.value)} />
                </WizardField>
              ))}
            </>
          )}

          {step === 4 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <WizardField label="Preferred Country"><input className={wizardInputClass} value={form.preferred_country ?? ""} onChange={(e) => set("preferred_country", e.target.value)} /></WizardField>
              <WizardField label="Preferred Team Size"><input className={wizardInputClass} value={form.preferred_team_size ?? ""} onChange={(e) => set("preferred_team_size", e.target.value)} /></WizardField>
              <WizardField label="Preferred Experience"><input className={wizardInputClass} value={form.preferred_experience ?? ""} onChange={(e) => set("preferred_experience", e.target.value)} /></WizardField>
              <WizardField label="Preferred Language"><input className={wizardInputClass} value={form.preferred_language ?? ""} onChange={(e) => set("preferred_language", e.target.value)} /></WizardField>
              <WizardField label="Preferred Certifications" className="sm:col-span-2">
                <div className="flex flex-col gap-2">
                  {(form.required_certifications ?? []).map((c, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input className={wizardInputClass} value={c.certification_name ?? ""} onChange={(e) => updateCert(idx, e.target.value)} placeholder="Certification name" />
                      <button type="button" onClick={() => removeCert(idx)} className="text-dark/30 hover:text-secondary cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  ))}
                  <button type="button" onClick={addCert} className="flex items-center gap-1 text-xs text-primary cursor-pointer"><Plus className="h-3.5 w-3.5" /> Add certification</button>
                </div>
              </WizardField>
              <div className="flex gap-2">
                {form.remote_allowed && <Badge className="text-[11px] px-2.5 py-1 rounded-lg border border-primary bg-primary/10 text-primary">Remote Allowed</Badge>}
                {form.onsite_required && <Badge className="text-[11px] px-2.5 py-1 rounded-lg border border-primary bg-primary/10 text-primary">Onsite Required</Badge>}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {form.nda_required && <Badge className="text-[11px] px-2.5 py-1 rounded-lg border border-primary bg-primary/10 text-primary">NDA Required</Badge>}
              <WizardField label="IP Ownership Terms"><textarea className={wizardTextareaClass} rows={2} value={form.ip_ownership_terms ?? ""} onChange={(e) => set("ip_ownership_terms", e.target.value)} /></WizardField>
              <WizardField label="Compliance Requirements"><textarea className={wizardTextareaClass} rows={2} value={form.compliance_requirements ?? ""} onChange={(e) => set("compliance_requirements", e.target.value)} /></WizardField>
              <WizardField label="Contract Type">
                <select className={wizardSelectClass} value={form.contract_type ?? ""} onChange={(e) => set("contract_type", e.target.value)}>
                  <option value="">Select</option>
                  {CONTRACT_TYPES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </WizardField>
            </div>
          )}

          {step === 6 && orgId && (
            <AttachmentUploader orgId={orgId} projectId={projectId} items={form.attachments ?? []} onChange={(a) => set("attachments", a)} />
          )}

          {step === 7 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <WizardField label="Primary Contact"><input className={wizardInputClass} value={form.primary_contact ?? ""} onChange={(e) => set("primary_contact", e.target.value)} /></WizardField>
              <WizardField label="Designation"><input className={wizardInputClass} value={form.designation ?? ""} onChange={(e) => set("designation", e.target.value)} /></WizardField>
              <WizardField label="Business Email"><input type="email" className={wizardInputClass} value={form.business_email ?? ""} onChange={(e) => set("business_email", e.target.value)} /></WizardField>
              <WizardField label="Phone"><input className={wizardInputClass} value={form.phone ?? ""} onChange={(e) => set("phone", e.target.value)} /></WizardField>
              <WizardField label="Preferred Communication" className="sm:col-span-2">
                <select className={wizardSelectClass} value={form.preferred_communication ?? ""} onChange={(e) => set("preferred_communication", e.target.value)}>
                  <option value="">Select</option>
                  <option value="email">Email</option>
                  <option value="phone">Phone</option>
                  <option value="platform">Agora Messages</option>
                </select>
              </WizardField>
            </div>
          )}
        </Card>
      </WizardShell>
    </div>
  );
}