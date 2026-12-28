"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  FileSearch,
  HardDrive,
  Hash,
  Layers,
  Shield,
} from "lucide-react";
import { FORENSIC_CAPABILITIES } from "@/lib/profile";
import { cardScaleReveal, staggerContainer, VIEWPORT_ONCE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/ui/GlassCard";
import { SectionHeading } from "@/ui/SectionHeading";

type ForensicTabId = "image" | "filesystem" | "timeline" | "metadata";

const WORKSTATION_TABS: {
  id: ForensicTabId;
  label: string;
  icon: React.ElementType;
  heading: string;
  tool: string;
  entries: { key: string; value: string; tag: string }[];
}[] = [
  {
    id: "image",
    label: "Disk Image (E01)",
    icon: HardDrive,
    heading: "Forensic Acquisition Verification",
    tool: "FTK IMAGER",
    entries: [
      {
        key: "Evidence Format",
        value: "EnCase E01 (Read-Only Verified Acquisition)",
        tag: "PRESERVED",
      },
      {
        key: "Integrity Check",
        value: "MD5 & SHA-256 pre/post-acquisition hash match",
        tag: "VERIFIED",
      },
      {
        key: "Write Protection",
        value: "Non-destructive imaging workflow preserving source media",
        tag: "READ-ONLY",
      },
    ],
  },
  {
    id: "filesystem",
    label: "File System Tree",
    icon: Layers,
    heading: "Partition & Directory Inspection",
    tool: "AUTOPSY",
    entries: [
      {
        key: "File System Scope",
        value: "NTFS / FAT32 / EXT4 structure & allocation analysis",
        tag: "PARSED",
      },
      {
        key: "Artifact Recovery",
        value: "Inspecting unallocated space & deleted file entries",
        tag: "INSPECTED",
      },
      {
        key: "Registry & Logs",
        value: "Examining system artifacts and user activity traces",
        tag: "INDEXED",
      },
    ],
  },
  {
    id: "timeline",
    label: "Timeline Log",
    icon: Clock,
    heading: "MACB Timestamp Correlation",
    tool: "AUTOPSY TIMELINE",
    entries: [
      {
        key: "Modified / Accessed",
        value: "Cross-checking file creation vs modification sequences",
        tag: "TIMELINE",
      },
      {
        key: "Event Clustering",
        value: "Grouping bursts of file system activity around incidents",
        tag: "CORRELATED",
      },
      {
        key: "Case Notes",
        value: "Documenting chronological findings with evidence paths",
        tag: "LOGGED",
      },
    ],
  },
  {
    id: "metadata",
    label: "Metadata & Hashes",
    icon: Hash,
    heading: "File Provenance & Hash Analysis",
    tool: "AUTOPSY + FTK IMAGER",
    entries: [
      {
        key: "Document Metadata",
        value: "Inspecting author fields, software tags & embedded EXIF",
        tag: "EXTRACTED",
      },
      {
        key: "Cryptographic Digest",
        value: "Hashing artifacts for reproducible chain-of-custody logs",
        tag: "SHA-256",
      },
      {
        key: "Documentation",
        value: "Structured forensic report capturing methodology & scope",
        tag: "REPORT",
      },
    ],
  },
];

export function DigitalForensics() {
  const [activeTab, setActiveTab] = useState<ForensicTabId>("image");
  const reducedMotion = useReducedMotion();

  const currentTab =
    WORKSTATION_TABS.find((tab) => tab.id === activeTab) ?? WORKSTATION_TABS[0];

  return (
    <section id="forensics" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="07 // DIGITAL FORENSICS"
          title="Beyond penetration testing."
          highlight="Into digital evidence."
          subtitle="Building practical digital forensics and incident investigation skills across evidence acquisition, disk imaging, file system analysis, and forensic documentation."
        />

        <GlassCard className="mt-10 overflow-hidden p-0">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#7DD3FC]/15 bg-[#091A2B]/90 px-5 py-4 sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 text-[#22D3EE]">
                <FileSearch className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#7DD3FC]">
                  FORENSIC WORKSTATION INTERFACE
                </p>
                <p className="text-xs text-[#94A3B8]">
                  Illustrative lab inspection model · Autopsy &amp; FTK Imager
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3 py-1 font-mono text-xs font-semibold text-[#7DD3FC]">
                AUTOPSY
              </span>
              <span className="rounded-lg border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3 py-1 font-mono text-xs font-semibold text-[#22D3EE]">
                FTK IMAGER
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-12">
            <div className="border-b border-[#7DD3FC]/14 bg-[#06111F]/55 p-5 sm:p-6 lg:col-span-5 lg:border-b-0 lg:border-r">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                Inspection Modules
              </p>

              <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {WORKSTATION_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        "flex items-center justify-between rounded-xl border px-3.5 py-3 text-left transition-all",
                        isActive
                          ? "border-[#38BDF8]/50 bg-[#38BDF8]/12 text-[#F0F9FF] shadow-[0_0_18px_-6px_rgba(56,189,248,0.45)]"
                          : "border-[#7DD3FC]/12 bg-[#0C2033]/40 text-[#94A3B8] hover:border-[#38BDF8]/30 hover:text-[#F0F9FF]"
                      )}
                    >
                      <span className="flex items-center gap-2.5 text-xs font-medium sm:text-sm">
                        <Icon
                          className={cn(
                            "h-4 w-4",
                            isActive ? "text-[#22D3EE]" : "text-[#38BDF8]/70"
                          )}
                        />
                        <span>{tab.label}</span>
                      </span>
                      <span className="font-mono text-[10px] text-[#7DD3FC]">
                        {isActive ? "ACTIVE" : "VIEW"}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 rounded-xl border border-[#7DD3FC]/14 bg-[#091A2B]/70 p-4">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-[#7DD3FC]">DISK PARTITION LAYOUT</span>
                  <span className="text-[#94A3B8]">E01 SNAPSHOT</span>
                </div>
                <div className="mt-3 flex h-4 overflow-hidden rounded-md border border-[#7DD3FC]/20 bg-[#06111F]">
                  <div className="w-[15%] bg-[#0EA5E9]/70" title="Boot / EFI" />
                  <div
                    className="w-[55%] border-l border-[#06111F] bg-[#38BDF8]/65"
                    title="Primary File System"
                  />
                  <div
                    className="w-[20%] border-l border-[#06111F] bg-[#22D3EE]/50"
                    title="Unallocated Space"
                  />
                  <div
                    className="w-[10%] border-l border-[#06111F] bg-[#7DD3FC]/25"
                    title="Slack / Metadata"
                  />
                </div>
                <div className="mt-2.5 flex flex-wrap gap-3 font-mono text-[10px] text-[#94A3B8]">
                  <span className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-sm bg-[#0EA5E9]" /> Boot
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-sm bg-[#38BDF8]" /> FS Data
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-sm bg-[#22D3EE]" />{" "}
                    Unallocated
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-sm bg-[#7DD3FC]/40" />{" "}
                    Metadata
                  </span>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-7 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#7DD3FC]/12 pb-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                    {currentTab.tool}
                  </span>
                  <h3 className="mt-0.5 font-display text-xl font-bold text-[#F0F9FF]">
                    {currentTab.heading}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#7DD3FC]/18 bg-[#06111F]/80 px-2.5 py-1 font-mono text-[11px] text-[#7DD3FC]">
                  <Shield className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>Integrity First</span>
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                {currentTab.entries.map((entry) => (
                  <div
                    key={entry.key}
                    className="rounded-xl border border-[#7DD3FC]/12 bg-[#06111F]/70 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#7DD3FC]">
                        {entry.key}
                      </span>
                      <span className="rounded border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-[10px] text-[#38BDF8]">
                        {entry.tag}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                      {entry.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-[#7DD3FC]/15 bg-[#091A2B]/70 p-4 text-xs leading-relaxed text-[#94A3B8]">
                <span className="font-mono font-semibold text-[#7DD3FC]">
                  Forensic Methodology:{" "}
                </span>
                Evidence acquisition, cryptographic hashing, file system
                examination, and investigation documentation modeled on Autopsy
                and FTK Imager workflows.
              </div>
            </div>
          </div>
        </GlassCard>

        <motion.div
          variants={reducedMotion ? undefined : staggerContainer}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {FORENSIC_CAPABILITIES.map((cap) => (
            <motion.div
              key={cap.id}
              variants={reducedMotion ? undefined : cardScaleReveal}
            >
              <GlassCard className="flex h-full flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#38BDF8]">
                      {cap.workflowStep}
                    </span>
                    <span className="rounded border border-[#7DD3FC]/20 bg-[#06111F]/80 px-2 py-0.5 font-mono text-[10px] text-[#7DD3FC]">
                      {cap.artifactType}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#F0F9FF]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                    {cap.description}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
