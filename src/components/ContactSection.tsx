import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  Printer,
  Send,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

interface ContactSectionProps {
  onOpenTerminal: () => void;
  onOpenResume: () => void;
  prefill?: { topic: string; message: string; nonce: number } | null;
}

export function ContactSection({ onOpenTerminal, onOpenResume, prefill }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState('AI / Data Analyst Role');
  const [message, setMessage] = useState('');
  const [dispatched, setDispatched] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const buildEmailParts = () => {
    const subjectText = `[Portfolio] ${topic} - from ${name || 'Visitor'}`;
    const bodyText = `Hi Michael,\n\n${message || 'I would love to connect regarding an opportunity.'}\n\nBest,\n${name || 'Visitor'}${senderEmail ? `\nReply to: ${senderEmail}` : ''}`;
    return { subjectText, bodyText };
  };

  const handleCopyBrief = async () => {
    const { subjectText, bodyText } = buildEmailParts();
    const full = `To: ${PROFILE.email}\nSubject: ${subjectText}\n\n${bodyText}`;
    try {
      await navigator.clipboard.writeText(full);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2400);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleOpenGmailWeb = () => {
    const { subjectText, bodyText } = buildEmailParts();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  useEffect(() => {
    if (!prefill) return;
    setTopic(prefill.topic);
    setMessage(prefill.message);
  }, [prefill]);

  const copyText = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio] ${topic} - from ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Hi Michael,\n\n${message || 'I would love to connect regarding an opportunity.'}\n\nBest,\n${name || 'Visitor'}\n${senderEmail ? `Reply to: ${senderEmail}` : ''}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setDispatched(true);
    setTimeout(() => setDispatched(false), 4000);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Pitch & Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="section-label">05 // Direct Dispatch</span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-[var(--text-primary)] leading-[1.08]">
                Let’s Engineer Something{' '}
                <span className="font-serif-editorial italic font-normal text-[var(--accent)]">
                  Extraordinary
                </span>
                .
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Looking for an AI Engineer, Data Analyst, or Full-Stack &amp; Robotics builder who
                turns raw data and complex systems into measurable impact? Reach out directly or
                dispatch a quick brief.
              </p>
            </div>

            <div className="space-y-3">
              {/* Email Card */}
              <div className="surface-card rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent)] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(PROFILE.email, 'email')}
                  className="px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--border-strong)] font-mono-tech text-[11px] text-[var(--text-secondary)] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--emerald)]" />
                      <span className="text-[var(--emerald)]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="surface-card rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[var(--cyan-soft)] border border-[var(--cyan)]/30 flex items-center justify-center text-[var(--cyan)] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Direct Phone / WhatsApp
                    </div>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--cyan)]"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(PROFILE.phone, 'phone')}
                  className="px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--border-strong)] font-mono-tech text-[11px] text-[var(--text-secondary)] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--emerald)]" />
                      <span className="text-[var(--emerald)]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Profiles */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="surface-card rounded-2xl p-4 flex items-center gap-3 hover:border-[var(--accent-border)]"
                >
                  <GithubIcon className="w-5 h-5 text-[var(--text-primary)] shrink-0" />
                  <div className="min-w-0">
                    <div className="font-display font-semibold text-sm text-[var(--text-primary)]">
                      GitHub
                    </div>
                    <div className="font-mono-tech text-[10px] text-[var(--text-muted)] truncate">
                      @{PROFILE.githubHandle}
                    </div>
                  </div>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="surface-card rounded-2xl p-4 flex items-center gap-3 hover:border-[var(--cyan)]/40"
                >
                  <LinkedinIcon className="w-5 h-5 text-[var(--cyan)] shrink-0" />
                  <div className="min-w-0">
                    <div className="font-display font-semibold text-sm text-[var(--text-primary)]">
                      LinkedIn
                    </div>
                    <div className="font-mono-tech text-[10px] text-[var(--text-muted)] truncate">
                      {PROFILE.linkedinHandle}
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1 no-print">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] hover:brightness-110 font-mono-tech text-xs text-[var(--accent)] transition-all cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                Open ATS Resume / PDF
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] font-mono-tech text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-[var(--accent)]" />
                Print Full Portfolio
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Quick Dispatch Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="surface-card rounded-3xl p-6 sm:p-8 space-y-5 shadow-[var(--shadow-elevated)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--accent)]">
                    Transmission Composer
                  </span>
                  <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">
                    Send a Direct Message
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
                  <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
                  {PROFILE.location}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 block">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Your Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Michael Nagi"
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                </label>

                <label className="space-y-1.5 block">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Your Email
                  </span>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder={PROFILE.email}
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  />
                </label>
              </div>

              <div className="space-y-1.5">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] block">
                  Topic
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    'AI / Data Analyst Role',
                    'Engineering Role / Internship',
                    'AI / Robotics Collaboration',
                    'Full-Stack / Embedded Project',
                  ].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setTopic(option)}
                      className={`px-3 py-1.5 rounded-lg font-mono-tech text-[11px] border transition-colors cursor-pointer ${topic === option
                        ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                        : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <label className="space-y-1.5 block">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Message
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the team, problem space, or project you'd like to build..."
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] focus:border-[var(--accent)] focus:outline-none text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] resize-none"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--border-strong)] font-mono-tech text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    {copiedBrief ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--emerald)]" />
                        <span className="text-[var(--emerald)]">Copied Message</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleOpenGmailWeb}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-border)] font-mono-tech text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--cyan)]" />
                    <span>Open in Gmail</span>
                  </button>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm text-white bg-[var(--accent)] hover:brightness-110 transition-all shadow-lg shadow-[var(--accent)]/25 cursor-pointer"
                >
                  {dispatched ? (
                    <>
                      <Check className="w-4 h-4" />
                      Draft Ready in Mail Client
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Dispatch Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Minimal Architectural Footer */}
        <footer className="pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs font-mono-tech text-[var(--text-muted)] text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
            <span className="text-[var(--text-primary)] font-semibold">
              © {new Date().getFullYear()} {PROFILE.name}
            </span>
            <span className="hidden sm:inline">·</span>
            <span>Ain Shams University x University of East London</span>
          </div>

          <button
            type="button"
            onClick={onOpenTerminal}
            className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer no-print"
          >
            <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>
              <em className="font-serif-editorial text-sm text-[var(--accent)] italic">psst</em>{' '}
              - press{' '}
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[10px] text-[var(--text-primary)]">
                `
              </kbd>{' '}
              or <span className="hidden sm:inline">⌘K</span> for terminal
            </span>
          </button>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer no-print"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[var(--accent)]" />
          </button>
        </footer>
      </div>
    </section>
  );
}
