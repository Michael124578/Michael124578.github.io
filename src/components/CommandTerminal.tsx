import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X, ArrowRight } from 'lucide-react';
import {
  CERTIFICATES,
  PROFILE,
  PROJECTS,
  type ProjectItem,
} from '../data/portfolioData';

interface CommandTerminalProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenResume: () => void;
  onOpenRoleFit: () => void;
}

interface LogLine {
  id: number;
  type: 'cmd' | 'out' | 'accent';
  text: string;
}

const QUICK_COMMANDS = ['neofetch', 'fit', 'play dino', 'projects', 'rover', 'open resume', 'theme'];
const ALL_COMMANDS = [
  'help',
  'neofetch',
  'fit',
  'play dino',
  'whoami',
  'projects',
  'rover',
  'waii',
  'skills',
  'certs',
  'chess',
  'contact',
  'copy email',
  'open github',
  'open linkedin',
  'open resume',
  'goto projects',
  'goto experience',
  'goto skills',
  'goto beyond',
  'goto contact',
  'theme',
  'clear',
  'exit',
];

export function CommandTerminal({
  isOpen,
  onClose,
  onToggleTheme,
  onSelectProject,
  onOpenResume,
  onOpenRoleFit,
}: CommandTerminalProps) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [logs, setLogs] = useState<LogLine[]>([
    {
      id: 1,
      type: 'accent',
      text: 'MK-OS v2.6 // Michael Nagi Kamal Interactive Engineering Shell',
    },
    {
      id: 2,
      type: 'out',
      text: 'Type "help" for commands (Tab to autocomplete · ↑/↓ for history · Esc to close).',
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => inputRef.current?.focus(), 60);
    const onGlobalKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) return;

    setHistory((prev) => [trimmed, ...prev.slice(0, 24)]);
    setHistoryIdx(-1);

    const nextLogs: LogLine[] = [...logs, { id: Date.now(), type: 'cmd', text: `$ ${trimmed}` }];

    const push = (text: string, type: 'out' | 'accent' = 'out') => {
      nextLogs.push({ id: Date.now() + Math.random(), type, text });
    };

    if (cmd.startsWith('goto ')) {
      const target = cmd.replace('goto ', '').trim();
      const el = document.getElementById(target);
      if (el) {
        push(`Jumping to #${target}...`, 'accent');
        setLogs(nextLogs);
        setInput('');
        setTimeout(() => {
          onClose();
          el.scrollIntoView({ behavior: 'smooth' });
        }, 250);
        return;
      } else {
        push(`Unknown section "${target}". Try: goto projects | experience | skills | beyond | contact`);
        setLogs(nextLogs);
        setInput('');
        return;
      }
    }

    if (cmd.startsWith('open ')) {
      const target = cmd.replace('open ', '').trim();
      if (target === 'github') {
        window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
        push(`Opening GitHub (${PROFILE.github})...`, 'accent');
      } else if (target === 'linkedin') {
        window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
        push(`Opening LinkedIn (${PROFILE.linkedin})...`, 'accent');
      } else if (target === 'resume' || target === 'cv') {
        push('Launching ATS Resume / PDF Viewer...', 'accent');
        setTimeout(() => {
          onClose();
          onOpenResume();
        }, 250);
      } else {
        push(`Unknown target "${target}". Try: open github | open linkedin | open resume`);
      }
      setLogs(nextLogs);
      setInput('');
      return;
    }

    switch (cmd) {
      case 'help':
        push(
          'Commands: neofetch | fit | play dino | whoami | projects | rover | waii | skills | certs | open <github|linkedin|resume> | goto <section> | copy email | theme | clear | exit'
        );
        break;
      case 'fit':
        push('Launching Interactive JD Role Fit Analyzer...', 'accent');
        setTimeout(() => {
          onClose();
          onOpenRoleFit();
        }, 250);
        break;
      case 'play dino':
      case 'dino': {
        const dino = PROJECTS.find((p) => p.id === 'chrome-dino-rl');
        if (dino) {
          push('Launching Human vs. Q-Learning Dino Race (SYS-06)...', 'accent');
          setTimeout(() => {
            onClose();
            onSelectProject(dino);
          }, 250);
        }
        break;
      }
      case 'neofetch':
        push('┌──────────────────────────────────────────────────┐', 'accent');
        push('│  MK-OS v3.0  //  michael@jetson-agx              │', 'accent');
        push('├──────────────────────────────────────────────────┤', 'accent');
        push('│  Role     : AI Engineer & Data Analyst           │');
        push('│  Degree   : Ain Shams x UEL Dual Degree (3.18)   │');
        push('│  Badges   : Huawei HCIA-AI & HCIA-Big Data V3.5  │');
        push('│  Stack    : Python · Spark · SQL · PyTorch · ROS2│');
        push('│  Impact   : #6 Global ERC 2026 · 1.7M+ WAII Plus │');
        push('│  Location : Heliopolis, Cairo · Trilingual       │');
        push('└──────────────────────────────────────────────────┘', 'accent');
        break;
      case 'whoami':
        push(`${PROFILE.name} - AI Engineer & Data Analyst (ASU x UEL Dual Degree, GPA 3.18/4.00)`);
        push('Spotlights: Artificial Intelligence · Data Analytics & Big Data · Autonomous Robotics · Full-Stack Web');
        push(`Base: ${PROFILE.location} (${PROFILE.coordinates})`);
        break;
      case 'projects':
        PROJECTS.forEach((p, idx) => {
          push(`[0${idx + 1}] ${p.title} - ${p.impactMetric} (${p.period})`);
        });
        push('Tip: run "rover" or "waii" to open full architecture dossiers directly.', 'accent');
        break;
      case 'rover': {
        const rover = PROJECTS.find((p) => p.id === 'asu-roar-rover');
        if (rover) {
          push('Opening ASU Racing Team – ROAR (ERC 2026 #6 Globally) Dossier...', 'accent');
          setTimeout(() => {
            onClose();
            onSelectProject(rover);
          }, 300);
        }
        break;
      }
      case 'waii': {
        const waii = PROJECTS.find((p) => p.id === 'waii-plus');
        if (waii) {
          push('Opening WAII Plus (1.7M+ Students) Dossier...', 'accent');
          setTimeout(() => {
            onClose();
            onSelectProject(waii);
          }, 300);
        }
        break;
      }
      case 'skills':
        push('Languages: Python, C++, C, Java, JS, SQL, HTML, CSS, MATLAB, VHDL, Verilog');
        push('Frameworks: React, Node.js, Express, MongoDB, OpenCV, FreeRTOS, ROS2, TensorFlow, PyTorch');
        push('Infra: Docker, Singularity, Linux/WSL, Xilinx, Apache Hadoop, Spark, HDFS');
        break;
      case 'certs':
        CERTIFICATES.forEach((c) => push(`• ${c.title} - ${c.issuer} (${c.period})`));
        break;
      case 'chess':
        push('Competitive Chess Player since 2014 · Peak Rapid Rating: 1436 on Chess.com', 'accent');
        push('Hint: Run "goto beyond" to play the 3 interactive Mate-in-1 tactical puzzles!');
        break;
      case 'contact':
        push(`Email:    ${PROFILE.email}`);
        push(`Phone:    ${PROFILE.phone}`);
        push(`GitHub:   ${PROFILE.github}`);
        push(`LinkedIn: ${PROFILE.linkedin}`);
        break;
      case 'copy email':
        if (navigator.clipboard) {
          navigator.clipboard.writeText(PROFILE.email).catch(() => { });
        }
        push(`Copied ${PROFILE.email} to clipboard.`, 'accent');
        break;
      case 'theme':
        onToggleTheme();
        push('Switched visual theme (Obsidian Dark ⇄ Blueprint Light).', 'accent');
        break;
      case 'clear':
        setLogs([
          {
            id: Date.now(),
            type: 'accent',
            text: 'Terminal cleared. Type "help" for available commands.',
          },
        ]);
        setInput('');
        return;
      case 'exit':
      case 'quit':
        onClose();
        setInput('');
        return;
      default:
        push(`Command not found: "${cmd}". Type "help" to list valid commands.`);
    }

    setLogs(nextLogs);
    setInput('');
  };

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const match = ALL_COMMANDS.find((c) => c.startsWith(q));
      if (match) setInput(match);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    execute(input);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-[var(--shadow-elevated)]"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <TerminalIcon className="w-4 h-4 text-[var(--accent)]" />
                <span className="font-mono-tech text-xs text-[var(--text-primary)]">
                  michael@jetson-agx:~/portfolio
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-7 h-7 rounded-lg hover:bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                aria-label="Close terminal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Command Chips */}
            <div className="px-4 py-2.5 border-b border-[var(--border-subtle)] flex flex-wrap items-center gap-1.5 bg-[var(--bg-card)]">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)] mr-1">
                Quick:
              </span>
              {QUICK_COMMANDS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => execute(q)}
                  className="px-2 py-0.5 rounded-md font-mono-tech text-[11px] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Output Log */}
            <div
              ref={scrollRef}
              className="p-4 h-72 overflow-y-auto font-mono-tech text-xs space-y-2 bg-[var(--bg-primary)]"
            >
              {logs.map((line) => (
                <div
                  key={line.id}
                  className={
                    line.type === 'cmd'
                      ? 'text-[var(--text-primary)] font-semibold pt-1'
                      : line.type === 'accent'
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--text-secondary)] leading-relaxed'
                  }
                >
                  {line.text}
                </div>
              ))}
            </div>

            {/* Prompt Input */}
            <form
              onSubmit={handleSubmit}
              className="px-4 py-3 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center gap-2"
            >
              <span className="font-mono-tech text-xs text-[var(--accent)] font-bold">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command (Tab autocompletes · ↑/↓ history)..."
                className="flex-1 bg-transparent text-xs font-mono-tech text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="submit"
                className="px-2.5 py-1 rounded-lg bg-[var(--accent)] text-white text-xs font-mono-tech inline-flex items-center gap-1 cursor-pointer"
              >
                Run
                <ArrowRight className="w-3 h-3" />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
