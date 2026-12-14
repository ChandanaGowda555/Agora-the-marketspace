import type {
  Organization,
  OrganizationProfile,
  OrganizationCapability,
  Opportunity,
  Message,
  Bookmark,
  ActivityItem,
  FilterOptions,
  SearchResult,
  Sector,
  Category,
  Subcategory,
  Industry,
  Technology,
  TaxonomyService,
} from "@/types/database";

export const MOCK_ORGANIZATIONS: Organization[] = [
  {
    id: "org-1",
    name: "Precision Dynamics Corp",
    website: "https://precisiondynamics.io",
    linkedin: "https://linkedin.com/company/precision-dynamics",
    portfolio: "https://precisiondynamics.io/portfolio",
    logo_url: null,
    industry: "manufacturing",
    team_size: "51-200",
    country: "United States",
    description: "Advanced CNC machining and precision manufacturing for aerospace and medical devices.",
    onboarded: true,
    onboarding_step: 4,
    created_at: "2025-11-01T10:00:00Z",
    updated_at: "2026-03-01T10:00:00Z",
  },
  {
    id: "org-2",
    name: "Nexus Software Labs",
    website: "https://nexuslabs.dev",
    linkedin: "https://linkedin.com/company/nexus-software",
    portfolio: null,
    logo_url: null,
    industry: "technology",
    team_size: "11-50",
    country: "Germany",
    description: "Enterprise software development and AI integration for industrial automation.",
    onboarded: true,
    onboarding_step: 4,
    created_at: "2025-10-15T10:00:00Z",
    updated_at: "2026-02-20T10:00:00Z",
  },
  {
    id: "org-3",
    name: "Global Supply Partners",
    website: "https://globalsupply.co",
    linkedin: null,
    portfolio: null,
    logo_url: null,
    industry: "logistics",
    team_size: "201-500",
    country: "Singapore",
    description: "End-to-end supply chain orchestration and logistics optimization.",
    onboarded: true,
    onboarding_step: 4,
    created_at: "2025-09-20T10:00:00Z",
    updated_at: "2026-01-10T10:00:00Z",
  },
];

export const MOCK_CURRENT_ORG_ID = "org-current";

export const MOCK_CURRENT_ORG: Organization = {
  id: MOCK_CURRENT_ORG_ID,
  name: "Agora Demo Organization",
  website: "https://demo.agora.io",
  linkedin: "https://linkedin.com/company/agora-demo",
  portfolio: "https://demo.agora.io/work",
  logo_url: null,
  industry: "technology",
  team_size: "11-50",
  country: "United States",
  description: "A forward-looking organization listing services, building partnerships, and exploring projects across the Agora ecosystem.",
  onboarded: true,
  onboarding_step: 4,
  created_at: "2026-01-01T10:00:00Z",
  updated_at: "2026-06-01T10:00:00Z",
};

export const MOCK_PROFILE: OrganizationProfile = {
  id: "profile-1",
  organization_id: MOCK_CURRENT_ORG_ID,
  kyb_status: "pending",
  profile_completion: 72,
  created_at: "2026-01-01T10:00:00Z",
};

export const MOCK_SECTORS: Sector[] = [
  { id: 1, sector_code: "MFG", sector_name: "Manufacturing" },
  { id: 2, sector_code: "SWD", sector_name: "Software Development" },
  { id: 3, sector_code: "LOG", sector_name: "Logistics & Supply Chain" },
  { id: 4, sector_code: "CON", sector_name: "Consulting & Advisory" },
];

export const MOCK_CATEGORIES: Category[] = [
  { id: 1, sector_id: 1, category_name: "Precision Machining" },
  { id: 2, sector_id: 1, category_name: "Injection Molding" },
  { id: 3, sector_id: 2, category_name: "Custom Software" },
  { id: 4, sector_id: 2, category_name: "AI & Machine Learning" },
  { id: 5, sector_id: 3, category_name: "Freight & Distribution" },
];

export const MOCK_SUBCATEGORIES: Subcategory[] = [
  { id: 1, category_id: 1, subcategory_name: "CNC Machining" },
  { id: 2, category_id: 1, subcategory_name: "Sheet Metal Fabrication" },
  { id: 3, category_id: 3, subcategory_name: "Web Applications" },
  { id: 4, category_id: 4, subcategory_name: "Computer Vision" },
];

