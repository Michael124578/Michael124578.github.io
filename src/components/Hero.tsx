import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDownRight,
  Check,
  Copy,
  FileText,
  Link2,
  MapPin,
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

const LENS_OPTIONS: { id: RecruiterLens; label: string }[] = [
  { id: 'ai-data', label: 'AI & Data' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'robotics', label: 'Robotics & Embedded' },
];

export function Hero({
  theme,
  lens,
  onChangeLens,
  onMeshNodeClick,
  onOpenResume,
}: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedLensLink, setCopiedLensLink] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3600);
    return () => clearInterval(interval);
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

  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Quiet Top Meta Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-10 border-b border-[var(--border-subtle)] text-xs font-mono-tech text-[var(--text-muted)]"
        >
          <span className="inline-flex items-center gap-2 text-[var(--text-secondary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)]" />
            Available for AI, Data Analytics &amp; Engineering Roles
          </span>

          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
            {PROFILE.location}
          </span>
        </motion.div>

        {/* Main 12-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="space-y-4"
            >
              <div className="h-6 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={roleIndex}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="section-label flex items-center gap-2"
                  >
                    <span className="inline-block w-4 h-px bg-[var(--accent)] shrink-0" />
                    <span>{PROFILE.roles[roleIndex]}</span>
                  </motion.p>
                </AnimatePresence>
              </div>

              <h1 className="font-display font-bold tracking-tight text-4xl sm:text-6xl lg:text-[4.25rem] leading-[1.03] text-[var(--text-primary)]">
                Michael Nagi{' '}
                <span className="font-serif-editorial italic font-normal text-[var(--accent)]">
                  Kamal
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-xl">
                Computer Engineer (Ain Shams × UEL) turning{' '}
                <span className="text-[var(--text-primary)] font-medium">
                  AI models &amp; large-scale data pipelines
                </span>{' '}
                into production systems — from embedded silicon to autonomous robotics and cloud web scale.
              </p>
            </motion.div>

            {/* Primary Actions (Clean 2-CTA Hierarchy) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm text-white bg-[var(--accent)] hover:brightness-110 transition-all"
              >
                Selected Work
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm border border-[var(--border-strong)] bg-transparent hover:bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[var(--text-muted)]" />
                <span>View Résumé</span>
              </button>
            </motion.div>

            {/* Inline Recruiter Lens Switcher (Whisper-Quiet, Unboxed) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="flex flex-wrap items-center gap-2 pt-2 text-xs font-mono-tech"
            >
              <span className="text-[var(--text-muted)] uppercase tracking-wider text-[10px] mr-1">
                Lens:
              </span>
              {LENS_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeLens(opt.id)}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    lens === opt.id
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-transparent'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
              <button
                type="button"
                onClick={handleCopyLensUrl}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                title="Copy shareable link for this lens"
              >
                {copiedLensLink ? (
                  <Check className="w-3 h-3 text-[var(--emerald)]" />
                ) : (
                  <Link2 className="w-3 h-3" />
                )}
                <span>{copiedLensLink ? 'Copied' : 'Share'}</span>
              </button>
            </motion.div>

            {/* Minimal Direct Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.28 }}
              className="flex flex-wrap items-center gap-5 pt-2 text-xs font-mono-tech text-[var(--text-muted)]"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                LinkedIn
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--emerald)]" />
                    <span className="text-[var(--emerald)]">Copied email</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </motion.div>
          </div>

          {/* Right Clean Interactive 3D Telemetry Stage (No Overlaid Clutter Cards) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/60 overflow-hidden aspect-square max-w-[440px] mx-auto">
              <HeroTelemetryCanvas theme={theme} onNodeClick={onMeshNodeClick} />

              {/* Academic-style Minimal Bottom Caption */}
              <div className="absolute bottom-0 inset-x-0 px-5 py-3 border-t border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-md flex items-center justify-between gap-2 pointer-events-none">
                <span className="font-serif-editorial italic text-sm text-[var(--text-secondary)]">
                  Fig. 1 — Interactive Systems Mesh
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Drag · Click nodes
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean Hairline Metrics Ledger */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="mt-16 pt-8 border-t border-[var(--border-subtle)] grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <div className="flex items-baseline gap-2.5">
                <span className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[var(--text-primary)]">
                  {metric.value}
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--accent)]">
                  {metric.label}
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                {metric.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
