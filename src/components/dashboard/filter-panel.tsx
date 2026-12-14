"use client";

import React from "react";
import { cn } from "@/lib/utils";
import type { FilterOptions, Sector, Category, Subcategory, Industry, Technology } from "@/types/database";
import { X } from "lucide-react";

export interface ActiveFilters {
  sector?: string;
  category?: string;
  subcategory?: string;
  industry?: string;
  technology?: string;
  country?: string;
}

function toSelectOptions(items: Array<{ id: number | string; name: string }>) {
  return items.map((i) => ({ id: String(i.id), name: i.name }));
}

function sectorName(s: Sector) { return s.sector_name; }
function categoryName(c: Category) { return c.category_name; }
function subcategoryName(s: Subcategory) { return s.subcategory_name; }
function industryName(i: Industry) { return i.industry_name; }
function technologyName(t: Technology) { return t.technology_name; }

interface FilterPanelProps {
  options: FilterOptions;
  filters: ActiveFilters;
  onChange: (filters: ActiveFilters) => void;
  className?: string;
}

function SelectFilter({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value?: string;
  onChange: (v: string | undefined) => void;
  options: { id: string; name: string }[];
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-bold uppercase tracking-wider text-dark/45">{label}</label>
      <select
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value || undefined)}
        className="w-full bg-ivory/60 border border-primary/10 rounded-lg px-3 py-2 text-xs text-dark outline-none focus:border-primary/30 transition-colors cursor-pointer"
      >
        <option value="">All</option>
        {options.map((opt) => (
          <option key={opt.id} value={opt.id}>{opt.name}</option>
        ))}
      </select>
    </div>
  );
}

export function FilterPanel({ options, filters, onChange, className }: FilterPanelProps) {
  const filteredCategories = filters.sector
    ? options.categories.filter((c) => String(c.sector_id) === filters.sector)
    : options.categories;

  const filteredSubcategories = filters.category
    ? options.subcategories.filter((s) => String(s.category_id) === filters.category)
    : options.subcategories;

  const hasActive = Object.values(filters).some(Boolean);

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-dark/50">Filters</h3>
        {hasActive && (
          <button onClick={() => onChange({})} className="flex items-center gap-1 text-[10px] font-semibold text-secondary cursor-pointer">
            <X className="h-3 w-3" /> Clear all
          </button>
        )}
      </div>

      <SelectFilter label="Sector" value={filters.sector} onChange={(v) => onChange({ ...filters, sector: v, category: undefined, subcategory: undefined })}
        options={toSelectOptions(options.sectors.map((s) => ({ id: s.id, name: sectorName(s) })))} />
      <SelectFilter label="Category" value={filters.category} onChange={(v) => onChange({ ...filters, category: v, subcategory: undefined })}
        options={toSelectOptions(filteredCategories.map((c) => ({ id: c.id, name: categoryName(c) })))} />
      <SelectFilter label="Subcategory" value={filters.subcategory} onChange={(v) => onChange({ ...filters, subcategory: v })}
        options={toSelectOptions(filteredSubcategories.map((s) => ({ id: s.id, name: subcategoryName(s) })))} />
      <SelectFilter label="Industry" value={filters.industry} onChange={(v) => onChange({ ...filters, industry: v })}
        options={toSelectOptions(options.industries.map((i) => ({ id: i.id, name: industryName(i) })))} />
      <SelectFilter label="Technology" value={filters.technology} onChange={(v) => onChange({ ...filters, technology: v })}
        options={toSelectOptions(options.technologies.map((t) => ({ id: t.id, name: technologyName(t) })))} />

      <div className="flex flex-col gap-1.5">
        <label className="text-[10px] font-bold uppercase tracking-wider text-dark/45">Country</label>
        <select value={filters.country ?? ""} onChange={(e) => onChange({ ...filters, country: e.target.value || undefined })}
          className="w-full bg-ivory/60 border border-primary/10 rounded-lg px-3 py-2 text-xs text-dark outline-none cursor-pointer">
          <option value="">All countries</option>
          {options.countries.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
    </div>
  );
}
