import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Cpu, Database, Globe, Layers, CircuitBoard, BarChart3 } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { MiniEdaWorkbench } from './MiniEdaWorkbench';

interface DataQuerySample {
  id: string;
  label: string;
  engine: string;
  code: string;
  insight: string;
  rows: { metric: string; value: string; pct: number }[];
}

const DATA_ANALYST_QUERIES: DataQuerySample[] = [
  {
    id: 'spark',
    label: 'Spark ETL Throughput',
    engine: 'PySpark · HDFS',
    code: `SELECT stage, ROUND(AVG(records_per_sec), 0) AS rps,\n       ROUND(AVG(latency_ms), 1) AS avg_ms\nFROM hdfs_bigdata_jobs\nGROUP BY stage ORDER BY rps DESC;`,
    insight: 'Partition pruning & in-memory Spark DAG caching cut shuffle overhead by 41% across unstructured logs.',
    rows: [
      { metric: 'HDFS Ingest', value: '94,200 rec/s', pct: 94 },
      { metric: 'Spark Transform', value: '78,600 rec/s', pct: 79 },
      { metric: 'Parquet Sink', value: '66,400 rec/s', pct: 66 },
    ],
  },
  {
    id: 'cohort',
    label: 'Student Cohort SQL',
    engine: 'SQL Analytics',
    code: `SELECT grade_band, COUNT(DISTINCT student_id) AS reach,\n       ROUND(100.0 * AVG(completed), 1) AS completion_pct\nFROM waii_beheira_telemetry\nGROUP BY grade_band ORDER BY completion_pct DESC;`,
    insight: 'Interactive React scenarios boosted mobile completion rates across primary and prep schools in Beheira.',
    rows: [
      { metric: 'Primary (6-11)', value: '91.4% done', pct: 91 },
      { metric: 'Prep (12-14)', value: '86.2% done', pct: 86 },
      { metric: 'Secondary (15+)', value: '81.8% done', pct: 82 },
    ],
  },
  {
    id: 'llm',
    label: 'AI Latency Audit',
    engine: 'Python · SQL',
    code: `SELECT pipeline, PERCENTILE_CONT(0.95) WITHIN GROUP\n       (ORDER BY latency_ms) AS p95_ms, AVG(accuracy) AS acc\nFROM ai_inference_runs\nGROUP BY pipeline ORDER BY acc DESC;`,
    insight: 'Master-Worker Ollama distribution balanced p95 latency while YOLO + OpenCV hit 98.4% plate extraction.',
    rows: [
      { metric: 'YOLO + OpenCV', value: '98.4% acc', pct: 98 },
      { metric: 'Q-Learning RL', value: '94.1% clear', pct: 94 },
      { metric: 'Ollama Cluster', value: '92.7% SLA', pct: 93 },
    ],
  },
];

interface WhatIDoStripProps {
  onSelectProject?: (project: ProjectItem) => void;
}

interface BusNode {
  level: string;
  short: string;
  title: string;
  subtitle: string;
  icon: typeof Database;
  metric: string;
  description: string;
  stack: string[];
  projectId?: string;
  sectionHref?: string;
}

