"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useOrganization } from "@/hooks/use-organization";
import { saveService, fetchServiceById } from "@/lib/dashboard/service-queries";
import {
  fetchTaxonomyServices,
  fetchIndustries,
  fetchTechnologies,
  fetchSkills,
} from "@/lib/dashboard/taxonomy";
import { TagInput } from "./tag-input";
import { calculateServiceCompletion, calculateServiceTrustScore } from "@/lib/dashboard/trust-score";
import type { ServiceFormData } from "@/types/database";
import {
  WizardShell,
  WizardField,
  wizardInputClass,
  wizardTextareaClass,
  wizardSelectClass,
} from "./wizard-shell";
import { TrustScoreCard } from "./trust-score-card";
import { ProfileCompletionCard } from "./profile-completion-card";
import { MediaUploader } from "./media-uploader";
import { ShowcaseManager } from "./showcase-manager";
import { CertificationManager } from "./certification-manager";
import { TestimonialManager } from "./testimonial-manager";

const STEPS = [
  "Basic Info",
  "Commercial",
  "Experience",
  "Portfolio",
  "Trust",
  "Media",
  "Showcases",
  "Certs",
  "Testimonials",
];

const PRICING_MODELS = ["Fixed Price", "Hourly", "Retainer", "Project-based", "Custom"];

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

interface ServiceWizardProps {
  serviceId?: string;
}

