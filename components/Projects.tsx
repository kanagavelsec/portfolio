"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  FlaskConical,
  Github,
} from "lucide-react";
import { PROJECTS } from "@/lib/projects";
import { cardScaleReveal, staggerContainer, VIEWPORT_ONCE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { GlassCard } from "@/ui/GlassCard";
import { SectionHeading } from "@/ui/SectionHeading";
import { SkillBadge } from "@/ui/SkillBadge";

function ProjectSchematic({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg
          viewBox="0 0 340 120"
          className="h-28 w-full"
          role="img"
          aria-label="Vulnerability Scanner Pro pipeline schematic"
        >
          <rect
            x="14"
            y="34"
            width="76"
            height="52"
            rx="10"
            fill="#06111F"
            stroke="#38BDF8"
            strokeOpacity="0.55"
          />
          <text
            x="52"
            y="57"
            textAnchor="middle"
            className="fill-[#7DD3FC] font-mono text-[9px]"
          >
            NMAP
          </text>
          <text
            x="52"
            y="71"
            textAnchor="middle"
            className="fill-[#94A3B8] font-mono text-[8px]"
          >
            Scanner
          </text>

          <line
            x1="90"
            y1="60"
            x2="130"
            y2="60"
            stroke="#38BDF8"
            strokeDasharray="4 3"
          />
          <rect
            x="130"
            y="26"
            width="84"
            height="68"
            rx="10"
            fill="#091A2B"
            stroke="#22D3EE"
            strokeOpacity="0.65"
          />
          <text
            x="172"
            y="54"
            textAnchor="middle"
            className="fill-[#F0F9FF] font-mono text-[9px] font-bold"
          >
            FLASK API
          </text>
          <text
            x="172"
            y="70"
            textAnchor="middle"
            className="fill-[#38BDF8] font-mono text-[8px]"
          >
            Orchestrator
          </text>

          <line
            x1="214"
            y1="60"
            x2="250"
            y2="60"
            stroke="#22D3EE"
            strokeDasharray="4 3"
          />
          <rect
            x="250"
            y="34"
            width="76"
            height="52"
            rx="10"
            fill="#06111F"
            stroke="#7DD3FC"
            strokeOpacity="0.5"
          />
          <text
            x="288"
            y="57"
            textAnchor="middle"
            className="fill-[#7DD3FC] font-mono text-[9px]"
          >
            MONGODB
          </text>
          <text
            x="288"
            y="71"
            textAnchor="middle"
            className="fill-[#94A3B8] font-mono text-[8px]"
          >
            Reports
          </text>
        </svg>
      );
    case 1:
      return (
        <svg
          viewBox="0 0 340 120"
          className="h-28 w-full"
          role="img"
          aria-label="Web Application Security Lab proxy intercept schematic"
        >
          <rect
            x="18"
            y="36"
            width="72"
            height="48"
            rx="10"
            fill="#06111F"
            stroke="#7DD3FC"
            strokeOpacity="0.45"
          />
          <text
            x="54"
            y="64"
            textAnchor="middle"
            className="fill-[#F0F9FF] font-mono text-[9px]"
          >
            CLIENT
          </text>
          <line x1="90" y1="60" x2="128" y2="60" stroke="#38BDF8" />
          <rect
            x="128"
            y="24"
            width="88"
            height="72"
            rx="12"
            fill="#091A2B"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
          <text
            x="172"
            y="54"
            textAnchor="middle"
            className="fill-[#22D3EE] font-mono text-[9px] font-bold"
          >
            BURP / ZAP
          </text>
          <text
            x="172"
            y="70"
            textAnchor="middle"
            className="fill-[#94A3B8] font-mono text-[8px]"
          >
            HTTP Intercept
          </text>
          <line x1="216" y1="60" x2="252" y2="60" stroke="#22D3EE" />
          <rect
            x="252"
            y="36"
            width="70"
            height="48"
            rx="10"
            fill="#06111F"
            stroke="#22D3EE"
            strokeOpacity="0.55"
          />
          <text
            x="287"
            y="64"
            textAnchor="middle"
            className="fill-[#7DD3FC] font-mono text-[9px]"
          >
            DVWA LAB
          </text>
        </svg>
      );
    default:
      return (
        <svg
          viewBox="0 0 340 120"
          className="h-28 w-full"
          role="img"
          aria-label="Digital Forensics Lab evidence inspection schematic"
        >
          <rect
            x="20"
            y="28"
            width="86"
            height="64"
            rx="10"
            fill="#06111F"
            stroke="#22D3EE"
            strokeOpacity="0.55"
          />
          <text
            x="63"
            y="56"
            textAnchor="middle"
            className="fill-[#22D3EE] font-mono text-[9px] font-bold"
          >
            FTK IMAGER
          </text>
          <text
            x="63"
            y="71"
            textAnchor="middle"
            className="fill-[#94A3B8] font-mono text-[8px]"
          >
            E01 + SHA256
          </text>
          <line
            x1="106"
            y1="60"
            x2="146"
            y2="60"
            stroke="#38BDF8"
            strokeDasharray="4 3"
          />
          <rect
            x="146"
            y="24"
            width="90"
            height="72"
            rx="10"
            fill="#091A2B"
            stroke="#38BDF8"
            strokeOpacity="0.65"
          />
          <text
            x="191"
            y="56"
            textAnchor="middle"
            className="fill-[#F0F9FF] font-mono text-[9px] font-bold"
          >
            AUTOPSY
          </text>
          <text
            x="191"
            y="71"
            textAnchor="middle"
            className="fill-[#7DD3FC] font-mono text-[8px]"
          >
            FS &amp; Timeline
          </text>
          <line
            x1="236"
            y1="60"
            x2="262"
            y2="60"
            stroke="#7DD3FC"
            strokeOpacity="0.5"
          />
          <rect
            x="262"
            y="36"
            width="62"
            height="48"
            rx="8"
            fill="#06111F"
            stroke="#7DD3FC"
            strokeOpacity="0.4"
          />
          <text
            x="293"
            y="63"
            textAnchor="middle"
            className="fill-[#94A3B8] font-mono text-[8.5px]"
          >
            CASE LOG
          </text>
        </svg>
      );
  }
}

