import { NextRequest } from "next/server";
import { requireAuth } from "@/app/api/helpers/auth";
import { successResponse, errorResponse } from "@/app/api/helpers/response";

/**
 * GET /api/admin/approvals
 * List pending approvals (admin only)
 */
export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth(request);

    // TODO: Fetch pending KYB approvals
    return successResponse({
      approvals: [],
      count: 0,
    });
  } catch (error) {
    console.error("Error in GET /api/admin/approvals:", error);
    return errorResponse("Internal server error", 500);
  }
}