export const MOCK_INDUSTRIES: Industry[] = [
  { id: 1, industry_name: "Aerospace & Defense" },
  { id: 2, industry_name: "Medical Devices" },
  { id: 3, industry_name: "Automotive" },
  { id: 4, industry_name: "Electronics" },
  { id: 5, industry_name: "Energy" },
];

export const MOCK_TECHNOLOGIES: Technology[] = [
  { id: 1, technology_name: "Python" },
  { id: 2, technology_name: "React" },
  { id: 3, technology_name: "5-Axis CNC" },
  { id: 4, technology_name: "TensorFlow" },
  { id: 5, technology_name: "PostgreSQL" },
  { id: 6, technology_name: "AWS" },
];

export const MOCK_TAXONOMY_SERVICES: TaxonomyService[] = [
  { id: 1, subcategory_id: 1, service_name: "CNC Prototyping" },
  { id: 2, subcategory_id: 1, service_name: "Production Machining" },
  { id: 3, subcategory_id: 3, service_name: "Full-Stack Development" },
  { id: 4, subcategory_id: 4, service_name: "ML Model Development" },
];

export const MOCK_CAPABILITIES: OrganizationCapability[] = [
  {
    id: "cap-1",
    organization_id: MOCK_CURRENT_ORG_ID,
    org_id: MOCK_CURRENT_ORG_ID,
    service_title: "Precision CNC Manufacturing",
    title: "Precision CNC Manufacturing",
    short_description: "5-axis CNC machining with tight tolerances for aerospace and medical applications.",
    description: "5-axis CNC machining with tight tolerances for aerospace and medical applications.",
    portfolio_url: "https://demo.agora.io/portfolio/cnc",
    years_experience: 12,
    projects_completed: 85,
    minimum_price: 25000,
    maximum_price: 500000,
    currency: "INR",
    trust_score: 72,
    kyb_completed: true,
    created_at: "2026-02-01T10:00:00Z",
    industries: [MOCK_INDUSTRIES[0], MOCK_INDUSTRIES[1]],
    technologies: [MOCK_TECHNOLOGIES[2]],
    organization: MOCK_CURRENT_ORG,
  },
  {
    id: "cap-2",
    organization_id: "org-2",
    org_id: "org-2",
    service_title: "Enterprise AI Integration",
    title: "Enterprise AI Integration",
    short_description: "Custom AI solutions for industrial automation and predictive maintenance.",
    description: "Custom AI solutions for industrial automation and predictive maintenance.",
    portfolio_url: "https://nexuslabs.dev/ai",
    years_experience: 8,
    projects_completed: 42,
    minimum_price: 50000,
    maximum_price: 250000,
    currency: "EUR",
    trust_score: 65,
    kyb_completed: false,
    created_at: "2026-01-15T10:00:00Z",
    organization: MOCK_ORGANIZATIONS[1],
    industries: [MOCK_INDUSTRIES[2], MOCK_INDUSTRIES[4]],
    technologies: [MOCK_TECHNOLOGIES[0], MOCK_TECHNOLOGIES[3], MOCK_TECHNOLOGIES[5]],
  },
  {
    id: "cap-3",
    organization_id: "org-1",
    org_id: "org-1",
    service_title: "Aerospace Component Manufacturing",
    title: "Aerospace Component Manufacturing",
    short_description: "AS9100 certified manufacturing for critical aerospace components.",
    description: "AS9100 certified manufacturing for critical aerospace components.",
    years_experience: 15,
    projects_completed: 120,
    minimum_price: 75000,
    maximum_price: 800000,
    currency: "USD",
    trust_score: 88,
    kyb_completed: true,
    created_at: "2025-12-01T10:00:00Z",
    organization: MOCK_ORGANIZATIONS[0],
    industries: [MOCK_INDUSTRIES[0]],
    technologies: [MOCK_TECHNOLOGIES[2]],
  },
];

