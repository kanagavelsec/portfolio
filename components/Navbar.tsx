"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShieldCheck, X } from "lucide-react";
import { NAV_ITEMS } from "@/lib/constants";
import { PROFILE_CONFIG } from "@/lib/profile";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const { scrollProgress, isScrolled, activeSection } =
    useScrollProgress(sectionIds);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.slice(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
      setMobileOpen(false);
    }
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "border-b border-[#7DD3FC]/15 bg-[#06111F]/80 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(6,17,31,0.9)]"
          : "border-b border-transparent bg-[#06111F]/40 backdrop-blur-md"
      )}
    >
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 h-[2px] bg-gradient-to-r from-[#0EA5E9] via-[#38BDF8] to-[#22D3EE] transition-all duration-150"
        style={{ width: `${Math.round(scrollProgress * 100)}%` }}
      />

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="group inline-flex items-center gap-2.5 rounded-lg px-2 py-1 font-mono text-sm font-semibold tracking-tight text-[#F0F9FF] transition-colors hover:text-[#7DD3FC] sm:text-base"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#38BDF8]/35 bg-[#0C2033] text-[#38BDF8] shadow-[0_0_16px_-3px_rgba(56,189,248,0.45)] transition-transform duration-200 group-hover:scale-105">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <span className="drop-shadow-[0_0_10px_rgba(56,189,248,0.35)]">
            <span className="text-[#38BDF8]">&lt;</span>{" "}
            <span>{PROFILE_CONFIG.brand}</span>{" "}
            <span className="text-[#22D3EE]">/&gt;</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "text-[#7DD3FC]"
                    : "text-[#94A3B8] hover:text-[#F0F9FF]"
                )}
              >
                <span className="relative z-10">{item.label}</span>

                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-1 left-3 right-3 h-[1.5px] origin-left rounded-full bg-gradient-to-r from-[#38BDF8] to-[#22D3EE] transition-transform duration-200",
                    isActive
                      ? "scale-x-0"
                      : "scale-x-0 group-hover:scale-x-100"
                  )}
                />

                {isActive && (
                  <motion.span
                    layoutId={reducedMotion ? undefined : "activeNavIndicator"}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 shadow-[0_0_18px_-6px_rgba(56,189,248,0.5)]"
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#terminal"
            onClick={(e) => handleNavClick(e, "#terminal")}
            className="hidden items-center gap-1.5 rounded-lg border border-[#7DD3FC]/20 bg-[#0C2033]/80 px-3 py-1.5 font-mono text-xs text-[#7DD3FC] transition-all hover:border-[#38BDF8]/60 hover:bg-[#38BDF8]/10 sm:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
            <span>~/terminal</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#7DD3FC]/20 bg-[#0C2033]/70 text-[#F0F9FF] transition-colors hover:border-[#38BDF8]/50 hover:text-[#7DD3FC] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={reducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#7DD3FC]/15 bg-[#06111F]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl gap-1 px-4 py-4 sm:px-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                      isActive
                        ? "border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#7DD3FC]"
                        : "text-[#94A3B8] hover:bg-white/[0.04] hover:text-[#F0F9FF]"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="font-mono text-[11px] text-[#38BDF8]">
                        ACTIVE
                      </span>
                    )}
                  </a>
                );
              })}
              <a
                href="#terminal"
                onClick={(e) => handleNavClick(e, "#terminal")}
                className="mt-1 flex items-center justify-between rounded-xl border border-[#7DD3FC]/20 bg-[#0C2033]/70 px-4 py-3 font-mono text-xs text-[#7DD3FC]"
              >
                <span>Interactive Terminal</span>
                <span>$&gt;_</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
