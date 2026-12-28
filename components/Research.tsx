"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FileWarning, Lock, ShieldCheck } from "lucide-react";
import { RESEARCH_ITEMS, type ResearchStatus } from "@/lib/profile";
import { cardScaleReveal, staggerContainer, VIEWPORT_ONCE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/ui/GlassCard";
import { SectionHeading } from "@/ui/SectionHeading";

const STATUS_BADGE_STYLES: Record<ResearchStatus, string> = {
  Research: "border-[#38BDF8]/35 bg-[#38BDF8]/12 text-[#7DD3FC]",
  Validated: "border-[#22D3EE]/40 bg-[#22D3EE]/12 text-[#22D3EE]",
  Reported: "border-amber-400/35 bg-amber-400/10 text-amber-200",
  Resolved: "border-emerald-400/35 bg-emerald-400/10 text-emerald-200",
};

const ALL_STATUSES: ("All" | ResearchStatus)[] = [
  "All",
  "Research",
  "Validated",
  "Reported",
  "Resolved",
];

export function Research() {
  const [selectedStatus, setSelectedStatus] = useState<"All" | ResearchStatus>(
    "All"
  );
  const reducedMotion = useReducedMotion();

  const filteredItems =
    selectedStatus === "All"
      ? RESEARCH_ITEMS
      : RESEARCH_ITEMS.filter((item) => item.status === selectedStatus);

  return (
    <section id="research" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 // SECURITY RESEARCH & BUG HUNTING"
          title="Finding weaknesses. Understanding impact."
          highlight="Improving security."
          subtitle="Structured research focus areas spanning web application vulnerabilities, API trust boundaries, misconfigurations, and responsible disclosure practices."
        />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {ALL_STATUSES.map((status) => {
              const count =
                status === "All"
                  ? RESEARCH_ITEMS.length
                  : RESEARCH_ITEMS.filter((i) => i.status === status).length;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSelectedStatus(status)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-xs transition-all",
                    selectedStatus === status
                      ? "border border-[#38BDF8]/50 bg-[#38BDF8]/15 text-[#F0F9FF]"
                      : "border border-[#7DD3FC]/15 bg-[#0C2033]/60 text-[#94A3B8] hover:border-[#38BDF8]/35 hover:text-[#F0F9FF]"
                  )}
                >
                  <span>{status}</span>
                  <span className="rounded bg-[#06111F]/80 px-1.5 py-0.5 text-[10px] text-[#7DD3FC]">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs text-[#94A3B8]">
            Statuses strictly reflect verified evidence only.
          </span>
        </div>

        {filteredItems.length === 0 ? (
          <GlassCard className="mt-8 p-8 text-center">
            <FileWarning className="mx-auto h-8 w-8 text-[#38BDF8]" />
            <p className="mt-3 font-display text-lg font-semibold text-[#F0F9FF]">
              No public {selectedStatus.toLowerCase()} entries published
            </p>
            <p className="mx-auto mt-2 max-w-lg text-sm text-[#94A3B8]">
              Only verified, evidence-backed disclosures are assigned{" "}
              {selectedStatus} badges. Private client assessments and undisclosed
              findings are never published.
            </p>
          </GlassCard>
        ) : (
          <motion.div
            variants={reducedMotion ? undefined : staggerContainer}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4"
          >
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                variants={reducedMotion ? undefined : cardScaleReveal}
              >
                <GlassCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#38BDF8]">
                        {item.code}
                      </span>
                      <span
                        className={cn(
                          "rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium",
                          STATUS_BADGE_STYLES[item.status]
                        )}
                      >
                        {item.status}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold text-[#F0F9FF]">
                      {item.category}
                    </h3>

                    <p className="mt-2.5 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                      {item.explanation}
                    </p>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-[#7DD3FC]/12 pt-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#7DD3FC]">
                        Methodology
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#F0F9FF]/80">
                        {item.methodology}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#22D3EE]">
                        Impact Consideration
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                        {item.impact}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        )}

        <GlassCard className="mt-8 p-6 sm:p-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-[#F0F9FF] sm:text-lg">
                  Responsible Disclosure &amp; Ethical Research Commitment
                </h3>
                <p className="mt-1 max-w-3xl text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                  All security testing and research is conducted strictly within
                  authorized scopes, controlled lab environments, or published
                  bug bounty / vulnerability disclosure programs. Private client
                  details, credentials, sensitive proof-of-concept payloads, and
                  undisclosed vulnerabilities are never shared publicly.
                </p>
              </div>
            </div>

            <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-[#7DD3FC]/20 bg-[#06111F]/80 px-3.5 py-2 font-mono text-xs text-[#7DD3FC] md:self-center">
              <Lock className="h-3.5 w-3.5 text-[#22D3EE]" />
              <span>ETHICAL SCOPE ONLY</span>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
