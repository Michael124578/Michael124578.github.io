import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Calendar,
  MapPin,
  Building2,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  MessageSquare,
  Link2,
  Check,
} from 'lucide-react';
import { PROFILE, type ProjectItem } from '../data/portfolioData';
import { ProjectArchitectureDiagram } from './ProjectArchitectureDiagram';
import { ProjectLiveDemo } from './ProjectLiveDemo';
import { GithubIcon } from './BrandIcons';

interface ProjectDossierModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onDiscussProject: (project: ProjectItem) => void;
}

const HOW_ITS_BUILT: Record<string, { step: string; title: string; detail: string }[]> = {
  'asu-roar-rover': [
    { step: '01', title: 'Containerized ROS2 Stack', detail: 'Dockerized Linux dev & onboard runtimes ensuring reproducible builds across subteams.' },
    { step: '02', title: 'Jetson AGX Autonomy', detail: 'Real-time LiDAR + stereo perception fusion, SLAM localization, and obstacle avoidance.' },
    { step: '03', title: 'Hardware ECU Integration', detail: 'Closed-loop drive velocity and robotic arm control qualified #6 globally for ERC 2026.' },
  ],
  'waii-plus': [
    { step: '01', title: 'Accessible React UI', detail: 'Mobile-first interactive React components optimized for low-bandwidth Beheira schools.' },
    { step: '02', title: 'Safety Scenario Engine', detail: 'Gamified risk-prevention lessons engaging 1.7M+ students across desktop and mobile.' },
    { step: '03', title: 'Enterprise Rollout', detail: 'Built with Rashid Petroleum & Burullus Gas; officially recognized by ASU Engineering.' },
  ],
  'distributed-ai-inference': [
    { step: '01', title: 'Master Python Scheduler', detail: 'Queues concurrent prompt payloads and balances load dynamically across worker nodes.' },
    { step: '02', title: 'Dockerized Ollama Pool', detail: 'Isolated horizontal LLM containers enabling reproducible multi-node local inference.' },
    { step: '03', title: 'Fault-Aware Dispatch', detail: 'Decoupled Master-Worker topology built for scalable, low-latency AI workloads.' },
  ],
  'dual-ecu-door-locker': [
    { step: '01', title: 'Dual-MCU Isolation', detail: 'Physical split between exterior HMI TM4C123 and interior secure Control ECU.' },
    { step: '02', title: 'Framed UART Protocol', detail: 'Reliable serial credential handshake separating keypad input from physical lock control.' },
    { step: '03', title: 'FreeRTOS & Custom ISRs', detail: 'Deterministic real-time task scheduling and hardware interrupts for tamper lockouts.' },
  ],
  'license-plate-recognition': [
    { step: '01', title: 'Custom YOLO Detector', detail: 'Fine-tuned object detection model localizing plates accurately under oblique angles.' },
    { step: '02', title: 'OpenCV Deskew Pipeline', detail: 'Adaptive thresholding, contour filtering, and 4-point homography perspective warp.' },
    { step: '03', title: 'Clean Plate Extraction', detail: 'Normalized fronto-parallel character regions ready for high-precision OCR decoding.' },
  ],
  'chrome-dino-rl': [
    { step: '01', title: 'Compact State Encoder', detail: 'Discretizes obstacle distance, height, and accelerating speed into a low-variance state.' },
    { step: '02', title: 'Self-Play Q-Learning', detail: 'Automated Bellman updates with tuned ε-greedy exploration and reward shaping.' },
    { step: '03', title: 'Policy Convergence', detail: 'Achieves stable high-speed obstacle clearance across ground and aerial hazards.' },
  ],
  'library-management-java': [
    { step: '01', title: 'Strict OOP Core', detail: 'Clean modular Java architecture applying Factory, Strategy, and DAO design patterns.' },
    { step: '02', title: 'Fast Catalog Indexing', detail: 'Optimized in-memory index structures accelerating member and inventory lookups.' },
    { step: '03', title: 'Low-Latency Persistence', detail: 'Streamlined SQL persistence layer minimizing database transaction overhead.' },
  ],
};

