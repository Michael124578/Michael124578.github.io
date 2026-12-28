import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Sun, Moon, Menu, X, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenTerminal: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'Systems', href: '#projects' },
  { label: 'Training & Education', href: '#experience' },
  { label: 'Stack', href: '#skills' },
  { label: 'Beyond Code', href: '#beyond' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ theme, onToggleTheme, onOpenTerminal, onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = ['projects', 'experience', 'skills', 'beyond', 'contact'];
      let current = '#hero';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            current = `#${id}`;
          }
        }
      }
      setActiveHash(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 no-print ${scrolled ? 'py-3' : 'py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`glass-bar rounded-2xl px-4 sm:px-5 h-14 flex items-center justify-between transition-shadow duration-300 ${scrolled ? 'shadow-[var(--shadow-elevated)]' : ''
            }`}
        >
          {/* Brand Monogram */}
          <a
            href="#hero"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Michael Nagi Kamal Home"
          >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center border border-[var(--accent-border)] bg-[var(--accent-soft)] font-display font-bold text-sm tracking-tight text-[var(--accent)] group-hover:scale-105 transition-transform">
              {PROFILE.initials}
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-display font-semibold text-sm tracking-tight text-[var(--text-primary)]">
                Michael Nagi Kamal
              </span>
              <span className="font-mono-tech text-[10px] tracking-widest uppercase text-[var(--text-muted)] mt-0.5">
                AI · DATA ANALYTICS · ROBOTICS · FULL-STACK
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] hover:brightness-110 text-xs font-mono-tech text-[var(--accent)] transition-all cursor-pointer"
              title="Open ATS Resume / Save as PDF"
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">CV / PDF</span>
            </button>

            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-border)] text-xs font-mono-tech text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              title="Open Interactive Terminal (Ctrl+K)"
            >
              <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span className="hidden sm:inline">CMD</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] rounded bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="relative inline-flex items-center gap-1.5 px-2.5 h-8 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-border)] text-[11px] font-mono-tech text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all cursor-pointer"
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={theme === 'dark' ? 'Switch to Blueprint Light Mode' : 'Switch to Obsidian Dark Mode'}
            >
              <span className="hidden sm:inline">{theme === 'dark' ? 'Dark' : 'Light'}</span>
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                  theme === 'dark'
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'bg-amber-500/20 text-amber-600'
                }`}
              >
                {theme === 'dark' ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden w-8 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mt-2 glass-bar rounded-2xl p-3 flex flex-col gap-1"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
