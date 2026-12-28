import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDownRight,
  Check,
  Copy,
  Download,
  FileText,
  Link2,
  MapPin,
  Terminal,
  Trophy,
  Cpu,
  Users,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { HeroTelemetryCanvas } from './HeroTelemetryCanvas';

export type RecruiterLens = 'ai-data' | 'fullstack' | 'robotics';

interface HeroProps {
  theme: 'dark' | 'light';
  lens: RecruiterLens;
  onChangeLens: (lens: RecruiterLens) => void;
  onMeshNodeClick: (label: string) => void;
  onOpenTerminal: () => void;
  onOpenResume: () => void;
}

const LENS_OPTIONS: { id: RecruiterLens; label: string; summary: string }[] = [
  {
    id: 'ai-data',
    label: 'AI & Data Analyst',
    summary:
      'Spotlight: Huawei & NTI HCIA-AI & HCIA-Big Data residencies (Spark, Hadoop, PyTorch, SQL), Distributed LLM clusters, YOLO Computer Vision, and Q-Learning RL.',
  },
  {
    id: 'fullstack',
    label: 'Full-Stack Web',
    summary:
      'Spotlight: WAII Plus e-learning platform reaching 1.7M+ students in React & Node.js, plus modular OOP Java & SQL software architecture.',
  },
  {
    id: 'robotics',
    label: 'Robotics & Embedded',
    summary:
      'Spotlight: #6 globally ranked ERC 2026 Mars-analog rover (ROS2, Docker, Jetson AGX Xavier) and deterministic Dual-ECU TM4C123 FreeRTOS security firmware.',
  },
];

const MESH_NODE_HINTS: Record<string, string> = {
  ROS2: 'Click -> Open ROAR Autonomous Rover Dossier',
  'JETSON AGX': 'Click -> Open ROAR Rover (Jetson AGX Xavier)',
  'OLLAMA LLM': 'Click -> Open Distributed AI Inference Cluster',
  'YOLO CV': 'Click -> Open License Plate Recognition Pipeline',
  'SPARK / DATA': 'Click -> Inspect Huawei & NTI Big Data Residency',
  'PYTORCH AI': 'Click -> Cross-Reference PyTorch in Skills Matrix',
};

