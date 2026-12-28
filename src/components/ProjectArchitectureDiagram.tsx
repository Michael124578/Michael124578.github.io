import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import type { ArchitectureEdge, ArchitectureNode } from '../data/portfolioData';

interface ProjectArchitectureDiagramProps {
  title: string;
  description: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}

const TONE_STYLES: Record<
  ArchitectureNode['tone'],
  { stroke: string; badge: string }
> = {
  accent: {
    stroke: 'var(--accent)',
    badge: 'var(--accent)',
  },
  cyan: {
    stroke: 'var(--cyan)',
    badge: 'var(--cyan)',
  },
  emerald: {
    stroke: 'var(--emerald)',
    badge: 'var(--emerald)',
  },
  neutral: {
    stroke: 'var(--border-strong)',
    badge: 'var(--text-secondary)',
  },
};

export function ProjectArchitectureDiagram({
  title,
  description,
  nodes,
  edges,
}: ProjectArchitectureDiagramProps) {
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const activeNode = activeNodeId ? nodeMap.get(activeNodeId) ?? null : null;

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--accent)]">
            Interactive System Architecture
          </span>
          <h4 className="font-display font-semibold text-sm sm:text-base text-[var(--text-primary)]">
            {title}
          </h4>
        </div>
        <span className="font-mono-tech text-[10px] px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)]">
          Hover or tap nodes to inspect
        </span>
      </div>

      <p className="text-xs text-[var(--text-secondary)]">{description}</p>

      <div className="w-full overflow-x-auto pb-1">
        <svg
          viewBox="0 0 760 265"
          className="w-full min-w-[620px] h-auto"
          role="img"
          aria-label={title}
        >
          {/* Subtle background dot matrix */}
          <pattern id="arch-dots" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="var(--border-subtle)" />
          </pattern>
          <rect width="760" height="265" rx="12" fill="url(#arch-dots)" />

          {/* Layer 1: Connection Lines */}
          {edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;

            const isHighlighted =
              activeNodeId === null ||
              activeNodeId === edge.from ||
              activeNodeId === edge.to;

            return (
              <g
                key={`line-${edge.from}-${edge.to}-${idx}`}
                opacity={isHighlighted ? 1 : 0.2}
                className="transition-opacity duration-200"
              >
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="var(--border-strong)"
                  strokeWidth="1.5"
                />
                <motion.line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="var(--accent)"
                  strokeWidth="1.8"
                  strokeDasharray="5 9"
                  initial={{ strokeDashoffset: 28 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              </g>
            );
          })}

          {/* Layer 2: Nodes */}
          {nodes.map((node) => {
            const style = TONE_STYLES[node.tone];
            const isSelected = activeNodeId === node.id;
            const isDimmed = activeNodeId !== null && !isSelected;

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onMouseEnter={() => setActiveNodeId(node.id)}
                onMouseLeave={() => setActiveNodeId(null)}
                onClick={() =>
                  setActiveNodeId((prev) => (prev === node.id ? null : node.id))
                }
                className="cursor-pointer transition-opacity duration-200"
                opacity={isDimmed ? 0.5 : 1}
              >
                <rect
                  x="-68"
                  y="-28"
                  width="136"
                  height="56"
                  rx="11"
                  fill="var(--bg-card)"
                  stroke={isSelected ? style.badge : style.stroke}
                  strokeWidth={isSelected ? 2.2 : 1.25}
                />
                <circle cx="-54" cy="-11" r="3.5" fill={style.badge} />
                <text
                  x="-44"
                  y="-8"
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="Space Grotesk, sans-serif"
                  fill="var(--text-primary)"
                >
                  {node.label}
                </text>
                <text
                  x="-55"
                  y="12"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--text-muted)"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}

          {/* Layer 3: Edge Labels rendered on top with dynamically sized pill rects */}
          {edges.map((edge, idx) => {
            if (!edge.label) return null;
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;

            const isHighlighted =
              activeNodeId === null ||
              activeNodeId === edge.from ||
              activeNodeId === edge.to;

            const midX = (from.x + to.x) / 2;
            const midY = (from.y + to.y) / 2;
            const pillWidth = Math.max(60, edge.label.length * 5.8 + 16);

            return (
              <g
                key={`label-${edge.from}-${edge.to}-${idx}`}
                transform={`translate(${midX}, ${midY})`}
                opacity={isHighlighted ? 1 : 0.25}
                className="pointer-events-none transition-opacity duration-200"
              >
                <rect
                  x={-pillWidth / 2}
                  y="-9.5"
                  width={pillWidth}
                  height="19"
                  rx="5"
                  fill="var(--bg-primary)"
                  stroke={isHighlighted && activeNodeId ? 'var(--accent-border)' : 'var(--border-strong)'}
                  strokeWidth="0.9"
                />
                <text
                  textAnchor="middle"
                  y="3"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                  fill="var(--text-secondary)"
                >
                  {edge.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live Component Telemetry Inspector Bar */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3 flex items-start gap-3 min-h-[58px]">
        <div className="w-7 h-7 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent)] shrink-0 mt-0.5">
          <Cpu className="w-3.5 h-3.5" />
        </div>
        {activeNode ? (
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display font-semibold text-xs sm:text-sm text-[var(--text-primary)]">
                {activeNode.label}
              </span>
              <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-[var(--bg-secondary)] text-[var(--accent)]">
                {activeNode.sublabel}
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              {activeNode.detail}
            </p>
          </div>
        ) : (
          <div className="space-y-0.5">
            <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              Node Telemetry Inspector
            </span>
            <p className="text-xs text-[var(--text-secondary)]">
              Hover or tap any subsystem node above to trace its active connections and role.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
