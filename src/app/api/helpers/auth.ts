import { NextRequest } from "next/server";
import { isMockMode, mockAuth, supabase } from "@/lib/supabase";

export interface AuthUser {
  organizationId: string;
  userId?: string;
  organizationName?: string;
}

function getAccessToken(request: NextRequest): string | null {
  const authorization = request.headers.get("authorization");
  if (authorization?.startsWith("Bearer ")) {
    return authorization.slice(7);
  }

  const altHeader = request.headers.get("x-access-token") || request.headers.get("x-supabase-access-token");
  if (altHeader) {
    return altHeader;
  }

  const accessToken = request.cookies.get("sb-access-token")?.value;
  if (accessToken) {
    return accessToken;
  }

  const cookieHeader = request.headers.get("cookie") ?? "";
  const cookieMatch = cookieHeader.match(/sb-access-token=([^;]+)/);
  if (cookieMatch) {
    return decodeURIComponent(cookieMatch[1]);
  }

  return null;
}

/**
 * Get authenticated user from request
 */
async function resolveOrganizationId(authUserId: string): Promise<string | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("user_organizations")
    .select("organization_id")
    .eq("auth_user_id", authUserId)
    .maybeSingle();

  if (error) {
    console.error("Auth organization mapping lookup failed:", { authUserId, error });
    return null;
  }

  return data?.organization_id ? String(data.organization_id) : null;
}

export async function getAuthUser(request: NextRequest): Promise<AuthUser | null> {
  try {
    if (isMockMode) {
      const session = mockAuth.getSession();
      if (!session) return null;
      return {
        organizationId: session.id,
        userId: session.id,
        organizationName: session.organizationName,
      };
    }

    if (!supabase) return null;

    const accessToken = getAccessToken(request);
    if (!accessToken) {
      console.error("Auth missing access token. headers:", {
        authorization: request.headers.get("authorization"),
        xAccessToken: request.headers.get("x-access-token"),
        xSupabaseAccessToken: request.headers.get("x-supabase-access-token"),
        cookie: request.headers.get("cookie"),
      });
      return null;
    }

    // Auth token is present; do not log token details in production.
    const { data, error } = await supabase.auth.getUser(accessToken);
    if (error || !data.user) {
      console.error("Supabase auth verification failed:", {
        accessToken: accessToken?.slice(0, 10) + "...",
        error,
        user: data?.user,
      });
      return null;
    }

    const organizationId = (await resolveOrganizationId(data.user.id)) ?? data.user.id;

    return {
      organizationId,
      userId: data.user.id,
      organizationName: (data.user.user_metadata as any)?.organizationName,
    };
  } catch (error) {
    console.error("Auth error:", error);
    return null;
  }
}

/**
 * Require authentication - throw error if not authenticated
 */
export class UnauthorizedError extends Error {
  constructor(message = "Unauthorized") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

export async function requireAuth(request: NextRequest): Promise<AuthUser> {
  const user = await getAuthUser(request);
  if (!user) throw new UnauthorizedError();
  return user;
}