export const MOCK_OPPORTUNITIES: Opportunity[] = [
  {
    id: "opp-1",
    organization_id: MOCK_CURRENT_ORG_ID,
    org_id: MOCK_CURRENT_ORG_ID,
    title: "Medical Device Enclosure Prototype",
    short_summary: "Seeking a manufacturing partner for medical device enclosure prototypes.",
    description: "Seeking a manufacturing partner for medical device enclosure prototypes with biocompatible materials.",
    status: "open",
    budget_range: "$25,000 - $50,000",
    estimated_budget: 37500,
    currency: "USD",
    timeline: "6-8 weeks",
    urgency: "medium",
    nda_required: false,
    created_at: "2026-05-01T10:00:00Z",
    technologies: [MOCK_TECHNOLOGIES[2]],
    sector_name: MOCK_SECTORS[0].sector_name,
    category_name: MOCK_CATEGORIES[0].category_name,
    subcategory_name: MOCK_SUBCATEGORIES[0].subcategory_name,
  },
  {
    id: "opp-2",
    organization_id: "org-3",
    org_id: "org-3",
    title: "Supply Chain Analytics Platform",
    short_summary: "Real-time supply chain visibility platform with predictive analytics.",
    description: "Building a real-time supply chain visibility platform with predictive analytics.",
    status: "open",
    budget_range: "$100,000+",
    estimated_budget: 150000,
    currency: "SGD",
    timeline: "3-6 months",
    urgency: "high",
    nda_required: true,
    created_at: "2026-04-15T10:00:00Z",
    organization: MOCK_ORGANIZATIONS[2],
    technologies: [MOCK_TECHNOLOGIES[0], MOCK_TECHNOLOGIES[4], MOCK_TECHNOLOGIES[5]],
    sector_name: MOCK_SECTORS[2].sector_name,
    category_name: MOCK_CATEGORIES[4].category_name,
    subcategory_name: null,
  },
  {
    id: "opp-3",
    organization_id: "org-1",
    org_id: "org-1",
    title: "Automotive Sensor Housing Production",
    short_summary: "High-volume production run for automotive sensor housings.",
    description: "High-volume production run for automotive sensor housings. ISO 9001 required.",
    status: "open",
    budget_range: "$75,000 - $120,000",
    estimated_budget: 97500,
    currency: "USD",
    timeline: "12 weeks",
    urgency: "low",
    nda_required: false,
    created_at: "2026-03-20T10:00:00Z",
    organization: MOCK_ORGANIZATIONS[0],
    sector_name: MOCK_SECTORS[0].sector_name,
    category_name: MOCK_CATEGORIES[0].category_name,
    subcategory_name: MOCK_SUBCATEGORIES[1].subcategory_name,
  },
];

export const MOCK_MESSAGES: Message[] = [
  {
    id: "msg-1",
    sender_id: "org-2",
    receiver_id: MOCK_CURRENT_ORG_ID,
    sender_org_id: "org-2",
    recipient_org_id: MOCK_CURRENT_ORG_ID,
    message: "We noticed your services in precision manufacturing and would like to explore a joint offering.",
    content: "We noticed your services in precision manufacturing and would like to explore a joint offering.",
    is_read: false,
    read: false,
    created_at: "2026-06-10T14:30:00Z",
    sender: MOCK_ORGANIZATIONS[1],
  },
  {
    id: "msg-2",
    sender_id: "org-1",
    receiver_id: MOCK_CURRENT_ORG_ID,
    sender_org_id: "org-1",
    recipient_org_id: MOCK_CURRENT_ORG_ID,
    message: "We can meet your timeline and have experience with biocompatible materials. Shall we schedule a call?",
    content: "We can meet your timeline and have experience with biocompatible materials. Shall we schedule a call?",
    is_read: false,
    read: false,
    created_at: "2026-06-09T09:15:00Z",
    sender: MOCK_ORGANIZATIONS[0],
  },
  {
    id: "msg-3",
    sender_id: MOCK_CURRENT_ORG_ID,
    receiver_id: "org-3",
    sender_org_id: MOCK_CURRENT_ORG_ID,
    recipient_org_id: "org-3",
    message: "Interested in discussing logistics optimization for our production line.",
    content: "Interested in discussing logistics optimization for our production line.",
    is_read: true,
    read: true,
    created_at: "2026-06-05T16:00:00Z",
    recipient: MOCK_ORGANIZATIONS[2],
  },
];

export const MOCK_BOOKMARKS: Bookmark[] = [
  { id: "bm-1", organization_id: MOCK_CURRENT_ORG_ID, org_id: MOCK_CURRENT_ORG_ID, bookmark_type: "organization", target_id: "org-1", bookmarked_organization: "org-1", created_at: "2026-05-20T10:00:00Z" },
  { id: "bm-2", organization_id: MOCK_CURRENT_ORG_ID, org_id: MOCK_CURRENT_ORG_ID, bookmark_type: "organization", target_id: "org-2", bookmarked_organization: "org-2", created_at: "2026-05-18T10:00:00Z" },
  { id: "bm-3", organization_id: MOCK_CURRENT_ORG_ID, org_id: MOCK_CURRENT_ORG_ID, bookmark_type: "service", target_id: "cap-3", created_at: "2026-05-15T10:00:00Z" },
  { id: "bm-4", organization_id: MOCK_CURRENT_ORG_ID, org_id: MOCK_CURRENT_ORG_ID, bookmark_type: "project", target_id: "opp-2", created_at: "2026-05-10T10:00:00Z" },
];

