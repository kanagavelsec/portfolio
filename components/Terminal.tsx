"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, CornerDownLeft, RotateCcw, Terminal as TerminalIcon } from "lucide-react";
import { TERMINAL_COMMANDS, type TerminalCommand } from "@/lib/constants";
import {
  FORENSIC_CAPABILITIES,
  PROFILE_CONFIG,
  RESEARCH_ITEMS,
  SKILL_CATEGORIES,
  VERIFIED_CERTIFICATIONS,
  EXPERIENCE_TIMELINE,
} from "@/lib/profile";
import { PROJECTS } from "@/lib/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/ui/GlassCard";
import { SectionHeading } from "@/ui/SectionHeading";

interface TerminalLine {
  text: string;
  tone?: "accent" | "cyan" | "muted" | "default" | "error";
}

interface TerminalEntry {
  id: string;
  command: string;
  lines: TerminalLine[];
}

function buildCommandOutput(rawInput: string): TerminalLine[] {
  const cmd = rawInput.trim().toLowerCase();

  switch (cmd as TerminalCommand) {
    case "help":
      return [
        { text: "Available interactive commands:", tone: "accent" },
        { text: "  help            Display all available commands", tone: "default" },
        { text: "  whoami          Display professional identity", tone: "default" },
        { text: "  skills          Display technical skills", tone: "default" },
        { text: "  experience      Display professional experience", tone: "default" },
        { text: "  projects        Display personal projects", tone: "default" },
        { text: "  research        Display cybersecurity research interests", tone: "default" },
        { text: "  tools           Display security tools", tone: "default" },
        { text: "  forensics       Display digital forensics knowledge", tone: "default" },
        { text: "  certifications  Display verified certifications only", tone: "default" },
        { text: "  contact         Display email, phone, and LinkedIn", tone: "default" },
        { text: "  social          Display social links", tone: "default" },
        { text: "  clear           Clear the terminal output", tone: "default" },
        { text: "Tip: Press Tab for autocomplete or Up/Down for command history.", tone: "muted" },
      ];

    case "whoami":
      return [
        { text: `${PROFILE_CONFIG.fullName} (${PROFILE_CONFIG.brand})`, tone: "cyan" },
        { text: `Role     : ${PROFILE_CONFIG.title}`, tone: "default" },
        { text: `Location : ${PROFILE_CONFIG.location}`, tone: "default" },
        { text: `Tagline  : "${PROFILE_CONFIG.taglines.brand}"`, tone: "accent" },
        { text: "Identity :", tone: "muted" },
        ...PROFILE_CONFIG.roles.map((r) => ({ text: `  [+] ${r}`, tone: "default" as const })),
      ];

    case "skills":
      return [
        { text: "Core Cybersecurity & Technical Skills:", tone: "accent" },
        { text: "  [+] Web Application Security (OWASP Top 10, SQLi, XSS, IDOR, CSRF)", tone: "default" },
        { text: "  [+] VAPT & Manual Vulnerability Validation", tone: "default" },
        { text: "  [+] Burp Suite", tone: "default" },
        { text: "  [+] Nmap & Reconnaissance (Shodan, Nikto, OWASP ZAP)", tone: "default" },
        { text: "  [+] Nessus", tone: "default" },
        { text: "  [+] Metasploit & SQLmap", tone: "default" },
        { text: "  [+] Python, Flask, JavaScript, MongoDB", tone: "default" },
        { text: "  [+] Kali Linux, Parrot Security OS, Linux, macOS", tone: "default" },
        { text: "  [+] API Security & GraphQL Security", tone: "default" },
        { text: "  [+] Digital Forensics (Autopsy, FTK Imager)", tone: "cyan" },
      ];

    case "experience":
      return [
        { text: "Professional Experience & Practical Exposure:", tone: "accent" },
        ...EXPERIENCE_TIMELINE.flatMap((exp) => [
          {
            text: `  [*] ${exp.position} — ${exp.company} (${exp.location})`,
            tone: "cyan" as const,
          },
          { text: `      Status: ${exp.period}`, tone: "muted" as const },
        ]),
      ];

    case "projects":
      return [
        { text: "Featured Security Projects:", tone: "accent" },
        ...PROJECTS.flatMap((proj) => [
          {
            text: `  [${proj.number}] ${proj.title} (${proj.technologies.join(", ")})`,
            tone: "cyan" as const,
          },
          { text: `      ${proj.description}`, tone: "default" as const },
        ]),
      ];

    case "research":
      return [
        { text: "Security Research Focus Areas:", tone: "accent" },
        ...RESEARCH_ITEMS.map((item) => ({
          text: `  [${item.code}] ${item.category} — Status: ${item.status}`,
          tone: "default" as const,
        })),
        {
          text: "Note: Responsible disclosure only; no private client details or undisclosed POCs.",
          tone: "muted",
        },
      ];

    case "tools": {
      const recon = SKILL_CATEGORIES.find((c) => c.id === "recon-scanning")?.skills ?? [];
      const testing = SKILL_CATEGORIES.find((c) => c.id === "security-testing")?.skills ?? [];
      const forensics = SKILL_CATEGORIES.find((c) => c.id === "digital-forensics")?.skills ?? [];
      const dev = SKILL_CATEGORIES.find((c) => c.id === "development-tools")?.skills ?? [];
      return [
        { text: "Security & Technical Toolchain:", tone: "accent" },
        { text: `  Recon & Scanning : ${recon.join(", ")}`, tone: "default" },
        { text: `  Security Testing : ${testing.join(", ")}`, tone: "default" },
        { text: `  Forensics        : ${forensics.slice(0, 2).join(", ")}`, tone: "cyan" },
        { text: `  Dev & Workflow   : ${dev.join(", ")}`, tone: "default" },
      ];
    }

    case "forensics":
      return [
        { text: "Digital Forensics & DFIR Focus:", tone: "accent" },
        { text: "  Tools : Autopsy, FTK Imager", tone: "cyan" },
        ...FORENSIC_CAPABILITIES.map((cap) => ({
          text: `  [+] ${cap.title} (${cap.artifactType})`,
          tone: "default" as const,
        })),
      ];

    case "certifications":
      if (VERIFIED_CERTIFICATIONS.length === 0) {
        return [
          { text: "Verified Certifications:", tone: "accent" },
          {
            text: "  [i] No verified certifications are currently published.",
            tone: "default",
          },
          {
            text: "  Only verified credentials are added to VERIFIED_CERTIFICATIONS in lib/profile.ts.",
            tone: "muted",
          },
        ];
      }
      return [
        { text: "Verified Certifications:", tone: "accent" },
        ...VERIFIED_CERTIFICATIONS.map((c) => ({
          text: `  [+] ${c.name} — ${c.issuer} (${c.status})`,
          tone: "default" as const,
        })),
      ];

    case "contact":
      return [
        { text: "Direct Contact Channels:", tone: "accent" },
        { text: `  Email    : ${PROFILE_CONFIG.contact.email}`, tone: "default" },
        { text: `  Phone    : ${PROFILE_CONFIG.contact.phone}`, tone: "default" },
        { text: `  LinkedIn : ${PROFILE_CONFIG.contact.linkedin}`, tone: "cyan" },
        { text: `  Location : ${PROFILE_CONFIG.location}`, tone: "muted" },
      ];

    case "social":
      return [
        { text: "Social & Professional Links:", tone: "accent" },
        { text: `  LinkedIn : ${PROFILE_CONFIG.contact.linkedin}`, tone: "cyan" },
        {
          text: `  GitHub   : ${
            PROFILE_CONFIG.contact.github ||
            "Configurable in .env.local (NEXT_PUBLIC_GITHUB_URL)"
          }`,
          tone: "default",
        },
        { text: `  Email    : ${PROFILE_CONFIG.contact.email}`, tone: "default" },
      ];

    default: {
      const suggestion = TERMINAL_COMMANDS.find(
        (validCmd) => validCmd.startsWith(cmd.slice(0, 2)) && cmd.length >= 2
      );
      return [
        {
          text: `zsh: command not found: ${rawInput.trim()}`,
          tone: "error",
        },
        {
          text: suggestion
            ? `Did you mean '${suggestion}'? Type 'help' to see all supported commands.`
            : "Type 'help' to see all supported safe simulation commands.",
          tone: "muted",
        },
      ];
    }
  }
}

