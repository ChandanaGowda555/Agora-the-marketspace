import { NextRequest } from "next/server";
import { getAuthUser, requireAuth } from "@/app/api/helpers/auth";
import { successResponse, errorResponse, unauthorizedResponse, createdResponse } from "@/app/api/helpers/response";
import { fetchProjectsServer, saveProjectServer } from "@/lib/dashboard/project-server";
import type { ProjectFormData } from "@/types/database";

/**
 * GET /api/projects
 * List projects with filters
 */
export async function GET(request: NextRequest) {
  try {
    const user = await getAuthUser(request);
    if (!user) return unauthorizedResponse();

    const { searchParams } = new URL(request.url);
    const orgId = searchParams.get("orgId");
    const status = searchParams.get("status");
    const search = searchParams.get("search");

    const projects = await fetchProjectsServer({
      organizationId: orgId || undefined,
      status: status || undefined,
      search: search || undefined,
    });

    return successResponse({
      projects,
      count: projects.length,
    });
  } catch (error) {
    console.error("Error in GET /api/projects:", error);
    return errorResponse("Internal server error", 500);
  }
}

/**
 * POST /api/projects
 * Create new project
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth(request);
    const data = (await request.json()) as ProjectFormData;

    // Validate required fields
    if (!data.title || !data.title.trim()) {
      return errorResponse("Project title is required", 422);
    }

    if (!data.description && !data.short_summary) {
      return errorResponse("Project description is required", 422);
    }

    // Save project
    const project = await saveProjectServer(user.organizationId, data);

    if (!project) {
      return errorResponse("Failed to create project", 500);
    }

    return createdResponse(project, "Project created successfully");
  } catch (error) {
    console.error("Error in POST /api/projects:", error);
    return errorResponse("Internal server error", 500);
  }
}
