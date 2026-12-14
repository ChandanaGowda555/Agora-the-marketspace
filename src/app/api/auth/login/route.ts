import { NextRequest } from "next/server";
import { successResponse, errorResponse, createdResponse } from "@/app/api/helpers/response";
import { isMockMode, mockAuth } from "@/lib/supabase";

/**
 * POST /api/auth/login
 * Login with email
 */
export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Validate required fields
    if (!data.email || !data.password) {
      return errorResponse("Email and password are required", 422);
    }

    if (isMockMode) {
      // In mock mode, use mock auth
      const { data: signInData } = await mockAuth.signIn(data.email);
      const session = signInData?.user;
      if (!session) {
        return errorResponse("Invalid email or password", 401);
      }
      return successResponse({ session }, "Login successful");
    }

    // TODO: Real authentication with Supabase or JWT
    return errorResponse("Authentication feature coming soon");
  } catch (error) {
    console.error("Error in POST /api/auth/login:", error);
    return errorResponse("Internal server error", 500);
  }
}
