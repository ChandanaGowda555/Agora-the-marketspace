import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "accent" | "outline";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide transition-colors border select-none",
        {
          "bg-primary/10 text-primary border-primary/20": variant === "default",
          "bg-secondary/10 text-secondary border-secondary/20": variant === "secondary",
          "bg-accent/10 text-dark/80 border-accent/20": variant === "accent",
          "bg-transparent border-dark/10 text-dark/60": variant === "outline",
        },
        className
      )}
      {...props}
    />
  );
}
