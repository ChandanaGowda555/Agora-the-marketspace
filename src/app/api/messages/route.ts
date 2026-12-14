import { NextRequest } from "next/server";
import { getAuthUser, requireAuth } from "@/app/api/helpers/auth";
import { successResponse, errorResponse, unauthorizedResponse, createdResponse } from "@/app/api/helpers/response";

/**
 * GET /api/messages
 * List messages for current user
 */
export async function GET(request: NextRequest) {
  try {
    const user = await getAuthUser(request);
    if (!user) return unauthorizedResponse();

    // TODO: Fetch messages from DB for this organization
    // For now, return empty list
    return successResponse({
      messages: [],
      count: 0,
    });
  } catch (error) {
    console.error("Error in GET /api/messages:", error);
    return errorResponse("Internal server error", 500);
  }
}

/**
 * POST /api/messages
 * Send a new message
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth(request);
    const data = await request.json();

    // Validate required fields
    if (!data.recipientId || !data.content) {
      return errorResponse("Recipient and content are required", 422);
    }

    // TODO: Save message to DB
    // For now, return error
    return errorResponse("Messaging feature coming soon");
  } catch (error) {
    console.error("Error in POST /api/messages:", error);
    return errorResponse("Internal server error", 500);
  }
}
