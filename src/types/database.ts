/** Agora ecosystem types — aligned with agora_supabase_schema.sql + update_database.sql */

export type KybStatus = "pending" | "in_review" | "verified" | "rejected";
export type ProjectStatus = "open" | "filled" | "closed" | "draft";
export type BookmarkType = "organization" | "service" | "project";
export type ActivityType = "message" | "bookmark" | "service" | "project" | "profile" | "capability" | "opportunity";

export interface Organization {
  id: string;
  name: string;
  slug?: string | null;
  description?: string | null;
  website?: string | null;
  email?: string | null;
  phone?: string | null;
  country?: string | null;
  city?: string | null;
  logo_url?: string | null;
  linkedin_url?: string | null;
  profile_strength?: number;
  kyb_status?: KybStatus | string;
  is_verified?: boolean;
  created_at: string;
  updated_at: string;
  // legacy compat from onboarding flow
  onboarded?: boolean;
  onboarding_step?: number;
  industry?: string | null;
  team_size?: string | null;
  linkedin?: string | null;
  portfolio?: string | null;
  banner_url?: string | null;
  established_year?: number | null;
  vision_statement?: string | null;
  core_values?: string | null;
  achievements?: string | null;
}

export interface OrganizationProfile {
  id: string;
  organization_id: string;
  industry?: string | null;
  team_size?: string | null;
  founded_year?: number | null;
  about?: string | null;
  created_at: string;
  kyb_status?: KybStatus;
  profile_completion?: number;
}

export interface Sector {
  id: number;
  sector_code: string;
  sector_name: string;
}

export interface Category {
  id: number;
  sector_id: number;
  category_name: string;
}

export interface Subcategory {
  id: number;
  category_id: number;
  subcategory_name: string;
}

export interface TaxonomyService {
  id: number;
  subcategory_id: number;
  service_name: string;
  normalized_slug?: string | null;
}

export interface Industry {
  id: number;
  industry_name: string;
}

export interface Technology {
  id: number;
  technology_name: string;
}

export interface Skill {
  id: number;
  skill_name: string;
}

/** Maps to organization_capabilities table */
export interface OrganizationService {
  id: string;
  organization_id: string;
  service_id?: number | null;
  service_title?: string | null;
  short_description?: string | null;
  detailed_description?: string | null;
  description?: string | null;
  years_experience?: number | null;
  portfolio_url?: string | null;
  pricing_model?: string | null;
  minimum_price?: number | null;
  maximum_price?: number | null;
  currency?: string | null;
  minimum_engagement_size?: string | null;
  maximum_engagement_size?: string | null;
  minimum_duration?: string | null;
  maximum_duration?: string | null;
  remote_available?: boolean;
  onsite_available?: boolean;
  hybrid_available?: boolean;
  countries_served?: string | null;
  projects_completed?: number | null;
  active_clients?: number | null;
  largest_project_value?: number | null;
  average_project_value?: number | null;
  portfolio_description?: string | null;
  github_url?: string | null;
  behance_url?: string | null;
  dribbble_url?: string | null;
  brochure_pdf?: string | null;
  presentation_pdf?: string | null;
  intro_video_url?: string | null;
  company_registration_number?: string | null;
  gst_number?: string | null;
  pan_number?: string | null;
  year_established?: number | null;
  head_office?: string | null;
  branch_offices?: string | null;
  website?: string | null;
  linkedin?: string | null;
  kyb_completed?: boolean;
  nda_available?: boolean;
  sla_available?: boolean;
  insurance_coverage?: boolean;
  export_experience?: boolean;
  import_experience?: boolean;
  trust_score?: number;
  created_at: string;
  organization?: Organization;
  industries?: Industry[];
  technologies?: Technology[];
  skills?: Skill[];
  showcases?: ServiceShowcase[];
  media?: ServiceMedia[];
  certifications?: ServiceCertification[];
  testimonials?: ServiceTestimonial[];
  sector_id?: number;
  category_id?: number;
  subcategory_id?: number;
  sector_name?: string | null;
  category_name?: string | null;
  subcategory_name?: string | null;
  sector_names?: string[];
  category_names?: string[];
  subcategory_names?: string[];
  views_count?: number;
  interested_count?: number;
  // UI aliases
  title?: string;
  org_id?: string;
}

/** @deprecated Use OrganizationService */
export type OrganizationCapability = OrganizationService;

export interface ServiceShowcase {
  id?: string;
  organization_service_id?: string;
  project_title?: string | null;
  project_description?: string | null;
  industry?: string | null;
  technologies?: string | null;
  services_delivered?: string | null;
  project_duration?: string | null;
  project_budget_range?: string | null;
  client_type?: string | null;
  challenge?: string | null;
  solution?: string | null;
  results?: string | null;
}

export interface ServiceMedia {
  id?: string;
  organization_service_id?: string;
  media_type?: string | null;
  file_url?: string | null;
  title?: string | null;
  description?: string | null;
}

export interface ServiceCertification {
  id?: string;
  organization_service_id?: string;
  certification_name?: string | null;
  issuing_organization?: string | null;
  certificate_number?: string | null;
  issue_date?: string | null;
  expiry_date?: string | null;
  certificate_url?: string | null;
  verification_url?: string | null;
}

