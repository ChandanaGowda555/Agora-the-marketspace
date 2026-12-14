"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { AuthLayout } from "@/components/auth/auth-layout";
import { AuthCard } from "@/components/auth/auth-card";
import { InputField } from "@/components/auth/input-field";
import { PasswordField } from "@/components/auth/password-field";
import { SocialLoginButton } from "@/components/auth/social-login-button";
import { Button } from "@/components/ui/button";
import { isMockMode, mockAuth } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!email || !password) {
      setError("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    try {
      if (isMockMode) {
        // Mock Authentication Simulation
        const { data, error: mockError } = await mockAuth.signIn(email);
        if (mockError) {
          setError(mockError.message);
        } else {
          // Success
          const user = data.user;
          if (user?.onboarded) {
            router.push("/dashboard");
          } else {
            router.push("/onboarding");
          }
        }
      } else {
        // Supabase Auth Integration
        const { supabase } = await import("@/lib/supabase");
        if (supabase) {
          const { data, error: sbError } = await supabase.auth.signInWithPassword({
            email,
            password,
          });

          if (sbError) {
            setError(sbError.message);
          } else {
            // Check if profile exists and onboarding is complete
            const { data: profile } = await supabase
              .from("organizations")
              .select("onboarded, onboarding_step")
              .eq("id", data.user?.id)
              .maybeSingle();

            if (profile && profile.onboarded) {
              router.push("/dashboard");
            } else {
              // If profile is missing or not onboarded, continue to onboarding flow
              router.push("/onboarding");
            }
          }
        }
      }
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider: "google" | "linkedin") => {
    setError(null);
    setLoading(true);
    // Simulate social login in Mock Mode
    setTimeout(() => {
      if (isMockMode) {
        mockAuth.signUp(`partner-${provider}@agora.com`, `${provider.toUpperCase()} Integration Inc`, "United States");
        router.push("/onboarding");
      } else {
        // Supabase OAuth
        import("@/lib/supabase").then(({ supabase }) => {
          if (supabase) {
            supabase.auth.signInWithOAuth({
              provider,
              options: { redirectTo: `${window.location.origin}/onboarding` }
            });
          }
        });
      }
      setLoading(false);
    }, 800);
  };

  return (
    <AuthLayout>
      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-bold text-secondary uppercase tracking-widest">
          Gateway Access
        </span>
        <h2 className="font-serif text-3xl text-dark tracking-tight">
          Welcome Back
        </h2>
        <p className="text-sm text-dark/60 font-light">
          Continue building, discovering, and connecting.
        </p>
      </div>

      <AuthCard>
        {error && (
          <div className="p-3 rounded-xl bg-secondary/10 border border-secondary/20 text-xs text-secondary font-medium">
            {error}
          </div>
        )}

        {isMockMode && (
          <div className="px-3.5 py-2.5 rounded-xl bg-primary/5 border border-primary/10 text-[11px] text-primary font-medium flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            <span>Developer Sandbox: Auto-creating profile if new email is used.</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <InputField
            label="Business Email"
            id="email"
            type="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            required
          />

          <div>
            <PasswordField
              label="Password"
              id="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              required
            />
            <div className="flex items-center justify-between mt-2.5">
              <label className="flex items-center gap-2 text-xs text-dark/60 font-medium cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={loading}
                  className="rounded border-primary/20 text-primary focus:ring-primary h-3.5 w-3.5 accent-primary"
                />
                Remember Me
              </label>
              <Link
                href="/login?forgot=true"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Password recovery instructions will be sent to " + (email || "your email") + ".");
                }}
                className="text-xs text-secondary hover:text-secondary-light font-semibold transition-colors"
              >
                Forgot Password?
              </Link>
            </div>
          </div>

          <Button type="submit" variant="primary" size="md" className="w-full mt-2" disabled={loading}>
            {loading ? "Verifying..." : "Continue"}
          </Button>
        </form>

        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-primary/10"></div>
          <span className="flex-shrink mx-4 text-[10px] text-dark/30 uppercase tracking-widest font-bold">
            or continue with
          </span>
          <div className="flex-grow border-t border-primary/10"></div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <SocialLoginButton provider="google" onClick={() => handleSocialLogin("google")} disabled={loading}>
            Google
          </SocialLoginButton>
          <SocialLoginButton provider="linkedin" onClick={() => handleSocialLogin("linkedin")} disabled={loading}>
            LinkedIn
          </SocialLoginButton>
        </div>
      </AuthCard>

      <div className="text-center text-xs text-dark/60 mt-2">
        Don't have an account?{" "}
        <Link
          href="/register"
          className="text-primary hover:text-primary-light font-semibold transition-colors underline decoration-primary/20 underline-offset-4"
        >
          Create an Account
        </Link>
      </div>
    </AuthLayout>
  );
}
