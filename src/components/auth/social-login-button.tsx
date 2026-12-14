"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface SocialLoginButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  provider: "google" | "linkedin";
  children: React.ReactNode;
}

export function SocialLoginButton({ provider, children, className, ...props }: SocialLoginButtonProps) {
  const isGoogle = provider === "google";

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.01, y: -0.5 }}
      whileTap={{ scale: 0.99, y: 0 }}
      className={cn(
        "flex items-center justify-center gap-2.5 w-full bg-ivory/50 border border-primary/10 rounded-xl px-4 py-2.5 text-xs font-semibold tracking-wide uppercase text-dark/80 hover:bg-ivory/90 hover:border-primary/20 hover:text-dark transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/5 cursor-pointer disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    >
      {isGoogle ? (
        // Google Icon SVG
        <svg className="h-4 w-4" viewBox="0 0 24 24">
          <path
            fill="#EA4335"
            d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.529-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l3.253-3.133C18.29 1.763 15.428 1 12.24 1c-6.075 0-11 4.925-11 11s4.925 11 11 11c6.34 0 10.56-4.46 10.56-10.74 0-.726-.08-1.284-.176-1.975H12.24Z"
          />
        </svg>
      ) : (
        // LinkedIn Icon SVG
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="#0A66C2">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      )}
      {children}
    </motion.button>
  );
}
