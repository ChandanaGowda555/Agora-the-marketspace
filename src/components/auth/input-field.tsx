"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  className?: string;
}

export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, error, className, id, type = "text", ...props }, ref) => {
    return (
      <div className={cn("flex flex-col gap-1.5 w-full", className)}>
        <div className="flex items-center justify-between">
          <label
            htmlFor={id}
            className="text-[11px] font-semibold text-dark/70 uppercase tracking-wider font-sans select-none"
          >
            {label}
            {props.required && <span className="text-secondary ml-0.5">*</span>}
          </label>
        </div>
        <div className="relative">
          <input
            id={id}
            type={type}
            ref={ref}
            className={cn(
              "w-full bg-ivory/60 border border-primary/10 rounded-xl px-4 py-2.5 text-sm font-sans text-dark transition-all duration-200 outline-none placeholder:text-dark/35",
              "hover:border-primary/20",
              "focus:bg-ivory/90 focus:border-primary focus:ring-2 focus:ring-primary/5",
              error && "border-secondary/40 focus:border-secondary focus:ring-secondary/5",
              props.disabled && "opacity-50 cursor-not-allowed",
            )}
            {...props}
          />
        </div>
        {error && (
          <span className="text-xs text-secondary font-medium tracking-wide mt-1 animate-fade-in">
            {error}
          </span>
        )}
      </div>
    );
  }
);

InputField.displayName = "InputField";
