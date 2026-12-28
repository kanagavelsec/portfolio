"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeUpVariant, VIEWPORT_ONCE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  const reducedMotion = useReducedMotion();

  const content = (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "mb-3 inline-flex items-center gap-2 rounded-full border border-[#7DD3FC]/20 bg-[#0C2033]/80 px-3.5 py-1 font-mono text-xs tracking-wider text-[#7DD3FC]",
          align === "center" && "mx-auto"
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-[#F0F9FF] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {title}{" "}
        {highlight ? (
          <span className="text-sky-gradient">{highlight}</span>
        ) : null}
      </h2>

      {subtitle ? (
        <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </div>
  );

  if (reducedMotion) {
    return content;
  }

  return (
    <motion.div
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      {content}
    </motion.div>
  );
}
