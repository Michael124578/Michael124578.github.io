import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Languages, Sparkles, X, Network, LayoutGrid } from 'lucide-react';
import {
  INDUSTRY_TRAINING,
  PROJECTS,
  PUBLIC_REPO_EVIDENCE,
  SKILL_GROUPS,
  SPOKEN_LANGUAGES,
  type ProjectItem,
} from '../data/portfolioData';
import type { RecruiterLens } from './Hero';
import { CareerKnowledgeGraph } from './CareerKnowledgeGraph';

interface SkillsMatrixProps {
  lens: RecruiterLens;
  forcedSkill?: string | null;
  onSelectProject: (project: ProjectItem) => void;
  onOpenRoleFit: () => void;
}

export function SkillsMatrix({ lens, forcedSkill, onSelectProject, onOpenRoleFit }: SkillsMatrixProps) {
  const [selectedSkill, setSelectedSkill] = useState<string>('Python');
  const [viewMode, setViewMode] = useState<'matrix' | 'graph'>('matrix');

  useEffect(() => {
    if (forcedSkill) {
      setSelectedSkill(forcedSkill);
    }
  }, [forcedSkill]);

  useEffect(() => {
    if (lens === 'ai-data') setSelectedSkill('Python');
    else if (lens === 'fullstack') setSelectedSkill('React');
    else if (lens === 'robotics') setSelectedSkill('ROS2');
  }, [lens]);

  const matches = useMemo(() => {
    const query = selectedSkill.toLowerCase();
    const isMatch = (candidate: string) => {
      const c = candidate.toLowerCase();
      if (c === query) return true;
      // Avoid single-character language 'c' matching inside 'react', 'docker', 'opencv', etc.
      if (query.length <= 2 || c.length <= 2) return c === query;
      return c.includes(query) || query.includes(c);
    };

    const matchedProjects = PROJECTS.filter((p) => p.techStack.some(isMatch));
    const matchedTraining = INDUSTRY_TRAINING.filter((tr) => tr.skills.some(isMatch));
    const matchedRepos = PUBLIC_REPO_EVIDENCE.filter((repo) => repo.skills.some(isMatch));
    return { matchedProjects, matchedTraining, matchedRepos };
  }, [selectedSkill]);

  return (
    <section id="skills" className="py-20 sm:py-28 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="section-label">04 // Technical Arsenal</span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-[var(--text-primary)]">
              Full-Spectrum{' '}
              <span className="font-serif-editorial italic font-normal text-[var(--accent)]">
                Engineering
              </span>{' '}
              Stack.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Click any technology below to cross-reference the live projects and industry residencies
              where it was deployed.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start lg:self-end">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
              <button
                type="button"
                onClick={() => setViewMode('matrix')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono-tech text-xs transition-colors cursor-pointer ${
                  viewMode === 'matrix'
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                Matrix
              </button>
              <button
                type="button"
                onClick={() => setViewMode('graph')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono-tech text-xs transition-colors cursor-pointer ${
                  viewMode === 'graph'
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Network className="w-3.5 h-3.5" />
                Knowledge Graph
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenRoleFit}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] hover:brightness-110 font-mono-tech text-xs text-[var(--accent)] transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Check Role Fit (Paste JD)
            </button>
          </div>
        </div>

        {viewMode === 'graph' ? (
          <CareerKnowledgeGraph onSelectProject={onSelectProject} />
        ) : (
        /* Main Grid: Skills Left (8 cols) + Live Cross-Reference & Languages Right (4 cols) */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Skill Groups */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SKILL_GROUPS.map((group) => {
              const isSpotlight = group.id === 'ai-data';
              return (
                <div
                  key={group.id}
                  className={`surface-card rounded-2xl p-5 sm:p-6 space-y-4 ${
                    isSpotlight ? 'border-[var(--accent-border)] ring-1 ring-[var(--accent)]/20' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display font-bold text-base text-[var(--text-primary)]">
                        {group.label}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">{group.description}</p>
                    </div>
                    {isSpotlight && (
                      <span className="shrink-0 font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)]">
                        Spotlight
                      </span>
                    )}
                  </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const isSelected = selectedSkill === skill;
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => setSelectedSkill(skill)}
                        className={`px-3 py-1.5 rounded-lg font-mono-tech text-xs border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[var(--accent)] border-[var(--accent)] text-white shadow-md shadow-[var(--accent)]/25'
                            : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Live Evidence Panel + Spoken Languages */}
          <div className="lg:col-span-4 space-y-5">
            {/* Cross-Reference Evidence Card */}
            <div className="surface-card rounded-2xl p-6 space-y-4 border-[var(--accent-border)]">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--accent)]">
                    Deployed Proof For
                  </span>
                  <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">
                    {selectedSkill}
                  </h3>
                </div>
                {selectedSkill !== 'Python' && (
                  <button
                    type="button"
                    onClick={() => setSelectedSkill('Python')}
                    className="w-7 h-7 rounded-lg border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    aria-label="Reset selected skill"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {matches.matchedProjects.length === 0 &&
              matches.matchedTraining.length === 0 &&
              matches.matchedRepos.length === 0 ? (
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Core academic & engineering competency applied across coursework, lab prototypes,
                  and multidisciplinary team delivery at Ain Shams University & UEL.
                </p>
              ) : (
                <div className="space-y-3">
                  {matches.matchedProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="w-full text-left p-3.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-semibold text-sm text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                          {project.shortTitle}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent)]" />
                      </div>
                      <p className="font-mono-tech text-[10px] text-[var(--text-muted)] mt-1">
                        {project.impactMetric} · {project.period}
                      </p>
                    </button>
                  ))}

                  {matches.matchedTraining.map((tr) => (
                    <div
                      key={tr.id}
                      className="p-3.5 rounded-xl bg-[var(--cyan-soft)] border border-[var(--cyan)]/25"
                    >
                      <div className="font-display font-semibold text-sm text-[var(--text-primary)]">
                        {tr.title}
                      </div>
                      <p className="font-mono-tech text-[10px] text-[var(--cyan)] mt-1">
                        {tr.badge} · Huawei & NTI
                      </p>
                    </div>
                  ))}

                  {matches.matchedRepos.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="block p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] transition-colors group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-xs font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] truncate">
                          {repo.label}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0" />
                      </div>
                      <p className="font-mono-tech text-[10px] text-[var(--text-muted)] mt-0.5 truncate">
                        Public GitHub Repo · {repo.name}
                      </p>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Spoken Languages Card */}
            <div className="surface-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Languages className="w-4 h-4 text-[var(--cyan)]" />
                <h3 className="font-display font-bold text-base text-[var(--text-primary)]">
                  Trilingual Communication
                </h3>
              </div>

              <div className="space-y-4">
                {SPOKEN_LANGUAGES.map((lang, idx) => (
                  <div key={lang.language} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display font-semibold text-sm text-[var(--text-primary)]">
                        {lang.language}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[var(--accent)]">
                        {lang.certification}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: idx * 0.1 }}
                        className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--cyan)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
