"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Code2,
  Crosshair,
  HardDrive,
  Radar,
  ShieldAlert,
  Terminal,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/lib/profile";
import { cardScaleReveal, staggerContainer, VIEWPORT_ONCE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/ui/GlassCard";
import { SectionHeading } from "@/ui/SectionHeading";
import { SkillBadge } from "@/ui/SkillBadge";

const iconMap: Record<SkillCategory["iconName"], React.ElementType> = {
  ShieldAlert,
  Radar,
  Crosshair,
  Code2,
  Terminal,
  HardDriveSearch: HardDrive,
  Wrench,
};

const accentMap: Record<
  SkillCategory["accent"],
  { border: string; iconBg: string; iconText: string }
> = {
  sky: {
    border: "border-[#38BDF8]/30",
    iconBg: "bg-[#38BDF8]/12",
    iconText: "text-[#38BDF8]",
  },
  cyan: {
    border: "border-[#22D3EE]/30",
    iconBg: "bg-[#22D3EE]/12",
    iconText: "text-[#22D3EE]",
  },
  electric: {
    border: "border-[#0EA5E9]/30",
    iconBg: "bg-[#0EA5E9]/12",
    iconText: "text-[#0EA5E9]",
  },
  light: {
    border: "border-[#7DD3FC]/30",
    iconBg: "bg-[#7DD3FC]/12",
    iconText: "text-[#7DD3FC]",
  },
};

export function Skills() {
  const reducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({
    "web-app-security": true,
  });

  const toggleExpand = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 // TECHNICAL SKILLS"
          title="Security & technical"
          highlight="capabilities."
          subtitle="A practical toolchain spanning web application penetration testing, reconnaissance, Python scripting, Linux environments, and digital forensics."
        />

        <div
          role="tablist"
          aria-label="Filter technical skill categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "rounded-xl px-3.5 py-2 font-mono text-xs transition-all",
              selectedCategory === "all"
                ? "border border-[#38BDF8]/50 bg-[#38BDF8]/15 text-[#F0F9FF] shadow-[0_0_16px_-4px_rgba(56,189,248,0.4)]"
                : "border border-[#7DD3FC]/15 bg-[#0C2033]/60 text-[#94A3B8] hover:border-[#38BDF8]/35 hover:text-[#F0F9FF]"
            )}
          >
            All Domains ({SKILL_CATEGORIES.length})
          </button>

          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={cn(
                "rounded-xl px-3.5 py-2 font-mono text-xs transition-all",
                selectedCategory === category.id
                  ? "border border-[#38BDF8]/50 bg-[#38BDF8]/15 text-[#F0F9FF] shadow-[0_0_16px_-4px_rgba(56,189,248,0.4)]"
                  : "border border-[#7DD3FC]/15 bg-[#0C2033]/60 text-[#94A3B8] hover:border-[#38BDF8]/35 hover:text-[#F0F9FF]"
              )}
            >
              {category.title}
            </button>
          ))}
        </div>

        <motion.div
          variants={reducedMotion ? undefined : staggerContainer}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleCategories.map((category) => {
            const Icon = iconMap[category.iconName];
            const accent = accentMap[category.accent];
            const isExpanded = Boolean(expandedCards[category.id]);

            return (
              <motion.div
                key={category.id}
                variants={reducedMotion ? undefined : cardScaleReveal}
              >
                <GlassCard className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3.5">
                        <div
                          className={cn(
                            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border",
                            accent.border,
                            accent.iconBg,
                            accent.iconText
                          )}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-semibold text-[#F0F9FF]">
                            {category.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#94A3B8]">
                            {category.subtitle}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleExpand(category.id)}
                        aria-expanded={isExpanded}
                        aria-label={`Toggle details for ${category.title}`}
                        className="rounded-lg border border-[#7DD3FC]/15 bg-[#06111F]/70 p-1.5 text-[#94A3B8] transition-colors hover:border-[#38BDF8]/40 hover:text-[#7DD3FC]"
                      >
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform duration-200",
                            isExpanded && "rotate-180 text-[#38BDF8]"
                          )}
                        />
                      </button>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <SkillBadge key={skill} label={skill} />
                      ))}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-5 border-t border-[#7DD3FC]/12 pt-4">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                        Practical Focus
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                        {category.focusNote}
                      </p>
                    </div>
                  )}
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
