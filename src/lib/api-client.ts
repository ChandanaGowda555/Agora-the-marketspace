import { supabase } from "@/lib/supabase";

export async function apiFetch(input: RequestInfo, init: RequestInit = {}) {
  const headers = new Headers(init.headers ?? {});

  headers.set("Content-Type", "application/json");

  if (typeof window !== "undefined" && supabase) {
    const { data } = await supabase.auth.getSession();
    const accessToken = data?.session?.access_token ?? "";
    if (accessToken) {
      headers.set("Authorization", `Bearer ${accessToken}`);
      headers.set("x-access-token", accessToken);
    }
  }

  const response = await fetch(input, {
    credentials: "include",
    ...init,
    headers,
  });

  return response;
}
