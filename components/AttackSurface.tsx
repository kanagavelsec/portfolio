"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Activity, Check, ShieldAlert, Target } from "lucide-react";
import { ATTACK_SURFACE_NODES } from "@/lib/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/ui/GlassCard";
import { SectionHeading } from "@/ui/SectionHeading";
import { NetworkGraph } from "@/visualizations/NetworkGraph";

export function AttackSurface() {
  const [activeNodeId, setActiveNodeId] = useState<string>(
    ATTACK_SURFACE_NODES[0].id
  );
  const reducedMotion = useReducedMotion();

  const activeNode =
    ATTACK_SURFACE_NODES.find((node) => node.id === activeNodeId) ??
    ATTACK_SURFACE_NODES[0];

  return (
    <section id="attack-surface" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 // ATTACK SURFACE MAP"
          title="Interactive cyber"
          highlight="attack surface."
          subtitle="An illustrative web application security model mapping key trust boundaries, entry points, and assessment focus areas."
        />

        <div className="mt-8 flex flex-wrap gap-2">
          {ATTACK_SURFACE_NODES.map((node) => {
            const isSelected = node.id === activeNodeId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveNodeId(node.id)}
                className={cn(
                  "rounded-xl px-3 py-1.5 font-mono text-xs transition-all",
                  isSelected
                    ? "border border-[#22D3EE]/60 bg-[#38BDF8]/15 text-[#F0F9FF] shadow-[0_0_16px_-4px_rgba(34,211,238,0.45)]"
                    : "border border-[#7DD3FC]/15 bg-[#0C2033]/60 text-[#94A3B8] hover:border-[#38BDF8]/40 hover:text-[#7DD3FC]"
                )}
              >
                {node.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <GlassCard className="p-4 sm:p-6">
              <div className="mb-3 flex items-center justify-between border-b border-[#7DD3FC]/12 pb-3 font-mono text-xs text-[#94A3B8]">
                <span className="flex items-center gap-2 text-[#7DD3FC]">
                  <Activity className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>SURFACE_TOPOLOGY // ILLUSTRATIVE MODEL</span>
                </span>
                <span className="rounded border border-[#7DD3FC]/20 bg-[#06111F]/80 px-2 py-0.5 text-[10px] text-[#38BDF8]">
                  8 NODES ACTIVE
                </span>
              </div>

              <NetworkGraph
                nodes={ATTACK_SURFACE_NODES}
                activeNodeId={activeNodeId}
                onSelectNode={setActiveNodeId}
              />
            </GlassCard>
          </div>

          <div className="lg:col-span-5">
            <GlassCard className="p-6 sm:p-8">
              <div className="mb-4 flex items-center justify-between border-b border-[#7DD3FC]/14 pb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[#7DD3FC]">
                  <Target className="h-4 w-4 text-[#22D3EE]" />
                  <span>NODE INSPECTOR</span>
                </div>
                <span className="rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-[11px] text-[#38BDF8]">
                  {activeNode.category}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 font-mono text-xs font-bold text-[#22D3EE]">
                      {activeNode.shortLabel}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#F0F9FF]">
                        {activeNode.label}
                      </h3>
                      <p className="font-mono text-xs text-[#94A3B8]">
                        Connected to: WEB APPLICATION
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {activeNode.description}
                  </p>

                  <div className="mt-6">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#7DD3FC]">
                      Security Testing Areas
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {activeNode.testingAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-start gap-2.5 rounded-xl border border-[#7DD3FC]/12 bg-[#06111F]/65 px-3.5 py-2.5 text-xs text-[#F0F9FF]/90 sm:text-sm"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 rounded-xl border border-[#38BDF8]/20 bg-[#38BDF8]/5 p-4">
                    <div className="flex items-center gap-2 font-mono text-xs text-[#38BDF8]">
                      <ShieldAlert className="h-4 w-4" />
                      <span>Primary Risk Focus</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#F0F9FF]/85 sm:text-sm">
                      {activeNode.riskFocus}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <p className="mt-5 font-mono text-[11px] text-[#94A3B8]/80">
                Note: This visualization is an illustrative security architecture
                model and does not perform active network scanning.
              </p>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
