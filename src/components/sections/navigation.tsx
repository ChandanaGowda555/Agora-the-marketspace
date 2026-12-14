"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AgoraLogo } from "@/components/ui/logo";
import Link from "next/link";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ivory/80 backdrop-blur-lg border-b border-primary/10 py-3 shadow-sm"
          : "bg-transparent py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between min-h-[56px]">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0 py-0 transition-opacity hover:opacity-90">
            <AgoraLogo layout="horizontal" size="nav" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#services"
              className="text-sm font-medium text-dark/75 hover:text-primary transition-colors"
            >
              Services
            </a>
            <a
              href="#industries"
              className="text-sm font-medium text-dark/75 hover:text-primary transition-colors"
            >
              Industries
            </a>
            <a
              href="#case-studies"
              className="text-sm font-medium text-dark/75 hover:text-primary transition-colors"
            >
              Case Studies
            </a>
            <a
              href="#about"
              className="text-sm font-medium text-dark/75 hover:text-primary transition-colors"
            >
              About
            </a>
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-primary hover:text-primary-light transition-colors px-3 py-1.5"
            >
              Login
            </Link>
            <Link href="/register">
              <Button variant="primary" size="sm">
                Join Agora
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 md:hidden text-primary focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-ivory border-b border-primary/10 py-6 px-6 shadow-xl flex flex-col gap-5">
          <AgoraLogo layout="horizontal" size="lg" />
          <nav className="flex flex-col gap-4">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-dark hover:text-primary"
            >
              Services
            </a>
            <a
              href="#industries"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-dark hover:text-primary"
            >
              Industries
            </a>
            <a
              href="#case-studies"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-dark hover:text-primary"
            >
              Case Studies
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-dark hover:text-primary"
            >
              About
            </a>
          </nav>
          <div className="h-px bg-primary/10 w-full" />
          <div className="flex flex-col gap-3">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 text-base font-semibold text-primary border border-primary/20 rounded-xl hover:bg-primary/5"
            >
              Login
            </Link>
            <Link href="/register" className="w-full" onClick={() => setMobileMenuOpen(false)}>
              <Button
                variant="primary"
                size="md"
                className="w-full"
              >
                Join Agora
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
