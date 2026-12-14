import { NextRequest } from "next/server";
import { getAuthUser, requireAuth, UnauthorizedError } from "@/app/api/helpers/auth";
import { successResponse, errorResponse, unauthorizedResponse, notFoundResponse } from "@/app/api/helpers/response";
import { fetchServiceByIdServer, saveServiceServer, deleteServiceServer } from "@/lib/dashboard/service-server";
import type { ServiceFormData } from "@/types/database";

/**
 * GET /api/services/[id]
 * Get single service
 */
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getAuthUser(request);
    if (!user) return unauthorizedResponse();

    const { id } = await params;
    const service = await fetchServiceByIdServer(id);

    if (!service) return notFoundResponse("Service");

    return successResponse(service);
  } catch (error) {
    console.error("Error in GET /api/services/[id]:", error);
    return errorResponse("Internal server error", 500);
  }
}

/**
 * PUT /api/services/[id]
 * Update service
 */
export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireAuth(request);
    const { id } = await params;
    const data = (await request.json()) as ServiceFormData;

    // Check if user owns this service
    const service = await fetchServiceByIdServer(id);
    if (!service) return notFoundResponse("Service");

    const serviceOrgId = service.organization_id ?? service.org_id;
    if (serviceOrgId !== user.organizationId) {
      return errorResponse("You don't have permission to update this service", 403);
    }

    // Update service
    const updated = await saveServiceServer(user.organizationId, data, id);
    if (!updated) return errorResponse("Failed to update service");

    return successResponse(updated, "Service updated successfully");
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      return unauthorizedResponse();
    }
    console.error("Error in PUT /api/services/[id]:", error);
    return errorResponse("Internal server error", 500);
  }
}

/**
 * DELETE /api/services/[id]
 * Delete service
 */
export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireAuth(request);
    const { id } = await params;

    // Check if user owns this service
    const service = await fetchServiceByIdServer(id);
    if (!service) return notFoundResponse("Service");

    const serviceOrgId = service.organization_id ?? service.org_id;
    if (serviceOrgId !== user.organizationId) {
      return errorResponse("You don't have permission to delete this service", 403);
    }

    // Delete service
    const deleted = await deleteServiceServer(user.organizationId, id);
    if (!deleted) return errorResponse("Failed to delete service");

    return successResponse({ id }, "Service deleted successfully");
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      return unauthorizedResponse();
    }
    console.error("Error in DELETE /api/services/[id]:", error);
    return errorResponse("Internal server error", 500);
  }
}
