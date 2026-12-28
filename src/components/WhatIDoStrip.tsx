import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Layers, Cpu, Database, Globe, CircuitBoard } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface WhatIDoStripProps {
  onSelectProject: (project: ProjectItem) => void;
}

interface StackLayer {
  code: string;
  name: string;
  domain: string;
  icon: typeof Database;
  headline: string;
  description: string;
  proofMetric: string;
  tools: string[];
  projectId?: string;
  sectionHref?: string;
}

const ABSTRACTION_LAYERS: StackLayer[] = [
  {
    code: 'L4',
    name: 'AI & Data Intelligence',
    domain: 'Primary Spotlight · ML, CV & Big Data Analytics',
    icon: Database,
    headline: 'Neural Architectures, Distributed LLMs & Big Data Pipelines',
    description:
      'Transforming unstructured datasets into production intelligence — combining Huawei & NTI HCIA-AI and HCIA-Big Data residencies (Apache Spark, Hadoop, HDFS, SQL) with custom YOLO vision pipelines, Q-Learning RL, and Dockerized Ollama LLM clusters.',
    proofMetric: '2× Huawei HCIA Certified · Distributed LLM & YOLO CV',
    tools: ['Python', 'SQL', 'Apache Spark', 'Hadoop / HDFS', 'PyTorch', 'TensorFlow', 'YOLO', 'Ollama'],
    projectId: 'distributed-ai-inference',
  },
  {
    code: 'L3',
    name: 'Cloud & Web Applications',
    domain: 'High-Reach Accessible Software Engineering',
    icon: Globe,
    headline: 'Production React Interfaces & Modular OOP Systems',
    description:
      'Engineering resilient user-facing platforms that operate reliably under real bandwidth and device constraints — from the WAII Plus e-learning platform reaching 1.7M+ school students to strict-OOP Java catalog systems.',
    proofMetric: '1.7M+ Students Reached · Rashpetco & ASU Recognized',
    tools: ['React', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'Java', 'SQL'],
    projectId: 'waii-plus',
  },
  {
    code: 'L2',
    name: 'Autonomy & Distributed OS',
    domain: 'Edge Compute, Containers & Robotics Middleware',
    icon: Layers,
    headline: 'Containerized Linux & ROS2 Onboard Autonomy',
    description:
      'Orchestrating deterministic Linux/Docker environments and ROS2 autonomy stacks on NVIDIA Jetson AGX Xavier, coordinating cross-functional perception, SLAM navigation, and actuation subteams for international competition.',
    proofMetric: '#6 Globally Qualified · ERC 2026 Poland Finals',
    tools: ['ROS2', 'Docker', 'Linux / WSL', 'Jetson AGX Xavier', 'Singularity', 'C++'],
    projectId: 'asu-roar-rover',
  },
  {
    code: 'L1',
    name: 'Real-Time Firmware & RTOS',
    domain: 'Bare-Metal Microcontrollers & Hardware Protocols',
    icon: Cpu,
    headline: 'Deterministic Multi-ECU Firmware & Interrupt Control',
    description:
      'Designing hardware-isolated microcontroller topologies with strict timing guarantees — separating HMI and Control ECUs across TM4C123 ARM Cortex-M4 targets over framed UART using FreeRTOS and custom ISRs.',
    proofMetric: 'Dual-TM4C123 Architecture · FreeRTOS + Custom ISRs',
    tools: ['C', 'FreeRTOS', 'TM4C123 Cortex-M4', 'UART', 'Custom ISRs', 'Embedded C'],
    projectId: 'dual-ecu-door-locker',
  },
  {
    code: 'L0',
    name: 'Digital Logic & Silicon',
    domain: 'Computer Organization, HDL & FPGA Synthesis',
    icon: CircuitBoard,
    headline: 'Hardware Description Languages & Processor Architecture',
    description:
      'Grounded in first-principles Computer Engineering through the Ain Shams × University of East London dual-degree curriculum — from RTL digital circuit synthesis in Verilog/VHDL on Xilinx toolchains to computer architecture and control systems.',
    proofMetric: 'Ain Shams × UEL Dual Degree · GPA 3.18 / 4.00',
    tools: ['Verilog', 'VHDL', 'Xilinx', 'MATLAB', 'Computer Architecture', 'Control Engineering'],
    sectionHref: '#experience',
  },
];

export function WhatIDoStrip({ onSelectProject }: WhatIDoStripProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = ABSTRACTION_LAYERS[activeIdx];
  const ActiveIcon = active.icon;

  const linkedProject = active.projectId
    ? PROJECTS.find((p) => p.id === active.projectId)
    : null;

  return (
    <section
      id="about"
      className="py-20 sm:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="section-label">00 // Computer Engineering Stack</span>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl leading-[1.08] tracking-tight">
              <span className="text-[var(--text-primary)]">
                Full vertical fluency from silicon to AI.
              </span>{' '}
              <span className="text-[var(--text-muted)] italic">
                Inspect any layer of the stack.
              </span>
            </h2>
          </div>
          <p className="font-mono-tech text-xs text-[var(--text-muted)] max-w-xs">
            L4 → L0 Interactive Abstraction Inspector · Click a layer to trace deployed proof.
          </p>
        </div>

        {/* Interactive L4 → L0 Stack Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Vertical Computing Stack Bus (5 cols) */}
          <div className="lg:col-span-5 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {ABSTRACTION_LAYERS.map((layer, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={layer.code}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left py-4 px-3 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--bg-card)]'
                      : 'hover:bg-[var(--bg-secondary)]/60'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`font-mono-tech text-xs font-semibold px-2 py-0.5 rounded border shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                          : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-muted)]'
                      }`}
                    >
                      {layer.code}
                    </span>
                    <div className="min-w-0">
                      <div
                        className={`font-display font-semibold text-sm sm:text-base truncate transition-colors ${
                          isSelected
                            ? 'text-[var(--text-primary)]'
                            : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {layer.name}
                      </div>
                      <div className="font-mono-tech text-[10px] text-[var(--text-muted)] truncate">
                        {layer.domain}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`font-mono-tech text-xs shrink-0 transition-transform ${
                      isSelected
                        ? 'text-[var(--accent)] translate-x-0.5'
                        : 'text-[var(--text-muted)] opacity-40'
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Active Layer Engineering Spec Panel (7 cols) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.code}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[var(--accent)]">
                      <ActiveIcon className="w-3.5 h-3.5" />
                      <span>
                        Layer {active.code} // {active.name}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]">
                      {active.headline}
                    </h3>
                  </div>

                  <span className="font-mono-tech text-[11px] px-3 py-1 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                    {active.proofMetric}
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                  {active.description}
                </p>

                <div className="space-y-2">
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--text-muted)] block">
                    Deployed Technologies
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {active.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded-md font-mono-tech text-xs bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                  <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {linkedProject
                      ? `Reference Implementation: ${linkedProject.shortTitle}`
                      : 'Academic Foundation: Ain Shams × UEL CESS'}
                  </span>

                  {linkedProject ? (
                    <button
                      type="button"
                      onClick={() => onSelectProject(linkedProject)}
                      className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--accent)] hover:underline cursor-pointer"
                    >
                      Inspect Dossier
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <a
                      href={active.sectionHref}
                      className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--accent)] hover:underline"
                    >
                      View Curriculum
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