export function Hero({ theme, lens, onChangeLens, onMeshNodeClick, onOpenTerminal, onOpenResume }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedLensLink, setCopiedLensLink] = useState(false);
  const [hoveredMeshNode, setHoveredMeshNode] = useState<string | null>(null);
  const [cairoTime, setCairoTime] = useState('');

  const handleCopyLensUrl = async () => {
    const url = `${window.location.origin}${window.location.pathname}?lens=${lens}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLensLink(true);
      setTimeout(() => setCopiedLensLink(false), 2000);
    } catch {
      // Ignore
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3400);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Cairo',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setCairoTime(formatted);
      } catch {
        setCairoTime('CAIRO');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden bg-engineering-grid"
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full blur-3xl opacity-20"
        style={{
          background:
            'radial-gradient(circle, var(--accent) 0%, rgba(34, 211, 238, 0.25) 45%, transparent 72%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center justify-between gap-3 pb-8 mb-8 border-b border-[var(--border-subtle)]"
        >
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[var(--emerald)]" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--emerald)]" />
            </span>
            <span className="font-mono-tech text-[11px] tracking-wider uppercase text-[var(--text-secondary)]">
              {PROFILE.availability}
            </span>
          </div>

          <div className="flex items-center gap-4 font-mono-tech text-[11px] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
              {PROFILE.location}
            </span>
            <span className="hidden sm:inline text-[var(--border-strong)]">|</span>
            <span className="hidden sm:inline">{PROFILE.coordinates}</span>
            <span className="text-[var(--border-strong)]">|</span>
            <span className="text-[var(--text-primary)]">{cairoTime} EET</span>
          </div>
        </motion.div>

        {/* Main 12-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-4"
            >
              <div className="min-h-8 sm:min-h-7 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={roleIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="section-label flex items-center gap-2 leading-snug"
                  >
                    <span className="inline-block w-5 h-[1px] bg-[var(--accent)] shrink-0" />
                    <span>{PROFILE.roles[roleIndex]}</span>
                  </motion.p>
                </AnimatePresence>
              </div>

              <h1 className="font-display font-bold tracking-tight text-4xl sm:text-6xl lg:text-[4.15rem] leading-[1.03] text-[var(--text-primary)]">
                Michael Nagi{' '}
                <span className="font-serif-editorial italic font-normal text-[var(--accent)]">
                  Kamal
                </span>
              </h1>

              <p className="font-display text-xl sm:text-2xl text-[var(--text-secondary)] font-medium leading-snug max-w-2xl">
                Engineering intelligent systems across{' '}
                <span className="text-[var(--text-primary)] underline decoration-[var(--accent-border)] underline-offset-4">
                  AI &amp; data analytics
                </span>{' '}
                to{' '}
                <span className="text-[var(--text-primary)] underline decoration-[var(--cyan)]/40 underline-offset-4">
                  autonomous robotics &amp; cloud web scale
                </span>
                .
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-2xl"
            >
              {PROFILE.bio}
            </motion.p>

            {/* Dynamic Recruiter Lens Toggle */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="rounded-2xl border border-[var(--accent-border)] bg-[var(--bg-card)]/90 p-3.5 space-y-2.5 max-w-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--accent)]">
                  Recruiter Lens
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {LENS_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onChangeLens(opt.id)}
                      className={`px-2.5 py-1 rounded-lg font-mono-tech text-[11px] transition-all cursor-pointer ${
                        lens === opt.id
                          ? 'bg-[var(--accent)] text-white shadow-sm'
                          : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={handleCopyLensUrl}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-border)] font-mono-tech text-[10px] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    title="Copy direct shareable URL for this Recruiter Lens"
                  >
                    {copiedLensLink ? (
                      <>
                        <Check className="w-3 h-3 text-[var(--emerald)]" />
                        <span className="text-[var(--emerald)]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="w-3 h-3" />
                        <span>Share</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {LENS_OPTIONS.find((o) => o.id === lens)?.summary}
              </p>
            </motion.div>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm text-white bg-[var(--accent)] hover:brightness-110 transition-all shadow-lg shadow-[var(--accent)]/20"
              >
                Explore 7 Engineered Systems
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-mono-tech text-xs border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--emerald)]" />
                    <span className="text-[var(--emerald)]">Copied Email!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href="/Michael-Nagi-Kamal-CV.pdf"
                download="Michael-Nagi-Kamal-CV.pdf"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-mono-tech text-xs border border-[var(--accent-border)] bg-[var(--accent-soft)] hover:brightness-110 text-[var(--accent)] transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download CV</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-mono-tech text-xs border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                <span>Preview CV</span>
              </button>

              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-mono-tech text-xs border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>CLI Mode</span>
              </button>
            </motion.div>

            {/* Social / Quick Proof Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="flex flex-wrap items-center gap-5 pt-2 text-xs font-mono-tech text-[var(--text-muted)]"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                github.com/{PROFILE.githubHandle}
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                in/{PROFILE.linkedinHandle}
              </a>
            </motion.div>
          </div>

          {/* Right Interactive 3D Telemetry Canvas Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="lg:col-span-5"
          >
            <div className="relative surface-card rounded-3xl overflow-hidden aspect-square max-w-[460px] mx-auto shadow-[var(--shadow-elevated)]">
              {/* Top Corner Telemetry Label */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10 pointer-events-none">
                <span className="font-mono-tech text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-md bg-[var(--bg-glass)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                  SYS.TELEMETRY // LIVE MESH
                </span>
                <span className="font-mono-tech text-[10px] text-[var(--accent)]">
                  DRAG · CLICK NODES
                </span>
              </div>

              <HeroTelemetryCanvas
                theme={theme}
                onNodeClick={onMeshNodeClick}
                onNodeHover={setHoveredMeshNode}
              />

              {/* Hover Action Tooltip for Clickable 3D Mesh Nodes */}
              <AnimatePresence>
                {hoveredMeshNode && MESH_NODE_HINTS[hoveredMeshNode] && (
                  <motion.div
                    key={hoveredMeshNode}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute bottom-[74px] left-4 right-4 z-20 pointer-events-none flex justify-center"
                  >
                    <span className="px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-[var(--accent-border)] font-mono-tech text-[10px] text-white shadow-lg truncate max-w-full">
                      <span className="text-[var(--accent)] font-semibold mr-1.5">
                        [{hoveredMeshNode}]
                      </span>
                      {MESH_NODE_HINTS[hoveredMeshNode]}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Floating Proof Pills inside HUD */}
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2 z-10 pointer-events-none">
                <div className="rounded-xl p-2.5 bg-[var(--bg-glass)] backdrop-blur-md border border-[var(--border-subtle)]">
                  <div className="flex items-center gap-1.5 text-[var(--accent)] mb-0.5">
                    <Trophy className="w-3 h-3" />
                    <span className="font-mono-tech text-[10px] font-semibold">#6 ERC</span>
                  </div>
                  <p className="text-[10px] text-[var(--text-muted)] leading-tight">
                    Poland Finals
                  </p>
                </div>

                <div className="rounded-xl p-2.5 bg-[var(--bg-glass)] backdrop-blur-md border border-[var(--border-subtle)]">
                  <div className="flex items-center gap-1.5 text-[var(--cyan)] mb-0.5">
                    <Users className="w-3 h-3" />
                    <span className="font-mono-tech text-[10px] font-semibold">1.7M+</span>
                  </div>
                  <p className="text-[10px] text-[var(--text-muted)] leading-tight">
                    WAII Students
                  </p>
                </div>

                <div className="rounded-xl p-2.5 bg-[var(--bg-glass)] backdrop-blur-md border border-[var(--border-subtle)]">
                  <div className="flex items-center gap-1.5 text-[var(--emerald)] mb-0.5">
                    <Cpu className="w-3 h-3" />
                    <span className="font-mono-tech text-[10px] font-semibold">AI &amp; DATA</span>
                  </div>
                  <p className="text-[10px] text-[var(--text-muted)] leading-tight">
                    ML · Spark · SQL
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Architectural Bento Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.34 }}
          className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--border-subtle)]"
        >
          {HERO_METRICS.map((metric) => {
            const accentColor =
              metric.accent === 'accent'
                ? 'text-[var(--accent)]'
                : metric.accent === 'cyan'
                  ? 'text-[var(--cyan)]'
                  : metric.accent === 'emerald'
                    ? 'text-[var(--emerald)]'
                    : 'text-[var(--text-primary)]';

            return (
              <div
                key={metric.label}
                className="bg-[var(--bg-card)] p-5 sm:p-6 flex flex-col justify-between gap-2 hover:bg-[var(--bg-card-hover)] transition-colors"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className={`font-display font-bold text-3xl sm:text-4xl tracking-tight ${accentColor}`}>
                    {metric.value}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                    {metric.label}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {metric.detail}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
