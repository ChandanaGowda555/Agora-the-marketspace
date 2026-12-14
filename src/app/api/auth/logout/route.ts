import { NextRequest } from "next/server";
import { successResponse, errorResponse } from "@/app/api/helpers/response";
import { isMockMode, mockAuth } from "@/lib/supabase";

/**
 * POST /api/auth/logout
 * Logout current user
 */
export async function POST(request: NextRequest) {
  try {
    if (isMockMode) {
      await mockAuth.signOut();
      return successResponse({}, "Logged out successfully");
    }

    // TODO: Real logout
    return successResponse({}, "Logged out successfully");
  } catch (error) {
    console.error("Error in POST /api/auth/logout:", error);
    return errorResponse("Internal server error", 500);
  }
}
