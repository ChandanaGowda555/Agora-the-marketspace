import { NextRequest } from "next/server";
import { successResponse, errorResponse } from "@/app/api/helpers/response";
import { incrementServiceViewsServer } from "@/lib/dashboard/service-server";

/**
 * POST /api/services/[id]/view
 * Increment service view count
 */
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const success = await incrementServiceViewsServer(id);
    if (!success) return errorResponse("Failed to increment view count", 500);
    return successResponse({ id }, "View count incremented");
  } catch (error) {
    console.error("Error in POST /api/services/[id]/view:", error);
    return errorResponse("Internal server error", 500);
  }
}
