import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap, BookOpen, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CERTIFICATES, EDUCATION, INDUSTRY_TRAINING } from '../data/portfolioData';

export function ExperienceAndEducation() {
  const [courseTab, setCourseTab] = useState(0);
  const dualDegree = EDUCATION[0];
  const jesuitSchool = EDUCATION[1];

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="space-y-3 max-w-2xl">
          <span className="section-label">03 // Training, Academia &amp; Credentials</span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-[var(--text-primary)]">
            Grounded in{' '}
            <span className="font-serif-editorial italic font-normal text-[var(--accent)]">
              Rigorous Foundations
            </span>
            .
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Industry technical residencies at Huawei & NTI combined with an accredited UK-Egypt dual-degree engineering curriculum.
          </p>
        </div>

        {/* 2-Column Split: Industry Training + Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Industry Training (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between gap-2.5 mb-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent)]">
                  <Briefcase className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                  AI &amp; Big Data Residencies
                </h3>
              </div>
              <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)]">
                Spotlight
              </span>
            </div>

            <div className="space-y-4">
              {INDUSTRY_TRAINING.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="surface-card rounded-2xl p-6 space-y-4 relative overflow-hidden border-[var(--accent-border)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--accent)]">
                        {item.period}
                      </span>
                      <h4 className="font-display font-bold text-lg text-[var(--text-primary)] mt-0.5">
                        {item.title}
                      </h4>
                      <p className="text-xs font-medium text-[var(--text-secondary)] mt-0.5">
                        {item.organization}
                      </p>
                    </div>
                    <span className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[var(--cyan-soft)] border border-[var(--cyan)]/30 text-[var(--cyan)]">
                      {item.badge}
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {item.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-md font-mono-tech text-[10px] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Academic Foundation (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-lg bg-[var(--cyan-soft)] border border-[var(--cyan)]/30 flex items-center justify-center text-[var(--cyan)]">
                <GraduationCap className="w-4 h-4" />
              </div>
              <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                Academic Foundation
              </h3>
            </div>

            {/* Dual Degree Main Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="surface-card rounded-2xl p-6 space-y-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--cyan)]">
                    {dualDegree.period} · {dualDegree.location}
                  </span>
                  <h4 className="font-display font-bold text-xl text-[var(--text-primary)]">
                    {dualDegree.institution}
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)]">{dualDegree.faculty}</p>
                  <p className="text-xs font-mono-tech text-[var(--text-muted)]">
                    Concentration: {dualDegree.concentration}
                  </p>
                </div>

                <div className="px-3.5 py-2 rounded-xl bg-[var(--emerald-soft)] border border-[var(--emerald)]/30 text-right">
                  <div className="font-display font-bold text-lg text-[var(--emerald)]"> 3.18 <span className="text-xs font-normal opacity-80">/ 4.00</span>
                  </div>
                  <div className="font-mono-tech text-[9px] uppercase tracking-widest text-[var(--text-muted)]">
                    Cumulative GPA
                  </div>
                </div>
              </div>

              {/* Interactive Coursework Explorer */}
              <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    <BookOpen className="w-3.5 h-3.5 text-[var(--accent)]" />
                    Relevant Coursework (22 Modules)
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {dualDegree.courseworkGroups.map((group, idx) => (
                      <button
                        key={group.label}
                        type="button"
                        onClick={() => setCourseTab(idx)}
                        className={`px-2.5 py-1 rounded-lg font-mono-tech text-[10px] transition-colors cursor-pointer ${courseTab === idx
                            ? 'bg-[var(--accent)] text-white'
                            : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                      >
                        {group.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {dualDegree.courseworkGroups[courseTab].courses.map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1.5 rounded-lg text-xs bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Secondary School Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4 }}
              className="surface-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4"
            >
              <div className="space-y-0.5">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                  {jesuitSchool.period} · {jesuitSchool.location}
                </span>
                <h4 className="font-display font-bold text-base sm:text-lg text-[var(--text-primary)]">
                  {jesuitSchool.institution}
                </h4>
                <p className="text-xs text-[var(--text-secondary)]">{jesuitSchool.faculty}</p>
              </div>
              <span className="font-mono-tech text-xs font-semibold px-3 py-1.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)]">
                {jesuitSchool.metric}
              </span>
            </motion.div>
          </div>
        </div>

        {/* Verified Certificates Vault */}
        <div className="space-y-5 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[var(--emerald-soft)] border border-[var(--emerald)]/30 flex items-center justify-center text-[var(--emerald)]">
                <Award className="w-4 h-4" />
              </div>
              <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                Verified Certifications & Honors
              </h3>
            </div>
            <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
              {CERTIFICATES.length} Credentials · Huawei · Wharton · European Space Foundation
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CERTIFICATES.map((cert, idx) => {
              const isAiData = cert.domain === 'AI & Big Data';
              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className={`surface-card rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[var(--accent-border)] ${
                    isAiData ? 'border-[var(--accent-border)] ring-1 ring-[var(--accent)]/15' : ''
                  }`}
                >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--accent)]">
                      {cert.domain}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-[var(--emerald)] shrink-0" />
                  </div>
                  <h4 className="font-display font-bold text-base text-[var(--text-primary)] leading-snug">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {cert.issuer}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] font-mono-tech text-[10px] text-[var(--text-muted)]">
                  {cert.period}
                </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
