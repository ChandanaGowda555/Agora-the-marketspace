"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchAllSubmissions, updateKybSubmissionStatus } from "@/lib/dashboard/kyb";
import { isMockMode, mockAuth, supabase } from "@/lib/supabase";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/auth/input-field";
import {
  ShieldCheck,
  ShieldAlert,
  Building2,
  Globe,
  FileText,
  Search,
  ExternalLink,
  RefreshCw,
  X,
  Eye,
  CheckCircle2,
  XCircle,
  MapPin,
  Calendar,
  Layers,
  Award
} from "lucide-react";

function getAdminList(): string[] {
  const raw = process.env.NEXT_PUBLIC_ADMIN_USERS ?? "";
  return raw.split(",").map((s) => s.trim()).filter(Boolean);
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedSubmission, setSelectedSubmission] = useState<any | null>(null);
  
  // Rejection Notes Dialog State
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectionNotes, setRejectionNotes] = useState("");
  const [showRejectDialog, setShowRejectDialog] = useState(false);

  useEffect(() => {
    // 1. Password layer session verification
    const isPasscodeAuthed = sessionStorage.getItem("admin_session_auth") === "true";
    if (!isPasscodeAuthed) {
      router.replace("/admin/login");
      return;
    }

    async function init() {
      if (isMockMode) {
        const s = mockAuth.getSession();
        setIsAdmin(!!s && getAdminList().includes(s.email));
      } else if (supabase) {
        const { data: { session } } = await supabase.auth.getSession();
        const userEmail = session?.user?.email ?? "";
        setIsAdmin(getAdminList().includes(userEmail));
      }

      const list = await fetchAllSubmissions();
      setSubmissions(list);
      setLoading(false);
    }
    init();
  }, [router]);

  const refreshData = async () => {
    setLoading(true);
    const list = await fetchAllSubmissions();
    setSubmissions(list);
    if (selectedSubmission) {
      const updated = list.find((s) => s.id === selectedSubmission.id);
      setSelectedSubmission(updated || null);
    }
    setLoading(false);
  };

  const handleApprove = async (id: string) => {
    if (!confirm("Approve this organization's KYB submission? This will mark them as Verified.")) return;
    setLoading(true);
    await updateKybSubmissionStatus(id, "verified", "admin");
    await refreshData();
  };

  const submitRejection = async () => {
    if (!rejectingId) return;
    setLoading(true);
    await updateKybSubmissionStatus(rejectingId, "rejected", "admin", rejectionNotes);
    setRejectionNotes("");
    setRejectingId(null);
    setShowRejectDialog(false);
    await refreshData();
  };

  const startRejection = (id: string) => {
    setRejectingId(id);
    setShowRejectDialog(true);
  };

  // Filter Submissions
  const filteredSubmissions = submissions.filter((s) => {
    const matchesSearch = s.legal_business_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.gst_number?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.company_registration_number?.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (statusFilter === "all") return matchesSearch;
    if (statusFilter === "pending") return matchesSearch && s.status === "in_review";
    return matchesSearch && s.status === statusFilter;
  });

  // Score stats
  const totalCount = submissions.length;
  const pendingCount = submissions.filter((s) => s.status === "in_review" || s.status === "pending").length;
  const verifiedCount = submissions.filter((s) => s.status === "verified").length;
  const rejectedCount = submissions.filter((s) => s.status === "rejected").length;

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
        <ShieldAlert className="h-10 w-10 text-red-500 mb-2" />
        <h3 className="font-serif text-lg text-dark">Access Denied</h3>
        <p className="text-xs text-dark/50 mt-1 max-w-sm">
          This portal is restricted to system administrators. Please log in with authorized credentials.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 relative">
      
      {/* Title block */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl lg:text-3xl text-dark tracking-tight">Ecosystem Verification</h1>
          <p className="text-sm text-dark/55 font-light mt-1">
            Review registration requests, inspect trade credentials, and manage trust scoring verification.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={refreshData} disabled={loading} className="gap-1.5">
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card glow={false} className="p-4 bg-white border-primary/10">
          <div className="text-[10px] font-semibold text-dark/45 uppercase tracking-wider">Total Submissions</div>
          <div className="text-2xl font-bold mt-1 text-dark">{totalCount}</div>
        </Card>
        <Card glow={false} className="p-4 bg-amber-50/50 border-amber-200/50">
          <div className="text-[10px] font-semibold text-amber-700/70 uppercase tracking-wider">Pending Review</div>
          <div className="text-2xl font-bold mt-1 text-amber-800">{pendingCount}</div>
        </Card>
        <Card glow={false} className="p-4 bg-emerald-50/50 border-emerald-200/50">
          <div className="text-[10px] font-semibold text-emerald-700/70 uppercase tracking-wider">Verified Partners</div>
          <div className="text-2xl font-bold mt-1 text-emerald-800">{verifiedCount}</div>
        </Card>
        <Card glow={false} className="p-4 bg-red-50/50 border-red-200/50">
          <div className="text-[10px] font-semibold text-red-700/70 uppercase tracking-wider">Rejected Requests</div>
          <div className="text-2xl font-bold mt-1 text-red-800">{rejectedCount}</div>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-center gap-4 bg-ivory/40 p-4 rounded-xl border border-primary/5">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-dark/40" />
          <input
            type="text"
            placeholder="Search by legal name, GST, or registration CIN..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-primary/10 rounded-lg pl-10 pr-4 py-2 text-xs font-sans text-dark outline-none placeholder:text-dark/35 focus:border-primary focus:ring-1 focus:ring-primary/5"
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          {["all", "pending", "verified", "rejected"].map((filter) => (
            <button
              key={filter}
              onClick={() => setStatusFilter(filter)}
              className={`flex-1 sm:flex-none text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all capitalize ${
                statusFilter === filter
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-dark/65 border-primary/10 hover:bg-primary/5"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Directory Grid */}
      <Card glow={false} className="p-0 border border-primary/10 overflow-hidden bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-primary/5 border-b border-primary/10 text-[10px] font-bold text-dark/50 uppercase tracking-wider">
                <th className="py-3 px-5">Legal Business Name</th>
                <th className="py-3 px-5">Representative</th>
                <th className="py-3 px-5">GSTIN / CIN</th>
                <th className="py-3 px-5">Submission Date</th>
                <th className="py-3 px-5">Verification Status</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/5 text-xs text-dark/85">
              {filteredSubmissions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 px-5 text-center text-dark/40 font-light">
                    No matching verification requests found.
                  </td>
                </tr>
              ) : (
                filteredSubmissions.map((sub) => (
                  <tr key={sub.id} className="hover:bg-primary/5 transition-colors">
                    <td className="py-3.5 px-5 font-semibold">{sub.legal_business_name}</td>
                    <td className="py-3.5 px-5 text-dark/65">{sub.authorized_representative}</td>
                    <td className="py-3.5 px-5 font-mono text-[10px]">
                      {sub.gst_number || sub.company_registration_number || "—"}
                    </td>
                    <td className="py-3.5 px-5 text-dark/55">
                      {new Date(sub.submitted_at).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-5">
                      <span className={`inline-flex items-center gap-1 font-semibold text-[10px] px-2 py-0.5 rounded-full border uppercase tracking-wide ${
                        sub.status === "verified"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : sub.status === "rejected"
                          ? "bg-red-50 text-red-700 border-red-200"
                          : "bg-amber-50 text-amber-700 border-amber-200"
                      }`}>
                        {sub.status === "verified" ? "Verified" : sub.status === "rejected" ? "Rejected" : "In Review"}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <Button variant="outline" size="sm" onClick={() => setSelectedSubmission(sub)} className="h-7 py-0 px-2.5 gap-1 text-[11px]">
                        <Eye className="h-3 w-3" />
                        Inspect
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Slide-over Inspection Panel */}
      {selectedSubmission && (
        <div className="fixed inset-0 bg-dark/40 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-lg bg-ivory shadow-2xl h-full flex flex-col border-l border-primary/10 overflow-hidden animate-slide-in">
            {/* Slide Header */}
            <div className="p-5 border-b border-primary/10 flex items-center justify-between bg-white">
              <div>
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Inspection Panel</span>
                <h3 className="font-serif text-lg text-dark mt-0.5">{selectedSubmission.legal_business_name}</h3>
              </div>
              <button onClick={() => setSelectedSubmission(null)} className="p-1.5 rounded-lg hover:bg-primary/5 text-dark/40">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Slide Body */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              
              {/* Status Banner */}
              <div className={`p-4 rounded-xl border flex items-center gap-3 ${
                selectedSubmission.status === "verified"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : selectedSubmission.status === "rejected"
                  ? "bg-red-50 border-red-200 text-red-800"
                  : "bg-amber-50 border-amber-200 text-amber-800"
              }`}>
                {selectedSubmission.status === "verified" ? (
                  <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                ) : selectedSubmission.status === "rejected" ? (
                  <XCircle className="h-5 w-5 flex-shrink-0" />
                ) : (
                  <Building2 className="h-5 w-5 flex-shrink-0" />
                )}
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider">
                    {selectedSubmission.status === "verified" ? "Verified Partner" : selectedSubmission.status === "rejected" ? "Submission Rejected" : "Pending Verification Review"}
                  </div>
                  {selectedSubmission.status === "rejected" && selectedSubmission.review_notes && (
                    <p className="text-[11px] mt-1 font-light opacity-90">{selectedSubmission.review_notes}</p>
                  )}
                </div>
              </div>

              {/* Business Metadata */}
              <div className="flex flex-col gap-3.5">
                <h4 className="text-[10px] font-bold text-dark/50 uppercase tracking-widest">Registration Details</h4>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-dark/45">Representative Signatory</span>
                    <p className="font-semibold text-dark mt-0.5">{selectedSubmission.authorized_representative}</p>
                  </div>
                  <div>
                    <span className="text-dark/45">Corporate Website</span>
                    <p className="mt-0.5">
                      {selectedSubmission.business_website ? (
                        <a href={selectedSubmission.business_website} target="_blank" rel="noreferrer" className="text-primary hover:underline flex items-center gap-1">
                          Visit Site
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <span className="text-dark/35 italic">No website</span>
                      )}
                    </p>
                  </div>
                  <div>
                    <span className="text-dark/45 flex items-center gap-1">
                      <Layers className="h-3.5 w-3.5 text-primary/45" />
                      GSTIN Number
                    </span>
                    <p className="font-mono font-semibold text-dark mt-0.5">{selectedSubmission.gst_number || "—"}</p>
                  </div>
                  <div>
                    <span className="text-dark/45 flex items-center gap-1">
                      <Award className="h-3.5 w-3.5 text-primary/45" />
                      Registration ID (CIN)
                    </span>
                    <p className="font-mono font-semibold text-dark mt-0.5">{selectedSubmission.company_registration_number || "—"}</p>
                  </div>
                  <div>
                    <span className="text-dark/45 flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-primary/45" />
                      Incorporation Date
                    </span>
                    <p className="font-semibold text-dark mt-0.5">
                      {selectedSubmission.incorporation_date ? new Date(selectedSubmission.incorporation_date).toLocaleDateString() : "—"}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-dark/45 flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-primary/45" />
                      Registered Corporate Address
                    </span>
                    <p className="font-semibold text-dark mt-0.5 leading-relaxed">{selectedSubmission.registered_address || "—"}</p>
                  </div>
                </div>
              </div>

              {/* Clickable Verification Documents */}
              <div className="flex flex-col gap-3">
                <h4 className="text-[10px] font-bold text-dark/50 uppercase tracking-widest">Document Vault</h4>
                <div className="flex flex-col gap-3">
                  {selectedSubmission.gst_document_url ? (
                    <a
                      href={selectedSubmission.gst_document_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between p-3.5 rounded-xl border border-primary/10 bg-white hover:border-primary/25 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-xs font-semibold text-dark">GST Registration Certificate</p>
                          <p className="text-[10px] text-dark/40 mt-0.5">Click to view official filing PDF</p>
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-dark/30" />
                    </a>
                  ) : (
                    <div className="p-3 text-xs text-dark/40 italic bg-white/40 rounded-xl border border-primary/5 text-center">
                      No GST filing uploaded.
                    </div>
                  )}

                  {selectedSubmission.coi_document_url ? (
                    <a
                      href={selectedSubmission.coi_document_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between p-3.5 rounded-xl border border-primary/10 bg-white hover:border-primary/25 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-xs font-semibold text-dark">Certificate of Incorporation (COI)</p>
                          <p className="text-[10px] text-dark/40 mt-0.5">Click to view legal certificate</p>
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-dark/30" />
                    </a>
                  ) : (
                    <div className="p-3 text-xs text-dark/40 italic bg-white/40 rounded-xl border border-primary/5 text-center">
                      No Certificate of Incorporation uploaded.
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Slide Action Footer */}
            {selectedSubmission.status === "in_review" && (
              <div className="p-5 border-t border-primary/10 bg-white flex gap-3">
                <Button variant="secondary" className="flex-1" onClick={() => startRejection(selectedSubmission.id)}>
                  Reject Request
                </Button>
                <Button variant="primary" className="flex-1" onClick={() => handleApprove(selectedSubmission.id)}>
                  Approve KYB
                </Button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Beautiful Rejection Modal Dialog */}
      {showRejectDialog && (
        <div className="fixed inset-0 bg-dark/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <Card glow={false} className="w-full max-w-md bg-white p-6 relative flex flex-col gap-4">
            <button onClick={() => setShowRejectDialog(false)} className="absolute right-4 top-4 p-1 rounded-lg hover:bg-primary/5 text-dark/40">
              <X className="h-4 w-4" />
            </button>
            <div>
              <h3 className="font-serif text-lg text-dark">Reject KYB Verification</h3>
              <p className="text-xs text-dark/55 mt-1 font-light">
                Provide clear, actionable feedback to explain why the trade verification request is being rejected.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-dark/60 uppercase tracking-wider">Rejection Reason / Notes</label>
              <textarea
                rows={4}
                placeholder="e.g. Uploaded GST Certificate is outdated or missing page 2 details. Please re-upload current certificate."
                value={rejectionNotes}
                onChange={(e) => setRejectionNotes(e.target.value)}
                className="w-full bg-ivory/60 border border-primary/10 rounded-xl px-4 py-2.5 text-xs font-sans text-dark transition-all outline-none placeholder:text-dark/35 focus:bg-white focus:border-primary"
              />
            </div>

            <div className="flex justify-end gap-3 mt-2">
              <Button variant="secondary" onClick={() => setShowRejectDialog(false)} disabled={loading}>
                Cancel
              </Button>
              <Button onClick={submitRejection} disabled={loading || !rejectionNotes.trim()}>
                Confirm Rejection
              </Button>
            </div>
          </Card>
        </div>
      )}

    </div>
  );
}
