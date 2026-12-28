"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { EXPERIENCE_TIMELINE } from "@/lib/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { GlassCard } from "@/ui/GlassCard";
import { SectionHeading } from "@/ui/SectionHeading";
import { SkillBadge } from "@/ui/SkillBadge";

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 75%",
              end: "bottom 75%",
              scrub: 0.4,
            },
          }
        );
      }

      gsap.from(".experience-card", {
        opacity: 0,
        y: 28,
        duration: 0.65,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="experience" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 // EXPERIENCE"
          title="Professional experience &"
          highlight="practical exposure."
          subtitle="Hands-on Cybersecurity Analyst experience, internship foundations, and practical security workflows. Employment dates remain configurable until confirmed."
        />

        <div ref={containerRef} className="relative mt-14 pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] bg-[#7DD3FC]/15 sm:left-4"
          />

          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] bg-gradient-to-b from-[#22D3EE] via-[#38BDF8] to-[#0EA5E9] shadow-[0_0_12px_rgba(56,189,248,0.6)] sm:left-4"
          />

          <div className="space-y-8">
            {EXPERIENCE_TIMELINE.map((entry, idx) => (
              <div key={entry.id} className="experience-card relative">
                <div
                  aria-hidden="true"
                  className="absolute -left-[22px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#38BDF8] bg-[#06111F] shadow-[0_0_14px_rgba(56,189,248,0.65)] sm:-left-[30px]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
                </div>

                <GlassCard className="p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-[#7DD3FC]/12 pb-5 md:flex-row md:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#7DD3FC]">
                          <Briefcase className="h-3 w-3 text-[#38BDF8]" />
                          <span>{entry.type}</span>
                        </span>
                        <span className="font-mono text-xs text-[#94A3B8]">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-[#F0F9FF] sm:text-2xl">
                        {entry.position}
                      </h3>
                      <p className="mt-1 text-base font-medium text-[#38BDF8]">
                        {entry.company}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-2 md:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#7DD3FC]/18 bg-[#06111F]/80 px-3 py-1.5 font-mono text-xs text-[#7DD3FC]">
                        <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" />
                        <span>{entry.period}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
                        <MapPin className="h-3.5 w-3.5 text-[#22D3EE]" />
                        <span>{entry.location}</span>
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {entry.summary}
                  </p>

                  <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {entry.responsibilities.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl border border-[#7DD3FC]/10 bg-[#06111F]/55 px-3.5 py-2.5"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                        <span className="text-xs font-medium text-[#F0F9FF]/90 sm:text-sm">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <SkillBadge key={tag} label={tag} variant="subtle" />
                    ))}
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
