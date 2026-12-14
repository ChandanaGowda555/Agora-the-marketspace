import { NextRequest } from "next/server";
import { getAuthUser, requireAuth } from "@/app/api/helpers/auth";
import { successResponse, errorResponse, unauthorizedResponse, notFoundResponse } from "@/app/api/helpers/response";
import { fetchProjectByIdServer, saveProjectServer, deleteProjectServer } from "@/lib/dashboard/project-server";
import type { ProjectFormData } from "@/types/database";

/**
 * GET /api/projects/[id]
 * Get single project
 */
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getAuthUser(request);
    if (!user) return unauthorizedResponse();

    const { id } = await params;
    const project = await fetchProjectByIdServer(id);

    if (!project) return notFoundResponse("Project");

    return successResponse(project);
  } catch (error) {
    console.error("Error in GET /api/projects/[id]:", error);
    return errorResponse("Internal server error", 500);
  }
}

/**
 * PUT /api/projects/[id]
 * Update project
 */
export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireAuth(request);
    const { id } = await params;
    const data = (await request.json()) as ProjectFormData;

    // Check if user owns this project
    const project = await fetchProjectByIdServer(id);
    if (!project) return notFoundResponse("Project");

    const projectOrgId = project.organization_id ?? project.org_id;
    if (projectOrgId !== user.organizationId) {
      return errorResponse("You don't have permission to update this project", 403);
    }

    // Update project
    const updated = await saveProjectServer(user.organizationId, data, id);
    if (!updated) return errorResponse("Failed to update project");

    return successResponse(updated, "Project updated successfully");
  } catch (error) {
    console.error("Error in PUT /api/projects/[id]:", error);
    return errorResponse("Internal server error", 500);
  }
}

/**
 * DELETE /api/projects/[id]
 * Delete project
 */
export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireAuth(request);
    const { id } = await params;

    // Check if user owns this project
    const project = await fetchProjectByIdServer(id);
    if (!project) return notFoundResponse("Project");

    const projectOrgId = project.organization_id ?? project.org_id;
    if (projectOrgId !== user.organizationId) {
      return errorResponse("You don't have permission to delete this project", 403);
    }

    // Delete project
    const deleted = await deleteProjectServer(user.organizationId, id);
    if (!deleted) return errorResponse("Failed to delete project");

    return successResponse({ id }, "Project deleted successfully");
  } catch (error) {
    console.error("Error in DELETE /api/projects/[id]:", error);
    return errorResponse("Internal server error", 500);
  }
}
