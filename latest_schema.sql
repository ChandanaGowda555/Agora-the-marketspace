-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.organizations (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  name text NOT NULL,
  slug text UNIQUE,
  description text,
  website text,
  email text,
  phone text,
  country text,
  city text,
  logo_url text,
  linkedin_url text,
  profile_strength integer DEFAULT 0,
  kyb_status text DEFAULT 'pending'::text,
  is_verified boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  kyb_submitted_at timestamp with time zone,
  kyb_reviewed_at timestamp with time zone,
  onboarded boolean DEFAULT false,
  onboarding_completed_at timestamp with time zone,
  profile_completion integer DEFAULT 0,
  onboarding_step integer DEFAULT 1,
  industry text,
  team_size text,
  linkedin text,
  portfolio text,
  banner_url text,
  established_year integer,
  vision_statement text,
  core_values text,
  achievements text,
  CONSTRAINT organizations_pkey PRIMARY KEY (id)
);
CREATE TABLE public.organization_profiles (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  organization_id uuid,
  industry text,
  team_size text,
  founded_year integer,
  about text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT organization_profiles_pkey PRIMARY KEY (id),
  CONSTRAINT organization_profiles_organization_id_fkey FOREIGN KEY (organization_id) REFERENCES public.organizations(id)
);
CREATE TABLE public.sectors (
  id integer NOT NULL DEFAULT nextval('sectors_id_seq'::regclass),
  sector_code character varying UNIQUE,
  sector_name text NOT NULL,
  CONSTRAINT sectors_pkey PRIMARY KEY (id)
);
CREATE TABLE public.categories (
  id integer NOT NULL DEFAULT nextval('categories_id_seq'::regclass),
  sector_id integer,
  category_name text NOT NULL,
  CONSTRAINT categories_pkey PRIMARY KEY (id),
  CONSTRAINT categories_sector_id_fkey FOREIGN KEY (sector_id) REFERENCES public.sectors(id)
);
CREATE TABLE public.subcategories (
  id integer NOT NULL DEFAULT nextval('subcategories_id_seq'::regclass),
  category_id integer,
  subcategory_name text NOT NULL,
  CONSTRAINT subcategories_pkey PRIMARY KEY (id),
  CONSTRAINT subcategories_category_id_fkey FOREIGN KEY (category_id) REFERENCES public.categories(id)
);
CREATE TABLE public.services (
  id integer NOT NULL DEFAULT nextval('services_id_seq'::regclass),
  subcategory_id integer,
  service_name text NOT NULL,
  normalized_slug text,
  CONSTRAINT services_pkey PRIMARY KEY (id),
  CONSTRAINT services_subcategory_id_fkey FOREIGN KEY (subcategory_id) REFERENCES public.subcategories(id)
);
CREATE TABLE public.industries (
  id integer NOT NULL DEFAULT nextval('industries_id_seq'::regclass),
  industry_name text UNIQUE,
  CONSTRAINT industries_pkey PRIMARY KEY (id)
);
CREATE TABLE public.technologies (
  id integer NOT NULL DEFAULT nextval('technologies_id_seq'::regclass),
  technology_name text UNIQUE,
  CONSTRAINT technologies_pkey PRIMARY KEY (id)
);
CREATE TABLE public.skills (
  id integer NOT NULL DEFAULT nextval('skills_id_seq'::regclass),
  skill_name text UNIQUE,
  CONSTRAINT skills_pkey PRIMARY KEY (id)
);
CREATE TABLE public.service_industries (
  id integer NOT NULL DEFAULT nextval('service_industries_id_seq'::regclass),
  service_id integer,
  industry_id integer,
  CONSTRAINT service_industries_pkey PRIMARY KEY (id),
  CONSTRAINT service_industries_service_id_fkey FOREIGN KEY (service_id) REFERENCES public.services(id),
  CONSTRAINT service_industries_industry_id_fkey FOREIGN KEY (industry_id) REFERENCES public.industries(id)
);
CREATE TABLE public.service_technologies (
  id integer NOT NULL DEFAULT nextval('service_technologies_id_seq'::regclass),
  service_id integer,
  technology_id integer,
  CONSTRAINT service_technologies_pkey PRIMARY KEY (id),
  CONSTRAINT service_technologies_service_id_fkey FOREIGN KEY (service_id) REFERENCES public.services(id),
  CONSTRAINT service_technologies_technology_id_fkey FOREIGN KEY (technology_id) REFERENCES public.technologies(id)
);
CREATE TABLE public.service_skills (
  id integer NOT NULL DEFAULT nextval('service_skills_id_seq'::regclass),
  service_id integer,
  skill_id integer,
  CONSTRAINT service_skills_pkey PRIMARY KEY (id),
  CONSTRAINT service_skills_service_id_fkey FOREIGN KEY (service_id) REFERENCES public.services(id),
  CONSTRAINT service_skills_skill_id_fkey FOREIGN KEY (skill_id) REFERENCES public.skills(id)
);
CREATE TABLE public.organization_capabilities (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  organization_id uuid,
  service_id integer,
  years_experience integer,
  description text,
  portfolio_url text,
  created_at timestamp with time zone DEFAULT now(),
  service_title text,
  short_description text,
  detailed_description text,
  pricing_model text,
  minimum_price numeric,
  maximum_price numeric,
  currency text DEFAULT 'INR'::text,
  minimum_engagement_size text,
  maximum_engagement_size text,
  minimum_duration text,
  maximum_duration text,
  remote_available boolean DEFAULT true,
  onsite_available boolean DEFAULT false,
  hybrid_available boolean DEFAULT false,
  countries_served text,
  projects_completed integer,
  active_clients integer,
  largest_project_value numeric,
  average_project_value numeric,
  portfolio_description text,
  github_url text,
  behance_url text,
  dribbble_url text,
  brochure_pdf text,
  presentation_pdf text,
  intro_video_url text,
  company_registration_number text,
  gst_number text,
  pan_number text,
  year_established integer,
  head_office text,
  branch_offices text,
  website text,
  linkedin text,
  kyb_completed boolean DEFAULT false,
  nda_available boolean DEFAULT false,
  sla_available boolean DEFAULT false,
  insurance_coverage boolean DEFAULT false,
  export_experience boolean DEFAULT false,
  import_experience boolean DEFAULT false,
  trust_score integer DEFAULT 0,
  sector_name text,
  category_name text,
  subcategory_name text,
  views_count integer DEFAULT 0,
  brochure_name text,
  presentation_name text,
  CONSTRAINT organization_capabilities_pkey PRIMARY KEY (id),
  CONSTRAINT organization_capabilities_organization_id_fkey FOREIGN KEY (organization_id) REFERENCES public.organizations(id),
  CONSTRAINT organization_capabilities_service_id_fkey FOREIGN KEY (service_id) REFERENCES public.services(id)
);
CREATE TABLE public.opportunities (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  organization_id uuid,
  title text,
  description text,
  budget numeric,
  timeline text,
  visibility text DEFAULT 'public'::text,
  status text DEFAULT 'open'::text,
  created_at timestamp with time zone DEFAULT now(),
  short_summary text,
  estimated_budget numeric,
  budget_range text,
  currency text DEFAULT 'INR'::text,
  pricing_model text,
  start_date date,
  expected_end_date date,
  deadline date,
  urgency text,
  project_objectives text,
  business_problem text,
  technical_requirements text,
  functional_requirements text,
  non_functional_requirements text,
  expected_deliverables text,
  success_criteria text,
  preferred_country text,
  preferred_team_size text,
  preferred_experience text,
  preferred_certifications text,
  preferred_language text,
  remote_allowed boolean DEFAULT true,
  onsite_required boolean DEFAULT false,
  nda_required boolean DEFAULT false,
  ip_ownership_terms text,
  compliance_requirements text,
  contract_type text,
  primary_contact text,
  designation text,
  business_email text,
  phone text,
  preferred_communication text,
  sector_ids ARRAY DEFAULT '{}'::integer[],
  category_ids ARRAY DEFAULT '{}'::integer[],
  subcategory_ids ARRAY DEFAULT '{}'::integer[],
  views_count integer DEFAULT 0,
  document_url text,
  document_name text,
  CONSTRAINT opportunities_pkey PRIMARY KEY (id),
  CONSTRAINT opportunities_organization_id_fkey FOREIGN KEY (organization_id) REFERENCES public.organizations(id)
);
CREATE TABLE public.opportunity_services (
  id integer NOT NULL DEFAULT nextval('opportunity_services_id_seq'::regclass),
  opportunity_id uuid,
  service_id integer,
  CONSTRAINT opportunity_services_pkey PRIMARY KEY (id),
  CONSTRAINT opportunity_services_opportunity_id_fkey FOREIGN KEY (opportunity_id) REFERENCES public.opportunities(id),
  CONSTRAINT opportunity_services_service_id_fkey FOREIGN KEY (service_id) REFERENCES public.services(id)
);
CREATE TABLE public.opportunity_technologies (
  id integer NOT NULL DEFAULT nextval('opportunity_technologies_id_seq'::regclass),
  opportunity_id uuid,
  technology_id integer,
  CONSTRAINT opportunity_technologies_pkey PRIMARY KEY (id),
  CONSTRAINT opportunity_technologies_opportunity_id_fkey FOREIGN KEY (opportunity_id) REFERENCES public.opportunities(id),
  CONSTRAINT opportunity_technologies_technology_id_fkey FOREIGN KEY (technology_id) REFERENCES public.technologies(id)
);
CREATE TABLE public.case_studies (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  organization_id uuid,
  title text,
  summary text,
  pdf_url text,
  featured boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT case_studies_pkey PRIMARY KEY (id),
  CONSTRAINT case_studies_organization_id_fkey FOREIGN KEY (organization_id) REFERENCES public.organizations(id)
);
CREATE TABLE public.reviews (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  organization_id uuid,
  reviewer_organization uuid,
  rating integer,
  review text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT reviews_pkey PRIMARY KEY (id),
  CONSTRAINT reviews_organization_id_fkey FOREIGN KEY (organization_id) REFERENCES public.organizations(id),
  CONSTRAINT reviews_reviewer_organization_fkey FOREIGN KEY (reviewer_organization) REFERENCES public.organizations(id)
);
CREATE TABLE public.bookmarks (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  organization_id uuid,
  bookmarked_organization uuid,
  created_at timestamp with time zone DEFAULT now(),
  bookmark_type text,
  CONSTRAINT bookmarks_pkey PRIMARY KEY (id),
  CONSTRAINT bookmarks_organization_id_fkey FOREIGN KEY (organization_id) REFERENCES public.organizations(id),
  CONSTRAINT bookmarks_bookmarked_organization_fkey FOREIGN KEY (bookmarked_organization) REFERENCES public.organizations(id)
);
CREATE TABLE public.messages (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  sender_id uuid,
  receiver_id uuid,
  message text,
  is_read boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT now(),
  file_url text,
  file_name text,
  file_type text,
  file_size integer,
  CONSTRAINT messages_pkey PRIMARY KEY (id),
  CONSTRAINT messages_sender_id_fkey FOREIGN KEY (sender_id) REFERENCES public.organizations(id),
  CONSTRAINT messages_receiver_id_fkey FOREIGN KEY (receiver_id) REFERENCES public.organizations(id)
);
CREATE TABLE public.user_organizations (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  auth_user_id uuid UNIQUE,
  organization_id uuid,
  role text DEFAULT 'admin'::text,
  CONSTRAINT user_organizations_pkey PRIMARY KEY (id),
  CONSTRAINT user_organizations_organization_id_fkey FOREIGN KEY (organization_id) REFERENCES public.organizations(id)
);
CREATE TABLE public.taxonomy_master (
  id integer NOT NULL DEFAULT nextval('taxonomy_master_id_seq'::regclass),
  sector_code text,
  sector_name text,
  category_name text,
  subcategory_name text,
  service_name text,
  industry_tags text,
  technology_tags text,
  skill_tags text,
  CONSTRAINT taxonomy_master_pkey PRIMARY KEY (id)
);
CREATE TABLE public.service_showcases (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  organization_service_id uuid,
  project_title text,
  project_description text,
  industry text,
  technologies text,
  services_delivered text,
  project_duration text,
  project_budget_range text,
  client_type text,
  challenge text,
  solution text,
  results text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT service_showcases_pkey PRIMARY KEY (id),
  CONSTRAINT service_showcases_organization_service_id_fkey FOREIGN KEY (organization_service_id) REFERENCES public.organization_capabilities(id)
);
CREATE TABLE public.service_media (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  organization_service_id uuid,
  media_type text,
  file_url text,
  title text,
  description text,
  created_at timestamp with time zone DEFAULT now(),
  CONSTRAINT service_media_pkey PRIMARY KEY (id),
  CONSTRAINT service_media_organization_service_id_fkey FOREIGN KEY (organization_service_id) REFERENCES public.organization_capabilities(id)
);
CREATE TABLE public.service_certifications (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  organization_service_id uuid,
  certification_name text,
  issuing_organization text,
  certificate_number text,
  issue_date date,
  expiry_date date,
  certificate_url text,
  verification_url text,
  CONSTRAINT service_certifications_pkey PRIMARY KEY (id),
  CONSTRAINT service_certifications_organization_service_id_fkey FOREIGN KEY (organization_service_id) REFERENCES public.organization_capabilities(id)
);
CREATE TABLE public.service_testimonials (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  organization_service_id uuid,
  client_name text,
  designation text,
  organization_name text,
  testimonial text,
  rating integer,
  logo_url text,
  CONSTRAINT service_testimonials_pkey PRIMARY KEY (id),
  CONSTRAINT service_testimonials_organization_service_id_fkey FOREIGN KEY (organization_service_id) REFERENCES public.organization_capabilities(id)
);
CREATE TABLE public.project_attachments (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  project_id uuid,
  file_type text,
  file_name text,
  file_url text,
  uploaded_at timestamp with time zone DEFAULT now(),
  CONSTRAINT project_attachments_pkey PRIMARY KEY (id),
  CONSTRAINT project_attachments_project_id_fkey FOREIGN KEY (project_id) REFERENCES public.opportunities(id)
);
CREATE TABLE public.project_required_certifications (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  project_id uuid,
  certification_name text,
  CONSTRAINT project_required_certifications_pkey PRIMARY KEY (id),
  CONSTRAINT project_required_certifications_project_id_fkey FOREIGN KEY (project_id) REFERENCES public.opportunities(id)
);
CREATE TABLE public.kyb_submissions (
  id uuid NOT NULL DEFAULT uuid_generate_v4(),
  organization_id uuid,
  legal_business_name text NOT NULL,
  authorized_representative text NOT NULL,
  gst_number text,
  business_website text,
  gst_document_url text,
  status text DEFAULT 'pending'::text,
  review_notes text,
  submitted_at timestamp with time zone DEFAULT now(),
  reviewed_at timestamp with time zone,
  reviewed_by uuid,
  company_registration_number text,
  registered_address text,
  incorporation_date date,
  coi_document_url text,
  CONSTRAINT kyb_submissions_pkey PRIMARY KEY (id),
  CONSTRAINT kyb_submissions_organization_id_fkey FOREIGN KEY (organization_id) REFERENCES public.organizations(id),
  CONSTRAINT kyb_submissions_reviewed_by_fkey FOREIGN KEY (reviewed_by) REFERENCES public.user_organizations(id)
);