import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, CheckCircle2, ArrowUpRight, Send, ClipboardPaste } from 'lucide-react';
import {
  CERTIFICATES,
  INDUSTRY_TRAINING,
  PROJECTS,
  PUBLIC_REPO_EVIDENCE,
  type ProjectItem,
} from '../data/portfolioData';

interface RoleFitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onDraftTailoredEmail: (topic: string, message: string) => void;
}

const PRESET_JDS = [
  {
    id: 'data-analyst',
    label: 'Junior Data Analyst',
    text: 'Looking for a Data Analyst proficient in SQL, Python, Excel, and Big Data tools (Apache Spark, Hadoop) to build ETL pipelines, perform statistical analysis, cohort reporting, and translate messy datasets into business KPIs. Strong communication and financial literacy are a plus.',
  },
  {
    id: 'ai-ml',
    label: 'AI / ML Engineer Intern',
    text: 'Seeking an AI & Machine Learning Engineer with hands-on PyTorch, TensorFlow, Computer Vision (YOLO, OpenCV), Reinforcement Learning, Docker, and local LLM orchestration (Ollama, distributed inference). Linux and Git experience required.',
  },
  {
    id: 'robotics-embedded',
    label: 'Robotics & Embedded Engineer',
    text: 'Hiring a Computer Engineer skilled in ROS2, C, C++, FreeRTOS, ARM Cortex-M4 microcontrollers (TM4C123), UART serial communication, interrupts (ISRs), Dockerized Linux on NVIDIA Jetson, and real-time hardware-software integration.',
  },
];

interface EvidenceRule {
  label: string;
  keywords: string[];
  proof: string;
  projectId?: string;
}

const EVIDENCE_RULES: EvidenceRule[] = [
  {
    label: 'Python',
    keywords: ['python', 'pandas', 'numpy', 'scripting'],
    proof: 'Core language across AI, Computer Vision, RL, Distributed LLMs & Huawei residencies.',
    projectId: 'distributed-ai-inference',
  },
  {
    label: 'SQL & Data Analytics',
    keywords: ['sql', 'analytics', 'analyst', 'kpi', 'cohort', 'reporting', 'database', 'statistics', 'statistical', 'eda'],
    proof: 'SQL persistence, Big-Data Analysis & Probability/Statistics coursework + Huawei HCIA-Big Data V3.5.',
    projectId: 'library-management-java',
  },
  {
    label: 'Big Data (Spark / Hadoop / ETL)',
    keywords: ['spark', 'hadoop', 'hdfs', 'big data', 'big-data', 'etl', 'pipeline', 'pipelines', 'unstructured'],
    proof: 'Huawei & NTI Big Data Engineering Residency (HCIA-Big Data V3.5): Apache Spark, Hadoop & HDFS.',
  },
  {
    label: 'PyTorch / TensorFlow / Deep Learning',
    keywords: ['pytorch', 'tensorflow', 'deep learning', 'machine learning', 'neural', 'ai', 'ml'],
    proof: 'Huawei & NTI AI & Deep Learning Residency (HCIA-AI V3.5) + production neural models.',
    projectId: 'license-plate-recognition',
  },
  {
    label: 'Computer Vision (YOLO / OpenCV)',
    keywords: ['computer vision', 'vision', 'yolo', 'opencv', 'detection', 'ocr', 'image'],
    proof: 'End-to-end Egyptian Car License Plate Detector (Custom YOLO + OpenCV homography warp).',
    projectId: 'license-plate-recognition',
  },
  {
    label: 'LLMs & Distributed Systems',
    keywords: ['llm', 'ollama', 'distributed', 'cluster', 'inference', 'master-worker', 'scalable'],
    proof: 'Dockerized Master-Worker Distributed AI Inference Cluster orchestrating local Ollama LLMs.',
    projectId: 'distributed-ai-inference',
  },
  {
    label: 'Reinforcement Learning',
    keywords: ['reinforcement', 'q-learning', 'rl', 'agent', 'policy'],
    proof: 'Autonomous Chrome Dino Q-Learning AI agent trained via self-play & reward shaping.',
    projectId: 'chrome-dino-rl',
  },
  {
    label: 'ROS2 & Autonomous Robotics',
    keywords: ['ros', 'ros2', 'robotics', 'rover', 'jetson', 'autonomous', 'slam', 'lidar'],
    proof: '#6 Globally Ranked ERC 2026 Poland Rover Supervisor (ROS2, Docker, NVIDIA Jetson AGX Xavier).',
    projectId: 'asu-roar-rover',
  },
  {
    label: 'Embedded Systems & FreeRTOS',
    keywords: ['embedded', 'freertos', 'rtos', 'uart', 'isr', 'microcontroller', 'arm', 'cortex', 'tm4c', 'firmware', ' c ', 'c++'],
    proof: 'Dual-ECU TM4C123 Door Locker & Smart Parking Gate (FreeRTOS, UART, custom ISRs, C/C++).',
    projectId: 'dual-ecu-door-locker',
  },
  {
    label: 'React / Full-Stack Web',
    keywords: ['react', 'frontend', 'full-stack', 'fullstack', 'javascript', 'node', 'mongodb', 'express', 'web', 'html', 'css'],
    proof: 'WAII Plus e-learning platform reaching 1.7M+ Beheira school students (Rashpetco & ASU recognized).',
    projectId: 'waii-plus',
  },
  {
    label: 'Docker / Linux / Git',
    keywords: ['docker', 'container', 'linux', 'wsl', 'git', 'devops'],
    proof: 'Containerized Linux/Docker runtimes deployed on Jetson AGX Xavier & distributed LLM nodes.',
    projectId: 'asu-roar-rover',
  },
  {
    label: 'Excel & Business Acumen',
    keywords: ['excel', 'financial', 'accounting', 'business', 'communication', 'presentation', 'powerpoint'],
    proof: 'Wharton Financial Accounting cert, Excel proficiency, and trilingual (Arabic / English / French).',
  },
  {
    label: 'Java & OOP Architecture',
    keywords: ['java', 'oop', 'design pattern', 'solid', 'javafx'],
    proof: 'Modular Java Library Management System (Factory/Strategy/DAO) + Automata JavaFX Suite.',
    projectId: 'library-management-java',
  },
];