export const MOCK_ACTIVITIES: ActivityItem[] = [
  {
    id: "act-1",
    type: "message",
    title: "New message from Nexus Software Labs",
    description: "Partnership Inquiry — AI Integration",
    timestamp: "2026-06-10T14:30:00Z",
    href: "/dashboard/messages",
  },
  {
    id: "act-2",
    type: "opportunity",
    title: "Project published",
    description: "Medical Device Enclosure Prototype is now live",
    timestamp: "2026-05-01T10:00:00Z",
    href: "/dashboard/opportunities/opp-1/edit",
  },
  {
    id: "act-3",
    type: "bookmark",
    title: "Saved Precision Dynamics Corp",
    description: "Organization bookmarked for future reference",
    timestamp: "2026-05-20T10:00:00Z",
    href: "/dashboard/bookmarks",
  },
  {
    id: "act-4",
    type: "capability",
    title: "Service updated",
    description: "Precision CNC Manufacturing portfolio link added",
    timestamp: "2026-03-01T10:00:00Z",
    href: "/dashboard/capabilities/cap-1/edit",
  },
];

export function getMockFilterOptions(): FilterOptions {
  return {
    sectors: MOCK_SECTORS,
    categories: MOCK_CATEGORIES,
    subcategories: MOCK_SUBCATEGORIES,
    industries: MOCK_INDUSTRIES,
    technologies: MOCK_TECHNOLOGIES,
    countries: [...new Set(MOCK_ORGANIZATIONS.map((o) => o.country).filter(Boolean) as string[])],
  };
}

export function mockSearch(query: string): SearchResult[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  const results: SearchResult[] = [];

  MOCK_ORGANIZATIONS.forEach((org) => {
    if (org.name.toLowerCase().includes(q) || org.description?.toLowerCase().includes(q)) {
      results.push({
        id: org.id,
        type: "organization",
        title: org.name,
        subtitle: org.country ?? undefined,
        href: `/dashboard/organizations/${org.id}`,
      });
    }
  });

  MOCK_CAPABILITIES.forEach((cap) => {
    const title = cap.title ?? cap.service_title ?? "";
    const desc = cap.description ?? cap.short_description ?? "";
    if (title.toLowerCase().includes(q) || desc.toLowerCase().includes(q)) {
      results.push({
        id: cap.id,
        type: "capability",
        title,
        subtitle: cap.organization?.name,
        href: `/dashboard/capabilities/${cap.id}/edit`,
      });
    }
  });

  MOCK_OPPORTUNITIES.forEach((opp) => {
    const desc = opp.description ?? opp.short_summary ?? "";
    if ((opp.title ?? "").toLowerCase().includes(q) || desc.toLowerCase().includes(q)) {
      results.push({
        id: opp.id,
        type: "opportunity",
        title: opp.title ?? "",
        subtitle: opp.organization?.name,
        href: `/dashboard/opportunities/${opp.id}/edit`,
      });
    }
  });

  MOCK_TAXONOMY_SERVICES.forEach((svc) => {
    if (svc.service_name.toLowerCase().includes(q)) {
      results.push({
        id: String(svc.id),
        type: "service",
        title: svc.service_name,
        subtitle: "Service",
        href: `/dashboard/marketplace?service=${svc.id}`,
      });
    }
  });

  MOCK_TECHNOLOGIES.forEach((tech) => {
    if (tech.technology_name.toLowerCase().includes(q)) {
      results.push({
        id: String(tech.id),
        type: "technology",
        title: tech.technology_name,
        subtitle: "Technology",
        href: `/dashboard/marketplace?technology=${tech.id}`,
      });
    }
  });

  MOCK_INDUSTRIES.forEach((ind) => {
    if (ind.industry_name.toLowerCase().includes(q)) {
      results.push({
        id: String(ind.id),
        type: "industry",
        title: ind.industry_name,
        subtitle: "Industry",
        href: `/dashboard/marketplace?industry=${ind.id}`,
      });
    }
  });

  return results.slice(0, 12);
}
