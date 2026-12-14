"use client";

import React, { useState, useRef } from "react";
import { uploadKybDocument, createKybSubmission } from "@/lib/dashboard/kyb";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/auth/input-field";
import { 
  Building2, 
  ShieldCheck, 
  FileText, 
  CheckCircle2, 
  Upload, 
  AlertCircle, 
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Globe,
  MapPin,
  Calendar,
  Layers
} from "lucide-react";

interface KYBWizardProps {
  organizationId: string;
  onComplete?: () => void;
}

export function KYBWizard({ organizationId, onComplete }: KYBWizardProps) {
  const [step, setStep] = useState(1);
  const [legalName, setLegalName] = useState("");
  const [authorizedRep, setAuthorizedRep] = useState("");
  const [registeredAddress, setRegisteredAddress] = useState("");
  const [incorporationDate, setIncorporationDate] = useState("");
  
  const [gstNumber, setGstNumber] = useState("");
  const [companyRegistrationNumber, setCompanyRegistrationNumber] = useState("");
  const [website, setWebsite] = useState("");

  const [gstUrl, setGstUrl] = useState<string | null>(null);
  const [gstFileName, setGstFileName] = useState("");
  const [gstUploading, setGstUploading] = useState(false);
  const gstInputRef = useRef<HTMLInputElement>(null);

  const [coiUrl, setCoiUrl] = useState<string | null>(null);
  const [coiFileName, setCoiFileName] = useState("");
  const [coiUploading, setCoiUploading] = useState(false);
  const coiInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Dynamic Trust Score Calculation
  const calculateProjectedScore = () => {
    let score = 0;
    // Primary document (either GST or COI uploaded) is mandatory to start scoring
    if (gstUrl || coiUrl) {
      score += 40; // Base verified score
      
      // Both documents provided
      if (gstUrl && coiUrl) {
        score += 20;
      }
      // Trade Registration (CIN)
      if (companyRegistrationNumber.trim().length > 3) {
        score += 15;
      }
      // Website
      if (website.trim().length > 5) {
        score += 10;
      }
      // Address details
      if (registeredAddress.trim().length > 10) {
        score += 7;
      }
      // Incorporation date details
      if (incorporationDate) {
        score += 8;
      }
    }
    return score;
  };

  const projectedScore = calculateProjectedScore();

  const handleDocumentUpload = async (e: React.ChangeEvent<HTMLInputElement>, docType: "gst" | "coi") => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 1024 * 1024) {
      alert("File is too large. Please select a document under 1MB.");
      return;
    }

    if (docType === "gst") {
      setGstUploading(true);
      setGstFileName(file.name);
      const url = await uploadKybDocument(file, organizationId, "gst");
      setGstUploading(false);
      if (url) setGstUrl(url);
      else setGstFileName("");
    } else {
      setCoiUploading(true);
      setCoiFileName(file.name);
      const url = await uploadKybDocument(file, organizationId, "coi");
      setCoiUploading(false);
      if (url) setCoiUrl(url);
      else setCoiFileName("");
    }
  };

  const handleFinalSubmit = async () => {
    setError(null);
    setLoading(true);
    try {
      const payload = {
        organization_id: organizationId,
        legal_business_name: legalName,
        authorized_representative: authorizedRep,
        gst_number: gstNumber || null,
        company_registration_number: companyRegistrationNumber || null,
        business_website: website || null,
        registered_address: registeredAddress || null,
        incorporation_date: incorporationDate || null,
        gst_document_url: gstUrl || null,
        coi_document_url: coiUrl || null,
        status: "in_review",
      };

      const created = await createKybSubmission(payload as any);
      if (created) {
        onComplete?.();
      } else {
        setError("Could not submit KYB review. Please try again.");
      }
    } catch (err: any) {
      setError(err?.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    if (step === 1 && (!legalName.trim() || !authorizedRep.trim())) {
      setError("Please fill in all required fields (Legal Business Name and Representative).");
      return;
    }
    setError(null);
    setStep((s) => Math.min(4, s + 1));
  };

  const prevStep = () => {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
  };

  return (
    <div className="flex flex-col gap-6 p-6 rounded-2xl border border-primary/10 bg-ivory/60 backdrop-blur-md">
      
      {/* Progress & Trust Score Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-primary/5">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Trust verification</span>
          <h3 className="font-serif text-lg text-dark mt-0.5">KYB Onboarding Wizard</h3>
        </div>

        {/* Dynamic Trust Score Indicator */}
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-primary/10 shadow-sm self-start">
          <div className="p-1.5 rounded-lg bg-secondary/15 text-secondary">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[9px] font-semibold text-dark/45 uppercase tracking-wider">Projected score</div>
            <div className="flex items-baseline gap-1">
              <span className="text-base font-bold text-dark">{projectedScore}</span>
              <span className="text-[10px] text-dark/40 font-light">/100</span>
            </div>
          </div>
        </div>
      </div>

      {/* Step Progress Line */}
      <div className="flex items-center gap-2 text-xs font-semibold text-dark/40">
        <span className={step >= 1 ? "text-primary font-bold" : ""}>1. Business Profile</span>
        <ArrowRight className="h-3 w-3" />
        <span className={step >= 2 ? "text-primary font-bold" : ""}>2. Identifiers</span>
        <ArrowRight className="h-3 w-3" />
        <span className={step >= 3 ? "text-primary font-bold" : ""}>3. Document Uploads</span>
        <ArrowRight className="h-3 w-3" />
        <span className={step >= 4 ? "text-primary font-bold" : ""}>4. Review</span>
      </div>

      {/* Steps View Wrapper */}
      <div className="min-h-[220px]">
        {step === 1 && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-dark/70">
              <Building2 className="h-4 w-4 text-primary" />
              <span>Step 1: Company Profile (Basic info)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField 
                label="Legal Business Name *" 
                id="legalName" 
                placeholder="e.g. Acme Textiles Ltd" 
                value={legalName} 
                onChange={(e) => setLegalName(e.target.value)} 
              />
              <InputField 
                label="Authorized Representative *" 
                id="authorizedRep" 
                placeholder="e.g. John Doe (Director)" 
                value={authorizedRep} 
                onChange={(e) => setAuthorizedRep(e.target.value)} 
              />
              
              <div className="sm:col-span-2 flex flex-col gap-1.5 w-full">
                <label className="text-[11px] font-semibold text-dark/70 uppercase tracking-wider flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-primary/50" />
                  Registered Corporate Address
                  <span className="text-[9px] text-emerald-600 font-bold ml-1.5">(+7 Trust Score)</span>
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. 4th Floor, Block C, Technopark, Mumbai, MH - 400001"
                  value={registeredAddress}
                  onChange={(e) => setRegisteredAddress(e.target.value)}
                  className="w-full bg-white border border-primary/10 rounded-xl px-4 py-2.5 text-xs font-sans text-dark transition-all outline-none focus:border-primary"
                />
              </div>

              <InputField 
                label="Incorporation Date (+8 Trust Score)" 
                id="incorporationDate" 
                type="date"
                value={incorporationDate} 
                onChange={(e) => setIncorporationDate(e.target.value)} 
              />
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <Button onClick={nextStep} disabled={!legalName || !authorizedRep}>Next Step</Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-dark/70">
              <Layers className="h-4 w-4 text-primary" />
              <span>Step 2: Corporate Identifiers & Tax Codes</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField 
                label="GSTIN / GST Number" 
                id="gstNumber" 
                placeholder="e.g. 27AAAAA1111A1Z1" 
                value={gstNumber} 
                onChange={(e) => setGstNumber(e.target.value)} 
              />
              <InputField 
                label="Trade Registration ID / CIN (+15 Trust Score)" 
                id="companyRegistrationNumber" 
                placeholder="e.g. L01010MH2020PLC123456" 
                value={companyRegistrationNumber} 
                onChange={(e) => setCompanyRegistrationNumber(e.target.value)} 
              />
              <InputField 
                label="Corporate Website (+10 Trust Score)" 
                id="website" 
                placeholder="e.g. https://yourcompany.com" 
                value={website} 
                onChange={(e) => setWebsite(e.target.value)} 
                className="sm:col-span-2"
              />
            </div>

            <div className="flex justify-between gap-2 mt-4">
              <Button variant="secondary" onClick={prevStep}>Back</Button>
              <Button onClick={nextStep}>Next Step</Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-dark/70">
              <FileText className="h-4 w-4 text-primary" />
              <span>Step 3: Document Uploads (At least one required)</span>
            </div>

            <div className="flex flex-col gap-4">
              {/* GST Certificate Uploader */}
              <div className="border border-dashed border-primary/20 rounded-xl p-4 bg-white/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-primary/5 rounded-lg border border-primary/10 flex items-center justify-center text-primary/50">
                    <FileText size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-dark flex items-center gap-1.5">
                      <span>GST Registration Certificate</span>
                    </div>
                    <div className="text-[10px] text-dark/40 font-light mt-0.5">
                      {gstUploading ? "Uploading document..." : gstUrl ? gstFileName || "gst_uploaded.pdf" : "Upload GST Certificate PDF (max 1MB)"}
                    </div>
                  </div>
                </div>

                <input type="file" ref={gstInputRef} accept="application/pdf,image/*" className="hidden" onChange={(e) => handleDocumentUpload(e, "gst")} />
                
                <button
                  type="button"
                  disabled={gstUploading}
                  onClick={() => gstInputRef.current?.click()}
                  className="text-xs font-semibold text-secondary hover:text-secondary-light border border-secondary/20 hover:border-secondary/40 px-3 py-1.5 rounded-lg transition-all"
                >
                  {gstUrl ? "Replace file" : "Choose File"}
                </button>
              </div>

              {/* COI Uploader */}
              <div className="border border-dashed border-primary/20 rounded-xl p-4 bg-white/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-primary/5 rounded-lg border border-primary/10 flex items-center justify-center text-primary/50">
                    <FileText size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-dark flex items-center gap-1.5">
                      <span>Certificate of Incorporation (COI)</span>
                      <span className="text-[9px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded-full">(+20 score if dual provided)</span>
                    </div>
                    <div className="text-[10px] text-dark/40 font-light mt-0.5">
                      {coiUploading ? "Uploading document..." : coiUrl ? coiFileName || "coi_uploaded.pdf" : "Upload COI PDF or image (max 1MB)"}
                    </div>
                  </div>
                </div>

                <input type="file" ref={coiInputRef} accept="application/pdf,image/*" className="hidden" onChange={(e) => handleDocumentUpload(e, "coi")} />
                
                <button
                  type="button"
                  disabled={coiUploading}
                  onClick={() => coiInputRef.current?.click()}
                  className="text-xs font-semibold text-secondary hover:text-secondary-light border border-secondary/20 hover:border-secondary/40 px-3 py-1.5 rounded-lg transition-all"
                >
                  {coiUrl ? "Replace file" : "Choose File"}
                </button>
              </div>
            </div>

            <div className="flex justify-between gap-2 mt-4">
              <Button variant="secondary" onClick={prevStep}>Back</Button>
              <Button onClick={nextStep} disabled={!gstUrl && !coiUrl}>
                Next Step
              </Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-dark/70">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>Step 4: Submission Summary</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/40 p-4 rounded-xl border border-primary/5 text-xs text-dark/70 leading-relaxed">
              <div><strong>Business legal name:</strong> {legalName}</div>
              <div><strong>Representative signatory:</strong> {authorizedRep}</div>
              <div><strong>GSTIN number:</strong> {gstNumber || "—"}</div>
              <div><strong>Registration number (CIN):</strong> {companyRegistrationNumber || "—"}</div>
              <div><strong>Official website:</strong> {website || "—"}</div>
              <div><strong>Incorporation Date:</strong> {incorporationDate || "—"}</div>
              <div className="sm:col-span-2"><strong>Corporate Address:</strong> {registeredAddress || "—"}</div>
              <div className="sm:col-span-2 flex gap-4 mt-2 pt-2 border-t border-primary/5">
                <div>
                  <strong>GST Document:</strong> {gstUrl ? <a href={gstUrl} target="_blank" rel="noreferrer" className="text-primary underline ml-1">View document</a> : "Not uploaded"}
                </div>
                <div>
                  <strong>COI Document:</strong> {coiUrl ? <a href={coiUrl} target="_blank" rel="noreferrer" className="text-primary underline ml-1">View document</a> : "Not uploaded"}
                </div>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-600 text-xs mt-2 bg-red-50 border border-red-200 p-3 rounded-lg">
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex justify-between gap-2 mt-4">
              <Button variant="secondary" onClick={prevStep} disabled={loading}>Back</Button>
              <Button onClick={handleFinalSubmit} disabled={loading}>
                {loading ? "Submitting for Review..." : "Submit to Platform Admins"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default KYBWizard;
