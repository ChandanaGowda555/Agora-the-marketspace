"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/auth/progress-bar";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface WizardShellProps {
  title: string;
  subtitle?: string;
  currentStep: number;
  totalSteps: number;
  stepLabels: string[];
  children: React.ReactNode;
  onBack: () => void;
  onNext: () => void;
  onSaveDraft?: () => void;
  nextLabel?: string;
  backLabel?: string;
  loading?: boolean;
  isLastStep?: boolean;
  sidebar?: React.ReactNode;
}

export function WizardShell({
  title,
  subtitle,
  currentStep,
  totalSteps,
  stepLabels,
  children,
  onBack,
  onNext,
  onSaveDraft,
  nextLabel,
  backLabel = "Back",
  loading = false,
  isLastStep = false,
  sidebar,
}: WizardShellProps) {
  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="flex-1 min-w-0 flex flex-col gap-6">
        <div>
          <h1 className="font-serif text-2xl lg:text-3xl text-dark tracking-tight">{title}</h1>
          {subtitle && <p className="text-sm text-dark/55 font-light mt-1">{subtitle}</p>}
        </div>

        <ProgressBar currentStep={currentStep} totalSteps={totalSteps} stepsLabels={stepLabels} />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between gap-3 pt-4 border-t border-primary/10">
          <Button type="button" variant="outline" size="sm" onClick={onBack} disabled={currentStep === 0 || loading}>
            <ArrowLeft className="h-3.5 w-3.5" />
            {backLabel}
          </Button>
          <div className="flex items-center gap-2">
            {onSaveDraft && (
              <Button type="button" variant="ghost" size="sm" onClick={onSaveDraft} disabled={loading}>
                Save draft
              </Button>
            )}
            <Button type="button" variant="primary" size="sm" onClick={onNext} disabled={loading}>
              {loading ? "Saving..." : nextLabel ?? (isLastStep ? "Publish" : "Continue")}
              {!loading && !isLastStep && <ArrowRight className="h-3.5 w-3.5" />}
            </Button>
          </div>
        </div>
      </div>

      {sidebar && (
        <aside className="lg:w-72 flex-shrink-0">
          <div className="sticky top-24 flex flex-col gap-4">{sidebar}</div>
        </aside>
      )}
    </div>
  );
}

export function WizardField({
  label,
  required,
  children,
  className,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label className="text-[11px] font-semibold text-dark/70 uppercase tracking-wider">
        {label}
        {required && <span className="text-secondary ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

export const wizardInputClass =
  "w-full bg-ivory/60 border border-primary/10 rounded-xl px-4 py-2.5 text-sm text-dark outline-none focus:border-primary focus:ring-2 focus:ring-primary/5";

export const wizardTextareaClass =
  "w-full bg-ivory/60 border border-primary/10 rounded-xl px-4 py-2.5 text-sm text-dark outline-none focus:border-primary resize-none";

export const wizardSelectClass =
  "w-full bg-ivory/60 border border-primary/10 rounded-xl px-4 py-2.5 text-sm text-dark outline-none focus:border-primary cursor-pointer";
