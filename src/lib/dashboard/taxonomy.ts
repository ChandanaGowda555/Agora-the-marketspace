import { isMockMode, supabase } from "@/lib/supabase";
import type { Sector, Category, Subcategory, Industry, Technology, Skill, TaxonomyService } from "@/types/database";
import {
  mapSectorRow,
  mapCategoryRow,
  mapSubcategoryRow,
  mapIndustryRow,
  mapTechnologyRow,
  mapSkillRow,
  mapTaxonomyServiceRow,
} from "./mappers";
import { getMockFilterOptions } from "./mock-data";

export async function fetchSectors(): Promise<Sector[]> {
  if (isMockMode) return getMockFilterOptions().sectors;
  if (!supabase) return [];
  const { data } = await supabase.from("sectors").select("*").order("sector_name");
  return (data ?? []).map(mapSectorRow);
}

export async function fetchCategories(sectorId?: number): Promise<Category[]> {
  if (isMockMode) {
    const opts = getMockFilterOptions();
    return opts.categories
      .filter((c) => !sectorId || c.sector_id === sectorId);
  }
  if (!supabase) return [];
  let q = supabase.from("categories").select("*").order("category_name");
  if (sectorId) q = q.eq("sector_id", sectorId);
  const { data } = await q;
  return (data ?? []).map(mapCategoryRow);
}

export async function fetchSubcategories(categoryId?: number): Promise<Subcategory[]> {
  if (isMockMode) {
    const opts = getMockFilterOptions();
    return opts.subcategories
      .filter((s) => !categoryId || s.category_id === categoryId);
  }
  if (!supabase) return [];
  let q = supabase.from("subcategories").select("*").order("subcategory_name");
  if (categoryId) q = q.eq("category_id", categoryId);
  const { data } = await q;
  return (data ?? []).map(mapSubcategoryRow);
}

export async function fetchTaxonomyServices(subcategoryId?: number): Promise<TaxonomyService[]> {
  if (isMockMode) {
    const { MOCK_TAXONOMY_SERVICES } = await import("./mock-data");
    return subcategoryId
      ? MOCK_TAXONOMY_SERVICES.filter((s) => s.subcategory_id === subcategoryId)
      : MOCK_TAXONOMY_SERVICES;
  }
  if (!supabase) return [];
  let q = supabase.from("services").select("*").order("service_name");
  if (subcategoryId) q = q.eq("subcategory_id", subcategoryId);
  const { data } = await q;
  return (data ?? []).map(mapTaxonomyServiceRow);
}

export async function fetchIndustries(): Promise<Industry[]> {
  if (isMockMode) return getMockFilterOptions().industries;
  if (!supabase) return [];
  const { data } = await supabase.from("industries").select("*").order("industry_name");
  return (data ?? []).map(mapIndustryRow);
}

export async function fetchTechnologies(): Promise<Technology[]> {
  if (isMockMode) return getMockFilterOptions().technologies;
  if (!supabase) return [];
  const { data } = await supabase.from("technologies").select("*").order("technology_name");
  return (data ?? []).map(mapTechnologyRow);
}

export async function fetchSkills(): Promise<Skill[]> {
  if (isMockMode) return [
    { id: 1, skill_name: "CAD Design" },
    { id: 2, skill_name: "Quality Assurance" },
  ];
  if (!supabase) return [];
  const { data } = await supabase.from("skills").select("*").order("skill_name");
  return (data ?? []).map(mapSkillRow);
}
