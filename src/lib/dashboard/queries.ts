import { isMockMode, mockAuth, supabase } from "@/lib/supabase";
import type {
  Organization,
  OrganizationProfile,
  OrganizationCapability,
  Opportunity,
  Message,
  Bookmark,
  DashboardStats,
  FilterOptions,
  SearchResult,
  ActivityItem,
  KybStatus,
} from "@/types/database";
import {
  MOCK_CURRENT_ORG,
  MOCK_CURRENT_ORG_ID,
  MOCK_PROFILE,
  MOCK_ORGANIZATIONS,
  MOCK_CAPABILITIES,
  MOCK_OPPORTUNITIES,
  MOCK_MESSAGES,
  MOCK_BOOKMARKS,
  MOCK_ACTIVITIES,
  getMockFilterOptions,
  mockSearch,
} from "./mock-data";
import { fetchServices } from "./service-queries";
import { fetchProjects } from "./project-queries";
import type {
  ServiceShowcase,
  ServiceCertification,
  ServiceTestimonial,
  ServiceMedia,
} from "@/types/database";

export interface OrganizationPublicProfile {
  organization: Organization;
  profile: OrganizationProfile | null;
  services: OrganizationCapability[];
  projects: Opportunity[];
  showcases: ServiceShowcase[];
  certifications: ServiceCertification[];
  testimonials: ServiceTestimonial[];
  media: ServiceMedia[];
  trustScore: number;
  profileCompletion: number;
}

function calculateProfileCompletion(org: Organization): number {
  const fields = [
    org.name,
    org.country,
    org.industry,
    org.team_size,
    org.description,
    org.website,
    org.linkedin,
    org.portfolio,
    org.logo_url,
  ];
  const filled = fields.filter((f) => f && String(f).trim().length > 0).length;
  return Math.round((filled / fields.length) * 100);
}

async function getCurrentOrgId(): Promise<string | null> {
  if (isMockMode) {
    const session = mockAuth.getSession();
    return session?.id ?? MOCK_CURRENT_ORG_ID;
  }
  if (!supabase) return null;
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user?.id) return null;

  // Attempt to load mapping from user_organizations. Log any error to aid debugging
  const { data, error } = await supabase
    .from("user_organizations")
    .select("organization_id")
    .eq("auth_user_id", session.user.id)
    .maybeSingle();

  if (error) {
    // eslint-disable-next-line no-console
    console.debug("fetch user_organizations error", { userId: session.user.id, error });
  } else {
    // eslint-disable-next-line no-console
    console.debug("fetch user_organizations result", { userId: session.user.id, data });
  }

  return data?.organization_id ?? null;
}

function mapMessageRow(row: Record<string, unknown>): Message {
  const senderId = String(row.sender_id ?? row.sender_org_id ?? "");
  const receiverId = String(row.receiver_id ?? row.recipient_org_id ?? "");
  const text = String(row.message ?? row.content ?? "");
  const isRead = Boolean(row.is_read ?? row.read ?? false);
  return {
    id: String(row.id),
    sender_id: senderId,
    receiver_id: receiverId,
    sender_org_id: senderId,
    recipient_org_id: receiverId,
    message: text,
    content: text,
    is_read: isRead,
    read: isRead,
    created_at: String(row.created_at),
    sender: row.sender as Message["sender"],
    recipient: row.recipient as Message["recipient"],
    file_url: row.file_url ? String(row.file_url) : undefined,
    file_name: row.file_name ? String(row.file_name) : undefined,
    file_type: row.file_type ? String(row.file_type) : undefined,
    file_size: row.file_size ? Number(row.file_size) : undefined,
  };
}

function normalizeBookmarkType(type?: string | null): Bookmark["bookmark_type"] {
  if (type === "capability") return "service";
  if (type === "opportunity") return "project";
  return (type as Bookmark["bookmark_type"]) ?? "organization";
}

