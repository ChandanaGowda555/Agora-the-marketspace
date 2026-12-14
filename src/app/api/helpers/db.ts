import { supabase, isMockMode } from "@/lib/supabase";
import { MOCK_CURRENT_ORG_ID, MOCK_PROFILE } from "@/lib/dashboard/mock-data";
import type { OrganizationProfile } from "@/types/database";

/**
 * Get or create organization profile
 */
export async function getOrCreateProfile(organizationId: string): Promise<OrganizationProfile | null> {
  if (isMockMode) {
    // Return mock profile for demo org
    if (organizationId === MOCK_CURRENT_ORG_ID) {
      return MOCK_PROFILE;
    }
    // Return empty profile for other orgs
    return {
      id: `profile-${organizationId}`,
      organization_id: organizationId,
      kyb_status: "pending",
      profile_completion: 0,
      created_at: new Date().toISOString(),
    };
  }

  if (!supabase) return null;

  try {
    const { data: org, error } = await supabase
      .from("organizations")
      .select("id, industry, team_size, created_at, kyb_status, profile_completion")
      .eq("id", organizationId)
      .single();

    if (error || !org) {
      console.error("Error fetching organization profile:", error);
      return null;
    }

    return {
      id: org.id,
      organization_id: organizationId,
      industry: org.industry || null,
      team_size: org.team_size || null,
      created_at: org.created_at,
      kyb_status: org.kyb_status,
      profile_completion: org.profile_completion,
    };
  } catch (error) {
    console.error("Error in getOrCreateProfile:", error);
    return null;
  }
}

/**
 * Update organization profile
 */
export async function updateProfile(
  organizationId: string,
  updates: Partial<OrganizationProfile>
): Promise<OrganizationProfile | null> {
  if (isMockMode) {
    // In mock mode, update mock data
    if (organizationId === MOCK_CURRENT_ORG_ID) {
      Object.assign(MOCK_PROFILE, updates);
      return MOCK_PROFILE;
    }
    return null;
  }

  if (!supabase) return null;

  try {
    const { data: org, error } = await supabase
      .from("organizations")
      .update({
        kyb_status: updates.kyb_status,
        profile_completion: updates.profile_completion,
      })
      .eq("id", organizationId)
      .select("id, industry, team_size, created_at, kyb_status, profile_completion")
      .single();

    if (error || !org) {
      console.error("Error updating organization profile:", error);
      return null;
    }

    return {
      id: org.id,
      organization_id: organizationId,
      industry: org.industry || null,
      team_size: org.team_size || null,
      created_at: org.created_at,
      kyb_status: org.kyb_status,
      profile_completion: org.profile_completion,
    };
  } catch (error) {
    console.error("Error in updateProfile:", error);
    return null;
  }
}

/**
 * Get organization details
 */
export async function getOrganization(organizationId: string) {
  if (isMockMode) {
    const { MOCK_CURRENT_ORG, MOCK_ORGANIZATIONS } = await import("@/lib/dashboard/mock-data");
    if (organizationId === MOCK_CURRENT_ORG_ID) {
      return MOCK_CURRENT_ORG;
    }
    return MOCK_ORGANIZATIONS.find((o) => o.id === organizationId) ?? null;
  }

  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from("organizations")
      .select("*")
      .eq("id", organizationId)
      .single();

    if (error) {
      console.error("Error fetching organization:", error);
      return null;
    }

    return data;
  } catch (error) {
    console.error("Error in getOrganization:", error);
    return null;
  }
}

/**
 * Update organization
 */
export async function updateOrganization(organizationId: string, updates: any) {
  if (isMockMode) {
    // In mock mode, update mock org
    return null;
  }

  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from("organizations")
      .update(updates)
      .eq("id", organizationId)
      .select()
      .single();

    if (error) {
      console.error("Error updating organization:", error);
      return null;
    }

    return data;
  } catch (error) {
    console.error("Error in updateOrganization:", error);
    return null;
  }
}