const INITIAL_ENTRIES: TerminalEntry[] = [
  {
    id: "boot-whoami",
    command: "whoami",
    lines: buildCommandOutput("whoami"),
  },
];

export function Terminal() {
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_ENTRIES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>(["whoami"]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [copied, setCopied] = useState(false);
  const [typingEntryId, setTypingEntryId] = useState<string | null>(null);
  const [visibleLineCount, setVisibleLineCount] = useState<number>(999);

  const reducedMotion = useReducedMotion();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const matchingSuggestions =
    input.trim().length > 0
      ? TERMINAL_COMMANDS.filter((c) => c.startsWith(input.trim().toLowerCase()))
      : [];

  useEffect(() => {
    if (!typingEntryId) return;
    const latest = entries.find((e) => e.id === typingEntryId);
    if (!latest) return;

    if (reducedMotion || visibleLineCount >= latest.lines.length) {
      setTypingEntryId(null);
      return;
    }

    const timer = setTimeout(() => {
      setVisibleLineCount((prev) => prev + 1);
    }, 36);

    return () => clearTimeout(timer);
  }, [typingEntryId, visibleLineCount, entries, reducedMotion]);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop =
        scrollContainerRef.current.scrollHeight;
    }
  }, [entries, visibleLineCount]);

  const executeCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();
    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);
    setInput("");

    if (normalized === "clear") {
      setEntries([]);
      setTypingEntryId(null);
      return;
    }

    const lines = buildCommandOutput(trimmed);
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    setEntries((prev) => [...prev, { id, command: trimmed, lines }]);
    if (!reducedMotion) {
      setTypingEntryId(id);
      setVisibleLineCount(1);
    } else {
      setVisibleLineCount(lines.length);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      if (matchingSuggestions.length > 0) {
        setInput(matchingSuggestions[0]);
      }
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    }
  };

  const handleCopyOutput = async () => {
    const transcript = entries
      .map((entry) => {
        const out = entry.lines.map((l) => l.text).join("\n");
        return `visitor@kanagavel_sec:~$ ${entry.command}\n${out}`;
      })
      .join("\n\n");

    try {
      await navigator.clipboard.writeText(
        transcript || "visitor@kanagavel_sec:~$"
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const toneColor = (tone: TerminalLine["tone"]) => {
    switch (tone) {
      case "accent":
        return "text-[#38BDF8] font-semibold";
      case "cyan":
        return "text-[#22D3EE]";
      case "muted":
        return "text-[#94A3B8]";
      case "error":
        return "text-rose-400";
      default:
        return "text-[#F0F9FF]/90";
    }
  };

  return (
    <section id="terminal" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="09 // INTERACTIVE HACKER TERMINAL"
          title="Explore my profile via"
          highlight="command line."
          subtitle="A safe frontend terminal simulation. Enter commands, press Tab for autocomplete, use Up/Down arrows for history, or click any quick command below."
        />

        <GlassCard className="mt-10 overflow-hidden p-0 shadow-[0_24px_80px_-24px_rgba(14,165,233,0.28)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#7DD3FC]/15 bg-[#091A2B]/95 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-rose-400/75" />
                <span className="h-3 w-3 rounded-full bg-amber-300/75" />
                <span className="h-3 w-3 rounded-full bg-[#38BDF8]/85" />
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-[#7DD3FC]">
                <TerminalIcon className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>visitor@kanagavel_sec: ~</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyOutput}
                aria-label="Copy terminal output"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#7DD3FC]/20 bg-[#06111F]/80 px-2.5 py-1 font-mono text-[11px] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/50 hover:text-[#7DD3FC]"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[#22D3EE]" />
                    <span className="text-[#22D3EE]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => executeCommand("clear")}
                aria-label="Clear terminal output"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#7DD3FC]/20 bg-[#06111F]/80 px-2.5 py-1 font-mono text-[11px] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/50 hover:text-[#7DD3FC]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 border-b border-[#7DD3FC]/12 bg-[#06111F]/70 px-4 py-2.5 sm:px-6">
            <span className="mr-1 font-mono text-[11px] text-[#94A3B8]">
              commands:
            </span>
            {TERMINAL_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => executeCommand(cmd)}
                className="rounded-md border border-[#7DD3FC]/15 bg-[#0C2033]/75 px-2 py-0.5 font-mono text-[11px] text-[#7DD3FC] transition-colors hover:border-[#38BDF8]/60 hover:bg-[#38BDF8]/15 hover:text-[#F0F9FF]"
              >
                {cmd}
              </button>
            ))}
          </div>

          <div
            ref={scrollContainerRef}
            onClick={() => inputRef.current?.focus()}
            className="h-[360px] cursor-text overflow-y-auto bg-[#06111F]/95 p-4 font-mono text-xs leading-relaxed sm:h-[420px] sm:p-6 sm:text-sm"
          >
            <div className="mb-4 rounded-lg border border-[#7DD3FC]/12 bg-[#091A2B]/60 px-3.5 py-2 text-xs text-[#94A3B8]">
              Safe Frontend Simulation Ready. Type{" "}
              <span className="text-[#7DD3FC]">help</span> to list commands.
            </div>

            <div className="space-y-4 select-text">
              {entries.map((entry) => {
                const linesToShow =
                  entry.id === typingEntryId
                    ? entry.lines.slice(0, visibleLineCount)
                    : entry.lines;

                return (
                  <div key={entry.id} className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[#38BDF8]">
                        visitor@kanagavel_sec
                      </span>
                      <span className="text-[#94A3B8]">:~$</span>
                      <span className="font-semibold text-[#F0F9FF]">
                        {entry.command}
                      </span>
                    </div>

                    <div className="space-y-0.5 pl-1 sm:pl-2">
                      {linesToShow.map((line, i) => (
                        <div
                          key={i}
                          className={cn("whitespace-pre-wrap break-words", toneColor(line.tone))}
                        >
                          {line.text}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#7DD3FC]/12 pt-4"
            >
              <label
                htmlFor="terminal-command-input"
                className="flex shrink-0 items-center gap-1 font-mono text-xs sm:text-sm"
              >
                <span className="text-[#38BDF8]">visitor@kanagavel_sec</span>
                <span className="text-[#94A3B8]">:~$</span>
              </label>

              <div className="relative flex min-w-[180px] flex-1 items-center">
                <input
                  ref={inputRef}
                  id="terminal-command-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="type a command (e.g. skills)..."
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  className="w-full bg-transparent font-mono text-xs text-[#F0F9FF] placeholder-[#94A3B8]/50 focus:outline-none sm:text-sm"
                />
                {input.length === 0 && (
                  <span
                    aria-hidden="true"
                    className="animate-cursor pointer-events-none ml-0.5 inline-block h-4 w-2 bg-[#38BDF8]"
                  />
                )}
              </div>

              <button
                type="submit"
                aria-label="Run command"
                className="inline-flex items-center gap-1 rounded-lg border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-[11px] text-[#7DD3FC] transition-colors hover:bg-[#38BDF8]/20"
              >
                <span>Run</span>
                <CornerDownLeft className="h-3 w-3" />
              </button>
            </form>

            {matchingSuggestions.length > 0 && (
              <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#94A3B8]">
                <span>Tab autocomplete:</span>
                {matchingSuggestions.map((match) => (
                  <button
                    key={match}
                    type="button"
                    onClick={() => setInput(match)}
                    className="rounded border border-[#38BDF8]/30 bg-[#0C2033] px-2 py-0.5 text-[#7DD3FC] hover:border-[#22D3EE]"
                  >
                    {match}
                  </button>
                ))}
              </div>
            )}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
