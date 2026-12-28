"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, MapPin, Shield, SlidersHorizontal } from "lucide-react";
import { ABOUT_STATS, PROFILE_CONFIG } from "@/lib/profile";
import {
  cardScaleReveal,
  fadeUpVariant,
  staggerContainer,
  VIEWPORT_ONCE,
} from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { GlassCard } from "@/ui/GlassCard";
import { SectionHeading } from "@/ui/SectionHeading";
import { SkillBadge } from "@/ui/SkillBadge";

export function About() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 // ABOUT ME"
          title="Understanding systems before"
          highlight="breaking assumptions."
          subtitle={PROFILE_CONFIG.taglines.brand}
        />

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            variants={reducedMotion ? undefined : fadeUpVariant}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-7"
          >
            <GlassCard className="p-6 sm:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#7DD3FC]/14 pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-[#38BDF8]/30 bg-[#06111F]">
                    <Image
                      src="/images/kanagavel-sec-badge.svg"
                      alt="kanagavel_sec emblem"
                      fill
                      sizes="48px"
                      className="object-cover p-1"
                    />
                  </div>
                  <div>
                    <p className="font-display text-lg font-semibold text-[#F0F9FF]">
                      {PROFILE_CONFIG.fullName}
                    </p>
                    <p className="font-mono text-xs text-[#7DD3FC]">
                      {PROFILE_CONFIG.title} · {PROFILE_CONFIG.brand}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#7DD3FC]/15 bg-[#06111F]/70 px-3 py-1.5 font-mono text-xs text-[#94A3B8]">
                  <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>{PROFILE_CONFIG.location}</span>
                </span>
              </div>

              <h3 className="font-display text-xl font-semibold leading-snug text-[#F0F9FF] sm:text-2xl">
                {PROFILE_CONFIG.aboutHeading}
              </h3>

              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                {PROFILE_CONFIG.aboutBio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {PROFILE_CONFIG.aboutHighlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-[#7DD3FC]/12 bg-[#06111F]/55 px-3.5 py-2.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                    <span className="text-xs font-medium text-[#F0F9FF]/90 sm:text-sm">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          <div className="space-y-6 lg:col-span-5">
            <motion.div
              variants={reducedMotion ? undefined : staggerContainer}
              initial={reducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {ABOUT_STATS.map((stat) => (
                <motion.div
                  key={stat.id}
                  variants={reducedMotion ? undefined : cardScaleReveal}
                >
                  <GlassCard className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
                        {stat.label}
                      </span>
                      {stat.isConfigurable && (
                        <span
                          title="Editable configuration value in lib/profile.ts"
                          className="inline-flex items-center gap-1 rounded border border-[#7DD3FC]/20 bg-[#38BDF8]/10 px-1.5 py-0.5 font-mono text-[10px] text-[#7DD3FC]"
                        >
                          <SlidersHorizontal className="h-2.5 w-2.5" />
                          <span>Config</span>
                        </span>
                      )}
                    </div>
                    <p className="mt-2 font-display text-3xl font-bold text-sky-gradient">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                      {stat.note}
                    </p>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>

            <GlassCard className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#7DD3FC]">
                  <Shield className="h-4 w-4 text-[#38BDF8]" />
                  <span>Core Security Domains</span>
                </div>
                <span className="font-mono text-[11px] text-[#94A3B8]">
                  Active Focus
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  "Web App Security",
                  "VAPT",
                  "OWASP Top 10",
                  "Burp Suite",
                  "API Security",
                  "Python & Flask",
                  "Bug Hunting",
                  "Digital Forensics",
                  "Autopsy & FTK Imager",
                  "Linux Systems",
                ].map((badge) => (
                  <SkillBadge key={badge} label={badge} variant="accent" />
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