export function RoleFitModal({
  isOpen,
  onClose,
  onSelectProject,
  onDraftTailoredEmail,
}: RoleFitModalProps) {
  const [jdText, setJdText] = useState(PRESET_JDS[0].text);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const analysis = useMemo(() => {
    const padded = ` ${jdText.toLowerCase().replace(/[^a-z0-9+#.-]+/g, ' ')} `;
    const matched = EVIDENCE_RULES.filter((rule) =>
      rule.keywords.some((kw) => padded.includes(kw))
    );

    // Honest proportional scoring based on matched capability clusters
    const wordCount = jdText.trim().split(/\s+/).filter(Boolean).length;
    const scoreByCount = [14, 36, 54, 68, 78, 86, 92, 96];
    const rawScore =
      wordCount < 4
        ? 0
        : scoreByCount[Math.min(matched.length, scoreByCount.length - 1)];

    const matchedProjectIds = Array.from(
      new Set(matched.map((m) => m.projectId).filter((id): id is string => Boolean(id)))
    );
    const matchedProjects = matchedProjectIds
      .map((id) => PROJECTS.find((p) => p.id === id))
      .filter((p): p is ProjectItem => Boolean(p));

    const matchedTraining = INDUSTRY_TRAINING.filter((tr) =>
      tr.skills.some((s) => padded.includes(s.toLowerCase().split(' ')[0]))
    );

    const matchedCerts = CERTIFICATES.filter((c) => {
      const domainLow = c.domain.toLowerCase();
      return (
        (domainLow.includes('ai') && (padded.includes('ai') || padded.includes('data') || padded.includes('spark') || padded.includes('ml'))) ||
        (domainLow.includes('robotics') && (padded.includes('ros') || padded.includes('robot'))) ||
        (domainLow.includes('embedded') && (padded.includes('embedded') || padded.includes('rtos'))) ||
        (domainLow.includes('business') && (padded.includes('financial') || padded.includes('business') || padded.includes('analyst')))
      );
    });

    const matchedRepos = PUBLIC_REPO_EVIDENCE.filter((r) =>
      r.skills.some((s) => padded.includes(s.toLowerCase()))
    );

    return {
      score: rawScore,
      matched,
      matchedProjects,
      matchedTraining,
      matchedCerts,
      matchedRepos,
    };
  }, [jdText]);

  const handleDraftEmail = () => {
    const skillsList = analysis.matched.map((m) => m.label).slice(0, 5).join(', ');
    const topic = skillsList.toLowerCase().includes('data')
      ? 'AI / Data Analyst Role'
      : 'Engineering Role / Internship';
    const msg = `Hi Michael, we ran our job description through your Role Fit Analyzer (${analysis.score}% match across ${skillsList || 'your engineering stack'}). We'd love to discuss this opportunity with you!`;
    onClose();
    onDraftTailoredEmail(topic, msg);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-[var(--shadow-elevated)]"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-xl">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[var(--accent)]" />
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[var(--text-primary)]">
                    Interactive JD Role Fit Analyzer
                  </h3>
                  <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                    Paste any job description -&gt; instant client-side skill &amp; proof alignment
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
                aria-label="Close role fit analyzer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-6">
              {/* Presets + JD Input */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    <ClipboardPaste className="w-3.5 h-3.5 text-[var(--cyan)]" />
                    Try a preset or paste your own JD:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_JDS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setJdText(p.text)}
                        className={`px-2.5 py-1 rounded-lg font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                          jdText === p.text
                            ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                            : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  rows={4}
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                  placeholder="Paste any Data Analyst, AI/ML, Robotics, or Software Engineering job description here..."
                  className="w-full p-3.5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed resize-none"
                />
              </div>

              {/* Score + Matched Evidence Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Score Card */}
                <div className="lg:col-span-4 rounded-2xl border border-[var(--accent-border)] bg-[var(--bg-secondary)]/80 p-5 space-y-4 text-center">
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--accent)]">
                    Computed Role Alignment
                  </span>
                  <div className="relative mx-auto w-28 h-28 flex items-center justify-center">
                    <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke="var(--border-subtle)"
                        strokeWidth="8"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={264}
                        strokeDashoffset={264 - (264 * analysis.score) / 100}
                        className="transition-all duration-500"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-display font-bold text-3xl text-[var(--text-primary)]">
                        {analysis.score}%
                      </span>
                      <span
                        className={`font-mono-tech text-[9px] uppercase ${
                          analysis.score >= 80
                            ? 'text-[var(--emerald)]'
                            : analysis.score >= 55
                              ? 'text-[var(--cyan)]'
                              : analysis.score >= 30
                                ? 'text-[var(--accent)]'
                                : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {analysis.score >= 80
                          ? 'Strong Fit'
                          : analysis.score >= 55
                            ? 'Solid Fit'
                            : analysis.score >= 30
                              ? 'Partial Fit'
                              : 'Low Match'}
                      </span>
                    </div>
                  </div>
                  <p className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
                    {analysis.matched.length} skill clusters · {analysis.matchedProjects.length} projects ·{' '}
                    {analysis.matchedCerts.length + analysis.matchedTraining.length} credentials matched
                  </p>
                  <button
                    type="button"
                    onClick={handleDraftEmail}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent)] hover:brightness-110 text-white font-medium text-xs cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Draft Tailored Intro Email
                  </button>
                </div>

                {/* Evidence List */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="space-y-2">
                    <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                      Matched Capabilities &amp; Verified Proof
                    </span>
                    {analysis.matched.length === 0 ? (
                      <p className="text-xs text-[var(--text-secondary)] p-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                        Paste a technical job description containing skills like SQL, Python, Spark, PyTorch, React, ROS2, or FreeRTOS to see mapped evidence.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {analysis.matched.map((item) => {
                          const proj = item.projectId
                            ? PROJECTS.find((p) => p.id === item.projectId)
                            : null;
                          return (
                            <div
                              key={item.label}
                              className="p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex flex-wrap items-start justify-between gap-2"
                            >
                              <div className="space-y-0.5 flex-1 min-w-[200px]">
                                <div className="inline-flex items-center gap-1.5 font-display font-semibold text-xs sm:text-sm text-[var(--text-primary)]">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--emerald)] shrink-0" />
                                  <span>{item.label}</span>
                                </div>
                                <p className="text-xs text-[var(--text-secondary)] pl-5">
                                  {item.proof}
                                </p>
                              </div>
                              {proj && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onClose();
                                    onSelectProject(proj);
                                  }}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] font-mono-tech text-[10px] text-[var(--accent)] hover:brightness-110 cursor-pointer shrink-0"
                                >
                                  {proj.shortTitle}
                                  <ArrowUpRight className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {analysis.matchedRepos.length > 0 && (
                    <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2">
                      <span className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                        Matching GitHub Code:
                      </span>
                      {analysis.matchedRepos.map((repo) => (
                        <a
                          key={repo.name}
                          href={repo.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--cyan)]/50 font-mono-tech text-[10px] text-[var(--cyan)]"
                        >
                          {repo.name}
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
