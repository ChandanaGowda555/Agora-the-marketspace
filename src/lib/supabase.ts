import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Explicit demo flag. Mock/demo mode must be opted-in.
// const demoMode = (process.env.NEXT_PUBLIC_DEMO_MODE ?? "").toLowerCase() === "true";
// Force disable mock mode for now
const demoMode = false;

const missingKeys = !supabaseUrl || !supabaseAnonKey;

// In production, fail loudly if Supabase keys are missing and demo mode is not enabled.
if (process.env.NODE_ENV === "production" && missingKeys && !demoMode) {
  // eslint-disable-next-line no-console
  console.error("Supabase configuration missing in production. NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY is not set.");
  throw new Error("Supabase configuration missing in production. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY, or enable NEXT_PUBLIC_DEMO_MODE for demo builds.");
}

// Mock mode only when explicitly enabled via NEXT_PUBLIC_DEMO_MODE
export const isMockMode = demoMode;

// Real Supabase Client (null when in demo mode or when keys are missing)
export const supabase = !isMockMode && !missingKeys ? createClient(supabaseUrl!, supabaseAnonKey!) : null;

// Helpful flag for runtime checks
export const supabaseAvailable = Boolean(supabase);

// Dev logging (non-sensitive)
if (process.env.NODE_ENV !== "production") {
  // eslint-disable-next-line no-console
  console.debug("[agora] Env: NEXT_PUBLIC_SUPABASE_URL=" + (supabaseUrl ? "(set)" : "(missing)"));
  // eslint-disable-next-line no-console
  console.debug("[agora] Env: NEXT_PUBLIC_SUPABASE_ANON_KEY=" + (supabaseAnonKey ? "(set)" : "(missing)"));
  // eslint-disable-next-line no-console
  console.debug("[agora] NEXT_PUBLIC_DEMO_MODE=" + (demoMode ? "true" : "false"));
  // eslint-disable-next-line no-console
  console.debug("[agora] isMockMode=" + (isMockMode ? "true" : "false") + ", supabaseAvailable=" + (supabaseAvailable ? "true" : "false"));
}

// Mock database structures for client side persistence when keys are missing
export interface MockUser {
  id: string;
  email: string;
  organizationName: string;
  country: string;
  website?: string;
  onboarded?: boolean;
  onboardingStep?: number;
  goals?: string[];
  industry?: string;
  teamSize?: string;
  description?: string;
  interests?: string[];
  linkedin?: string;
  portfolio?: string;
  logoUrl?: string;
  bannerUrl?: string;
  establishedYear?: number;
  visionStatement?: string;
  coreValues?: string;
  achievements?: string;
}

// Simple client-side mock auth state management
class MockAuthService {
  private getStorage(): Storage | null {
    if (typeof window !== "undefined") {
      return window.localStorage;
    }
    return null;
  }

  private getUsers(): Record<string, MockUser> {
    const storage = this.getStorage();
    if (!storage) return {};
    const users = storage.getItem("agora_mock_users");
    return users ? JSON.parse(users) : {};
  }

  private saveUsers(users: Record<string, MockUser>) {
    const storage = this.getStorage();
    if (storage) {
      storage.setItem("agora_mock_users", JSON.stringify(users));
    }
  }

  public getSession(): MockUser | null {
    const storage = this.getStorage();
    if (!storage) return null;
    const session = storage.getItem("agora_mock_session");
    if (!session) return null;
    const userId = session;
    const users = this.getUsers();
    return users[userId] || null;
  }

  public setSession(userId: string | null) {
    const storage = this.getStorage();
    if (storage) {
      if (userId) {
        storage.setItem("agora_mock_session", userId);
      } else {
        storage.removeItem("agora_mock_session");
      }
    }
  }

  async signUp(
    email: string,
    orgName: string,
    country: string,
    website?: string
  ): Promise<{ data: { user: MockUser | null }; error: any }> {
    const users = this.getUsers();
    if (Object.values(users).some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { data: { user: null }, error: { message: "An account with this email already exists." } };
    }

    const newUser: MockUser = {
      id: Math.random().toString(36).substring(2, 11),
      email,
      organizationName: orgName,
      country,
      website,
      onboarded: false,
      onboardingStep: 0,
      goals: [],
      interests: [],
    };

    users[newUser.id] = newUser;
    this.saveUsers(users);
    this.setSession(newUser.id);

    return { data: { user: newUser }, error: null };
  }

  async signIn(email: string): Promise<{ data: { user: MockUser | null }; error: any }> {
    const users = this.getUsers();
    const user = Object.values(users).find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      // For convenience, auto-create a user if we sign in in mock mode and they don't exist
      // This is helpful for testing/demoing easily
      return this.signUp(email, "Acme Corp", "United States", "https://acme.corp");
    }

    this.setSession(user.id);
    return { data: { user }, error: null };
  }

  async signOut(): Promise<{ error: any }> {
    this.setSession(null);
    return { error: null };
  }

  async updateProfile(updates: Partial<MockUser>): Promise<{ data: MockUser | null; error: any }> {
    const current = this.getSession();
    if (!current) return { data: null, error: { message: "No active session." } };

    const users = this.getUsers();
    const updatedUser = { ...current, ...updates };
    users[current.id] = updatedUser;
    this.saveUsers(users);
    
    // Update active session memory
    this.setSession(current.id);

    return { data: updatedUser, error: null };
  }
}

export const mockAuth = new MockAuthService();
