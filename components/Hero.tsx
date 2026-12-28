"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Lock,
  Mail,
  Shield,
  Terminal as TerminalIcon,
} from "lucide-react";
import { HERO_ORBIT_LABELS } from "@/lib/constants";
import { PROFILE_CONFIG } from "@/lib/profile";
import { EASE_CYBER } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Button } from "@/ui/Button";
import { CyberGlobeFallback } from "@/visualizations/CyberGlobeFallback";

const CyberGlobe = dynamic(
  () => import("@/visualizations/CyberGlobe").then((mod) => mod.CyberGlobe),
  {
    ssr: false,
    loading: () => <CyberGlobeFallback />,
  }
);

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState<string>(
    PROFILE_CONFIG.roles[0]
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion) {
      setDisplayedRole(PROFILE_CONFIG.roles[0]);
      return;
    }

    const currentRole = PROFILE_CONFIG.roles[roleIndex];
    const typingSpeed = isDeleting ? 34 : 62;
    const pauseDuration = 1750;

    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedRole === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && displayedRole === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE_CONFIG.roles.length);
    } else {
      timer = setTimeout(() => {
        const nextLength = isDeleting
          ? displayedRole.length - 1
          : displayedRole.length + 1;
        setDisplayedRole(currentRole.slice(0, nextLength));
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIndex, reducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouseOffset({ x, y });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_CYBER }}
          className="lg:col-span-6"
        >
          <div className="mb-5 inline-flex max-w-full items-center gap-2.5 rounded-xl border border-[#7DD3FC]/20 bg-[#0C2033]/80 px-3.5 py-2 font-mono text-xs text-[#7DD3FC] shadow-[0_0_24px_-8px_rgba(56,189,248,0.35)] sm:text-sm">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#22D3EE] shadow-[0_0_8px_#22D3EE]" />
            <span className="truncate">
              <span className="text-[#38BDF8]">root@kanagavel_sec</span>
              <span className="text-[#94A3B8]">:~$</span> whoami
            </span>
          </div>

          <h1 className="font-display tracking-tight">
            <span className="block text-xl font-medium text-[#94A3B8] sm:text-2xl">
              Hi, I&apos;m
            </span>
            <span className="mt-1 block text-4xl font-bold leading-[1.04] text-[#F0F9FF] sm:text-5xl xl:text-6xl">
              <span className="text-sky-gradient">{PROFILE_CONFIG.firstName}</span>
            </span>
            <span className="block text-4xl font-bold leading-[1.08] text-[#F0F9FF] sm:text-5xl xl:text-6xl">
              {PROFILE_CONFIG.lastName}
            </span>
          </h1>

          <div className="mt-5 flex min-h-[2.25rem] items-center gap-2 font-mono text-base font-medium text-[#7DD3FC] sm:text-lg">
            <span className="text-[#38BDF8]" aria-hidden="true">
              &gt;_
            </span>
            <span aria-live="polite">{displayedRole}</span>
            <span
              aria-hidden="true"
              className="animate-cursor inline-block h-5 w-2 rounded-[1px] bg-[#38BDF8]"
            />
          </div>

          <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-[#38BDF8]/90 sm:text-sm">
            &ldquo;{PROFILE_CONFIG.taglines.hero}&rdquo;
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-[1.05rem]">
            {PROFILE_CONFIG.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button href="#projects" variant="primary" size="lg">
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4" />
            </Button>

            <Button
              href={PROFILE_CONFIG.resumePath}
              download="Kanagavel_Muthusamy_Resume.pdf"
              variant="secondary"
              size="lg"
            >
              <Download className="h-4 w-4 text-[#7DD3FC]" />
              <span>Download Resume</span>
            </Button>

            <Button href="#contact" variant="secondary" size="lg">
              <Mail className="h-4 w-4 text-[#22D3EE]" />
              <span>Contact Me</span>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#7DD3FC]/12 pt-6">
            <a
              href={PROFILE_CONFIG.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kanagavel Muthusamy LinkedIn Profile"
              className="inline-flex items-center gap-2 rounded-xl border border-[#7DD3FC]/18 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#F0F9FF] transition-all hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10 hover:text-[#7DD3FC]"
            >
              <Linkedin className="h-4 w-4 text-[#38BDF8]" />
              <span>LinkedIn</span>
            </a>

            {PROFILE_CONFIG.contact.github ? (
              <a
                href={PROFILE_CONFIG.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kanagavel Muthusamy GitHub Profile"
                className="inline-flex items-center gap-2 rounded-xl border border-[#7DD3FC]/18 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#F0F9FF] transition-all hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10 hover:text-[#7DD3FC]"
              >
                <Github className="h-4 w-4 text-[#38BDF8]" />
                <span>GitHub</span>
              </a>
            ) : (
              <span
                title="Configure NEXT_PUBLIC_GITHUB_URL in .env.local or lib/profile.ts"
                className="inline-flex items-center gap-2 rounded-xl border border-[#7DD3FC]/12 bg-white/[0.025] px-3.5 py-2 text-xs font-medium text-[#94A3B8]"
              >
                <Github className="h-4 w-4 text-[#94A3B8]" />
                <span>GitHub (Configurable)</span>
              </span>
            )}

            <a
              href={PROFILE_CONFIG.contact.emailHref}
              aria-label="Email Kanagavel Muthusamy"
              className="inline-flex items-center gap-2 rounded-xl border border-[#7DD3FC]/18 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#F0F9FF] transition-all hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10 hover:text-[#7DD3FC]"
            >
              <Mail className="h-4 w-4 text-[#22D3EE]" />
              <span>{PROFILE_CONFIG.contact.email}</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: EASE_CYBER }}
          className="relative lg:col-span-6"
        >
          <div className="relative mx-auto flex min-h-[430px] max-w-[560px] items-center justify-center rounded-3xl border border-[#7DD3FC]/16 bg-[#091A2B]/65 p-4 backdrop-blur-xl shadow-[0_24px_80px_-24px_rgba(14,165,233,0.28)] sm:min-h-[500px] sm:p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.16),transparent_65%)]"
            />

            <div className="absolute left-4 right-4 top-4 z-20 flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#7DD3FC]/15 bg-[#06111F]/80 px-2.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-pulse-slow" />
                <span className="text-[#7DD3FC]">SEC_HQ // TELEMETRY</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#7DD3FC]/15 bg-[#06111F]/80 px-2.5 py-1">
                <Lock className="h-3 w-3 text-[#22D3EE]" />
                <span>TLS 1.3</span>
              </div>
            </div>

            <div className="relative z-10 h-[320px] w-full sm:h-[380px]">
              <CyberGlobe mouseOffset={mouseOffset} />
            </div>

            <div
              style={
                reducedMotion
                  ? undefined
                  : {
                      transform: `translate3d(${mouseOffset.x * 10}px, ${mouseOffset.y * 10}px, 0)`,
                      transition: "transform 0.2s ease-out",
                    }
              }
              className="cyber-glass absolute right-3 top-14 z-20 hidden w-56 rounded-xl p-3 shadow-lg sm:block"
            >
              <div className="mb-2 flex items-center justify-between border-b border-[#7DD3FC]/15 pb-1.5">
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-[#7DD3FC]">
                  <TerminalIcon className="h-3 w-3 text-[#38BDF8]" />
                  <span>vapt_probe.py</span>
                </span>
                <span className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]/60" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]/60" />
                </span>
              </div>
              <pre className="font-mono text-[10px] leading-relaxed text-[#94A3B8]">
                <code>
                  <span className="text-[#38BDF8]">def</span>{" "}
                  <span className="text-[#F0F9FF]">inspect_surface</span>():
                  {"\n"}  check_owasp_top10()
                  {"\n"}  validate_authz()
                </code>
              </pre>
            </div>

            <div
              style={
                reducedMotion
                  ? undefined
                  : {
                      transform: `translate3d(${-mouseOffset.x * 12}px, ${-mouseOffset.y * 8}px, 0)`,
                      transition: "transform 0.2s ease-out",
                    }
              }
              className="cyber-glass absolute bottom-14 left-3 z-20 hidden w-60 rounded-xl p-3 shadow-lg sm:block"
            >
              <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]">
                <span className="flex items-center gap-1.5 text-[#7DD3FC]">
                  <Activity className="h-3 w-3 text-[#22D3EE]" />
                  <span>API REQUEST TRACE</span>
                </span>
                <span className="rounded bg-[#38BDF8]/15 px-1.5 py-0.5 text-[9px] text-[#38BDF8]">
                  200 OK
                </span>
              </div>
              <div className="space-y-1 font-mono text-[10px] text-[#94A3B8]">
                <div className="flex items-center justify-between">
                  <span className="text-[#F0F9FF]">GET /api/v1/session</span>
                  <span className="text-[#22D3EE]">HttpOnly</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#F0F9FF]">CSP / HSTS</span>
                  <span className="text-[#7DD3FC]">Verified</span>
                </div>
              </div>
            </div>

            <div className="absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-center gap-1.5">
              {HERO_ORBIT_LABELS.map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1 rounded-md border border-[#7DD3FC]/20 bg-[#06111F]/85 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#7DD3FC]"
                >
                  <Shield className="h-2.5 w-2.5 text-[#38BDF8]" />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
