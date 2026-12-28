import { useState, useRef, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, ArrowUpRight, Bot } from 'lucide-react';
import {
  CERTIFICATES,
  EDUCATION,
  INDUSTRY_TRAINING,
  PROFILE,
  PROJECTS,
  SPOKEN_LANGUAGES,
  type ProjectItem,
} from '../data/portfolioData';

interface PortfolioAssistantProps {
  onSelectProject: (project: ProjectItem) => void;
}

interface AssistantMessage {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  projectIds?: string[];
  sectionTarget?: string;
}

const QUICK_PROMPTS = [
  'Why hire Michael for AI & Data Analytics?',
  'Show Big Data, Spark & SQL proof',
  'Tell me about his top AI projects',
  'Education, GPA & Languages',
];

function buildAnswer(query: string): Omit<AssistantMessage, 'id' | 'role'> {
  const q = query.toLowerCase();

  if (q.includes('data') || q.includes('spark') || q.includes('hadoop') || q.includes('sql') || q.includes('analyst')) {
    return {
      text: `Michael brings verified Big Data & Analytics depth: he completed the Huawei & NTI Big Data Engineering Residency (HCIA-Big Data V3.5) building scalable Apache Spark, Hadoop, and HDFS pipelines, paired with SQL, Python, Excel, and coursework in Big-Data Analysis & Probability/Statistics at Ain Shams x UEL.`,
      projectIds: ['distributed-ai-inference', 'library-management-java'],
      sectionTarget: 'experience',
    };
  }

  if (q.includes('ai') || q.includes('ml') || q.includes('machine learning') || q.includes('yolo') || q.includes('llm') || q.includes('hire')) {
    return {
      text: `For AI & Data roles, Michael combines Huawei & NTI HCIA-AI V3.5 & HCIA-Big Data V3.5 residencies with production-grade systems: a Dockerized Master-Worker Distributed LLM Cluster (Ollama + Python), a custom YOLO + OpenCV License Plate Recognition pipeline, a Q-Learning RL agent, and #6 globally ranked ERC 2026 autonomous rover perception on Jetson AGX Xavier.`,
      projectIds: ['distributed-ai-inference', 'license-plate-recognition', 'chrome-dino-rl', 'asu-roar-rover'],
      sectionTarget: 'projects',
    };
  }

  if (q.includes('rover') || q.includes('erc') || q.includes('robot') || q.includes('embedded') || q.includes('rtos')) {
    return {
      text: `Michael supervised cross-functional autonomy teams for ASU ROAR, qualifying #6 globally for ERC 2026 in Poland on Jetson AGX Xavier (ROS2 + Docker). On the embedded side, he built a Dual-ECU TM4C123 Door Locker using FreeRTOS, UART framing, and custom ISRs.`,
      projectIds: ['asu-roar-rover', 'dual-ecu-door-locker'],
      sectionTarget: 'projects',
    };
  }

  if (q.includes('web') || q.includes('react') || q.includes('full') || q.includes('waii')) {
    return {
      text: `Michael engineered responsive React components for WAII Plus - an industry-sponsored e-learning platform (Rashid Petroleum & Burullus Gas) reaching 1.7M+ school students across Beheira, earning official recognition from Ain Shams University Engineering.`,
      projectIds: ['waii-plus'],
      sectionTarget: 'projects',
    };
  }

  if (q.includes('edu') || q.includes('gpa') || q.includes('lang') || q.includes('cert') || q.includes('degree')) {
    const langs = SPOKEN_LANGUAGES.map((l) => `${l.language} (${l.certification})`).join(', ');
    return {
      text: `Michael is pursuing a Dual Degree in Computer Engineering & Software Systems at ${EDUCATION[0].institution} (${EDUCATION[0].metric}, ${EDUCATION[0].period}), holds ${CERTIFICATES.length} verified certifications (including HCIA-AI, HCIA-Big Data, and Wharton Financial Accounting), and is trilingual: ${langs}.`,
      sectionTarget: 'experience',
    };
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('github') || q.includes('linkedin')) {
    return {
      text: `You can reach Michael directly at ${PROFILE.email} or ${PROFILE.phone}. He is based in ${PROFILE.location} and is currently ${PROFILE.availability.toLowerCase()}.`,
      sectionTarget: 'contact',
    };
  }

  const residencies = INDUSTRY_TRAINING.map((t) => `${t.title} (${t.badge})`).join(' & ');
  return {
    text: `Michael Nagi Kamal is an AI Engineer & Data Analyst (Ain Shams x UEL, GPA 3.18) with ${residencies}, #6 global ERC 2026 rover qualification, and 1.7M+ student reach on WAII Plus. Ask me about his AI projects, Big Data/SQL stack, Robotics, or Education!`,
    projectIds: ['asu-roar-rover', 'distributed-ai-inference'],
    sectionTarget: 'skills',
  };
}

