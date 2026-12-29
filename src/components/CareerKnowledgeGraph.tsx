import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface CareerKnowledgeGraphProps {
  onSelectProject: (project: ProjectItem) => void;
}

interface GraphNode {
  id: string;
  label: string;
  kind: 'skill' | 'project' | 'credential';
  x: number;
  y: number;
  detail: string;
  projectId?: string;
}

const NODES: GraphNode[] = [
  // Left Column: Core Skills
  { id: 's-python', label: 'Python', kind: 'skill', x: 96, y: 58, detail: 'Core language across ML, Computer Vision, RL, LLMs & Spark pipelines.' },
  { id: 's-sql', label: 'SQL / Spark', kind: 'skill', x: 96, y: 142, detail: 'Big Data ETL & analytical querying across Apache Spark, Hadoop, HDFS & SQL.' },
  { id: 's-vision', label: 'PyTorch / YOLO', kind: 'skill', x: 96, y: 226, detail: 'Deep learning & real-time object detection via PyTorch, TensorFlow & OpenCV.' },
  { id: 's-ros', label: 'ROS2 / Docker', kind: 'skill', x: 96, y: 310, detail: 'Containerized Linux & robotics autonomy on NVIDIA Jetson AGX Xavier.' },
  { id: 's-rtos', label: 'C / FreeRTOS', kind: 'skill', x: 96, y: 394, detail: 'Deterministic ARM Cortex-M4 firmware, UART protocols & custom ISRs.' },

  // Center Column: All 7 Deployed Projects
  { id: 'p-llm', label: 'Distributed LLM', kind: 'project', x: 390, y: 42, detail: 'Master-Worker containerized local Ollama inference cluster.', projectId: 'distributed-ai-inference' },
  { id: 'p-alpr', label: 'YOLO Plate CV', kind: 'project', x: 390, y: 102, detail: 'Custom YOLO + OpenCV homography license plate recognition.', projectId: 'license-plate-recognition' },
  { id: 'p-dino', label: 'Q-Learning Dino', kind: 'project', x: 390, y: 162, detail: 'Self-play Reinforcement Learning agent mastering Chrome Dino.', projectId: 'chrome-dino-rl' },
  { id: 'p-rover', label: 'ROAR Rover #6', kind: 'project', x: 390, y: 222, detail: 'ERC 2026 Poland #6 globally qualified autonomous rover.', projectId: 'asu-roar-rover' },
  { id: 'p-waii', label: 'WAII Plus 1.7M+', kind: 'project', x: 390, y: 282, detail: 'React safety platform reaching 1.7M+ school students.', projectId: 'waii-plus' },
  { id: 'p-lms', label: 'Modular Java LMS', kind: 'project', x: 390, y: 342, detail: 'Strict-OOP Java Library Management System with low-latency SQL indexing.', projectId: 'library-management-java' },
  { id: 'p-ecu', label: 'Dual-ECU Locker', kind: 'project', x: 390, y: 402, detail: 'Isolated Dual-TM4C123 FreeRTOS & UART security architecture.', projectId: 'dual-ecu-door-locker' },

  // Right Column: Credentials & Degrees
  { id: 'c-bigdata', label: 'HCIA-Big Data', kind: 'credential', x: 675, y: 92, detail: 'Huawei & NTI Big Data Engineering Residency (Spark, Hadoop, HDFS).' },
  { id: 'c-ai', label: 'HCIA-AI V3.5', kind: 'credential', x: 675, y: 190, detail: 'Huawei & NTI AI & Deep Learning Residency (PyTorch, TensorFlow).' },
  { id: 'c-erc', label: 'ERC 2026 #6', kind: 'credential', x: 675, y: 288, detail: 'European Space Foundation international finals qualification.' },
  { id: 'c-degree', label: 'ASU x UEL 3.18', kind: 'credential', x: 675, y: 382, detail: 'Dual-Degree Computer Engineering & Software Systems (May 2027).' },
];

