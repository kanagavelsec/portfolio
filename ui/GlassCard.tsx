"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  enableSpotlight?: boolean;
  enableTilt?: boolean;
  glowOnHover?: boolean;
}

export function GlassCard({
  children,
  className,
  enableSpotlight = true,
  enableTilt = false,
  glowOnHover = true,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    if (enableTilt) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateY = ((x - centerX) / centerX) * 4;
      const rotateX = -((y - centerY) / centerY) * 4;
      setTilt({ rotateX, rotateY });
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={
        enableTilt && !reducedMotion
          ? {
              transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: isHovered
                ? "transform 0.12s ease-out"
                : "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
            }
          : undefined
      }
      className={cn(
        "relative overflow-hidden rounded-2xl border border-[rgba(125,211,252,0.16)] bg-[#0C2033]/65 backdrop-blur-xl transition-colors duration-300",
        glowOnHover &&
          "hover:border-[#38BDF8]/40 hover:shadow-[0_12px_40px_-14px_rgba(56,189,248,0.28)]",
        className
      )}
    >
      {enableSpotlight && !reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, rgba(56, 189, 248, 0.14), transparent 65%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
