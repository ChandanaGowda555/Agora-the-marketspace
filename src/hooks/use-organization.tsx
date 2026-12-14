"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { isMockMode, mockAuth, supabaseAvailable } from "@/lib/supabase";
import {
  fetchCurrentOrganization,
  fetchOrganizationProfile,
  fetchOrganizationById,
} from "@/lib/dashboard/queries";
import type { Organization, OrganizationProfile } from "@/types/database";

interface OrganizationContextValue {
  organization: Organization | null;
  profile: OrganizationProfile | null;
  orgId: string | null;
  loading: boolean;
  refresh: () => Promise<void>;
}

const OrganizationContext = createContext<OrganizationContextValue>({
  organization: null,
  profile: null,
  orgId: null,
  loading: true,
  refresh: async () => {},
});

export function OrganizationProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [profile, setProfile] = useState<OrganizationProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      // 1) Ensure a valid session exists
      let sessionUserId: string | null = null;
      let sessionEmail: string | null = null;
      if (isMockMode) {
        const session = mockAuth.getSession();
        if (!session) {
          router.push("/login");
          return;
        }
        sessionUserId = session.id;
        sessionEmail = session.email ?? null;
      } else {
        const { supabase } = await import("@/lib/supabase");
        if (!supabase) {
          // Supabase unavailable (config missing). Redirect to onboarding with developer-visible error.
          console.error("Supabase client not available while resolving organization. Ensure configuration is set.");
          router.push("/onboarding");
          return;
        }

        const { data: { session } } = await supabase.auth.getSession();
        if (!session || !session.user?.id) {
          router.push("/login");
          return;
        }
        sessionUserId = session.user.id;
        sessionEmail = session.user.email ?? null;
      }

      // 2) Ensure an organization exists for the authenticated user. If missing, create a minimal record.
      // Early mapping check: if a user_organizations mapping exists for this auth user,
      // prefer that mapping to route the user to the dashboard instead of onboarding.
      let org: any = null;
      if (!isMockMode && supabaseAvailable && sessionUserId) {
        try {
          const { supabase } = await import("@/lib/supabase");
          if (supabase) {
            const { data: mapping, error: mappingError } = await supabase
              .from("user_organizations")
              .select("organization_id")
              .eq("auth_user_id", sessionUserId)
              .maybeSingle();

            if (mappingError) {
              // eslint-disable-next-line no-console
              console.debug("early mapping lookup error", mappingError);
            }

            if (mapping && mapping.organization_id) {
              const mappedOrg = await fetchOrganizationById(String(mapping.organization_id));
              if (mappedOrg) {
                // Found mapping and org — use it and skip onboarding
                org = mappedOrg;
                const prof = await fetchOrganizationProfile(org.id);
                setOrganization(org);
                setProfile(prof);
                setLoading(false);
                return;
              }
            }
          } else {
            // eslint-disable-next-line no-console
            console.debug("early mapping check skipped: supabase client is null");
          }
        } catch (e) {
          // eslint-disable-next-line no-console
          console.debug("Error during early mapping check", e);
        }
      }

      // Fall back to the mapping-aware fetch used elsewhere
      org = await fetchCurrentOrganization();
      // If fetchCurrentOrganization didn't find an org, attempt a direct mapping lookup
      // on `user_organizations` to decide whether to route to dashboard or onboarding.
      if (!org && supabaseAvailable && !isMockMode) {
        try {
          const { supabase } = await import("@/lib/supabase");
          if (supabase) {
            const { data: mapping, error: mappingError } = await supabase
              .from("user_organizations")
              .select("organization_id")
              .eq("auth_user_id", sessionUserId)
              .maybeSingle();

            if (mappingError) {
              // eslint-disable-next-line no-console
              console.debug("user_organizations lookup error", mappingError);
            }

            if (mapping && mapping.organization_id) {
              // Found a mapping — fetch the org row by id and use it (route to dashboard later)
              const mappedOrg = await fetchOrganizationById(String(mapping.organization_id));
              if (mappedOrg) {
                org = mappedOrg;
              }
            }
          }
        } catch (e) {
          // eslint-disable-next-line no-console
          console.debug("Error checking user_organizations mapping", e);
        }
      }
      // Debug: log what fetchCurrentOrganization returned and session id
      // eslint-disable-next-line no-console
      console.debug("refresh: sessionUserId, fetched org", { sessionUserId, org });
      if (!org) {
        if (isMockMode) {
          // In demo mode, go to onboarding so developer/test user can finish profile
          router.push("/onboarding");
          return;
        }

        if (supabaseAvailable) {
          try {
            const { supabase } = await import("@/lib/supabase");
            if (!supabase) {
              console.error("Supabase client unexpectedly null while creating organization");
              router.push("/onboarding");
              return;
            }

            // Organizations.name is NOT NULL in schema. Provide a safe fallback name using the session email.
            const fallbackName = sessionEmail ? `Org - ${sessionEmail.split("@")[0]}` : `Org - ${sessionUserId}`;

            const insertPayload = {
              id: sessionUserId,
              name: fallbackName,
              country: null,
              website: null,
              onboarded: false,
              onboarding_step: 0,
            } as Record<string, unknown>;

            const { data: created, error: insertError } = await supabase.from("organizations").insert(insertPayload).maybeSingle();
            if (insertError) {
              // Handle duplicate key (race condition where org was created concurrently)
              const isDup =
                String(insertError?.code || "").includes("23505") ||
                String(insertError?.message || "").toLowerCase().includes("duplicate key");

              if (isDup) {
                // A duplicate key usually means the organization row already exists
                // but the mapping in `user_organizations` may be missing. Try to
                // directly fetch the org by the expected ID (sessionUserId) and
                // fall back to the older re-check that relies on the mapping.
                try {
                  const orgById = await fetchOrganizationById(sessionUserId);
                  // eslint-disable-next-line no-console
                  console.debug("duplicate insert: fetched orgById", { orgById });
                  if (orgById) {
                    org = orgById;
                  } else {
                    // As a last resort, try the mapping-based lookup used elsewhere
                    const maybeOrg = await fetchCurrentOrganization();
                    // eslint-disable-next-line no-console
                    console.debug("duplicate insert: fetchCurrentOrganization fallback", { maybeOrg });
                    if (maybeOrg) {
                      org = maybeOrg;
                    } else {
                      console.error("Duplicate key on insert but organization still not found after re-check.");
                      router.push("/onboarding");
                      return;
                    }
                  }
                } catch (e) {
                  console.error("Error re-fetching organization after duplicate-key insert", e);
                  router.push("/onboarding");
                  return;
                }
              } else {
                try {
                  console.error("Failed to create organization for user", JSON.stringify(insertError));
                } catch (e) {
                  console.error("Failed to create organization for user", insertError);
                }
                router.push("/onboarding");
                return;
              }
            } else {
              org = created as any;
            }
          } catch (err) {
            console.error("Error creating organization", err);
            router.push("/onboarding");
            return;
          }
        } else {
          // Supabase not available: route to onboarding so user can continue in UI
          router.push("/onboarding");
          return;
        }
      }

      if (!org) {
        console.error("Organization not found after creation/check; aborting refresh.");
        setLoading(false);
        return;
      }

      // Ensure there is a user_organizations mapping for this user -> organization
      if (!isMockMode && supabaseAvailable) {
        try {
          const { supabase } = await import("@/lib/supabase");
          if (supabase) {
            const { data: mapping } = await supabase
              .from("user_organizations")
              .select("id, auth_user_id, organization_id")
              .eq("auth_user_id", sessionUserId)
              .maybeSingle();

            if (!mapping) {
              // Try to insert mapping; ignore failure (RLS) but log it
              const { error: mapError } = await supabase
                .from("user_organizations")
                .insert({ auth_user_id: sessionUserId, organization_id: org.id });
              if (mapError) {
                console.debug("Could not create user_organizations mapping:", mapError.message || mapError);
              }
            }
          }
        } catch (e) {
          console.debug("Error ensuring user_organizations mapping", e);
        }
      }

      const prof = await fetchOrganizationProfile(org.id);
      setOrganization(org);
      setProfile(prof);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <OrganizationContext.Provider
      value={{
        organization,
        profile,
        orgId: organization?.id ?? null,
        loading,
        refresh,
      }}
    >
      {children}
    </OrganizationContext.Provider>
  );
}

export function useOrganization() {
  return useContext(OrganizationContext);
}
