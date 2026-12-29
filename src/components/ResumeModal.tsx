import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Check, Copy, FileText, Download } from 'lucide-react';
import {
  CERTIFICATES,
  EDUCATION,
  INDUSTRY_TRAINING,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  SPOKEN_LANGUAGES,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      document.body.classList.remove('printing-resume');
    };
  }, [isOpen, onClose]);

  const handlePrintPdf = () => {
    document.body.classList.add('printing-resume');
    const cleanup = () => {
      document.body.classList.remove('printing-resume');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    setTimeout(() => {
      window.print();
    }, 60);
  };

  const handleCopyAtsSummary = async () => {
    const text = [
      `${PROFILE.name} - AI Engineer & Data Analyst`,
      `${PROFILE.location} | ${PROFILE.email} | ${PROFILE.phone} | ${PROFILE.linkedin} | ${PROFILE.github}`,
      '',
      'EDUCATION',
      `${EDUCATION[0].institution} - ${EDUCATION[0].concentration} (${EDUCATION[0].metric}, ${EDUCATION[0].period})`,
      '',
      'AI & BIG DATA RESIDENCIES',
      ...INDUSTRY_TRAINING.map((t) => `- ${t.title} (${t.badge}), ${t.organization} (${t.period})`),
      '',
      'KEY PROJECTS',
      ...PROJECTS.slice(0, 5).map((p) => `- ${p.title} (${p.impactMetric}): ${p.summary}`),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      // Ignore clipboard failures gracefully
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md print:static print:p-0 print:bg-white"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="resume-print-sheet relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-[var(--shadow-elevated)]"
          >
            {/* Sticky Modal Toolbar (Hidden when printing) */}
            <div className="no-print sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-xl">
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[var(--accent)]">
                <FileText className="w-4 h-4" />
                <span>ATS-READY RESUME // LIVE PREVIEW</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyAtsSummary}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--border-strong)] font-mono-tech text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--emerald)]" />
                      <span className="text-[var(--emerald)]">Copied Text</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Copy ATS Text</span>
                    </>
                  )}
                </button>

                <a
                  href="/Michael-Nagi-Kamal-CV.pdf"
                  download="Michael-Nagi-Kamal-CV.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[var(--accent)] hover:brightness-110 text-white font-mono-tech text-xs font-medium cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF CV
                </a>

                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--border-strong)] font-mono-tech text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Print View</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
                  aria-label="Close resume modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Crisp ATS Document Body */}
            <div className="p-6 sm:p-10 space-y-6 text-[var(--text-primary)]">
              {/* Header */}
              <div className="border-b border-[var(--border-strong)] pb-4 space-y-1.5">
                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                  {PROFILE.name}
                </h2>
                <p className="text-sm font-medium text-[var(--accent)]">
                  AI Engineer · Data Analyst &amp; Big Data · Autonomous Robotics &amp; Full-Stack Systems
                </p>
                <p className="font-mono-tech text-[11px] text-[var(--text-secondary)] flex flex-wrap gap-x-3 gap-y-1">
                  <span>{PROFILE.location}</span>
                  <span>·</span>
                  <span>{PROFILE.email}</span>
                  <span>·</span>
                  <span>{PROFILE.phone}</span>
                  <span>·</span>
                  <span>github.com/{PROFILE.githubHandle}</span>
                  <span>·</span>
                  <span>linkedin.com/in/{PROFILE.linkedinHandle}</span>
                </p>
              </div>

              {/* Summary */}
              <div className="space-y-1.5">
                <h3 className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                  Profile Summary
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {PROFILE.bio}
                </p>
              </div>

              {/* Education */}
              <div className="space-y-2">
                <h3 className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                  Education
                </h3>
                {EDUCATION.map((edu) => (
                  <div key={edu.institution} className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <div className="font-semibold text-sm">{edu.institution}</div>
                      <div className="text-xs text-[var(--text-secondary)]">
                        {edu.faculty} - {edu.concentration}
                      </div>
                    </div>
                    <div className="text-right font-mono-tech text-[11px] text-[var(--text-muted)]">
                      <div className="font-semibold text-[var(--text-primary)]">{edu.metric}</div>
                      <div>{edu.period}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Industry Training */}
              <div className="space-y-2.5">
                <h3 className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                  AI &amp; Big Data Industry Residencies
                </h3>
                {INDUSTRY_TRAINING.map((tr) => (
                  <div key={tr.id} className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-semibold text-sm">
                        {tr.title} - <span className="font-normal text-[var(--text-secondary)]">{tr.organization}</span>
                      </span>
                      <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                        {tr.badge} · {tr.period}
                      </span>
                    </div>
                    <ul className="list-disc pl-5 space-y-0.5 text-xs text-[var(--text-secondary)]">
                      {tr.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Key Projects */}
              <div className="space-y-2.5">
                <h3 className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                  Selected Engineered Systems
                </h3>
                <div className="space-y-2.5">
                  {PROJECTS.map((proj) => (
                    <div key={proj.id} className="space-y-0.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-semibold text-sm">
                          {proj.title}{' '}
                          <span className="font-mono-tech text-[11px] font-normal text-[var(--accent)]">
                            ({proj.impactMetric})
                          </span>
                        </span>
                        <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                          {proj.period}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {proj.summary}{' '}
                        <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                          [{proj.techStack.join(', ')}]
                        </span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Skills & Languages */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--border-subtle)]">
                <div className="space-y-1.5">
                  <h3 className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                    Technical Stack
                  </h3>
                  {SKILL_GROUPS.map((g) => (
                    <p key={g.id} className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      <strong className="text-[var(--text-primary)]">{g.label}:</strong>{' '}
                      {g.items.join(', ')}
                    </p>
                  ))}
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <h3 className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                      Certifications
                    </h3>
                    <ul className="space-y-0.5 text-xs text-[var(--text-secondary)]">
                      {CERTIFICATES.map((c) => (
                        <li key={c.id}>
                          <strong className="text-[var(--text-primary)]">{c.title}</strong> - {c.issuer} ({c.period})
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                      Languages
                    </h3>
                    <ul className="space-y-0.5 text-xs text-[var(--text-secondary)]">
                      {SPOKEN_LANGUAGES.map((l) => (
                        <li key={l.language}>
                          <strong className="text-[var(--text-primary)]">{l.language}</strong> -{' '}
                          {l.certification}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
