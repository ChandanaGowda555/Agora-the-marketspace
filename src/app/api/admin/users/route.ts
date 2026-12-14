import { NextRequest } from "next/server";
import { requireAuth } from "@/app/api/helpers/auth";
import { successResponse, errorResponse } from "@/app/api/helpers/response";

/**
 * GET /api/admin/users
 * List all users (admin only)
 */
export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth(request);

    // TODO: Check if user is admin
    // For now, just return empty list
    return successResponse({
      users: [],
      count: 0,
    });
  } catch (error) {
    console.error("Error in GET /api/admin/users:", error);
    return errorResponse("Internal server error", 500);
  }
}
