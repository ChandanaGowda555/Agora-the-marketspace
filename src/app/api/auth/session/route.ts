import { NextRequest } from "next/server";
import { getAuthUser, requireAuth } from "@/app/api/helpers/auth";
import { successResponse, errorResponse, unauthorizedResponse } from "@/app/api/helpers/response";
import { isMockMode, mockAuth } from "@/lib/supabase";

/**
 * GET /api/auth/session
 * Get current session
 */
export async function GET(request: NextRequest) {
  try {
    const user = await getAuthUser(request);

    if (isMockMode) {
      const session = mockAuth.getSession();
      if (!session) {
        return errorResponse("No active session", 401);
      }
      return successResponse({ session });
    }

    if (!user) return unauthorizedResponse();

    return successResponse({ user });
  } catch (error) {
    console.error("Error in GET /api/auth/session:", error);
    return errorResponse("Internal server error", 500);
  }
}