const SYSTEM_BUS_NODES: BusNode[] = [
  {
    level: 'L4',
    short: 'AI & Data',
    title: 'AI, Machine Learning & Data Analytics',
    subtitle: 'Primary Spotlight - Models, Vision & Big Data Pipelines',
    icon: Database,
    metric: '2x Huawei HCIA Certified',
    description:
      'Building end-to-end ML, Computer Vision, and Big Data analytics pipelines. Trained through Huawei & NTI HCIA-AI V3.5 and HCIA-Big Data V3.5 residencies across Apache Spark, Hadoop, HDFS, SQL, PyTorch, YOLO, and distributed Ollama LLM clusters.',
    stack: ['Python', 'SQL', 'Apache Spark', 'Hadoop / HDFS', 'PyTorch', 'TensorFlow', 'YOLO', 'Ollama'],
    projectId: 'distributed-ai-inference',
  },
  {
    level: 'L3',
    short: 'Cloud Web',
    title: 'Full-Stack Web & Accessible Platforms',
    subtitle: 'High-Reach Production Software Systems',
    icon: Globe,
    metric: '1.7M+ Students Reached',
    description:
      'Engineering responsive React applications and modular OOP backends built for real-world scale - including the industry-sponsored WAII Plus safety platform reaching 1.7 million school students across Beheira.',
    stack: ['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'Java', 'SQL'],
    projectId: 'waii-plus',
  },
  {
    level: 'L2',
    short: 'ROS2 / OS',
    title: 'Autonomous Robotics & Containerized Linux',
    subtitle: 'Edge Compute & Cross-Team Integration',
    icon: Layers,
    metric: '#6 Global ERC 2026',
    description:
      'Supervising cross-functional hardware and autonomy software teams on NVIDIA Jetson AGX Xavier with Dockerized Linux/ROS2 stacks, securing #6 global qualification for ERC 2026 finals in Poland.',
    stack: ['ROS2', 'Docker', 'Linux / WSL', 'Jetson AGX Xavier', 'Singularity', 'C++'],
    projectId: 'asu-roar-rover',
  },
  {
    level: 'L1',
    short: 'FreeRTOS',
    title: 'Embedded Firmware & Real-Time Control',
    subtitle: 'Dual-MCU Security & Hardware Protocols',
    icon: Cpu,
    metric: 'Dual-TM4C123 + UART',
    description:
      'Implementing deterministic multi-microcontroller firmware using FreeRTOS task scheduling, UART framing, and custom Interrupt Service Routines on ARM Cortex-M4 targets.',
    stack: ['C', 'FreeRTOS', 'TM4C123', 'UART', 'Custom ISRs', 'Embedded C'],
    projectId: 'dual-ecu-door-locker',
  },
  {
    level: 'L0',
    short: 'Silicon',
    title: 'Digital Logic, HDL & Computer Architecture',
    subtitle: 'First-Principles Computer Engineering Core',
    icon: CircuitBoard,
    metric: 'ASU x UEL GPA 3.18',
    description:
      'Grounded in dual-degree Computer Engineering fundamentals at Ain Shams University x University of East London - spanning Verilog, VHDL, Xilinx FPGA synthesis, control engineering, and processor organization.',
    stack: ['Verilog', 'VHDL', 'Xilinx', 'MATLAB', 'Computer Architecture', 'Control Systems'],
    sectionHref: '#experience',
  },
];

export function WhatIDoStrip({ onSelectProject }: WhatIDoStripProps) {
  const [selected, setSelected] = useState(0);
  const [queryIdx, setQueryIdx] = useState(0);
  const [dataLabMode, setDataLabMode] = useState<'sql' | 'eda'>('sql');
  const node = SYSTEM_BUS_NODES[selected];
  const Icon = node.icon;
  const activeQuery = DATA_ANALYST_QUERIES[queryIdx];
  const linkedProject = node.projectId
    ? PROJECTS.find((p) => p.id === node.projectId)
    : undefined;

  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-b border-[var(--border-subtle)] bg-engineering-grid"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Compact Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="section-label">01 // Computer Engineering Bus</span>
            <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-tight text-[var(--text-primary)]">
              Hardware-to-AI{' '}
              <span className="font-serif-editorial italic font-normal text-[var(--accent)]">
                System Architecture
              </span>
              .
            </h2>
          </div>
          <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
            Select a bus node (L4 to L0) to inspect deployed proof
          </span>
        </div>

        {/* Horizontal Interactive Hardware-to-AI Bus Schematic */}
        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-6 right-6 h-px bg-[var(--border-strong)] -translate-y-1/2 pointer-events-none" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 relative z-10">
            {SYSTEM_BUS_NODES.map((item, idx) => {
              const ItemIcon = item.icon;
              const isActive = idx === selected;
              return (
                <button
                  key={item.level}
                  type="button"
                  onClick={() => setSelected(idx)}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[var(--bg-card)] border-[var(--accent)] shadow-lg shadow-[var(--accent)]/15'
                      : 'bg-[var(--bg-card)]/85 border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`font-mono-tech text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        isActive
                          ? 'bg-[var(--accent)] text-white'
                          : 'bg-[var(--bg-secondary)] text-[var(--text-muted)]'
                      }`}
                    >
                      {item.level}
                    </span>
                    <ItemIcon
                      className={`w-4 h-4 ${
                        isActive ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                      }`}
                    />
                  </div>
                  <div className="font-display font-bold text-sm text-[var(--text-primary)]">
                    {item.short}
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--text-muted)] truncate mt-0.5">
                    {item.metric}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Node Spec Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={node.level}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="surface-card rounded-2xl p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[var(--accent)]">
                <Icon className="w-3.5 h-3.5" />
                <span>
                  {node.level} // {node.subtitle}
                </span>
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]">
                {node.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {node.description}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-[var(--border-subtle)] lg:pl-6">
              <div className="space-y-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--text-muted)] block">
                  Verified Tools &amp; Subsystems
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {node.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md font-mono-tech text-[11px] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
                <span className="font-mono-tech text-[11px] text-[var(--cyan)]">
                  {node.metric}
                </span>
                {linkedProject && onSelectProject ? (
                  <button
                    type="button"
                    onClick={() => onSelectProject(linkedProject)}
                    className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    Open {linkedProject.shortTitle}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <a
                    href={node.sectionHref ?? '#experience'}
                    className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--accent)] hover:underline"
                  >
                    View Curriculum
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Interactive SQL / PySpark & Live CSV EDA Sandbox (shown on L4 AI & Data) */}
            {node.level === 'L4' && (
              <div className="lg:col-span-12 pt-5 border-t border-[var(--border-subtle)] space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[var(--cyan)]">
                    <BarChart3 className="w-3.5 h-3.5" />
                    <span>Interactive Data Analyst Workbench</span>
                  </div>

                  {/* Mode Switcher: SQL Queries vs Live CSV EDA */}
                  <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                    <button
                      type="button"
                      onClick={() => setDataLabMode('sql')}
                      className={`px-2.5 py-1 rounded-lg font-mono-tech text-[10px] transition-colors cursor-pointer ${
                        dataLabMode === 'sql'
                          ? 'bg-[var(--accent)] text-white'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      SQL &amp; PySpark Queries
                    </button>
                    <button
                      type="button"
                      onClick={() => setDataLabMode('eda')}
                      className={`px-2.5 py-1 rounded-lg font-mono-tech text-[10px] transition-colors cursor-pointer ${
                        dataLabMode === 'eda'
                          ? 'bg-[var(--accent)] text-white'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      Live CSV EDA Workbench
                    </button>
                  </div>
                </div>

                {dataLabMode === 'eda' ? (
                  <MiniEdaWorkbench />
                ) : (
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {DATA_ANALYST_QUERIES.map((q, idx) => (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => setQueryIdx(idx)}
                          className={`px-2.5 py-1 rounded-lg font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                            queryIdx === idx
                              ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                              : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {q.label}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                      <div className="lg:col-span-7 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] p-3.5 flex flex-col justify-between gap-2">
                        <div className="flex items-center justify-between font-mono-tech text-[10px] text-[var(--text-muted)]">
                          <span>{activeQuery.engine}</span>
                          <span className="text-[var(--emerald)]">EXECUTED · 12ms</span>
                        </div>
                        <pre className="font-mono-tech text-[11px] text-[var(--text-primary)] overflow-x-auto leading-relaxed whitespace-pre-wrap">
                          {activeQuery.code}
                        </pre>
                        <p className="text-[11px] text-[var(--text-secondary)] pt-1 border-t border-[var(--border-subtle)]">
                          {activeQuery.insight}
                        </p>
                      </div>

                      <div className="lg:col-span-5 rounded-xl bg-[var(--bg-secondary)]/70 border border-[var(--border-subtle)] p-3.5 flex flex-col justify-center space-y-2.5">
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          Query Result Telemetry
                        </span>
                        {activeQuery.rows.map((row) => (
                          <div key={row.metric} className="space-y-1">
                            <div className="flex items-center justify-between font-mono-tech text-[11px]">
                              <span className="text-[var(--text-primary)]">{row.metric}</span>
                              <span className="text-[var(--accent)] font-semibold">{row.value}</span>
                            </div>
                            <div className="h-1.5 rounded-full bg-[var(--bg-primary)] overflow-hidden">
                              <div
                                style={{ width: `${row.pct}%` }}
                                className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--cyan)] transition-all duration-300"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
