"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface TagInputProps {
  label: string;
  options: string[];
  value: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  description?: string;
}

export function TagInput({ label, options, value, onChange, placeholder, description }: TagInputProps) {
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const normalizedValue = value.map((tag) => tag.trim()).filter(Boolean);
  const filteredOptions = React.useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();
    return options
      .filter((option) => !normalizedValue.includes(option))
      .filter((option) => !lowerQuery || option.toLowerCase().includes(lowerQuery));
  }, [options, normalizedValue, query]);

  const addTag = (tag: string) => {
    const trimmed = tag.trim();
    if (!trimmed || normalizedValue.includes(trimmed)) return;
    onChange([...normalizedValue, trimmed]);
    setQuery("");
  };

  const removeTag = (tag: string) => {
    onChange(normalizedValue.filter((item) => item !== tag));
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="text-[11px] font-semibold text-dark/70 uppercase tracking-wider">
          {label}
        </label>
        {description ? <span className="text-[10px] text-dark/40">{description}</span> : null}
      </div>
      <div className="rounded-2xl border border-primary/10 bg-ivory/50 px-3 py-2 min-h-[3.25rem]">
        <div className="flex flex-wrap gap-2">
          {normalizedValue.map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-1 rounded-full border border-primary/15 bg-primary/10 px-3 py-1 text-[11px] text-primary"
            >
              {tag}
              <button type="button" onClick={() => removeTag(tag)} className="text-dark/40 hover:text-dark transition-colors">
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                addTag(query);
              }
            }}
            placeholder={placeholder ?? "Add or select..."}
            className={cn(
              "min-w-[180px] flex-1 border-none bg-transparent p-0 text-sm text-dark placeholder:text-dark/35 outline-none",
              normalizedValue.length === 0 ? "mt-1" : ""
            )}
          />
        </div>
      </div>
      {filteredOptions.length > 0 && query.trim().length >= 1 ? (
        <div className="rounded-2xl border border-primary/10 bg-ivory/95 p-2 shadow-sm">
          {filteredOptions.slice(0, 6).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => addTag(option)}
              className="w-full text-left px-3 py-2 text-sm text-dark/70 hover:bg-primary/10 rounded-xl"
            >
              {option}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
