"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Building2,
  MapPin,
  Users,
  Globe,
  Link2,
  MessageSquare,
  Shield,
  Award,
  Star,
  Image as ImageIcon,
  Briefcase,
  FolderOpen,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CapabilityCard } from "./capability-card";
import { OpportunityCard } from "./opportunity-card";
import { TrustScoreCard } from "./trust-score-card";
import { ProfileCompletionCard } from "./profile-completion-card";
import { PortfolioSection } from "./portfolio-section";
import { BookmarkButton } from "./bookmark-button";
import type {
  Organization,
  OrganizationProfile,
  OrganizationCapability,
  Opportunity,
  ServiceShowcase,
  ServiceCertification,
  ServiceTestimonial,
  ServiceMedia,
} from "@/types/database";
import { cn } from "@/lib/utils";

type ProfileTab =
  | "overview"
  | "services"
  | "showcases"
  | "certifications"
  | "testimonials"
  | "media"
  | "projects";

const TABS: { id: ProfileTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "services", label: "Services" },
  { id: "showcases", label: "Project Showcases" },
  { id: "certifications", label: "Certifications" },
  { id: "testimonials", label: "Testimonials" },
  { id: "media", label: "Media Gallery" },
  { id: "projects", label: "Open Projects" },
];

export interface OrganizationProfileData {
  organization: Organization;
  profile: OrganizationProfile | null;
  services: OrganizationCapability[];
  projects: Opportunity[];
  showcases: ServiceShowcase[];
  certifications: ServiceCertification[];
  testimonials: ServiceTestimonial[];
  media: ServiceMedia[];
  trustScore: number;
  profileCompletion: number;
}

interface OrganizationProfileViewProps {
  data: OrganizationProfileData;
  currentOrgId?: string;
}

