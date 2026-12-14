"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ProgressBar } from "@/components/auth/progress-bar";
import { InterestGrid } from "@/components/auth/interest-grid";
import { OrganizationSelector } from "@/components/auth/organization-selector";
import { InputField } from "@/components/auth/input-field";
import { Button } from "@/components/ui/button";
import { AgoraLogo } from "@/components/ui/logo";
import { isMockMode, mockAuth } from "@/lib/supabase";
import { uploadFile } from "@/lib/supabase/storage";
import { apiFetch } from "@/lib/api-client";
import { cn } from "@/lib/utils";
import { Check, Compass, Info, Rocket, Briefcase, Share2, Upload } from "lucide-react";

interface StepZeroGoal {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const STEP_ZERO_GOALS: StepZeroGoal[] = [
  {
    id: "discover_services",
    title: "Find Services",
    description: "Find trusted organizations and specialized services.",
    icon: <Compass className="h-5 w-5 text-secondary" />,
  },
  {
    id: "showcase_capabilities",
    title: "List Services",
    description: "Present your services and become discoverable.",
    icon: <Rocket className="h-5 w-5 text-secondary" />,
  },
  {
    id: "post_opportunities",
    title: "Post Projects",
    description: "Share projects and business requirements.",
    icon: <Briefcase className="h-5 w-5 text-secondary" />,
  },
  {
    id: "explore_projects",
    title: "Browse Projects",
    description: "Find collaboration projects across the ecosystem.",
    icon: <Share2 className="h-5 w-5 text-secondary" />,
  },
];

const INDUSTRIES = [
  { value: "technology", label: "Technology & Software" },
  { value: "manufacturing", label: "Advanced Manufacturing" },
  { value: "consulting", label: "Business Consulting" },
  { value: "aerospace", label: "Aerospace & Defense" },
  { value: "electronics", label: "Hardware & Electronics" },
  { value: "logistics", label: "Logistics & Supply Chain" },
  { value: "finance", label: "Finance & Legal" },
  { value: "other", label: "Other Specialized Services" },
];

const TEAM_SIZES = [
  { value: "1-10", label: "1 - 10 employees" },
  { value: "11-50", label: "11 - 50 employees" },
  { value: "51-200", label: "51 - 200 employees" },
  { value: "201-500", label: "201 - 500 employees" },
  { value: "500+", label: "500+ employees" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isRecalibrate = searchParams?.get("recalibrate") === "true";
  const [currentStep, setCurrentStep] = useState(0); // 0 = Goals, 1 = Org details, 2 = Interests, 3 = Profile URLs
  const [orgName, setOrgName] = useState("");
  const [email, setEmail] = useState("");

  // Step 0 Goals
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  // Step 1 Org Details
  const [industry, setIndustry] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [country, setCountry] = useState("");
  const [description, setDescription] = useState("");

  // Step 2 Interests
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  // Step 3 Social Profile
  const [website, setWebsite] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [logoFileName, setLogoFileName] = useState("");
  const logoInputRef = useRef<HTMLInputElement>(null);
  const [logoUploading, setLogoUploading] = useState(false);

  const [establishedYear, setEstablishedYear] = useState("");
  const [visionStatement, setVisionStatement] = useState("");
  const [coreValues, setCoreValues] = useState("");
  const [achievements, setAchievements] = useState("");

  const [bannerUrl, setBannerUrl] = useState("");
  const [bannerFileName, setBannerFileName] = useState("");
  const bannerInputRef = useRef<HTMLInputElement>(null);
  const [bannerUploading, setBannerUploading] = useState(false);

  const handleBannerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 1024 * 1024) {
      alert("File is too large. Please select a banner image under 1MB.");
      return;
    }

    setBannerUploading(true);
    setBannerFileName(file.name);
    const path = `banners/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const { url, error } = await uploadFile("organization-logos", path, file);
    setBannerUploading(false);

    if (error) {
      alert("Upload failed: " + error);
      setBannerFileName("");
    } else if (url) {
      setBannerUrl(url);
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 1024 * 1024) {
      alert("File is too large. Please select an image under 1MB.");
      return;
    }

    setLogoUploading(true);
    setLogoFileName(file.name);
    const path = `logos/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const { url, error } = await uploadFile("organization-logos", path, file);
    setLogoUploading(false);

    if (error) {
      alert("Upload failed: " + error);
      setLogoFileName("");
    } else if (url) {
      setLogoUrl(url);
    }
  };

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    if (isMockMode) {
      const session = mockAuth.getSession();
      if (!session) {
        router.push("/login");
      } else {
        setOrgName(session.organizationName || "");
        setEmail(session.email || "");
        setCountry(session.country || "");
        setWebsite(session.website || "");
      }
    } else {
      // Supabase fetch session
      import("@/lib/supabase").then(({ supabase }) => {
        if (supabase) {
          supabase.auth.getSession().then(({ data: { session } }) => {
            if (!session) {
              router.push("/login");
            } else {
              setEmail(session.user?.email || "");
              supabase
                .from("organizations")
                .select("*")
                .eq("id", session.user.id)
                .maybeSingle()
                .then(({ data: profile }) => {
                  if (profile) {
                    if (profile.onboarded && !isRecalibrate) {
                      router.push("/dashboard");
                      return;
                    }
                    setOrgName(profile.name || "");
                    setCountry(profile.country || "");
                    setWebsite(profile.website || "");
                    if (profile.logo_url) {
                      setLogoUrl(profile.logo_url);
                      const name = profile.logo_url.split("/").pop()?.split("-").slice(1).join("-");
                      setLogoFileName(name || "logo_selected.png");
                    }
                    if (profile.banner_url) {
                      setBannerUrl(profile.banner_url);
                      const name = profile.banner_url.split("/").pop()?.split("-").slice(1).join("-");
                      setBannerFileName(name || "banner_selected.png");
                    }
                    if (profile.established_year) setEstablishedYear(String(profile.established_year));
                    if (profile.vision_statement) setVisionStatement(profile.vision_statement);
                    if (profile.core_values) setCoreValues(profile.core_values);
                    if (profile.achievements) setAchievements(profile.achievements);
                  }
                });
            }
          });
        }
      });
    }
  }, [router]);

  const handleGoalToggle = (goalId: string) => {
    if (selectedGoals.includes(goalId)) {
      setSelectedGoals(selectedGoals.filter((g) => g !== goalId));
    } else {
      setSelectedGoals([...selectedGoals, goalId]);
    }
  };

  const handleNext = async () => {
    setError(null);

    // Validation per step
    if (currentStep === 0) {
      if (selectedGoals.length === 0) {
        setError("Please select at least one goal to proceed.");
        return;
      }
      setCurrentStep(1);
      return;
    }

    if (currentStep === 1) {
      if (!orgName || !industry || !teamSize || !country || !description) {
        setError("Please complete all required fields.");
        return;
      }
      setCurrentStep(2);
      return;
    }

    if (currentStep === 2) {
      if (selectedInterests.length === 0) {
        setError("Please select at least one area of interest.");
        return;
      }
      setCurrentStep(3);
      return;
    }

    if (currentStep === 3) {
      setLoading(true);
      try {
        if (isMockMode) {
          // Update local storage mock auth data
          await mockAuth.updateProfile({
            organizationName: orgName,
            goals: selectedGoals,
            industry,
            teamSize,
            country,
            description,
            interests: selectedInterests,
            website,
            linkedin,
            portfolio,
            logoUrl: logoUrl || "/vercel.svg",
            onboarded: true,
            onboardingStep: 3,
          });
          
          // Save profile via API
          const profileRes = await fetch("/api/profile", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
              kyb_status: "pending",
              profile_completion: 100,
            }),
          });
          
          if (profileRes.ok) {
            router.push(isRecalibrate ? "/dashboard/settings" : "/dashboard");
          } else {
            setError("Failed to save profile");
          }
        } else {
          // Use API to update profile and organization
          const profileRes = await apiFetch("/api/profile", {
            method: "POST",
            body: JSON.stringify({
              kyb_status: "pending",
              profile_completion: 100,
            }),
          });

           const orgRes = await apiFetch("/api/organizations", {
            method: "PUT",
            body: JSON.stringify({
              name: orgName,
              industry,
              team_size: teamSize,
              country,
              description,
              website,
              linkedin,
              portfolio,
              logo_url: logoUrl || null,
              banner_url: bannerUrl || null,
              established_year: establishedYear ? Number(establishedYear) : null,
              vision_statement: visionStatement || null,
              core_values: coreValues || null,
              achievements: achievements || null,
              onboarded: true,
              onboarding_step: 4,
            }),
          });

          const profileData = await profileRes.json();
          const orgData = await orgRes.json();

          if (profileData.success && orgData.success) {
            router.push(isRecalibrate ? "/dashboard/settings" : "/dashboard");
          } else {
            setError(profileData.error || orgData.error || "Failed to complete onboarding");
          }
        }
      } catch (err: any) {
        setError(err?.message || "Failed to complete onboarding.");
      } finally {
        setLoading(false);
      }
    }
  };

  const handlePrev = () => {
    setError(null);
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-ivory bg-grid-pattern py-12 px-6 flex flex-col items-center justify-center font-sans">
      <div className="w-full max-w-[620px] flex flex-col gap-8">
        {/* Onboarding Header */}
        <div className="flex items-center justify-between border-b border-primary/5 pb-4">
          <div className="flex items-center gap-3">
            <AgoraLogo layout="horizontal" size="nav" />
            <span className="h-4 w-px bg-primary/20" />
            <span className="text-[10px] font-bold tracking-wider text-dark/40 uppercase">
              Onboarding Setup
            </span>
          </div>
          <span className="text-xs text-dark/50 italic font-medium">
            No KYB required at this stage
          </span>
        </div>

        {/* Step Indicator */}
        <ProgressBar currentStep={currentStep} totalSteps={4} />

        {/* Step Cards with Animating Presence */}
        <div className="bg-ivory/50 border border-primary/10 rounded-2xl p-8 backdrop-blur-md shadow-xl shadow-primary/5 min-h-[440px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col gap-6"
            >
              {error && (
                <div className="p-3 rounded-xl bg-secondary/10 border border-secondary/20 text-xs text-secondary font-medium">
                  {error}
                </div>
              )}

              {/* STEP 0: What would you like to accomplish? */}
              {currentStep === 0 && (
                <div className="flex flex-col gap-5">
                  <div>
                    <h3 className="font-serif text-2xl text-dark tracking-tight leading-tight">
                      What would you like to accomplish?
                    </h3>
                    <p className="text-xs text-dark/55 mt-1 font-light">
                      Select one or many. We do not lock you into a single restrictive marketplace identity.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {STEP_ZERO_GOALS.map((goal) => {
                      const isSelected = selectedGoals.includes(goal.id);
                      return (
                        <motion.div
                          key={goal.id}
                          whileHover={{ scale: 1.02, y: -1 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleGoalToggle(goal.id)}
                          className={cn(
                            "p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col gap-3 text-left relative",
                            isSelected
                              ? "bg-primary/5 border-primary shadow-md shadow-primary/5"
                              : "bg-ivory/70 border-primary/10 hover:border-primary/20 hover:shadow-md"
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <div className="p-2 bg-ivory border border-primary/5 rounded-xl shadow-sm">
                              {goal.icon}
                            </div>
                            <div
                              className={cn(
                                "h-5 w-5 rounded-full flex items-center justify-center border transition-all duration-200",
                                isSelected
                                  ? "bg-primary border-primary text-ivory"
                                  : "border-primary/20 bg-ivory/50"
                              )}
                            >
                              {isSelected && <Check size={12} strokeWidth={3} />}
                            </div>
                          </div>

                          <div>
                            <h4 className="text-sm font-bold text-dark">{goal.title}</h4>
                            <p className="text-xs text-dark/60 mt-1 leading-normal font-light">
                              {goal.description}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 1: Tell us about your organization */}
              {currentStep === 1 && (
                <div className="flex flex-col gap-5">
                  <div>
                    <h3 className="font-serif text-2xl text-dark tracking-tight leading-tight">
                      Tell us about your organization
                    </h3>
                    <p className="text-xs text-dark/55 mt-1 font-light">
                      Help other organizations discover you by sharing core operational metadata.
                    </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <InputField
                      label="Organization Name"
                      id="orgName"
                      placeholder="Acme Corporation"
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      required
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <OrganizationSelector
                        label="Industry"
                        options={INDUSTRIES}
                        value={industry}
                        onChange={setIndustry}
                        placeholder="Select Industry"
                        required
                      />
                      <OrganizationSelector
                        label="Team Size"
                        options={TEAM_SIZES}
                        value={teamSize}
                        onChange={setTeamSize}
                        placeholder="Select Team Size"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <InputField
                        label="Country"
                        id="country"
                        placeholder="e.g. United States"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        required
                      />
                      <InputField
                        label="Established Year"
                        id="establishedYear"
                        type="number"
                        placeholder="e.g. 2018"
                        value={establishedYear}
                        onChange={(e) => setEstablishedYear(e.target.value)}
                      />
                    </div>

                    <div className="flex flex-col gap-1.5 w-full">
                      <label className="text-[11px] font-semibold text-dark/70 uppercase tracking-wider">
                        Short Description
                        <span className="text-secondary ml-0.5">*</span>
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Briefly state your core business offering, services, and goals..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full bg-ivory/60 border border-primary/10 rounded-xl px-4 py-2.5 text-sm font-sans text-dark transition-all duration-200 outline-none placeholder:text-dark/35 hover:border-primary/20 focus:bg-ivory/90 focus:border-primary focus:ring-2 focus:ring-primary/5"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Select areas of interest */}
              {currentStep === 2 && (
                <div className="flex flex-col gap-5">
                  <div>
                    <h3 className="font-serif text-2xl text-dark tracking-tight leading-tight">
                      Select areas of interest
                    </h3>
                    <p className="text-xs text-dark/55 mt-1 font-light">
                      Choose industries and services that align with what your organization provides or needs.
                    </p>
                  </div>

                  <InterestGrid
                    selectedInterests={selectedInterests}
                    onChange={setSelectedInterests}
                  />
                </div>
              )}

              {/* STEP 3: Build your ecosystem profile */}
              {currentStep === 3 && (
                <div className="flex flex-col gap-5">
                  <div>
                    <h3 className="font-serif text-2xl text-dark tracking-tight leading-tight">
                      Build your ecosystem profile
                    </h3>
                    <p className="text-xs text-dark/55 mt-1 font-light">
                      Provide connections with external sources to showcase your B2B credibility (all fields optional).
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      label="Website URL"
                      id="website"
                      placeholder="https://yourcompany.com"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                    <InputField
                      label="LinkedIn Page"
                      id="linkedin"
                      placeholder="https://linkedin.com/company/..."
                      value={linkedin}
                      onChange={(e) => setLinkedin(e.target.value)}
                    />
                  </div>

                  <InputField
                    label="Portfolio / Case Studies URL"
                    id="portfolio"
                    placeholder="https://portfolio.com/..."
                    value={portfolio}
                    onChange={(e) => setPortfolio(e.target.value)}
                  />

                  {/* Company Logo Upload */}
                  <div className="flex flex-col gap-1.5 w-full">
                    <label className="text-[11px] font-semibold text-dark/70 uppercase tracking-wider">
                      Company Logo
                    </label>
                    <div className="border border-dashed border-primary/20 rounded-xl p-5 flex items-center justify-between bg-ivory/20">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 bg-primary/5 rounded-lg border border-primary/10 flex items-center justify-center text-dark/40">
                          {logoUrl ? (
                            <img src={logoUrl} alt="Logo preview" className="h-8 w-8 object-contain" />
                          ) : (
                            <Upload size={16} />
                          )}
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-dark">
                            {logoUploading ? "Uploading..." : logoUrl ? logoFileName || "logo_selected.png" : "Upload your organization logo"}
                          </div>
                          <div className="text-[10px] text-dark/40 font-light">
                            SVG, PNG, or JPG (max 1MB)
                          </div>
                        </div>
                      </div>

                      <input 
                        type="file" 
                        ref={logoInputRef} 
                        accept="image/*" 
                        className="hidden" 
                        onChange={handleLogoUpload} 
                      />

                      <button
                        type="button"
                        disabled={logoUploading}
                        onClick={() => logoInputRef.current?.click()}
                        className="text-xs font-semibold text-secondary hover:text-secondary-light border border-secondary/20 hover:border-secondary/40 px-3 py-1.5 rounded-lg transition-all disabled:opacity-55"
                      >
                        {logoUrl ? "Replace" : "Select File"}
                      </button>
                    </div>
                  </div>

                  {/* Company Banner Upload */}
                  <div className="flex flex-col gap-1.5 w-full">
                    <label className="text-[11px] font-semibold text-dark/70 uppercase tracking-wider">
                      Company Custom Banner
                    </label>
                    <div className="border border-dashed border-primary/20 rounded-xl p-5 flex items-center justify-between bg-ivory/20">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-20 bg-primary/5 rounded-lg border border-primary/10 flex items-center justify-center text-dark/40 overflow-hidden">
                          {bannerUrl ? (
                            <img src={bannerUrl} alt="Banner preview" className="h-full w-full object-cover" />
                          ) : (
                            <Upload size={16} />
                          )}
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-dark">
                            {bannerUploading ? "Uploading..." : bannerUrl ? bannerFileName || "banner_selected.png" : "Upload your organization banner"}
                          </div>
                          <div className="text-[10px] text-dark/40 font-light">
                            Horizontal image, JPEG or PNG (max 1MB)
                          </div>
                        </div>
                      </div>

                      <input 
                        type="file" 
                        ref={bannerInputRef} 
                        accept="image/*" 
                        className="hidden" 
                        onChange={handleBannerUpload} 
                      />

                      <button
                        type="button"
                        disabled={bannerUploading}
                        onClick={() => bannerInputRef.current?.click()}
                        className="text-xs font-semibold text-secondary hover:text-secondary-light border border-secondary/20 hover:border-secondary/40 px-3 py-1.5 rounded-lg transition-all disabled:opacity-55"
                      >
                        {bannerUrl ? "Replace" : "Select File"}
                      </button>
                    </div>
                  </div>

                  {/* Narrative details */}
                  <div className="flex flex-col gap-3 pt-2">
                    <div className="flex flex-col gap-1.5 w-full">
                      <label className="text-[11px] font-semibold text-dark/70 uppercase tracking-wider">
                        Vision & Mission Statement
                      </label>
                      <textarea
                        rows={2}
                        placeholder="e.g. Empowering decentralized trust nodes to facilitate seamless B2B transactions globally."
                        value={visionStatement}
                        onChange={(e) => setVisionStatement(e.target.value)}
                        className="w-full bg-ivory/60 border border-primary/10 rounded-xl px-4 py-2 text-xs font-sans text-dark transition-all outline-none placeholder:text-dark/35 hover:border-primary/20 focus:bg-ivory/90 focus:border-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5 w-full">
                      <label className="text-[11px] font-semibold text-dark/70 uppercase tracking-wider">
                        Core Values (comma separated or bullets)
                      </label>
                      <textarea
                        rows={2}
                        placeholder="e.g. Security first, absolute transparency, decentralized consensus, customer success."
                        value={coreValues}
                        onChange={(e) => setCoreValues(e.target.value)}
                        className="w-full bg-ivory/60 border border-primary/10 rounded-xl px-4 py-2 text-xs font-sans text-dark transition-all outline-none placeholder:text-dark/35 hover:border-primary/20 focus:bg-ivory/90 focus:border-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5 w-full">
                      <label className="text-[11px] font-semibold text-dark/70 uppercase tracking-wider">
                        Key Milestones & Achievements
                      </label>
                      <textarea
                        rows={2}
                        placeholder="e.g. Over $5M in B2B transaction volume facilitated. ISO 27001 Certified."
                        value={achievements}
                        onChange={(e) => setAchievements(e.target.value)}
                        className="w-full bg-ivory/60 border border-primary/10 rounded-xl px-4 py-2 text-xs font-sans text-dark transition-all outline-none placeholder:text-dark/35 hover:border-primary/20 focus:bg-ivory/90 focus:border-primary"
                      />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Action buttons */}
          <div className="flex items-center justify-between border-t border-primary/5 pt-6 mt-8">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentStep === 0 || loading}
              className={cn(
                "px-5 py-2.5 text-sm font-semibold tracking-wide uppercase text-dark/40 hover:text-dark/70 transition-colors cursor-pointer",
                currentStep === 0 && "opacity-0 pointer-events-none"
              )}
            >
              Back
            </button>

            <Button
              onClick={handleNext}
              variant={currentStep === 3 ? "secondary" : "primary"}
              size="md"
              disabled={loading}
            >
              {loading
                ? "Completing Setup..."
                : currentStep === 3
                ? "Build Profile"
                : "Next Step"}
            </Button>
          </div>
        </div>

        {/* Small security warning footer info */}
        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-accent/5 border border-primary/5">
          <Info size={16} className="text-accent-light flex-shrink-0 mt-0.5" />
          <p className="text-[10.5px] text-dark/60 leading-normal">
            Agora verifies organizations as trust-nodes in the network. KYB validation can be optionally completed later in your Organization Settings tab. All items configured above will appear instantly on your private ecosystem preview.
          </p>
        </div>
      </div>
    </div>
  );
}
