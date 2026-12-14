"use client";

import React from "react";
import { motion } from "framer-motion";
import { AgoraLogo } from "@/components/ui/logo";
import Link from "next/link";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-ivory font-sans text-dark overflow-hidden">
      {/* Left pane: Premium Visual Branding & Ecosystem Philosophy */}
      <div className="relative hidden md:flex md:w-[45%] lg:w-[40%] bg-primary flex-col justify-between p-12 overflow-hidden border-r border-primary-dark/20">
        {/* Visual Grids & Gradients */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] pointer-events-none" />

        {/* Logo and Header */}
        <div className="relative z-10 flex items-center gap-3">
          <Link href="/">
            <AgoraLogo layout="horizontal" size="xl" />
          </Link>
          <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider text-ivory/60 border border-ivory/20 rounded bg-ivory/5 uppercase">
            Ecosystem
          </span>
        </div>

        {/* Middle content - Illustrative connectivity card */}
        <div className="relative z-10 my-auto py-12 flex flex-col items-start max-w-sm">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="font-serif text-3xl lg:text-4xl text-ivory leading-tight font-normal">
              Redefining B2B <br />
              <span className="text-secondary-light font-medium italic">collaboration.</span>
            </h1>
            <p className="mt-4 text-sm text-ivory/70 leading-relaxed font-light">
              Agora is a premium peer-to-peer network. Here, your organization lists services, finds partners, and builds collaborations—simultaneously.
            </p>
          </motion.div>

          {/* Interactive Connection Mock Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-8 p-5 rounded-2xl bg-ivory/[0.03] border border-ivory/10 backdrop-blur-md w-full shadow-lg shadow-black/10 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-ivory/5 pb-3">
              <span className="text-[11px] text-ivory/50 uppercase tracking-widest font-semibold">Active Connections</span>
              <span className="flex h-2 w-2 rounded-full bg-secondary animate-pulse" />
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center text-xs text-secondary-light font-bold">
                  AP
                </div>
                <div className="flex-1">
                  <div className="text-xs text-ivory font-medium">Apex Robotics</div>
                  <div className="text-[10px] text-ivory/50">Showcasing: Custom CNC & PCB Assembly</div>
                </div>
                <span className="text-[10px] bg-primary-light/40 text-ivory/90 border border-primary-light/50 px-2 py-0.5 rounded-full font-medium">
                  Provider
                </span>
              </div>

              <div className="relative py-2 pl-4 border-l border-dashed border-ivory/20 flex items-center justify-between">
                <span className="text-[10px] text-accent-light font-medium italic">Collaborative Partnership Initiated</span>
                <span className="text-[9px] text-ivory/45">Just now</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/30 flex items-center justify-center text-xs text-accent-light font-bold">
                  NL
                </div>
                <div className="flex-1">
                  <div className="text-xs text-ivory font-medium">Nova Labs AI</div>
                  <div className="text-[10px] text-ivory/50">Consuming: Custom CNC Manufacturing</div>
                </div>
                <span className="text-[10px] bg-secondary-light/20 text-secondary-light border border-secondary-light/35 px-2 py-0.5 rounded-full font-medium">
                  Consumer
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom copyright/text */}
        <div className="relative z-10 flex items-center justify-between text-[11px] text-ivory/40">
          <span>© 2026 Agora Marketspace, Inc.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-ivory/80 transition-colors">Privacy</a>
            <a href="#" className="hover:text-ivory/80 transition-colors">Terms</a>
          </div>
        </div>
      </div>

      {/* Right pane: Auth Card & Forms */}
      <div className="relative flex-1 flex flex-col justify-center items-center p-6 md:p-12 lg:p-16 bg-ivory bg-dot-pattern">
        {/* Admin Portal Login shortcut */}
        <div className="absolute top-6 right-6 z-20">
          <Link href="/admin/login">
            <button className="text-xs font-semibold text-primary hover:text-primary-light border border-primary/20 hover:border-primary/40 px-3 py-1.5 rounded-lg transition-all cursor-pointer bg-white">
              Admin Portal Login
            </button>
          </Link>
        </div>

        {/* Subtle top nav for mobile screens */}
        <div className="absolute top-6 left-6 md:hidden flex items-center gap-3">
          <Link href="/">
            <AgoraLogo layout="horizontal" size="md" />
          </Link>
        </div>

        <div className="w-full max-w-[460px] flex flex-col gap-6 py-8">
          {children}
        </div>
      </div>
    </div>
  );
}
