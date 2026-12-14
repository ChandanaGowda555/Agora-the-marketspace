"use client";

import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface PasswordFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  className?: string;
}

export const PasswordField = React.forwardRef<HTMLInputElement, PasswordFieldProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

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
            type={showPassword ? "text" : "password"}
            ref={ref}
            className={cn(
              "w-full bg-ivory/60 border border-primary/10 rounded-xl pl-4 pr-11 py-2.5 text-sm font-sans text-dark transition-all duration-200 outline-none placeholder:text-dark/35",
              "hover:border-primary/20",
              "focus:bg-ivory/90 focus:border-primary focus:ring-2 focus:ring-primary/5",
              error && "border-secondary/40 focus:border-secondary focus:ring-secondary/5",
              props.disabled && "opacity-50 cursor-not-allowed",
            )}
            {...props}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            disabled={props.disabled}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-dark/40 hover:text-dark/70 transition-colors focus:outline-none cursor-pointer"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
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

PasswordField.displayName = "PasswordField";
