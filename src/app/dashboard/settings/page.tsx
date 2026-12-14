"use client";

import React from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProfileCompletion } from "@/components/dashboard/profile-completion";
import { useOrganization } from "@/hooks/use-organization";
import { InputField } from "@/components/auth/input-field";
import { ShieldCheck, Building2, Globe, ArrowRight, Shield } from "lucide-react";
import KYBWizard from "@/components/dashboard/kyb-wizard";
import { fetchKybForOrg } from "@/lib/dashboard/kyb";
import { useState, useEffect } from "react";

export default function SettingsPage() {
  const { organization, profile } = useOrganization();

  return (
    <div className="flex flex-col gap-8 max-w-3xl">
      <div>
        <h1 className="font-serif text-2xl lg:text-3xl text-dark tracking-tight">Profile Settings</h1>
        <p className="text-sm text-dark/55 font-light mt-1">
          Manage your organization profile and verification status.
        </p>
      </div>

      {profile && (
        <Card glow={false} className="p-6">
          <ProfileCompletion
            percentage={profile.profile_completion ?? 0}
            kybStatus={profile.kyb_status ?? "pending"}
          />
        </Card>
      )}

      <Card glow={false} className="p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/10">
            <Building2 className="h-4 w-4 text-primary" />
          </div>
          <h2 className="text-sm font-bold text-dark">Organization Profile</h2>
        </div>

        {/* Logo and Banner Preview */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6 pb-6 border-b border-primary/5">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-semibold text-dark/50 uppercase tracking-wider">Logo</span>
            <div className="h-16 w-16 bg-primary/5 rounded-xl border border-primary/10 overflow-hidden flex items-center justify-center p-1.5">
              {organization?.logo_url ? (
                <img src={organization.logo_url} alt="Logo" className="h-full w-full object-contain" />
              ) : (
                <Building2 className="h-6 w-6 text-dark/35" />
              )}
            </div>
          </div>
          <div className="flex-1 flex flex-col gap-1">
            <span className="text-[10px] font-semibold text-dark/50 uppercase tracking-wider">Banner Backdrop</span>
            <div className="h-16 w-full max-w-md bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl border border-primary/10 overflow-hidden relative">
              {organization?.banner_url && (
                <img src={organization.banner_url} alt="Banner" className="w-full h-full object-cover" />
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField label="Organization Name" id="name" value={organization?.name ?? ""} disabled />
          <InputField label="Country" id="country" value={organization?.country ?? ""} disabled />
          <InputField label="Industry" id="industry" value={organization?.industry ?? ""} disabled />
          <InputField label="Team Size" id="team_size" value={organization?.team_size ?? ""} disabled />
          <InputField label="Established Year" id="established_year" value={organization?.established_year ? String(organization.established_year) : "—"} disabled />
          <InputField label="Website" id="website" value={organization?.website ?? "—"} disabled />
          
          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <span className="text-[11px] font-semibold text-dark/70 uppercase tracking-wider">Vision & Mission</span>
            <div className="bg-ivory/30 border border-primary/5 rounded-xl p-3 text-xs text-dark/75 italic">
              {organization?.vision_statement ? `“${organization.vision_statement}”` : "No vision statement set."}
            </div>
          </div>

          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <span className="text-[11px] font-semibold text-dark/70 uppercase tracking-wider">Core Values</span>
            <div className="bg-ivory/30 border border-primary/5 rounded-xl p-3 text-xs text-dark/75 whitespace-pre-wrap">
              {organization?.core_values ?? "No core values detailed."}
            </div>
          </div>

          <div className="sm:col-span-2 flex flex-col gap-1.5">
            <span className="text-[11px] font-semibold text-dark/70 uppercase tracking-wider">Key Milestones & Achievements</span>
            <div className="bg-ivory/30 border border-primary/5 rounded-xl p-3 text-xs text-dark/75 whitespace-pre-wrap">
              {organization?.achievements ?? "No milestones listed."}
            </div>
          </div>
        </div>

        <Link href="/onboarding?recalibrate=true" className="mt-5 inline-block">
          <Button variant="outline" size="sm">
            Recalibrate Profile
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </Card>

      <Card glow={false} className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-xl bg-secondary/5 border border-secondary/10">
            <ShieldCheck className="h-4 w-4 text-secondary" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-dark">Business Verification</h2>
            <p className="text-xs text-dark/50 font-light mt-0.5">
              Verify your business to increase trust and visibility on Agora. This is a simple profile action.
            </p>
          </div>
        </div>

        <BusinessVerificationPanel />
      </Card>
    </div>
  );
}

function BusinessVerificationPanel() {
  const { orgId, profile, refresh } = useOrganization();
  const [submission, setSubmission] = useState<any>(null);
  const [showWizard, setShowWizard] = useState(false);

  useEffect(() => {
    if (!orgId) return;
    fetchKybForOrg(orgId).then((s) => setSubmission(s));
  }, [orgId]);

  const status = profile?.kyb_status ?? submission?.status ?? "pending";

  const onComplete = async () => {
    // Refresh org data and submission
    await refresh();
    if (orgId) {
      const s = await fetchKybForOrg(orgId);
      setSubmission(s);
    }
    setShowWizard(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold">Status: {status === "verified" ? "Verified" : status === "in_review" ? "Pending Review" : status === "rejected" ? "Rejected" : "Not Submitted"}</p>
          {status === "rejected" && submission?.review_notes && (
            <p className="text-xs text-red-600 mt-1">Reason: {submission.review_notes}</p>
          )}
          {status === "in_review" && (
            <p className="text-xs text-dark/50 mt-1">Your submission is under review. Estimated time: 1–2 business days.</p>
          )}
        </div>
        <div>
          {status === "verified" ? (
            <Button variant="primary" size="sm" disabled>
              <Shield className="h-4 w-4 mr-2" />
              Verified
            </Button>
          ) : status === "in_review" ? (
            <Button variant="secondary" size="sm" disabled>
              Under Review
            </Button>
          ) : (
            <Button variant="primary" size="sm" onClick={() => setShowWizard(true)}>
              Verify Business
            </Button>
          )}
        </div>
      </div>

      {showWizard && orgId && (
        <div className="mt-4">
          <KYBWizard organizationId={orgId} onComplete={onComplete} />
        </div>
      )}
    </div>
  );
}