export function ServiceWizard({ serviceId }: ServiceWizardProps) {
  const router = useRouter();
  const { orgId } = useOrganization();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<ServiceFormData>({
    currency: "INR",
    remote_available: true,
    showcases: [],
    media: [],
    certifications: [],
    testimonials: [],
    industry_ids: [],
    technology_ids: [],
    skill_ids: [],
    sector_ids: [],
    category_ids: [],
    subcategory_ids: [],
    sector_names: [],
    category_names: [],
    subcategory_names: [],
  });

  const [categories, setCategories] = useState<typeof CATEGORIES>([]);
  const [subcategories, setSubcategories] = useState<typeof SUBCATEGORIES>([]);
  const [taxonomyServices, setTaxonomyServices] = useState<Awaited<ReturnType<typeof fetchTaxonomyServices>>>([]);
  const [industries, setIndustries] = useState<Awaited<ReturnType<typeof fetchIndustries>>>([]);
  const [technologies, setTechnologies] = useState<Awaited<ReturnType<typeof fetchTechnologies>>>([]);
  const [skills, setSkills] = useState<Awaited<ReturnType<typeof fetchSkills>>>([]);

  const set = useCallback(<K extends keyof ServiceFormData>(key: K, value: ServiceFormData[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
  }, []);

  const toggleId = (key: "industry_ids" | "technology_ids" | "skill_ids", id: number) => {
    setForm((f) => {
      const arr = f[key] ?? [];
      return { ...f, [key]: arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id] };
    });
  };

  useEffect(() => {
    fetchIndustries().then(setIndustries);
    fetchTechnologies().then(setTechnologies);
    fetchSkills().then(setSkills);
  }, []);

  useEffect(() => {
    if (!form.sector_ids?.length) {
      setCategories([]);
      setSubcategories([]);
      setTaxonomyServices([]);
      setForm((f) => ({
        ...f,
        category_ids: [],
        category_names: [],
        subcategory_ids: [],
        subcategory_names: [],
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

    Promise.all(form.subcategory_ids.map((subcategoryId) => fetchTaxonomyServices(subcategoryId))).then((results) => {
      const combined = results.flat();
      const unique = Array.from(new Map(combined.map((item) => [item.id, item])).values());
      setTaxonomyServices(unique);
    });
  }, [form.subcategory_ids]);

  useEffect(() => {
    if (!serviceId) return;
    fetchServiceById(serviceId).then((s) => {
      if (s) {
        const sectorIds = SECTORS.filter((item) => s.sector_names?.includes(item.label) || item.label === s.sector_name).map((item) => item.id);
        const categoryIds = CATEGORIES.filter((item) => s.category_names?.includes(item.label) || item.label === s.category_name).map((item) => item.id);
        const subcategoryIds = SUBCATEGORIES.filter((item) => s.subcategory_names?.includes(item.label) || item.label === s.subcategory_name).map((item) => item.id);

        setForm({
          ...s,
          showcases: s.showcases ?? [],
          media: s.media ?? [],
          certifications: s.certifications ?? [],
          testimonials: s.testimonials ?? [],
          sector_ids: sectorIds,
          category_ids: categoryIds,
          subcategory_ids: subcategoryIds,
          sector_names: s.sector_names ?? (s.sector_name ? [s.sector_name] : []),
          category_names: s.category_names ?? (s.category_name ? [s.category_name] : []),
          subcategory_names: s.subcategory_names ?? (s.subcategory_name ? [s.subcategory_name] : []),
        });
      }
    });
  }, [serviceId]);

  const completion = calculateServiceCompletion(form);
  const trustScore = calculateServiceTrustScore(form, {
    showcaseCount: form.showcases?.length,
    certificationCount: form.certifications?.length,
    testimonialCount: form.testimonials?.length,
    mediaCount: form.media?.length,
  });

  const isBasicInfoValid = () => {
    if (!form.service_title?.trim()) {
      alert("Please enter a service title before continuing.");
      return false;
    }

    if (!form.short_description?.trim() && !form.detailed_description?.trim()) {
      alert("Please enter either a short description or a detailed description before continuing.");
      return false;
    }

    return true;
  };

  const persist = async (final = false) => {
    if (!orgId) {
      console.error("Service save failed: missing organization ID");
      alert("Unable to save service: missing organization context.");
      return false;
    }

    if (!isBasicInfoValid()) {
      return false;
    }

    setLoading(true);
    const payload = { ...form, trust_score: trustScore };
    const result = await saveService(orgId, payload, serviceId);
    setLoading(false);

    if (!result) {
      console.error("Service save failed", { orgId, serviceId, payload });
      alert("Unable to save service. Check the browser console for more details.");
      return false;
    }

    if (final) router.push("/dashboard/capabilities");
    else if (!serviceId) router.replace(`/dashboard/capabilities/${result.id}/edit`);
    return true;
  };

  const handleNext = async () => {
    if (step === 0 && !isBasicInfoValid()) return;
    if (step < STEPS.length - 1) {
      if (step === 0 && orgId) await persist();
      setStep((s) => s + 1);
    } else {
      await persist(true);
    }
  };

  const sidebar = (
    <>
      <ProfileCompletionCard percentage={completion} />
      <TrustScoreCard score={trustScore} />
    </>
  );

  return (
    <div className="flex flex-col gap-4">
      <Link href="/dashboard/capabilities" className="flex items-center gap-1.5 text-xs font-semibold text-primary w-fit">
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to services
      </Link>

      <WizardShell
        title={serviceId ? "Edit Service" : "Add Service"}
        subtitle="Complete all steps to maximize your Agora Trust Score and visibility."
        currentStep={step}
        totalSteps={STEPS.length}
        stepLabels={STEPS}
        onBack={() => setStep((s) => Math.max(0, s - 1))}
        onNext={handleNext}
        onSaveDraft={() => persist()}
        loading={loading}
        isLastStep={step === STEPS.length - 1}
        sidebar={sidebar}
      >
        <Card glow={false} className="p-6 flex flex-col gap-4">
          {step === 0 && (
            <>
              <WizardField label="Service Title" required>
                <input className={wizardInputClass} value={form.service_title ?? ""} onChange={(e) => set("service_title", e.target.value)} />
              </WizardField>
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
                <WizardField label="Taxonomy Service">
                  <select className={wizardSelectClass} value={form.service_id ?? ""} onChange={(e) => set("service_id", Number(e.target.value) || undefined)}>
                    <option value="">Select service type</option>
                    {taxonomyServices.map((s) => <option key={s.id} value={s.id}>{s.service_name}</option>)}
                  </select>
                </WizardField>
              )}
              <WizardField label="Short Description" required>
                <textarea className={wizardTextareaClass} rows={2} value={form.short_description ?? ""} onChange={(e) => set("short_description", e.target.value)} />
              </WizardField>
              <WizardField label="Detailed Description">
                <textarea className={wizardTextareaClass} rows={4} value={form.detailed_description ?? ""} onChange={(e) => set("detailed_description", e.target.value)} />
              </WizardField>
              <WizardField label="Industries Served">
                <div className="flex flex-wrap gap-2">
                  {industries.map((i) => (
                    <button key={i.id} type="button" onClick={() => toggleId("industry_ids", i.id)}
                      className={`text-[11px] px-2.5 py-1 rounded-lg border cursor-pointer ${form.industry_ids?.includes(i.id) ? "bg-primary/10 border-primary text-primary" : "border-primary/10 text-dark/50"}`}>
                      {i.industry_name}
                    </button>
                  ))}
                </div>
              </WizardField>
              <WizardField label="Technologies Used">
                <div className="flex flex-wrap gap-2">
                  {technologies.map((t) => (
                    <button key={t.id} type="button" onClick={() => toggleId("technology_ids", t.id)}
                      className={`text-[11px] px-2.5 py-1 rounded-lg border cursor-pointer ${form.technology_ids?.includes(t.id) ? "bg-primary/10 border-primary text-primary" : "border-primary/10 text-dark/50"}`}>
                      {t.technology_name}
                    </button>
                  ))}
                </div>
              </WizardField>
              <WizardField label="Skills">
                <div className="flex flex-wrap gap-2">
                  {skills.map((s) => (
                    <button key={s.id} type="button" onClick={() => toggleId("skill_ids", s.id)}
                      className={`text-[11px] px-2.5 py-1 rounded-lg border cursor-pointer ${form.skill_ids?.includes(s.id) ? "bg-primary/10 border-primary text-primary" : "border-primary/10 text-dark/50"}`}>
                      {s.skill_name}
                    </button>
                  ))}
                </div>
              </WizardField>
            </>
          )}

          {step === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <WizardField label="Pricing Model">
                <select className={wizardSelectClass} value={form.pricing_model ?? ""} onChange={(e) => set("pricing_model", e.target.value)}>
                  <option value="">Select model</option>
                  {PRICING_MODELS.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </WizardField>
              <WizardField label="Currency">
                <select className={wizardSelectClass} value={form.currency ?? "INR"} onChange={(e) => set("currency", e.target.value)}>
                  <option value="INR">INR</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
              </WizardField>
              <WizardField label="Minimum Price"><input type="number" className={wizardInputClass} value={form.minimum_price ?? ""} onChange={(e) => set("minimum_price", Number(e.target.value) || undefined)} /></WizardField>
              <WizardField label="Maximum Price"><input type="number" className={wizardInputClass} value={form.maximum_price ?? ""} onChange={(e) => set("maximum_price", Number(e.target.value) || undefined)} /></WizardField>
              <WizardField label="Min Project Size"><input className={wizardInputClass} value={form.minimum_engagement_size ?? ""} onChange={(e) => set("minimum_engagement_size", e.target.value)} /></WizardField>
              <WizardField label="Max Project Size"><input className={wizardInputClass} value={form.maximum_engagement_size ?? ""} onChange={(e) => set("maximum_engagement_size", e.target.value)} /></WizardField>
              <WizardField label="Min Duration"><input className={wizardInputClass} value={form.minimum_duration ?? ""} onChange={(e) => set("minimum_duration", e.target.value)} /></WizardField>
              <WizardField label="Max Duration"><input className={wizardInputClass} value={form.maximum_duration ?? ""} onChange={(e) => set("maximum_duration", e.target.value)} /></WizardField>
              <WizardField label="Countries Served" className="sm:col-span-2"><input className={wizardInputClass} value={form.countries_served ?? ""} onChange={(e) => set("countries_served", e.target.value)} placeholder="Comma-separated" /></WizardField>
              <label className="flex items-center gap-2 text-xs cursor-pointer"><input type="checkbox" checked={form.remote_available} onChange={(e) => set("remote_available", e.target.checked)} /> Remote available</label>
              <label className="flex items-center gap-2 text-xs cursor-pointer"><input type="checkbox" checked={form.onsite_available} onChange={(e) => set("onsite_available", e.target.checked)} /> Onsite available</label>
              <label className="flex items-center gap-2 text-xs cursor-pointer"><input type="checkbox" checked={form.hybrid_available} onChange={(e) => set("hybrid_available", e.target.checked)} /> Hybrid available</label>
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <WizardField label="Years of Experience"><input type="number" className={wizardInputClass} value={form.years_experience ?? ""} onChange={(e) => set("years_experience", Number(e.target.value) || undefined)} /></WizardField>
              <WizardField label="Projects Completed"><input type="number" className={wizardInputClass} value={form.projects_completed ?? ""} onChange={(e) => set("projects_completed", Number(e.target.value) || undefined)} /></WizardField>
              <WizardField label="Active Clients"><input type="number" className={wizardInputClass} value={form.active_clients ?? ""} onChange={(e) => set("active_clients", Number(e.target.value) || undefined)} /></WizardField>
              <WizardField label="Largest Project Value"><input type="number" className={wizardInputClass} value={form.largest_project_value ?? ""} onChange={(e) => set("largest_project_value", Number(e.target.value) || undefined)} /></WizardField>
              <WizardField label="Average Project Value" className="sm:col-span-2"><input type="number" className={wizardInputClass} value={form.average_project_value ?? ""} onChange={(e) => set("average_project_value", Number(e.target.value) || undefined)} /></WizardField>
            </div>
          )}

          {step === 3 && (
            <>
              <WizardField label="Portfolio Description"><textarea className={wizardTextareaClass} rows={3} value={form.portfolio_description ?? ""} onChange={(e) => set("portfolio_description", e.target.value)} /></WizardField>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <WizardField label="Portfolio URL"><input className={wizardInputClass} value={form.portfolio_url ?? ""} onChange={(e) => set("portfolio_url", e.target.value)} /></WizardField>
                <WizardField label="GitHub"><input className={wizardInputClass} value={form.github_url ?? ""} onChange={(e) => set("github_url", e.target.value)} /></WizardField>
                <WizardField label="Behance"><input className={wizardInputClass} value={form.behance_url ?? ""} onChange={(e) => set("behance_url", e.target.value)} /></WizardField>
                <WizardField label="Dribbble"><input className={wizardInputClass} value={form.dribbble_url ?? ""} onChange={(e) => set("dribbble_url", e.target.value)} /></WizardField>
                <WizardField label="Brochure PDF URL"><input className={wizardInputClass} value={form.brochure_pdf ?? ""} onChange={(e) => set("brochure_pdf", e.target.value)} /></WizardField>
                <WizardField label="Presentation PDF URL"><input className={wizardInputClass} value={form.presentation_pdf ?? ""} onChange={(e) => set("presentation_pdf", e.target.value)} /></WizardField>
                <WizardField label="Intro Video URL" className="sm:col-span-2"><input className={wizardInputClass} value={form.intro_video_url ?? ""} onChange={(e) => set("intro_video_url", e.target.value)} /></WizardField>
              </div>
            </>
          )}

          {step === 4 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <WizardField label="Company Registration"><input className={wizardInputClass} value={form.company_registration_number ?? ""} onChange={(e) => set("company_registration_number", e.target.value)} /></WizardField>
              <WizardField label="GST Number"><input className={wizardInputClass} value={form.gst_number ?? ""} onChange={(e) => set("gst_number", e.target.value)} /></WizardField>
              <WizardField label="PAN Number"><input className={wizardInputClass} value={form.pan_number ?? ""} onChange={(e) => set("pan_number", e.target.value)} /></WizardField>
              <WizardField label="Year Established"><input type="number" className={wizardInputClass} value={form.year_established ?? ""} onChange={(e) => set("year_established", Number(e.target.value) || undefined)} /></WizardField>
              <WizardField label="Head Office"><input className={wizardInputClass} value={form.head_office ?? ""} onChange={(e) => set("head_office", e.target.value)} /></WizardField>
              <WizardField label="Branch Offices"><input className={wizardInputClass} value={form.branch_offices ?? ""} onChange={(e) => set("branch_offices", e.target.value)} /></WizardField>
              <WizardField label="Website"><input className={wizardInputClass} value={form.website ?? ""} onChange={(e) => set("website", e.target.value)} /></WizardField>
              <WizardField label="LinkedIn"><input className={wizardInputClass} value={form.linkedin ?? ""} onChange={(e) => set("linkedin", e.target.value)} /></WizardField>
              {(["kyb_completed", "nda_available", "sla_available", "insurance_coverage", "export_experience", "import_experience"] as const).map((key) => (
                <label key={key} className="flex items-center gap-2 text-xs cursor-pointer capitalize">
                  <input type="checkbox" checked={!!form[key]} onChange={(e) => set(key, e.target.checked)} />
                  {key.replace(/_/g, " ")}
                </label>
              ))}
            </div>
          )}

          {step === 5 && orgId && (
            <MediaUploader orgId={orgId} serviceId={serviceId} items={form.media ?? []} onChange={(m) => set("media", m)} label="Upload service images, brochures, presentations, and videos" />
          )}

          {step === 6 && <ShowcaseManager items={form.showcases ?? []} onChange={(s) => set("showcases", s)} />}
          {step === 7 && <CertificationManager items={form.certifications ?? []} onChange={(c) => set("certifications", c)} />}
          {step === 8 && <TestimonialManager items={form.testimonials ?? []} onChange={(t) => set("testimonials", t)} />}
        </Card>
      </WizardShell>
    </div>
  );
}