export function Projects() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="projects" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="06 // SECURITY PROJECTS"
          title="Practical security tools &"
          highlight="controlled labs."
          subtitle="Hands-on security tools and controlled labs across vulnerability scanning, web application testing, and digital forensics."
        />

        <motion.div
          variants={reducedMotion ? undefined : staggerContainer}
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-10 grid gap-6 lg:grid-cols-3"
        >
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              variants={reducedMotion ? undefined : cardScaleReveal}
            >
              <GlassCard
                enableTilt
                className="flex h-full flex-col justify-between p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 font-mono text-xs font-bold text-[#7DD3FC]">
                        {project.number}
                      </span>
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                          {project.category}
                        </span>
                        <h3 className="font-display text-xl font-bold text-[#F0F9FF] sm:text-2xl">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <FolderGit2 className="h-5 w-5 shrink-0 text-[#7DD3FC]/60" />
                  </div>

                  <div className="mt-5 rounded-xl border border-[#7DD3FC]/12 bg-[#06111F]/75 p-3">
                    <div className="mb-1 flex items-center justify-between px-1 font-mono text-[10px] text-[#94A3B8]">
                      <span>SYSTEM ARCHITECTURE</span>
                      <span className="text-[#38BDF8]">
                        {project.architectureLabel}
                      </span>
                    </div>
                    <ProjectSchematic index={index} />
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-xs text-[#F0F9FF]/85 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22D3EE]" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#7DD3FC]/12 pt-5">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <SkillBadge key={tech} label={tech} variant="accent" />
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-[#7DD3FC]/25 bg-white/[0.045] px-4 py-2 text-xs font-medium text-[#F0F9FF] transition-all hover:border-[#38BDF8]/60 hover:bg-[#38BDF8]/10 hover:text-[#7DD3FC]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Source Code</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span
                        title="Configure repository URL in lib/projects.ts once published"
                        className="inline-flex items-center gap-2 rounded-xl border border-[#7DD3FC]/12 bg-[#06111F]/65 px-3.5 py-2 font-mono text-[11px] text-[#94A3B8]"
                      >
                        <Github className="h-3.5 w-3.5 text-[#7DD3FC]/70" />
                        <span>Repo Link Configurable</span>
                      </span>
                    )}

                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-4 py-2 text-xs font-medium text-[#7DD3FC] transition-all hover:border-[#22D3EE]/60 hover:bg-[#38BDF8]/20"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#7DD3FC]/12 bg-[#06111F]/65 px-3.5 py-2 font-mono text-[11px] text-[#94A3B8]">
                        <FlaskConical className="h-3.5 w-3.5 text-[#38BDF8]" />
                        <span>Local / Controlled Lab</span>
                      </span>
                    )}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
