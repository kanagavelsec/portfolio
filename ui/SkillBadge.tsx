"use client";

import { cn } from "@/lib/utils";

interface SkillBadgeProps {
  label: string;
  variant?: "default" | "accent" | "subtle";
  className?: string;
}

export function SkillBadge({
  label,
  variant = "default",
  className,
}: SkillBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs transition-all duration-200",
        variant === "default" &&
          "border border-[#7DD3FC]/15 bg-[#06111F]/70 text-[#F0F9FF]/90 hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10 hover:text-[#7DD3FC]",
        variant === "accent" &&
          "border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#7DD3FC] hover:border-[#22D3EE]/60 hover:bg-[#38BDF8]/15",
        variant === "subtle" &&
          "border border-white/10 bg-white/[0.03] text-[#94A3B8] hover:border-[#7DD3FC]/30 hover:text-[#F0F9FF]",
        className
      )}
    >
      <span className="h-1 w-1 rounded-full bg-[#38BDF8]" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
