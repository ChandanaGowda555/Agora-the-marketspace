"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { AuthCard } from "@/components/auth/auth-card";
import { InputField } from "@/components/auth/input-field";
import { Button } from "@/components/ui/button";
import { AgoraLogo } from "@/components/ui/logo";
import { ShieldCheck, AlertCircle, ArrowLeft, KeyRound, UserCheck } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [step, setStep] = useState(1); // Step 1: Username & Password, Step 2: Gatekeeper passcode
  
  // Step 1 states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // Step 2 states
  const [passcode, setPasscode] = useState("");
  
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const getAdminList = (): string[] => {
    const raw = process.env.NEXT_PUBLIC_ADMIN_USERS ?? "admin@agora.com,www.marketplace.in@gmail.com";
    return raw.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  };

  const handleStepOneLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const emailClean = email.trim().toLowerCase();
    const adminEmails = getAdminList();

    // 1. Validate if email is whitelisted as admin
    if (!adminEmails.includes(emailClean)) {
      setTimeout(() => {
        setError("This email is not registered as an authorized administrator.");
        setLoading(false);
      }, 500);
      return;
    }

    // 2. Perform session signing in Supabase using the entered password
    try {
      const { isMockMode, mockAuth } = await import("@/lib/supabase");
      if (isMockMode) {
        // In mock mode, check against the mock password configured in env
        const mockPass = process.env.NEXT_PUBLIC_ADMIN_USER_PASSWORD || "AdminAccount@2026";
        if (password !== mockPass) {
          setError("Invalid admin passcode (Mock Mode).");
          setLoading(false);
          return;
        }
        await mockAuth.signIn(emailClean);
      } else {
        const { supabase } = await import("@/lib/supabase");
        if (supabase) {
          // Attempt standard Supabase signing using the entered standard account password
          const { error: sbError } = await supabase.auth.signInWithPassword({
            email: emailClean,
            password,
          });

          if (sbError) {
            setError("Invalid email or password.");
            setLoading(false);
            return;
          }
        }
      }
    } catch (err: any) {
      console.error("Auth error", err);
      setError(err?.message || "An unexpected validation error occurred.");
      setLoading(false);
      return;
    }

    // 3. Move to passcode validation step
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 600);
  };

  const handleStepTwoLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const configuredPasscode = process.env.NEXT_PUBLIC_ADMIN_DASHBOARD_PASSWORD || "Admin@2004";

    setTimeout(() => {
      if (passcode === configuredPasscode) {
        sessionStorage.setItem("admin_session_auth", "true");
        router.push("/dashboard/admin");
      } else {
        setError("Invalid gatekeeper passcode. Access denied.");
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center p-6 bg-ivory bg-dot-pattern font-sans text-dark">
      
      {/* Top Left Logo Nav */}
      <div className="absolute top-6 left-6 flex items-center gap-3">
        <Link href="/">
          <AgoraLogo layout="horizontal" size="md" />
        </Link>
        <span className="px-2 py-0.5 text-[9px] font-semibold tracking-wider text-primary border border-primary/20 rounded bg-primary/5 uppercase">
          Ecosystem Admin
        </span>
      </div>

      {/* Top Right Back Link */}
      <div className="absolute top-6 right-6">
        <Link href="/login" className="flex items-center gap-1.5 text-xs font-semibold text-dark/50 hover:text-primary transition-all">
          <ArrowLeft className="h-3.5 w-3.5" />
          Standard Login
        </Link>
      </div>

      <div className="w-full max-w-[420px] flex flex-col gap-6 py-8">
        
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step-one"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-6 w-full"
            >
              {/* Header Block */}
              <div className="flex flex-col gap-2 text-center items-center">
                <div className="p-3.5 rounded-2xl bg-primary/5 border border-primary/10 text-primary mb-2">
                  <UserCheck className="h-6 w-6" />
                </div>
                <h2 className="font-serif text-2xl text-dark tracking-tight">Admin Login</h2>
                <p className="text-xs text-dark/55 font-light max-w-xs">
                  Enter your whitelisted administrator email and account password to proceed.
                </p>
              </div>

              {/* Login Card */}
              <AuthCard>
                {error && (
                  <div className="flex items-center gap-2 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <form onSubmit={handleStepOneLogin} className="flex flex-col gap-4">
                  <InputField
                    label="Admin Email Address"
                    id="email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />

                  <InputField
                    label="Account Password"
                    id="password"
                    type="password"
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  <Button type="submit" variant="primary" size="md" disabled={loading} className="w-full mt-2">
                    {loading ? "Verifying Credentials..." : "Continue to Gatekeeper"}
                  </Button>
                </form>
              </AuthCard>
            </motion.div>
          ) : (
            <motion.div
              key="step-two"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-6 w-full"
            >
              {/* Header Block */}
              <div className="flex flex-col gap-2 text-center items-center">
                <div className="p-3.5 rounded-2xl bg-primary/5 border border-primary/10 text-primary mb-2">
                  <KeyRound className="h-6 w-6" />
                </div>
                <h2 className="font-serif text-2xl text-dark tracking-tight">Gatekeeper Verification</h2>
                <p className="text-xs text-dark/55 font-light max-w-xs">
                  Provide the second-layer security passcode to unlock the ecosystem validation tables.
                </p>
              </div>

              {/* Passcode Card */}
              <AuthCard>
                {error && (
                  <div className="flex items-center gap-2 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <form onSubmit={handleStepTwoLogin} className="flex flex-col gap-4">
                  <div className="text-xs text-dark/50 bg-primary/5 p-3 rounded-lg border border-primary/10 mb-1">
                    Logged in as: <strong className="text-primary">{email}</strong>
                  </div>

                  <InputField
                    label="Gatekeeper Passcode"
                    id="passcode"
                    type="password"
                    placeholder="••••••••••••"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    required
                  />

                  <div className="flex gap-3 mt-2">
                    <Button type="button" variant="secondary" className="flex-1" onClick={() => setStep(1)}>
                      Back
                    </Button>
                    <Button type="submit" variant="primary" className="flex-2" disabled={loading}>
                      {loading ? "Unlocking..." : "Unlock Dashboard"}
                    </Button>
                  </div>
                </form>
              </AuthCard>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Small security warning footer info */}
        <div className="text-[10px] text-dark/40 font-light text-center leading-normal max-w-xs mx-auto">
          All connection attempts, administrative approvals, and validation revisions are logged securely.
        </div>
      </div>
    </div>
  );
}
