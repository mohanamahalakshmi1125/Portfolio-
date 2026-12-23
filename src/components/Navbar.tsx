import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import type { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  activeId: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
}

export function Navbar({ activeId, theme, onToggleTheme, onOpenPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2.5' : 'py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Monogram / Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className={`group flex items-center gap-2.5 rounded-full px-3.5 py-2 transition-all duration-300 ${
            scrolled
              ? 'glass-panel-strong'
              : 'border border-transparent bg-transparent hover:border-[var(--border-subtle)] hover:bg-[var(--bg-glass)]'
          }`}
          data-cursor="Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-gradient-to-br from-[#61264b] to-[#2e1225] font-display text-xs font-bold tracking-wider text-[#f7e7ee] shadow-sm transition-transform duration-300 group-hover:scale-105">
            {PROFILE.monogram}
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:inline">
            Mohana<span className="text-[var(--accent)]">.</span>
          </span>
        </a>

        {/* Desktop Floating Nav */}
        <nav
          aria-label="Primary navigation"
          className={`hidden items-center gap-0.5 rounded-full px-2 py-1.5 transition-all duration-300 xl:flex ${
            scrolled
              ? 'glass-panel-strong'
              : 'border border-[var(--border-subtle)] bg-[var(--bg-glass)]/75 backdrop-blur-md'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                  active
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-[var(--border-strong)] bg-[var(--deep-burgundy)]/65"
                    style={{
                      backgroundColor:
                        theme === 'light' ? 'rgba(138,63,94,0.14)' : 'rgba(97,38,75,0.58)',
                    }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div
          className={`flex items-center gap-1.5 rounded-full p-1 transition-all duration-300 ${
            scrolled ? 'glass-panel-strong' : 'border border-[var(--border-subtle)] bg-[var(--bg-glass)]/75 backdrop-blur-md'
          }`}
        >
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            title="Command Palette (Ctrl+K)"
            className="hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--deep-burgundy)]/35 hover:text-[var(--text-primary)] sm:flex"
          >
            <Command className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:bg-[var(--deep-burgundy)]/35 hover:text-[var(--accent)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-[var(--deep-burgundy)]/35 xl:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile navigation"
            className="glass-panel-strong mx-4 mt-3 overflow-hidden rounded-2xl p-3 sm:mx-6 xl:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {NAV_ITEMS.map((item) => {
                const active = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`rounded-xl px-3.5 py-2.5 text-center text-sm font-medium transition-colors ${
                      active
                        ? 'border border-[var(--border-strong)] bg-[var(--deep-burgundy)]/55 text-white'
                        : 'text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette();
              }}
              className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-2.5 text-xs font-medium text-[var(--text-secondary)]"
            >
              <Command className="h-3.5 w-3.5 text-[var(--accent)]" />
              Open Command Palette
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
