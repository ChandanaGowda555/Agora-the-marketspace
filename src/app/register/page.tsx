"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AuthLayout } from "@/components/auth/auth-layout";
import { AuthCard } from "@/components/auth/auth-card";
import { InputField } from "@/components/auth/input-field";
import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import { isMockMode, mockAuth } from "@/lib/supabase";

export default function RegisterPage() {
  const router = useRouter();
  const [orgName, setOrgName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [country, setCountry] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!orgName || !email || !password || !confirmPassword || !country) {
      setError("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      setLoading(false);
      return;
    }

    try {
      if (isMockMode) {
        // Mock Auth registration
        const { data, error: mockError } = await mockAuth.signUp(
          email,
          orgName,
          country,
          website || undefined
        );

        if (mockError) {
          setError(mockError.message);
        } else {
          // Success
          router.push("/onboarding");
        }
      } else {
        // Real Supabase Auth registration
        const { supabase } = await import("@/lib/supabase");
        if (supabase) {
          const { data, error: sbError } = await supabase.auth.signUp({
            email,
            password,
          });

          if (sbError) {
            setError(sbError.message);
          } else if (data.user) {
            // Write database profile in public.organizations
            const { error: dbError } = await supabase
              .from("organizations")
              .insert({
                id: data.user.id,
                name: orgName,
                country: country,
                website: website || null,
                onboarded: false,
                onboarding_step: 0,
              });

            if (dbError) {
              setError(dbError.message);
            } else {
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

  return (
    <AuthLayout>
      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-bold text-secondary uppercase tracking-widest">
          Ecosystem Registry
        </span>
        <h2 className="font-serif text-3xl text-dark tracking-tight">
          Join the Agora Ecosystem
        </h2>
        <p className="text-sm text-dark/60 font-light">
          One Market. Many Services. Endless Possibilities.
        </p>
      </div>

      <AuthCard>
        {error && (
          <div className="p-3 rounded-xl bg-secondary/10 border border-secondary/20 text-xs text-secondary font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <InputField
            label="Organization Name"
            id="orgName"
            type="text"
            placeholder="e.g. Apex Robotics"
            value={orgName}
            onChange={(e) => setOrgName(e.target.value)}
            disabled={loading}
            required
          />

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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <PasswordField
              label="Password"
              id="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              required
            />
            <PasswordField
              label="Confirm Password"
              id="confirmPassword"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="Country"
              id="country"
              type="text"
              placeholder="e.g. United States"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              disabled={loading}
              required
            />
            <InputField
              label="Website (Optional)"
              id="website"
              type="url"
              placeholder="https://company.com"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              disabled={loading}
            />
          </div>

          <Button type="submit" variant="primary" size="md" className="w-full mt-2" disabled={loading}>
            {loading ? "Registering..." : "Create Account"}
          </Button>
        </form>

        <div className="border-t border-primary/10 pt-5">
          <span className="text-[10px] font-bold text-dark/70 uppercase tracking-wider block mb-3">
            By joining Agora, you can:
          </span>
          <ul className="flex flex-col gap-2.5">
            {[
              "Find specialized service providers",
              "List your organization's services",
              "Post and browse projects",
              "Build long-term partnerships",
              "Participate in a growing business ecosystem",
            ].map((benefit, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-dark/70 leading-normal">
                <span className="text-secondary font-bold mt-0.5">•</span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </AuthCard>

      <div className="text-center text-xs text-dark/60 mt-2">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-primary hover:text-primary-light font-semibold transition-colors underline decoration-primary/20 underline-offset-4"
        >
          Log In
        </Link>
      </div>
    </AuthLayout>
  );
}
