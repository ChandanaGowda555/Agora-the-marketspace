import { NextRequest } from "next/server";
import { successResponse, errorResponse, createdResponse } from "@/app/api/helpers/response";
import { isMockMode, mockAuth } from "@/lib/supabase";

/**
 * POST /api/auth/register
 * Register new organization
 */
export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Validate required fields
    if (!data.email || !data.password || !data.organizationName) {
      return errorResponse("Email, password, and organization name are required", 422);
    }

    if (isMockMode) {
      // In mock mode, use mock auth
      const { data: signUpData } = await mockAuth.signUp(data.email, data.organizationName, data.country || "United States");
      const session = signUpData?.user;
      if (!session) {
        return errorResponse("Email already registered", 409);
      }
      return createdResponse({ session }, "Registration successful");
    }

    // TODO: Real registration with Supabase
    return errorResponse("Registration feature coming soon");
  } catch (error) {
    console.error("Error in POST /api/auth/register:", error);
    return errorResponse("Internal server error", 500);
  }
}