export function OrganizationProfileView({ data, currentOrgId }: OrganizationProfileViewProps) {
  const [tab, setTab] = useState<ProfileTab>("overview");
  const { organization, profile, services, projects, showcases, certifications, testimonials, media, trustScore, profileCompletion } = data;
  const isOwn = currentOrgId === organization.id;

  const [localServices, setLocalServices] = useState(services);
  const [localProjects, setLocalProjects] = useState(projects);

  React.useEffect(() => setLocalServices(services), [services]);
  React.useEffect(() => setLocalProjects(projects), [projects]);

  return (
    <div className="flex flex-col gap-6">
      <Card glow={false} className="p-0 border border-primary/10 overflow-hidden relative bg-white">
        {/* Banner Section */}
        <div className="w-full h-40 sm:h-48 md:h-56 bg-gradient-to-r from-primary/15 via-primary/5 to-secondary/15 relative overflow-hidden">
          {organization.banner_url ? (
            <img src={organization.banner_url} alt="Banner" className="w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-60" />
          )}
        </div>

        {/* Header Info Section */}
        <div className="px-6 lg:px-8 pb-6 lg:pb-8 flex flex-col lg:flex-row lg:items-start justify-between gap-6 relative">
          <div className="flex flex-col sm:flex-row items-start gap-4">
            {/* Logo Container Overlaying the Banner */}
            <div className="relative -mt-14 h-24 w-24 sm:h-28 sm:w-28 rounded-2xl bg-white border border-primary/10 shadow-md overflow-hidden flex items-center justify-center flex-shrink-0 z-10 p-2">
              {organization.logo_url ? (
                <img src={organization.logo_url} alt="Logo" className="h-full w-full object-contain" />
              ) : (
                <Building2 className="h-10 w-10 text-primary/70" />
              )}
            </div>

            <div className="pt-2 sm:pt-0">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="font-serif text-2xl lg:text-3xl text-dark tracking-tight">{organization.name}</h1>
                {organization.kyb_status === "verified" && (
                  <div className="flex items-center gap-1 text-emerald-600 text-[10px] font-bold uppercase tracking-wider bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    <Shield className="h-3 w-3" />
                    <span>Verified</span>
                  </div>
                )}
              </div>
              
              {organization.industry && (
                <Badge variant="default" className="mt-2 capitalize">
                  {organization.industry.replace(/_/g, " ")}
                </Badge>
              )}
              
              {organization.description && (
                <p className="text-sm text-dark/55 font-light mt-3 max-w-2xl leading-relaxed">
                  {organization.description}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-dark/50">
                {organization.established_year && (
                  <span className="font-semibold text-primary/75">
                    Est. {organization.established_year}
                  </span>
                )}
                {organization.country && (
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-primary/50" />
                    {organization.country}
                  </span>
                )}
                {organization.team_size && (
                  <span className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-primary/50" />
                    {organization.team_size} employees
                  </span>
                )}
                {organization.website && (
                  <a href={organization.website} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-primary hover:text-primary-light">
                    <Globe className="h-3.5 w-3.5" />
                    Website
                  </a>
                )}
                {(organization.linkedin ?? organization.linkedin_url) && (
                  <a href={organization.linkedin ?? organization.linkedin_url ?? "#"} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-primary hover:text-primary-light">
                    <Link2 className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 lg:w-56 flex-shrink-0 lg:mt-4">
            {!isOwn && currentOrgId && (
              <div className="flex gap-2 w-full">
                <BookmarkButton orgId={currentOrgId} targetId={organization.id} type="organization" size="md" />
                <Link
                  href={`/dashboard/messages?to=${organization.id}`}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-primary/15 text-xs font-semibold text-primary hover:bg-primary/5 transition-colors"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Message
                </Link>
              </div>
            )}
            <TrustScoreCard score={trustScore} />
            <ProfileCompletionCard
              percentage={profileCompletion}
              kybStatus={profile?.kyb_status}
              label="Organization Profile"
            />
          </div>
        </div>
      </Card>

      <div className="flex gap-1 p-1 bg-primary/5 rounded-xl border border-primary/10 overflow-x-auto">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer",
              tab === t.id ? "bg-ivory text-primary shadow-sm border border-primary/10" : "text-dark/50 hover:text-primary"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Narrative Info (Left side, takes 2 columns) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Vision / Mission statement */}
            {(organization.vision_statement || organization.core_values) && (
              <Card glow={false} className="p-6">
                {organization.vision_statement && (
                  <div className="mb-6">
                    <h2 className="text-xs uppercase tracking-wider font-semibold text-primary/75 mb-2">Vision & Mission</h2>
                    <p className="text-sm font-light leading-relaxed text-dark/80 italic">&ldquo;{organization.vision_statement}&rdquo;</p>
                  </div>
                )}
                {organization.core_values && (
                  <div>
                    <h2 className="text-xs uppercase tracking-wider font-semibold text-primary/75 mb-2">Core Values</h2>
                    <p className="text-xs font-light leading-relaxed text-dark/75 whitespace-pre-wrap">{organization.core_values}</p>
                  </div>
                )}
              </Card>
            )}

            {/* Achievements */}
            {organization.achievements && (
              <Card glow={false} className="p-6">
                <h2 className="text-xs uppercase tracking-wider font-semibold text-primary/75 mb-3">Key Milestones & Achievements</h2>
                <p className="text-xs font-light leading-relaxed text-dark/75 whitespace-pre-wrap">{organization.achievements}</p>
              </Card>
            )}

            {/* If no vision, values, or achievements exist yet */}
            {!organization.vision_statement && !organization.core_values && !organization.achievements && (
              <Card glow={false} className="p-8 text-center text-dark/40 flex flex-col items-center justify-center min-h-[160px]">
                <Building2 className="h-6 w-6 text-dark/20 mb-2" />
                <p className="text-xs font-light">Vision, values, and milestones not yet detailed by the organization.</p>
              </Card>
            )}
          </div>

          {/* At a Glance / Stats (Right side, takes 1 column) */}
          <Card glow={false} className="p-6 h-fit">
            <h2 className="text-xs uppercase tracking-wider font-semibold text-primary/75 mb-4">Operational Summary</h2>
            <dl className="flex flex-col gap-4 text-xs">
              <div className="flex justify-between border-b border-primary/5 pb-2">
                <dt className="text-dark/50 font-light">Services listed</dt>
                <dd className="font-bold text-dark">{services.length}</dd>
              </div>
              <div className="flex justify-between border-b border-primary/5 pb-2">
                <dt className="text-dark/50 font-light">Open projects</dt>
                <dd className="font-bold text-dark">{projects.length}</dd>
              </div>
              <div className="flex justify-between border-b border-primary/5 pb-2">
                <dt className="text-dark/50 font-light">Showcases</dt>
                <dd className="font-bold text-dark">{showcases.length}</dd>
              </div>
              <div className="flex justify-between pb-2">
                <dt className="text-dark/50 font-light">Certifications</dt>
                <dd className="font-bold text-dark">{certifications.length}</dd>
              </div>
            </dl>
          </Card>
        </div>
      )}

      {tab === "services" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {localServices.length === 0 ? (
            <EmptyState icon={Briefcase} message="No services listed yet." />
          ) : (
            localServices.map((s) => (
              <CapabilityCard
                key={s.id}
                capability={s}
                currentOrgId={currentOrgId}
                onDelete={(id) => setLocalServices((prev) => prev.filter((x) => x.id !== id))}
              />
            ))
          )}
        </div>
      )}

      {tab === "showcases" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {showcases.length === 0 ? (
            <EmptyState icon={FolderOpen} message="No project showcases published yet." />
          ) : (
            showcases.map((sc, idx) => (
              <Card key={sc.id ?? idx} glow={false} className="p-5">
                <h3 className="text-sm font-bold text-dark">{sc.project_title}</h3>
                {sc.industry && <Badge variant="default" className="mt-2">{sc.industry}</Badge>}
                {sc.project_description && <p className="text-xs text-dark/55 mt-3 font-light line-clamp-3">{sc.project_description}</p>}
                <div className="flex flex-wrap gap-2 mt-3 text-[10px] text-dark/45">
                  {sc.project_duration && <span>Duration: {sc.project_duration}</span>}
                  {sc.project_budget_range && <span>Budget: {sc.project_budget_range}</span>}
                </div>
                {sc.results && <p className="text-[11px] text-primary mt-3 font-medium">{sc.results}</p>}
              </Card>
            ))
          )}
        </div>
      )}

      {tab === "certifications" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications.length === 0 ? (
            <EmptyState icon={Award} message="No certifications listed yet." />
          ) : (
            certifications.map((cert, idx) => (
              <Card key={cert.id ?? idx} glow={false} className="p-5">
                <h3 className="text-sm font-bold text-dark">{cert.certification_name}</h3>
                {cert.issuing_organization && <p className="text-xs text-dark/50 mt-1">{cert.issuing_organization}</p>}
                {cert.certificate_number && <p className="text-[10px] text-dark/40 mt-2">#{cert.certificate_number}</p>}
                {cert.certificate_url && (
                  <a href={cert.certificate_url} target="_blank" rel="noreferrer" className="text-[11px] text-primary mt-3 inline-block">
                    View certificate →
                  </a>
                )}
              </Card>
            ))
          )}
        </div>
      )}

      {tab === "testimonials" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testimonials.length === 0 ? (
            <EmptyState icon={Star} message="No testimonials yet." />
          ) : (
            testimonials.map((t, idx) => (
              <Card key={t.id ?? idx} glow={false} className="p-5">
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: t.rating ?? 5 }).map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-xs text-dark/60 font-light italic leading-relaxed">&ldquo;{t.testimonial}&rdquo;</p>
                <p className="text-[11px] font-semibold text-dark mt-3">{t.client_name}</p>
                {(t.designation || t.organization_name) && (
                  <p className="text-[10px] text-dark/45">{[t.designation, t.organization_name].filter(Boolean).join(" · ")}</p>
                )}
              </Card>
            ))
          )}
        </div>
      )}

      {tab === "media" && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {media.length === 0 ? (
            <div className="col-span-full"><EmptyState icon={ImageIcon} message="No media uploaded yet." /></div>
          ) : (
            media.map((m, idx) => (
              <a
                key={m.id ?? idx}
                href={m.file_url ?? "#"}
                target="_blank"
                rel="noreferrer"
                className="aspect-square rounded-xl border border-primary/10 bg-ivory/40 overflow-hidden hover:border-primary/25 transition-colors group"
              >
                {m.file_url && (m.media_type?.startsWith("image") || m.file_url.match(/\.(jpg|jpeg|png|webp|gif)/i)) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.file_url} alt={m.title ?? "Media"} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                    <ImageIcon className="h-6 w-6 text-primary/40 group-hover:text-primary transition-colors" />
                    <p className="text-[10px] text-dark/50 mt-2 line-clamp-2">{m.title ?? m.media_type ?? "File"}</p>
                  </div>
                )}
              </a>
            ))
          )}
        </div>
      )}

      {tab === "projects" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {localProjects.length === 0 ? (
            <EmptyState icon={FolderOpen} message="No open projects." />
          ) : (
            localProjects.map((p) => (
              <OpportunityCard
                key={p.id}
                opportunity={p}
                currentOrgId={currentOrgId}
                onDelete={(id) => setLocalProjects((prev) => prev.filter((x) => x.id !== id))}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}

function EmptyState({ icon: Icon, message }: { icon: React.ElementType; message: string }) {
  return (
    <div className="col-span-full text-center py-16 rounded-xl border border-dashed border-primary/15">
      <Icon className="h-8 w-8 text-dark/20 mx-auto mb-3" />
      <p className="text-xs text-dark/45">{message}</p>
    </div>
  );
}
