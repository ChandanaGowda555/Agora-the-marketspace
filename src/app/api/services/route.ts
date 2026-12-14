import { NextRequest } from "next/server";
import { getAuthUser, requireAuth, UnauthorizedError } from "@/app/api/helpers/auth";
import { successResponse, errorResponse, unauthorizedResponse, createdResponse } from "@/app/api/helpers/response";
import { fetchServicesServer, saveServiceServer } from "@/lib/dashboard/service-server";
import type { ServiceFormData } from "@/types/database";

/**
 * GET /api/services
 * List services with filters
 */
export async function GET(request: NextRequest) {
  try {
    const user = await getAuthUser(request);
    if (!user) return unauthorizedResponse();

    const { searchParams } = new URL(request.url);
    const orgId = searchParams.get("orgId");
    const search = searchParams.get("search");

    const services = await fetchServicesServer({
      organizationId: orgId || undefined,
      search: search || undefined,
    });

    return successResponse({
      services,
      count: services.length,
    });
  } catch (error) {
    console.error("Error in GET /api/services:", error);
    return errorResponse("Internal server error", 500);
  }
}

/**
 * POST /api/services
 * Create new service
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth(request);
    const data = (await request.json()) as ServiceFormData;

    // Validate required fields
    if (!data.service_title || !data.service_title.trim()) {
      return errorResponse("Service title is required", 422);
    }

    if (!data.short_description && !data.detailed_description) {
      return errorResponse("Service description is required", 422);
    }

    // Save service
    const service = await saveServiceServer(user.organizationId, data);

    if (!service) {
      return errorResponse("Failed to create service", 500);
    }

    return createdResponse(service, "Service created successfully");
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      return unauthorizedResponse();
    }
    console.error("Error in POST /api/services:", error);
    return errorResponse("Internal server error", 500);
  }
}