function mapBookmarkRow(row: Record<string, unknown>): Bookmark {
  const orgId = String(row.organization_id ?? row.org_id ?? "");
  const type = normalizeBookmarkType(row.bookmark_type as string);
  const targetId = String(
    row.target_id ?? (type === "organization" ? row.bookmarked_organization : row.bookmarked_organization) ?? ""
  );
  return {
    id: String(row.id),
    organization_id: orgId,
    org_id: orgId,
    bookmark_type: type,
    target_id: targetId || null,
    bookmarked_organization: row.bookmarked_organization ? String(row.bookmarked_organization) : null,
    created_at: String(row.created_at),
  };
}

function bookmarkTargetId(b: Bookmark): string | null | undefined {
  return b.target_id ?? b.bookmarked_organization;
}

export async function fetchCurrentOrganization(): Promise<Organization | null> {
  if (isMockMode) {
    const session = mockAuth.getSession();
    if (session) {
      return {
        id: session.id,
        name: session.organizationName,
        website: session.website ?? null,
        linkedin: session.linkedin ?? null,
        portfolio: session.portfolio ?? null,
        logo_url: session.logoUrl ?? null,
        industry: session.industry ?? null,
        team_size: session.teamSize ?? null,
        country: session.country ?? null,
        description: session.description ?? null,
        onboarded: session.onboarded ?? false,
        onboarding_step: session.onboardingStep ?? 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
    }
    return MOCK_CURRENT_ORG;
  }

  if (!supabase) return null;
  const orgId = await getCurrentOrgId();
  if (!orgId) return null;

  const { data } = await supabase
    .from("organizations")
    .select("*")
    .eq("id", orgId)
    .maybeSingle();

  return (data as Organization) ?? null;
}

export async function fetchOrganizationById(id: string): Promise<Organization | null> {
  if (isMockMode) {
    const session = mockAuth.getSession();
    if (session && session.id === id) {
      return {
        id: session.id,
        name: session.organizationName,
        website: session.website ?? null,
        linkedin: session.linkedin ?? null,
        portfolio: session.portfolio ?? null,
        logo_url: session.logoUrl ?? null,
        banner_url: session.bannerUrl ?? null,
        established_year: session.establishedYear ?? null,
        vision_statement: session.visionStatement ?? null,
        core_values: session.coreValues ?? null,
        achievements: session.achievements ?? null,
        industry: session.industry ?? null,
        team_size: session.teamSize ?? null,
        country: session.country ?? null,
        description: session.description ?? null,
        onboarded: session.onboarded ?? false,
        onboarding_step: session.onboardingStep ?? 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
    }
    const all = [...MOCK_ORGANIZATIONS, MOCK_CURRENT_ORG];
    return all.find((o) => o.id === id) ?? null;
  }
  if (!supabase) return null;
  const { data } = await supabase.from("organizations").select("*").eq("id", id).maybeSingle();
  return data as Organization | null;
}

export async function fetchOrganizationProfile(orgId: string): Promise<OrganizationProfile | null> {
  if (isMockMode) return { ...MOCK_PROFILE, organization_id: orgId };

  if (!supabase) return null;

  const { data, error } = await supabase
    .from("organization_profiles")
    .select("*")
    .eq("organization_id", orgId)
    .maybeSingle();

  if (error || !data) {
    const org = await fetchOrganizationById(orgId);
    return org
      ? {
          id: orgId,
          organization_id: orgId,
          kyb_status: "pending" as KybStatus,
          profile_completion: calculateProfileCompletion(org),
          created_at: org.created_at,
        }
      : null;
  }

  return data as OrganizationProfile;
}

export async function fetchDashboardStats(orgId: string): Promise<DashboardStats> {
  if (isMockMode) {
    const org = mockAuth.getSession();
    const profileCompletion = org
      ? calculateProfileCompletion({
          ...MOCK_CURRENT_ORG,
          name: org.organizationName,
          country: org.country,
          website: org.website,
          industry: org.industry,
          team_size: org.teamSize,
          description: org.description,
          linkedin: org.linkedin,
          portfolio: org.portfolio,
          logo_url: org.logoUrl,
        })
      : MOCK_PROFILE.profile_completion;

    return {
      profileCompletion: profileCompletion ?? MOCK_PROFILE.profile_completion ?? 0,
      kybStatus: MOCK_PROFILE.kyb_status ?? "pending",
      unreadMessages: MOCK_MESSAGES.filter((m) => (m.receiver_id ?? m.recipient_org_id) === orgId && !(m.is_read ?? m.read)).length,
      openOpportunities: MOCK_OPPORTUNITIES.filter((o) => (o.organization_id ?? o.org_id) === orgId && o.status === "open").length,
      publishedCapabilities: MOCK_CAPABILITIES.filter((c) => (c.organization_id ?? c.org_id) === orgId).length,
      savedOrganizations: MOCK_BOOKMARKS.filter((b) => (b.organization_id ?? b.org_id) === orgId && b.bookmark_type === "organization").length,
    };
  }

  if (!supabase) {
    return {
      profileCompletion: 0,
      kybStatus: "pending",
      unreadMessages: 0,
      openOpportunities: 0,
      publishedCapabilities: 0,
      savedOrganizations: 0,
    };
  }

  const org = await fetchCurrentOrganization();
  const profile = await fetchOrganizationProfile(orgId);

  const [messages, opportunities, capabilities, bookmarks] = await Promise.all([
    supabase.from("messages").select("id", { count: "exact", head: true }).eq("receiver_id", orgId).eq("is_read", false),
    supabase.from("opportunities").select("id", { count: "exact", head: true }).eq("organization_id", orgId).eq("status", "open"),
    supabase.from("organization_capabilities").select("id", { count: "exact", head: true }).eq("organization_id", orgId),
    supabase.from("bookmarks").select("id", { count: "exact", head: true }).eq("organization_id", orgId).eq("bookmark_type", "organization"),
  ]);

  return {
    profileCompletion: profile?.profile_completion ?? (org ? calculateProfileCompletion(org) : 0),
    kybStatus: profile?.kyb_status ?? "pending",
    unreadMessages: messages.count ?? 0,
    openOpportunities: opportunities.count ?? 0,
    publishedCapabilities: capabilities.count ?? 0,
    savedOrganizations: bookmarks.count ?? 0,
  };
}

export async function fetchRecentActivity(): Promise<ActivityItem[]> {
  if (isMockMode) return MOCK_ACTIVITIES;
  // Future: aggregate from DB activity log
  return [];
}

export async function fetchOrganizations(filters?: {
  sector?: string;
  category?: string;
  subcategory?: string;
  industry?: string;
  technology?: string;
  country?: string;
  search?: string;
}): Promise<Organization[]> {
  if (isMockMode) {
    let results = [...MOCK_ORGANIZATIONS, MOCK_CURRENT_ORG];
    if (filters?.country) results = results.filter((o) => o.country === filters.country);
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      results = results.filter(
        (o) => o.name.toLowerCase().includes(q) || o.description?.toLowerCase().includes(q)
      );
    }
    return results;
  }

  if (!supabase) return [];

  let query = supabase.from("organizations").select("*");
  if (filters?.country) query = query.eq("country", filters.country);
  if (filters?.search) query = query.ilike("name", `%${filters.search}%`);

  const { data } = await query.order("created_at", { ascending: false });
  return (data as Organization[]) ?? [];
}

export {
  fetchServices as fetchCapabilities,
  fetchServiceById as fetchCapabilityById,
  saveService as saveCapability,
  deleteService as deleteCapability,
} from "./service-queries";

export {
  fetchProjects as fetchOpportunities,
  fetchProjectById as fetchOpportunityById,
  saveProject as saveOpportunity,
  deleteProject as deleteOpportunity,
} from "./project-queries";

export async function fetchMessages(orgId: string): Promise<Message[]> {
  if (isMockMode) {
    return MOCK_MESSAGES.filter(
      (m) => (m.sender_id ?? m.sender_org_id) === orgId || (m.receiver_id ?? m.recipient_org_id) === orgId
    );
  }

  if (!supabase) return [];

  const { data } = await supabase
    .from("messages")
    .select("*, sender:organizations!sender_id(*), recipient:organizations!receiver_id(*)")
    .or(`sender_id.eq.${orgId},receiver_id.eq.${orgId}`)
    .order("created_at", { ascending: false });

  return (data ?? []).map((row) => mapMessageRow(row as Record<string, unknown>));
}

export async function createMessage(
  senderId: string,
  receiverId: string,
  message: string,
  subject?: string,
  fileUrl?: string,
  fileName?: string,
  fileType?: string,
  fileSize?: number
): Promise<Message | null> {
  if (isMockMode) {
    const created: Message = {
      id: `msg-${Date.now()}`,
      sender_id: senderId,
      receiver_id: receiverId,
      sender_org_id: senderId,
      recipient_org_id: receiverId,
      message,
      content: message,
      is_read: false,
      read: false,
      created_at: new Date().toISOString(),
      subject,
      sender: MOCK_ORGANIZATIONS.find((o) => o.id === senderId) ?? undefined,
      recipient: MOCK_ORGANIZATIONS.find((o) => o.id === receiverId) ?? undefined,
      file_url: fileUrl,
      file_name: fileName,
      file_type: fileType,
      file_size: fileSize,
    };
    MOCK_MESSAGES.unshift(created);
    return created;
  }

  if (!supabase) return null;

  const { data, error } = await supabase
    .from("messages")
    .insert({
      sender_id: senderId,
      receiver_id: receiverId,
      message,
      is_read: false,
      file_url: fileUrl,
      file_name: fileName,
      file_type: fileType,
      file_size: fileSize,
    })
    .select()
    .single();

  if (error || !data) return null;
  return mapMessageRow(data as Record<string, unknown>);
}

export async function fetchBookmarks(orgId: string): Promise<Bookmark[]> {
  if (isMockMode) return MOCK_BOOKMARKS.filter((b) => (b.organization_id ?? b.org_id) === orgId);

  if (!supabase) return [];

  const { data } = await supabase
    .from("bookmarks")
    .select("*")
    .eq("organization_id", orgId)
    .order("created_at", { ascending: false });

  return (data ?? []).map((row) => mapBookmarkRow(row as Record<string, unknown>));
}

export async function isBookmarked(
  orgId: string,
  targetId: string,
  type: Bookmark["bookmark_type"]
): Promise<boolean> {
  const normalized = normalizeBookmarkType(type ?? undefined);
  if (isMockMode) {
    return MOCK_BOOKMARKS.some(
      (b) =>
        (b.organization_id ?? b.org_id) === orgId &&
        bookmarkTargetId(b) === targetId &&
        normalizeBookmarkType(b.bookmark_type) === normalized
    );
  }

  if (!supabase) return false;

  let query = supabase
    .from("bookmarks")
    .select("id")
    .eq("organization_id", orgId)
    .eq("bookmark_type", normalized);

  if (normalized === "organization") {
    query = query.eq("bookmarked_organization", targetId);
  } else {
    query = query.eq("target_id", targetId);
  }

  const { data } = await query.maybeSingle();
  return !!data;
}

export async function toggleBookmark(
  orgId: string,
  targetId: string,
  type: Bookmark["bookmark_type"]
): Promise<boolean> {
  const normalized = normalizeBookmarkType(type ?? undefined);
  const existing = await isBookmarked(orgId, targetId, normalized);

  if (isMockMode) {
    if (existing) {
      const idx = MOCK_BOOKMARKS.findIndex(
        (b) =>
          (b.organization_id ?? b.org_id) === orgId &&
          bookmarkTargetId(b) === targetId &&
          normalizeBookmarkType(b.bookmark_type) === normalized
      );
      if (idx >= 0) MOCK_BOOKMARKS.splice(idx, 1);
    } else {
      MOCK_BOOKMARKS.push({
        id: `bm-${Date.now()}`,
        organization_id: orgId,
        org_id: orgId,
        bookmark_type: normalized,
        target_id: targetId,
        bookmarked_organization: normalized === "organization" ? targetId : null,
        created_at: new Date().toISOString(),
      });
    }
    return !existing;
  }

  if (!supabase) return false;

  if (existing) {
    let del = supabase.from("bookmarks").delete().eq("organization_id", orgId).eq("bookmark_type", normalized);
    if (normalized === "organization") {
      del = del.eq("bookmarked_organization", targetId);
    } else {
      del = del.eq("target_id", targetId);
    }
    await del;
    return false;
  }

  const insert: Record<string, unknown> = {
    organization_id: orgId,
    bookmark_type: normalized,
  };
  if (normalized === "organization") {
    insert.bookmarked_organization = targetId;
  } else {
    insert.target_id = targetId;
  }

  await supabase.from("bookmarks").insert(insert);
  return true;
}

export async function fetchFilterOptions(): Promise<FilterOptions> {
  if (isMockMode) return getMockFilterOptions();

  if (!supabase) {
    return { sectors: [], categories: [], subcategories: [], industries: [], technologies: [], countries: [] };
  }

  const { mapSectorRow, mapCategoryRow, mapSubcategoryRow, mapIndustryRow, mapTechnologyRow } = await import("./mappers");

  const [sectors, categories, subcategories, industries, technologies, orgs] = await Promise.all([
    supabase.from("sectors").select("*").order("sector_name"),
    supabase.from("categories").select("*").order("category_name"),
    supabase.from("subcategories").select("*").order("subcategory_name"),
    supabase.from("industries").select("*").order("industry_name"),
    supabase.from("technologies").select("*").order("technology_name"),
    supabase.from("organizations").select("country"),
  ]);

  const countries = [...new Set((orgs.data ?? []).map((o: { country?: string }) => o.country).filter(Boolean))] as string[];

  return {
    sectors: (sectors.data ?? []).map(mapSectorRow),
    categories: (categories.data ?? []).map(mapCategoryRow),
    subcategories: (subcategories.data ?? []).map(mapSubcategoryRow),
    industries: (industries.data ?? []).map(mapIndustryRow),
    technologies: (technologies.data ?? []).map(mapTechnologyRow),
    countries: countries.sort(),
  };
}

export async function globalSearch(query: string): Promise<SearchResult[]> {
  if (isMockMode) return mockSearch(query);

  if (!supabase || !query.trim()) return [];

  const q = query.trim();
  const results: SearchResult[] = [];

  const [orgs, capabilities, opportunities, services, technologies, industries] = await Promise.all([
    supabase.from("organizations").select("id, name, country").ilike("name", `%${q}%`).limit(5),
    supabase.from("organization_capabilities").select("id, service_title").ilike("service_title", `%${q}%`).limit(5),
    supabase.from("opportunities").select("id, title").ilike("title", `%${q}%`).limit(5),
    supabase.from("services").select("id, service_name").ilike("service_name", `%${q}%`).limit(5),
    supabase.from("technologies").select("id, technology_name").ilike("technology_name", `%${q}%`).limit(5),
    supabase.from("industries").select("id, industry_name").ilike("industry_name", `%${q}%`).limit(5),
  ]);

  (orgs.data ?? []).forEach((o: { id: string; name: string; country?: string }) =>
    results.push({ id: o.id, type: "organization", title: o.name, subtitle: o.country, href: `/dashboard/organizations/${o.id}` })
  );
  (capabilities.data ?? []).forEach((c: { id: string; service_title: string }) =>
    results.push({ id: c.id, type: "capability", title: c.service_title, href: `/dashboard/capabilities/${c.id}/edit` })
  );
  (opportunities.data ?? []).forEach((o: { id: string; title: string }) =>
    results.push({ id: o.id, type: "opportunity", title: o.title, href: `/dashboard/opportunities/${o.id}/edit` })
  );
  (services.data ?? []).forEach((s: { id: number; service_name: string }) =>
    results.push({ id: String(s.id), type: "service", title: s.service_name, href: `/dashboard/marketplace?service=${s.id}` })
  );
  (technologies.data ?? []).forEach((t: { id: number; technology_name: string }) =>
    results.push({ id: String(t.id), type: "technology", title: t.technology_name, href: `/dashboard/marketplace?technology=${t.id}` })
  );
  (industries.data ?? []).forEach((i: { id: number; industry_name: string }) =>
    results.push({ id: String(i.id), type: "industry", title: i.industry_name, href: `/dashboard/marketplace?industry=${i.id}` })
  );

  return results.slice(0, 12);
}

export async function fetchTaxonomyServicesList(): Promise<{ id: string; name: string }[]> {
  if (isMockMode) {
    const { MOCK_TAXONOMY_SERVICES } = await import("./mock-data");
    return MOCK_TAXONOMY_SERVICES.map((s) => ({ id: String(s.id), name: s.service_name }));
  }

  if (!supabase) return [];

  const { data } = await supabase.from("services").select("id, service_name").order("service_name");
  return (data ?? []).map((s: { id: number; service_name: string }) => ({ id: String(s.id), name: s.service_name }));
}

export async function fetchTechnologiesList(): Promise<{ id: string; name: string }[]> {
  if (isMockMode) {
    const { MOCK_TECHNOLOGIES } = await import("./mock-data");
    return MOCK_TECHNOLOGIES.map((t) => ({ id: String(t.id), name: t.technology_name ?? (t as { name?: string }).name ?? "" }));
  }

  if (!supabase) return [];

  const { data } = await supabase.from("technologies").select("id, technology_name").order("technology_name");
  return (data ?? []).map((t: { id: number; technology_name: string }) => ({ id: String(t.id), name: t.technology_name }));
}

export async function fetchIndustriesList(): Promise<{ id: string; name: string }[]> {
  if (isMockMode) {
    const { MOCK_INDUSTRIES } = await import("./mock-data");
    return MOCK_INDUSTRIES.map((i) => ({ id: String(i.id), name: i.industry_name ?? (i as { name?: string }).name ?? "" }));
  }

  if (!supabase) return [];

  const { data } = await supabase.from("industries").select("id, industry_name").order("industry_name");
  return (data ?? []).map((i: { id: number; industry_name: string }) => ({ id: String(i.id), name: i.industry_name }));
}

export async function fetchOrganizationPublicProfile(orgId: string): Promise<OrganizationPublicProfile | null> {
  const organization = await fetchOrganizationById(orgId);
  if (!organization) return null;

  const [profile, services, projects] = await Promise.all([
    fetchOrganizationProfile(orgId),
    fetchServices({ organizationId: orgId }),
    fetchProjects({ organizationId: orgId, status: "open" }),
  ]);

  const showcases = services.flatMap((s) => s.showcases ?? []);
  const certifications = services.flatMap((s) => s.certifications ?? []);
  const testimonials = services.flatMap((s) => s.testimonials ?? []);
  const media = services.flatMap((s) => s.media ?? []);

  const trustScore = services.length
    ? Math.round(services.reduce((sum, s) => sum + (s.trust_score ?? 0), 0) / services.length)
    : 0;

  const profileCompletion = profile?.profile_completion ?? calculateProfileCompletion(organization);

  return {
    organization,
    profile,
    services,
    projects,
    showcases,
    certifications,
    testimonials,
    media,
    trustScore,
    profileCompletion,
  };
}

export async function markMessagesAsRead(orgId: string, senderId: string): Promise<boolean> {
  if (isMockMode) {
    MOCK_MESSAGES.forEach((m) => {
      if ((m.receiver_id ?? m.recipient_org_id) === orgId && (m.sender_id ?? m.sender_org_id) === senderId) {
        m.is_read = true;
        m.read = true;
      }
    });
    return true;
  }

  if (!supabase) return false;

  const { error } = await supabase
    .from("messages")
    .update({ is_read: true })
    .eq("receiver_id", orgId)
    .eq("sender_id", senderId)
    .eq("is_read", false);

  return !error;
}
