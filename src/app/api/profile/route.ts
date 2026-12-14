import { NextRequest } from "next/server";
import { getAuthUser, requireAuth } from "@/app/api/helpers/auth";
import { getOrganization, updateOrganization } from "@/app/api/helpers/db";
import { successResponse, errorResponse, unauthorizedResponse } from "@/app/api/helpers/response";

/**
 * GET /api/profile
 * Get current user's profile
 */
export async function GET(request: NextRequest) {
  try {
    const user = await getAuthUser(request);
    if (!user) return unauthorizedResponse();

    const org = await getOrganization(user.organizationId);
    if (!org) return errorResponse("Failed to fetch profile");

    return successResponse({
      profile: {
        kyb_status: org.kyb_status,
        profile_completion: org.profile_completion,
      },
      organization: org,
    });
  } catch (error) {
    console.error("Error in GET /api/profile:", error);
    return errorResponse("Internal server error", 500);
  }
}

/**
 * POST /api/profile
 * Update current user's profile
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth(request);
    const data = await request.json();

    // Validate required fields
    if (!data.kyb_status && !data.profile_completion) {
      return errorResponse("No data to update", 422);
    }

    // Update organization profile fields on the organizations table
    const updated = await updateOrganization(user.organizationId, {
      kyb_status: data.kyb_status,
      profile_completion: data.profile_completion,
    });

    if (!updated) return errorResponse("Failed to update profile");

    return successResponse(updated, "Profile updated successfully");
  } catch (error) {
    console.error("Error in POST /api/profile:", error);
    return errorResponse("Internal server error", 500);
  }
}
