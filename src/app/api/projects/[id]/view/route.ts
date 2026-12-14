import { NextRequest } from "next/server";
import { successResponse, errorResponse } from "@/app/api/helpers/response";
import { incrementProjectViewsServer } from "@/lib/dashboard/project-server";

/**
 * POST /api/projects/[id]/view
 * Increment project view count
 */
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const success = await incrementProjectViewsServer(id);
    if (!success) return errorResponse("Failed to increment view count", 500);
    return successResponse({ id }, "View count incremented");
  } catch (error) {
    console.error("Error in POST /api/projects/[id]/view:", error);
    return errorResponse("Internal server error", 500);
  }
}