const EDGES: [string, string][] = [
  ['s-python', 'p-llm'],
  ['s-python', 'p-alpr'],
  ['s-python', 'p-dino'],
  ['s-python', 'p-rover'],
  ['s-sql', 'p-llm'],
  ['s-sql', 'c-bigdata'],
  ['s-sql', 'p-waii'],
  ['s-sql', 'p-lms'],
  ['s-vision', 'p-alpr'],
  ['s-vision', 'c-ai'],
  ['s-vision', 'p-rover'],
  ['s-ros', 'p-rover'],
  ['s-ros', 'p-llm'],
  ['s-rtos', 'p-ecu'],
  ['s-rtos', 'p-rover'],
  ['p-llm', 'c-bigdata'],
  ['p-alpr', 'c-ai'],
  ['p-dino', 'c-ai'],
  ['p-rover', 'c-erc'],
  ['p-waii', 'c-degree'],
  ['p-lms', 'c-degree'],
  ['p-ecu', 'c-degree'],
];

export function CareerKnowledgeGraph({ onSelectProject }: CareerKnowledgeGraphProps) {
  const [activeId, setActiveId] = useState<string>('s-python');

  const nodeMap = new Map(NODES.map((n) => [n.id, n]));
  const activeNode = nodeMap.get(activeId) ?? NODES[0];

  const connectedIds = new Set<string>([activeId]);
  EDGES.forEach(([a, b]) => {
    if (a === activeId) connectedIds.add(b);
    if (b === activeId) connectedIds.add(a);
  });

  const activeProject = activeNode.projectId
    ? PROJECTS.find((p) => p.id === activeNode.projectId)
    : null;

  return (
    <div className="surface-card rounded-2xl p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-4 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--cyan)]" />
            Core Skills
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />
            Deployed Systems
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--emerald)]" />
            Credentials &amp; Honors
          </span>
        </div>
        <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
          Hover or click any node to trace connected proof
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg viewBox="0 0 780 448" className="w-full min-w-[640px] h-auto" role="img" aria-label="Career Knowledge Constellation Graph">
          {/* Edges */}
          {EDGES.map(([fromId, toId]) => {
            const from = nodeMap.get(fromId);
            const to = nodeMap.get(toId);
            if (!from || !to) return null;
            const isHighlighted = fromId === activeId || toId === activeId;
            return (
              <line
                key={`${fromId}-${toId}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={isHighlighted ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth={isHighlighted ? 2 : 1}
                opacity={isHighlighted ? 0.9 : 0.22}
                className="transition-all duration-200"
              />
            );
          })}

          {/* Nodes */}
          {NODES.map((node) => {
            const isSelected = node.id === activeId;
            const isConnected = connectedIds.has(node.id);
            const strokeColor =
              node.kind === 'skill'
                ? 'var(--cyan)'
                : node.kind === 'project'
                  ? 'var(--accent)'
                  : 'var(--emerald)';

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onMouseEnter={() => setActiveId(node.id)}
                onClick={() => {
                  setActiveId(node.id);
                  if (node.projectId) {
                    const p = PROJECTS.find((item) => item.id === node.projectId);
                    if (p) onSelectProject(p);
                  }
                }}
                opacity={isConnected ? 1 : 0.25}
                className="cursor-pointer transition-opacity duration-200"
              >
                <rect
                  x={-72}
                  y={-18}
                  width={144}
                  height={36}
                  rx={10}
                  fill={isSelected ? 'var(--bg-card-hover)' : 'var(--bg-secondary)'}
                  stroke={isSelected ? strokeColor : 'var(--border-strong)'}
                  strokeWidth={isSelected ? 2 : 1}
                />
                <circle cx={-56} cy={0} r={4} fill={strokeColor} />
                <text
                  x={-44}
                  y={4}
                  fill="var(--text-primary)"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight={isSelected ? '700' : '500'}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live Selected Node Inspector Bar */}
      <div className="p-3.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--accent)]">
            {activeNode.kind} · {connectedIds.size - 1} direct connections
          </span>
          <p className="text-xs sm:text-sm text-[var(--text-primary)]">
            <strong>{activeNode.label}:</strong>{' '}
            <span className="text-[var(--text-secondary)]">{activeNode.detail}</span>
          </p>
        </div>

        {activeProject && (
          <button
            type="button"
            onClick={() => onSelectProject(activeProject)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent)] text-white font-mono-tech text-xs cursor-pointer shrink-0"
          >
            Inspect Dossier
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
