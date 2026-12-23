import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Briefcase,
  Code2,
  Download,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Home,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { ThemeMode } from '../hooks/useTheme';

interface CommandPaletteProps {
  open: boolean;
  theme: ThemeMode;
  onClose: () => void;
  onToggleTheme: () => void;
}

interface PaletteAction {
  id: string;
  label: string;
  group: string;
  hint?: string;
  icon: typeof Home;
  run: () => void;
}

export function CommandPalette({ open, theme, onClose, onToggleTheme }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const go = (id: string) => () => {
      onClose();
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    };
    return [
      { id: 'home', label: 'Go to Home', group: 'Navigate', icon: Home, run: go('home') },
      { id: 'about', label: 'View About Me', group: 'Navigate', icon: User, run: go('about') },
      { id: 'education', label: 'View Education', group: 'Navigate', icon: GraduationCap, run: go('education') },
      { id: 'skills', label: 'View Skills', group: 'Navigate', icon: Code2, run: go('skills') },
      { id: 'projects', label: 'Explore Projects', group: 'Navigate', icon: FolderGit2, run: go('projects') },
      { id: 'research', label: 'View Research & Publication', group: 'Navigate', icon: BookOpen, run: go('research') },
      { id: 'experience', label: 'View Internships & Experience', group: 'Navigate', icon: Briefcase, run: go('experience') },
      { id: 'certifications', label: 'View Certifications', group: 'Navigate', icon: Award, run: go('certifications') },
      { id: 'contact', label: 'Contact Me', group: 'Navigate', icon: Mail, run: go('contact') },
      {
        id: 'resume',
        label: 'Download Resume (PDF)',
        group: 'Actions',
        hint: 'Updated',
        icon: Download,
        run: () => {
          onClose();
          const a = document.createElement('a');
          a.href = PROFILE.resumeUrl;
          a.download = 'Mohana_Mahalakshmi_S_Resume.pdf';
          a.click();
        },
      },
      {
        id: 'github',
        label: 'Open GitHub Profile',
        group: 'Links',
        icon: ExternalLink,
        run: () => {
          onClose();
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn Profile',
        group: 'Links',
        icon: ExternalLink,
        run: () => {
          onClose();
          window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'theme',
        label: theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme',
        group: 'Preferences',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'codeshield',
        label: 'Open Live CodeShield AI',
        group: 'Links',
        hint: 'Render',
        icon: Sparkles,
        run: () => {
          onClose();
          window.open('https://codeshield-ai-1-y3hn.onrender.com', '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'gestureos',
        label: 'Open Live GestureOS',
        group: 'Links',
        hint: 'Vercel',
        icon: Sparkles,
        run: () => {
          onClose();
          window.open('https://gesture-os-one.vercel.app/', '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'datasentinel',
        label: 'Open Live DataSentinel AI',
        group: 'Links',
        hint: 'Railway',
        icon: Sparkles,
        run: () => {
          onClose();
          window.open('https://datasentinelai-production.up.railway.app/', '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'enviroforge',
        label: 'Open Live EnviroForge AI',
        group: 'Links',
        hint: 'Vercel',
        icon: Sparkles,
        run: () => {
          onClose();
          window.open('https://enviroforge-ai-platform.vercel.app', '_blank', 'noopener,noreferrer');
        },
      },
    ];
  }, [onClose, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filtered, open, onClose, selectedIndex]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/65 px-4 pt-[14vh] backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-strong w-full max-w-xl overflow-hidden rounded-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--accent)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, projects, resume, or actions…"
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                aria-label="Search commands"
              />
              <kbd className="rounded border border-[var(--border-subtle)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[56vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-[var(--text-muted)]">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((action, idx) => {
                  const Icon = action.icon;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={action.run}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                        active
                          ? 'bg-[var(--deep-burgundy)]/65 text-white'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-[var(--accent)]" />
                        <span>{action.label}</span>
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)]">
                        {action.hint ?? action.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