export function ProjectDossierModal({
  project,
  onClose,
  onNavigate,
  onDiscussProject,
}: ProjectDossierModalProps) {
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopyDeepLink = async () => {
    if (!project) return;
    const url = `${window.location.origin}${window.location.pathname}?project=${project.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Fallback ignored
    }
  };
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate('next');
      if (e.key === 'ArrowLeft') onNavigate('prev');
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-[var(--shadow-elevated)]"
          >
            {/* Top Modal Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-4 sm:px-7 py-3.5 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-xl">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-widest text-[var(--accent)] truncate">
                  {project.code}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyDeepLink}
                  className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-border)] font-mono-tech text-[10px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  title="Copy direct share link to this project"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--emerald)]" />
                      <span className="text-[var(--emerald)]">Copied Link</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Share Link</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  className="w-8 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  aria-label="Previous project"
                  title="Previous Project (←)"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  className="w-8 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  aria-label="Next project"
                  title="Next Project (→)"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-border)] flex items-center justify-center text-[var(--text-primary)] transition-colors cursor-pointer"
                  aria-label="Close project dossier"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Optional Hero Banner */}
            {project.image && (
              <div className="relative h-48 sm:h-64 w-full overflow-hidden border-b border-[var(--border-subtle)]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] via-transparent to-black/25" />
                <div className="absolute bottom-3.5 left-4 sm:left-7 right-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 font-mono-tech text-[11px] text-white">
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0" />
                    <span className="font-semibold">{project.impactMetric}</span>
                    <span className="hidden sm:inline text-white/75">- {project.impactLabel}</span>
                  </span>
                </div>
              </div>
            )}

            {/* Main Content */}
            <div className="p-5 sm:p-8 space-y-7">
              <div className="space-y-3">
                <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-[var(--accent)]">{project.role}</p>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-mono-tech text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    {project.organization}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {project.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {project.location}
                  </span>
                </div>
              </div>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>

              {/* HOW IT'S BUILT: 3-Column Editorial Architectural Breakdown */}
              {HOW_ITS_BUILT[project.id] && (
                <div className="space-y-2.5">
                  <h4 className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--accent)]">
                    How It&apos;s Built
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 border border-[var(--border-subtle)] rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)] bg-[var(--bg-secondary)]/55">
                    {HOW_ITS_BUILT[project.id].map((pillar) => (
                      <div key={pillar.step} className="p-4 space-y-1.5">
                        <span className="font-mono-tech text-[11px] font-semibold text-[var(--accent)]">
                          {pillar.step}
                        </span>
                        <h5 className="font-display font-bold text-sm text-[var(--text-primary)]">
                          {pillar.title}
                        </h5>
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                          {pillar.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Live SVG System Architecture */}
              <ProjectArchitectureDiagram
                title={project.architecture.title}
                description={project.architecture.description}
                nodes={project.architecture.nodes}
                edges={project.architecture.edges}
              />

              {/* Interactive Project Demo */}
              <ProjectLiveDemo projectId={project.id} />

              {/* Engineering Highlights */}
              <div className="space-y-3">
                <h4 className="font-mono-tech text-xs uppercase tracking-widest text-[var(--text-muted)]">
                  Key Engineering Execution
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-[var(--text-secondary)] leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
                <h4 className="font-mono-tech text-xs uppercase tracking-widest text-[var(--text-muted)]">
                  Technologies & Subsystems
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg font-mono-tech text-xs border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Footer */}
              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                <a
                  href={project.repoUrl ?? `${PROFILE.github}?tab=repositories`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--border-strong)] font-mono-tech text-xs text-[var(--text-primary)] transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  {project.repoUrl ? 'View Project Repository' : `Browse Repositories (@${PROFILE.githubHandle})`}
                </a>

                <button
                  type="button"
                  onClick={() => onDiscussProject(project)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] hover:brightness-110 text-white font-medium text-xs sm:text-sm transition-all shadow-lg shadow-[var(--accent)]/20 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  Discuss This Architecture →
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
