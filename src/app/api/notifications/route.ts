import { NextRequest } from "next/server";
import { getAuthUser, requireAuth } from "@/app/api/helpers/auth";
import { successResponse, errorResponse, unauthorizedResponse, createdResponse, notFoundResponse } from "@/app/api/helpers/response";

/**
 * GET /api/notifications
 * List notifications for current user
 */
export async function GET(request: NextRequest) {
  try {
    const user = await getAuthUser(request);
    if (!user) return unauthorizedResponse();

    // TODO: Fetch notifications from DB for this organization
    // For now, return empty list
    return successResponse({
      notifications: [],
      count: 0,
      unreadCount: 0,
    });
  } catch (error) {
    console.error("Error in GET /api/notifications:", error);
    return errorResponse("Internal server error", 500);
  }
}

/**
 * POST /api/notifications/[id]/mark-read
 * Mark notification as read
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth(request);
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) return errorResponse("Notification ID is required", 422);

    // TODO: Update notification as read in DB
    return errorResponse("Feature coming soon");
  } catch (error) {
    console.error("Error in POST /api/notifications:", error);
    return errorResponse("Internal server error", 500);
  }
}