export function PortfolioAssistant({ onSelectProject }: PortfolioAssistantProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: 1,
      role: 'assistant',
      text: `Hi! I'm Michael's interactive portfolio assistant. Ask me anything about his AI, Data Analytics, Big Data, Robotics, or Full-Stack work - or pick a prompt below.`,
    },
  ]);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const reply = buildAnswer(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role: 'user', text: trimmed },
      { id: Date.now() + 1, role: 'assistant', ...reply },
    ]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  const jumpTo = (sectionId: string) => {
    setOpen(false);
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  return (
    <>
      {/* Restrained Glass Floating Trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full glass-bar border border-[var(--border-strong)] hover:border-[var(--accent-border)] text-[var(--text-primary)] font-mono-tech text-xs shadow-[var(--shadow-elevated)] transition-all cursor-pointer no-print"
        aria-label="Ask Michael's Portfolio"
      >
        <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
        <span>Ask AI</span>
      </button>

      {/* Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-4 sm:right-5 z-50 w-[calc(100vw-2rem)] sm:w-[400px] max-h-[75vh] flex flex-col rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-[var(--shadow-elevated)] overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3.5 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent)]">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[var(--text-primary)]">
                    Ask Michael&apos;s Portfolio
                  </div>
                  <div className="font-mono-tech text-[10px] text-[var(--emerald)]">
                    AI &amp; Data Recruiter Copilot · Online
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-7 h-7 rounded-lg border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                aria-label="Close assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${m.role === 'user'
                        ? 'bg-[var(--accent)] text-white'
                        : 'bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)]'
                      }`}
                  >
                    {m.text}
                  </div>

                  {m.role === 'assistant' && (m.projectIds?.length || m.sectionTarget) && (
                    <div className="flex flex-wrap gap-1.5 mt-2 max-w-[92%]">
                      {m.projectIds?.map((pid) => {
                        const proj = PROJECTS.find((p) => p.id === pid);
                        if (!proj) return null;
                        return (
                          <button
                            key={pid}
                            type="button"
                            onClick={() => {
                              setOpen(false);
                              onSelectProject(proj);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] font-mono-tech text-[10px] text-[var(--accent)] hover:brightness-110 cursor-pointer"
                          >
                            {proj.shortTitle}
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        );
                      })}
                      {m.sectionTarget && (
                        <button
                          type="button"
                          onClick={() => jumpTo(m.sectionTarget!)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] font-mono-tech text-[10px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                        >
                          Jump to #{m.sectionTarget}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Quick Prompts */}
            <div className="px-4 py-2 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5 bg-[var(--bg-secondary)]/40">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => ask(prompt)}
                  className="px-2.5 py-1 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] text-[10px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-[var(--border-subtle)] flex items-center gap-2 bg-[var(--bg-card)]"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about AI, Spark, SQL, Rover, GPA..."
                className="flex-1 px-3 py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-xl bg-[var(--accent)] text-white flex items-center justify-center hover:brightness-110 cursor-pointer shrink-0"
                aria-label="Send question"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
