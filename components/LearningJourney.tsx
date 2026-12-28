"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { LEARNING_JOURNEY } from "@/lib/profile";
import { cardScaleReveal, staggerContainer, VIEWPORT_ONCE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { GlassCard } from "@/ui/GlassCard";
import { SectionHeading } from "@/ui/SectionHeading";

export function LearningJourney() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="learning" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="08 // CORE COMPETENCY LEVEL"
          title="Cybersecurity domain"
          highlight="proficiency."
        />

        <motion.div
          variants={reducedMotion ? undefined : staggerContainer}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {LEARNING_JOURNEY.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={reducedMotion ? undefined : cardScaleReveal}
            >
              <GlassCard className="flex h-full flex-col justify-between p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#94A3B8]">
                    0{idx + 1} · {item.track}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#7DD3FC]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                    <span>{item.level}</span>
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#7DD3FC]/20 bg-[#06111F]/80 text-[#38BDF8]">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug text-[#F0F9FF]">
                    {item.topic}
                  </h3>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
