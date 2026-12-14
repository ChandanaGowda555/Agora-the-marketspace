"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface Option {
  value: string;
  label: string;
}

interface OrganizationSelectorProps {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}

export function OrganizationSelector({
  label,
  options,
  value,
  onChange,
  placeholder = "Select an option",
  required = false,
}: OrganizationSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className="flex flex-col gap-1.5 w-full font-sans select-none relative" ref={containerRef}>
      <label className="text-[11px] font-semibold text-dark/70 uppercase tracking-wider">
        {label}
        {required && <span className="text-secondary ml-0.5">*</span>}
      </label>

      {/* Selector Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          "w-full bg-ivory/60 border border-primary/10 rounded-xl px-4 py-2.5 text-sm font-medium flex items-center justify-between text-left transition-all duration-200 outline-none hover:border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/5 cursor-pointer",
          !selectedOption && "text-dark/40"
        )}
      >
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
        <ChevronDown
          size={16}
          className={cn("text-dark/50 transition-transform duration-200", isOpen && "rotate-180")}
        />
      </button>

      {/* Popover options dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.15 }}
            className="absolute top-[102%] left-0 w-full bg-ivory border border-primary/10 rounded-xl shadow-xl z-50 overflow-hidden py-1 max-h-[220px] overflow-y-auto"
          >
            {options.length === 0 ? (
              <div className="px-4 py-3 text-xs text-dark/40 italic">No options available</div>
            ) : (
              options.map((opt) => {
                const isOptionSelected = opt.value === value;

                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "w-full text-left px-4 py-2 text-xs font-medium transition-colors flex items-center justify-between hover:bg-primary/5 hover:text-primary cursor-pointer",
                      isOptionSelected ? "bg-primary/5 text-primary" : "text-dark/80"
                    )}
                  >
                    <span>{opt.label}</span>
                    {isOptionSelected && <Check size={14} className="text-primary" />}
                  </button>
                );
              })
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
