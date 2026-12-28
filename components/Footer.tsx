"use client";

import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { FOOTER_NAV_ITEMS } from "@/lib/constants";
import { PROFILE_CONFIG } from "@/lib/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Footer() {
  const reducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="relative border-t border-[#7DD3FC]/15 bg-[#06111F]/90 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <a
              href="#home"
              className="inline-flex items-center font-mono text-base font-semibold text-[#F0F9FF] drop-shadow-[0_0_12px_rgba(56,189,248,0.35)]"
            >
              <span className="text-[#38BDF8]">&lt;</span>{" "}
              <span className="mx-1">{PROFILE_CONFIG.brand}</span>{" "}
              <span className="text-[#22D3EE]">/&gt;</span>
            </a>
            <p className="mt-2 font-mono text-xs tracking-wide text-[#7DD3FC]">
              &ldquo;{PROFILE_CONFIG.taglines.brand}&rdquo;
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {FOOTER_NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-sm text-[#94A3B8] transition-colors hover:text-[#7DD3FC]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE_CONFIG.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#7DD3FC]/20 bg-white/[0.04] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/50 hover:text-[#7DD3FC]"
            >
              <Linkedin className="h-4 w-4" />
            </a>

            {PROFILE_CONFIG.contact.github ? (
              <a
                href={PROFILE_CONFIG.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#7DD3FC]/20 bg-white/[0.04] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/50 hover:text-[#7DD3FC]"
              >
                <Github className="h-4 w-4" />
              </a>
            ) : (
              <span
                title="GitHub URL pending configuration"
                aria-label="GitHub link pending configuration"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#7DD3FC]/10 bg-white/[0.02] text-[#94A3B8]/50"
              >
                <Github className="h-4 w-4" />
              </span>
            )}

            <a
              href={PROFILE_CONFIG.contact.emailHref}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#7DD3FC]/20 bg-white/[0.04] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/50 hover:text-[#7DD3FC]"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group ml-2 inline-flex items-center gap-1.5 rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3.5 py-2 font-mono text-xs text-[#7DD3FC] transition-all hover:border-[#22D3EE] hover:bg-[#38BDF8]/20 hover:shadow-[0_0_20px_-4px_rgba(56,189,248,0.45)]"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[#7DD3FC]/12 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {PROFILE_CONFIG.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-[#94A3B8]/80">
            {PROFILE_CONFIG.location} · Cybersecurity Analyst &amp; Security Research
          </p>
        </div>
      </div>
    </footer>
  );
}