export interface ServiceTestimonial {
  id?: string;
  organization_service_id?: string;
  client_name?: string | null;
  designation?: string | null;
  organization_name?: string | null;
  testimonial?: string | null;
  rating?: number | null;
  logo_url?: string | null;
}

/** Maps to opportunities table */
export interface Project {
  id: string;
  organization_id: string;
  title?: string | null;
  description?: string | null;
  short_summary?: string | null;
  budget?: number | null;
  estimated_budget?: number | null;
  budget_range?: string | null;
  currency?: string | null;
  pricing_model?: string | null;
  timeline?: string | null;
  start_date?: string | null;
  expected_end_date?: string | null;
  deadline?: string | null;
  urgency?: string | null;
  project_objectives?: string | null;
  business_problem?: string | null;
  technical_requirements?: string | null;
  functional_requirements?: string | null;
  non_functional_requirements?: string | null;
  expected_deliverables?: string | null;
  success_criteria?: string | null;
  preferred_country?: string | null;
  preferred_team_size?: string | null;
  preferred_experience?: string | null;
  preferred_certifications?: string | null;
  preferred_language?: string | null;
  remote_allowed?: boolean;
  onsite_required?: boolean;
  nda_required?: boolean;
  ip_ownership_terms?: string | null;
  compliance_requirements?: string | null;
  contract_type?: string | null;
  primary_contact?: string | null;
  designation?: string | null;
  business_email?: string | null;
  phone?: string | null;
  preferred_communication?: string | null;
  visibility?: string | null;
  status: ProjectStatus;
  created_at: string;
  organization?: Organization;
  services?: TaxonomyService[];
  technologies?: Technology[];
  attachments?: ProjectAttachment[];
  required_certifications?: ProjectRequiredCertification[];
  sector_id?: number;
  category_id?: number;
  subcategory_id?: number;
  sector_name?: string | null;
  category_name?: string | null;
  subcategory_name?: string | null;
  sector_ids?: number[];
  category_ids?: number[];
  subcategory_ids?: number[];
  sector_names?: string[];
  category_names?: string[];
  subcategory_names?: string[];
  views_count?: number;
  interested_count?: number;
  org_id?: string;
  opportunity_sectors?: { sector: Sector }[];
  opportunity_categories?: { category: Category }[];
  opportunity_subcategories?: { subcategory: Subcategory }[];
}

/** @deprecated Use Project */
export type Opportunity = Project;

export interface ProjectAttachment {
  id?: string;
  project_id?: string;
  file_type?: string | null;
  file_name?: string | null;
  file_url?: string | null;
  uploaded_at?: string;
}

export interface ProjectRequiredCertification {
  id?: string;
  project_id?: string;
  certification_name?: string | null;
}

export interface Bookmark {
  id: string;
  organization_id: string;
  bookmark_type?: BookmarkType | null;
  target_id?: string | null;
  bookmarked_organization?: string | null;
  created_at: string;
  org_id?: string;
}

export interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  message: string;
  is_read: boolean;
  created_at: string;
  subject?: string | null;
  sender?: Organization;
  recipient?: Organization;
  sender_org_id?: string;
  recipient_org_id?: string;
  content?: string;
  read?: boolean;
  file_url?: string;
  file_name?: string;
  file_type?: string;
  file_size?: number;
}

export interface Review {
  id: string;
  organization_id: string;
  reviewer_organization: string;
  rating: number;
  review?: string | null;
  created_at: string;
}

export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  timestamp: string;
  href?: string;
}

export interface DashboardStats {
  profileCompletion: number;
  kybStatus: KybStatus;
  unreadMessages: number;
  openOpportunities: number;
  publishedCapabilities: number;
  savedOrganizations: number;
  trustScore?: number;
}

export interface FilterOptions {
  sectors: Sector[];
  categories: Category[];
  subcategories: Subcategory[];
  industries: Industry[];
  technologies: Technology[];
  countries: string[];
}

export interface SearchResult {
  id: string;
  type: "organization" | "service" | "capability" | "technology" | "industry" | "opportunity" | "project";
  title: string;
  subtitle?: string;
  href: string;
}

export type ServiceFormData = Partial<OrganizationService> & {
  sector_id?: number;
  category_id?: number;
  subcategory_id?: number;
  sector_ids?: number[];
  category_ids?: number[];
  subcategory_ids?: number[];
  sector_names?: string[];
  category_names?: string[];
  subcategory_names?: string[];
  industry_ids?: number[];
  technology_ids?: number[];
  skill_ids?: number[];
  showcases?: ServiceShowcase[];
  media?: ServiceMedia[];
  certifications?: ServiceCertification[];
  testimonials?: ServiceTestimonial[];
};

export type ProjectFormData = Partial<Project> & {
  sector_id?: number;
  category_id?: number;
  subcategory_id?: number;
  sector_ids?: number[];
  category_ids?: number[];
  subcategory_ids?: number[];
  sector_names?: string[];
  category_names?: string[];
  subcategory_names?: string[];
  service_ids?: number[];
  technology_ids?: number[];
  attachments?: ProjectAttachment[];
  required_certifications?: ProjectRequiredCertification[];
};

/** @deprecated */
export interface Service {
  id: string;
  subcategory_id: string;
  name: string;
  description?: string | null;
}
