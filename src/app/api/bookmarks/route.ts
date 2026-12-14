import { NextRequest } from "next/server";
import { getAuthUser, requireAuth } from "@/app/api/helpers/auth";
import { successResponse, errorResponse, unauthorizedResponse, createdResponse, notFoundResponse } from "@/app/api/helpers/response";

/**
 * GET /api/bookmarks
 * List bookmarks for current user
 */
export async function GET(request: NextRequest) {
  try {
    const user = await getAuthUser(request);
    if (!user) return unauthorizedResponse();

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type"); // 'project' or 'service'

    // TODO: Fetch bookmarks from DB
    // For now, return empty list
    return successResponse({
      bookmarks: [],
      count: 0,
    });
  } catch (error) {
    console.error("Error in GET /api/bookmarks:", error);
    return errorResponse("Internal server error", 500);
  }
}

/**
 * POST /api/bookmarks
 * Create a bookmark
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth(request);
    const data = await request.json();

    // Validate required fields
    if (!data.targetId || !data.type) {
      return errorResponse("Target ID and type are required", 422);
    }

    if (!["project", "service"].includes(data.type)) {
      return errorResponse("Type must be 'project' or 'service'", 422);
    }

    // TODO: Save bookmark to DB
    return errorResponse("Feature coming soon");
  } catch (error) {
    console.error("Error in POST /api/bookmarks:", error);
    return errorResponse("Internal server error", 500);
  }
}

/**
 * DELETE /api/bookmarks/[id]
 * Delete a bookmark
 */
export async function DELETE(request: NextRequest) {
  try {
    const user = await requireAuth(request);
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) return errorResponse("Bookmark ID is required", 422);

    // TODO: Delete bookmark from DB
    return errorResponse("Feature coming soon");
  } catch (error) {
    console.error("Error in DELETE /api/bookmarks:", error);
    return errorResponse("Internal server error", 500);
  }
}
