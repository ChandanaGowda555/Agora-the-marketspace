import { NextRequest } from "next/server";
import { getAuthUser, requireAuth } from "@/app/api/helpers/auth";
import { getOrganization, updateOrganization } from "@/app/api/helpers/db";
import { successResponse, errorResponse, unauthorizedResponse } from "@/app/api/helpers/response";
import { validate, commonRules } from "@/app/api/helpers/validation";
import { isMockMode, supabase } from "@/lib/supabase";

/**
 * GET /api/organizations
 * Get current organization details
 */
export async function GET(request: NextRequest) {
  try {
    const user = await getAuthUser(request);
    if (!user) return unauthorizedResponse();

    const org = await getOrganization(user.organizationId);
    if (!org) return errorResponse("Organization not found", 404);

    return successResponse(org);
  } catch (error) {
    console.error("Error in GET /api/organizations:", error);
    return errorResponse("Internal server error", 500);
  }
}

/**
 * PUT /api/organizations
 * Update organization details
 */
export async function PUT(request: NextRequest) {
  try {
    const user = await requireAuth(request);
    const data = await request.json();

    // Basic validation
    if (data.name && data.name.trim().length === 0) {
      return errorResponse("Organization name cannot be empty", 422);
    }

    // Update organization
    const updated = await updateOrganization(user.organizationId, {
      name: data.name,
      website: data.website || null,
      linkedin: data.linkedin || null,
      portfolio: data.portfolio || null,
      industry: data.industry || null,
      team_size: data.team_size || null,
      country: data.country || null,
      description: data.description || null,
      logo_url: data.logo_url || null,
      banner_url: data.banner_url || null,
      established_year: data.established_year || null,
      vision_statement: data.vision_statement || null,
      core_values: data.core_values || null,
      achievements: data.achievements || null,
      ...(typeof data.onboarded === "boolean" ? { onboarded: data.onboarded } : {}),
      ...(typeof data.onboarding_step === "number" ? { onboarding_step: data.onboarding_step } : {}),
    });

    if (!updated) return errorResponse("Failed to update organization");

    return successResponse(updated, "Organization updated successfully");
  } catch (error) {
    console.error("Error in PUT /api/organizations:", error);
    return errorResponse("Internal server error", 500);
  }
}
