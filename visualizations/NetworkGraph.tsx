"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import type { AttackSurfaceNode } from "@/lib/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface NetworkGraphProps {
  nodes: AttackSurfaceNode[];
  activeNodeId: string;
  onSelectNode: (id: string) => void;
}

export function NetworkGraph({
  nodes,
  activeNodeId,
  onSelectNode,
}: NetworkGraphProps) {
  const reducedMotion = useReducedMotion();
  const center = 260;
  const radius = 178;

  const positionedNodes = nodes.map((node) => {
    const rad = (node.angleDeg * Math.PI) / 180;
    const x = center + Math.cos(rad) * radius;
    const y = center + Math.sin(rad) * radius;
    return { ...node, x, y };
  });

  return (
    <div className="relative flex w-full items-center justify-center">
      <svg
        viewBox="0 0 520 520"
        className="h-auto w-full max-w-[520px] select-none"
        role="img"
        aria-label="Interactive Web Application Attack Surface Network Graph"
      >
        <defs>
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.32" />
            <stop offset="65%" stopColor="#0EA5E9" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#06111F" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="activeEdge" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>

        <circle cx={center} cy={center} r={225} fill="url(#hubGlow)" />
        <circle
          cx={center}
          cy={center}
          r={112}
          fill="none"
          stroke="#7DD3FC"
          strokeOpacity="0.12"
          strokeDasharray="4 6"
        />
        <circle
          cx={center}
          cy={center}
          r={178}
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.16"
          strokeDasharray="3 6"
        />

        {positionedNodes.map((node, index) => {
          const isActive = node.id === activeNodeId;
          return (
            <g key={`edge-${node.id}`}>
              <line
                x1={center}
                y1={center}
                x2={node.x}
                y2={node.y}
                stroke={isActive ? "url(#activeEdge)" : "#7DD3FC"}
                strokeOpacity={isActive ? 0.9 : 0.2}
                strokeWidth={isActive ? 2.4 : 1.2}
                strokeDasharray={isActive ? "none" : "5 5"}
              />

              {!reducedMotion && (isActive || index % 2 === 0) && (
                <motion.circle
                  r={isActive ? 3.8 : 2.2}
                  fill={isActive ? "#22D3EE" : "#38BDF8"}
                  initial={{ cx: center, cy: center, opacity: 0.2 }}
                  animate={{
                    cx: [center, node.x],
                    cy: [center, node.y],
                    opacity: [0.2, 1, 0.2],
                  }}
                  transition={{
                    duration: isActive ? 1.6 : 2.8,
                    repeat: Infinity,
                    ease: "linear",
                    delay: index * 0.2,
                  }}
                />
              )}
            </g>
          );
        })}

        <g>
          {!reducedMotion && (
            <motion.circle
              cx={center}
              cy={center}
              r={58}
              fill="none"
              stroke="#38BDF8"
              strokeWidth={1.2}
              initial={{ r: 54, opacity: 0.5 }}
              animate={{ r: 72, opacity: 0 }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          <circle
            cx={center}
            cy={center}
            r={54}
            fill="#0C2033"
            stroke="#38BDF8"
            strokeWidth={2}
          />
          <circle
            cx={center}
            cy={center}
            r={46}
            fill="#091A2B"
            stroke="#7DD3FC"
            strokeOpacity={0.25}
            strokeWidth={1}
          />
          <text
            x={center}
            y={center - 6}
            textAnchor="middle"
            className="fill-[#7DD3FC] font-mono text-[9px] font-semibold tracking-[0.16em]"
          >
            TARGET SCOPE
          </text>
          <text
            x={center}
            y={center + 11}
            textAnchor="middle"
            className="fill-[#F0F9FF] font-display text-[12px] font-bold tracking-wide"
          >
            WEB
          </text>
          <text
            x={center}
            y={center + 25}
            textAnchor="middle"
            className="fill-[#38BDF8] font-display text-[11px] font-semibold tracking-wider"
          >
            APPLICATION
          </text>
        </g>

        {positionedNodes.map((node) => {
          const isActive = node.id === activeNodeId;
          return (
            <g
              key={node.id}
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${node.label} attack surface`}
              aria-pressed={isActive}
              onClick={() => onSelectNode(node.id)}
              onMouseEnter={() => onSelectNode(node.id)}
              onFocus={() => onSelectNode(node.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectNode(node.id);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              {isActive && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={40}
                  fill="#38BDF8"
                  fillOpacity={0.14}
                />
              )}
              <circle
                cx={node.x}
                cy={node.y}
                r={isActive ? 34 : 30}
                fill={isActive ? "#0E2A47" : "#0C2033"}
                stroke={isActive ? "#22D3EE" : "#7DD3FC"}
                strokeOpacity={isActive ? 0.95 : 0.32}
                strokeWidth={isActive ? 2 : 1.25}
                className="transition-all duration-200"
              />
              <text
                x={node.x}
                y={node.y - 2}
                textAnchor="middle"
                className={cn(
                  "font-mono text-[10px] font-semibold",
                  isActive ? "fill-[#22D3EE]" : "fill-[#7DD3FC]"
                )}
              >
                {node.shortLabel}
              </text>
              <text
                x={node.x}
                y={node.y + 12}
                textAnchor="middle"
                className={cn(
                  "font-sans text-[8.5px]",
                  isActive ? "fill-[#F0F9FF]" : "fill-[#94A3B8]"
                )}
              >
                {node.label.length > 13
                  ? `${node.label.slice(0, 11)}…`
                  : node.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="pointer-events-none absolute bottom-2 left-2 hidden items-center gap-1.5 rounded-lg border border-[#7DD3FC]/15 bg-[#06111F]/80 px-2.5 py-1 font-mono text-[10px] text-[#94A3B8] sm:inline-flex">
        <Globe className="h-3 w-3 text-[#38BDF8]" />
        <span>Hover or click nodes to inspect</span>
      </div>
    </div>
  );
}
