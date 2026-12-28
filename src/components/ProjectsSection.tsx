import { useEffect, useState, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Layers, Cpu, Globe, Bot, Sparkles } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import type { RecruiterLens } from './Hero';
import { GitHubTelemetryBar } from './GitHubTelemetryBar';

interface ProjectsSectionProps {
  lens: RecruiterLens;
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_TABS: { id: 'all' | ProjectCategory; label: string; shortLabel: string; icon: typeof Layers }[] = [
  { id: 'all', label: 'All Systems', shortLabel: 'All Systems', icon: Layers },
  { id: 'ai-robotics', label: 'AI & Robotics', shortLabel: 'AI & Robotics', icon: Bot },
  { id: 'fullstack', label: 'Full-Stack Web & Apps', shortLabel: 'Full-Stack', icon: Globe },
  { id: 'embedded', label: 'Embedded & RTOS', shortLabel: 'Embedded', icon: Cpu },
];

export function ProjectsSection({ lens, onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all');

  useEffect(() => {
    if (lens === 'fullstack') setActiveFilter('fullstack');
    else if (lens === 'robotics') setActiveFilter('embedded');
    else setActiveFilter('all');
  }, [lens]);

  const filtered =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const handleCardMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="projects" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="section-label">01 // Engineered Systems</span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-[var(--text-primary)]">
              Built for{' '}
              <span className="font-serif-editorial italic font-normal text-[var(--accent)]">
                Real-World
              </span>{' '}
              Constraints.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Every project below includes an interactive system architecture dossier - click any card
              to inspect its data flows, hardware topology, and technical execution.
            </p>
          </div>

          {/* Filter Pills: Clean 2x2 grid on mobile, inline flex on sm+ */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] w-full sm:w-auto">
            {FILTER_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeFilter === tab.id;
              const count =
                tab.id === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === tab.id).length;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-3 py-2 rounded-xl text-xs font-medium inline-flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 transition-colors cursor-pointer whitespace-nowrap ${isActive
                      ? 'text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      className="absolute inset-0 rounded-xl bg-[var(--accent)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Icon className="w-3.5 h-3.5 relative z-10 shrink-0" />
                  <span className="relative z-10 sm:hidden">{tab.shortLabel}</span>
                  <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                  <span
                    className={`relative z-10 font-mono-tech text-[10px] px-1.5 py-0.5 rounded-md ${isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[var(--bg-secondary)] text-[var(--text-muted)]'
                      }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => {
              const isHeroSpan =
                activeFilter === 'all' &&
                (project.id === 'asu-roar-rover' || project.id === 'waii-plus');
              const isMediumSpan =
                activeFilter === 'all' &&
                (project.id === 'distributed-ai-inference' ||
                  project.id === 'dual-ecu-door-locker');

              const colSpanClass = isHeroSpan
                ? 'md:col-span-6'
                : isMediumSpan
                  ? 'md:col-span-6'
                  : activeFilter === 'all'
                    ? 'md:col-span-4'
                    : 'md:col-span-6';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  onClick={() => onSelectProject(project)}
                  onMouseMove={handleCardMouseMove}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className={`${colSpanClass} group surface-card spotlight-card rounded-3xl overflow-hidden flex flex-col justify-between cursor-pointer hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]`}
                >
                  <div className="relative z-10">
                    {/* Visual Header: Custom Image or Bespoke Telemetry Graphic */}
                    {project.image ? (
                      <div className="relative h-52 sm:h-56 overflow-hidden border-b border-[var(--border-subtle)]">
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] via-black/20 to-transparent" />
                        <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-tech text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-white/15 text-white/90 whitespace-nowrap">
                            {project.code}
                          </span>
                          <span className="font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[var(--accent)] text-white shadow-md whitespace-nowrap">
                            {project.impactMetric}
                          </span>
                        </div>
                      </div>
                    ) : project.id === 'waii-plus' ? (
                      /* Flagship Bespoke Visual Panel for WAII Plus 1.7M Students */
                      <div className="relative h-52 sm:h-56 overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6 flex flex-col justify-between">
                        <div
                          className="pointer-events-none absolute inset-0 opacity-25"
                          style={{
                            background:
                              'radial-gradient(circle at 85% 20%, var(--cyan), transparent 58%), radial-gradient(circle at 15% 85%, var(--accent), transparent 55%)',
                          }}
                        />
                        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-tech text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)] whitespace-nowrap">
                            {project.code}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[var(--cyan-soft)] border border-[var(--cyan)]/35 text-[var(--cyan)] whitespace-nowrap">
                            <Sparkles className="w-3 h-3 shrink-0" />
                            Official Recognition
                          </span>
                        </div>

                        <div className="relative z-10 flex items-end justify-between gap-4">
                          <div>
                            <div className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-[var(--text-primary)]">
                              1.7M<span className="text-[var(--cyan)]">+</span>
                            </div>
                            <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-secondary)] mt-1">
                              School Students Impacted · Beheira
                            </p>
                          </div>
                          <div className="hidden sm:flex items-end gap-1.5 h-16">
                            {[34, 52, 68, 84, 100].map((h, i) => (
                              <div
                                key={i}
                                style={{ height: `${h}%` }}
                                className="w-3 rounded-t-sm bg-gradient-to-t from-[var(--accent)] to-[var(--cyan)] opacity-85"
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Clean Telemetry Top Strip for secondary cards */
                      <div className="px-6 pt-6 flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-tech text-[10px] tracking-widest uppercase text-[var(--text-muted)] whitespace-nowrap">
                          {project.code}
                        </span>
                        <span className="font-mono-tech text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] whitespace-nowrap">
                          {project.impactMetric}
                        </span>
                      </div>
                    )}

                    {/* Body */}
                    <div className="p-6 space-y-3.5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display font-bold text-lg sm:text-xl tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                            {project.title}
                          </h3>
                          <p className="font-mono-tech text-[11px] text-[var(--text-muted)] mt-1">
                            {project.period} · {project.organization}
                          </p>
                        </div>
                        <div className="w-9 h-9 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] group-hover:text-white flex items-center justify-center shrink-0 transition-all text-[var(--text-secondary)]">
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>

                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  {/* Footer Tags & Architecture CTA */}
                  <div className="relative z-10 px-6 pb-6 pt-3 border-t border-[var(--border-subtle)]/70 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md font-mono-tech text-[10px] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="px-2 py-0.5 rounded-md font-mono-tech text-[10px] text-[var(--text-muted)]">
                          +{project.techStack.length - 4}
                        </span>
                      )}
                    </div>

                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent)] opacity-85 group-hover:opacity-100">
                      Inspect Architecture →
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Live GitHub Activity & Repo Telemetry */}
        <GitHubTelemetryBar />
      </div>
    </section>
  );
}
