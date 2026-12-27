import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Github, Linkedin, Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ theme, toggleTheme }) {
  const { personal } = portfolioData;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 160;
      let current = 'home';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveId(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-all duration-300 ${scrolled
        ? 'border-slate-200/90 bg-white/95 shadow-subtle backdrop-blur-md dark:border-[#293444] dark:bg-[#0B0E17]/95'
        : 'border-slate-200/70 bg-white/85 backdrop-blur-md dark:border-[#293444]/80 dark:bg-[#0B0E17]/85'
        }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Left: Gradient square DT logo + Full name */}
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-2.5 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FB923C]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#FB923C] via-[#F97316] to-[#EA580C] font-display text-xs font-bold tracking-tight text-white shadow-sm">
            {personal.initials}
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-slate-900 dark:text-[#F1F5F9] sm:inline">
            {personal.fullName}
          </span>
        </a>

        {/* Right group: Straight-line navigation links + original icons */}
        <div className="flex shrink-0 items-center gap-3 md:ml-auto lg:gap-5">
          {/* Navigation links (straight-line underline indicator) */}
          <ul className="hidden items-center gap-3 md:flex lg:gap-5">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`relative whitespace-nowrap py-2 text-[13px] font-medium transition-colors ${isActive
                      ? 'text-slate-950 dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-[#9CA3AF] dark:hover:text-[#F1F5F9]'
                      }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-line"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-gradient-to-r from-[#FB923C] to-[#EA580C]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <span
            className="hidden h-5 w-px bg-slate-200 dark:bg-[#293444] md:block"
            aria-hidden="true"
          />

          {/* Right actions: Resume, GitHub, LinkedIn, Theme Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href="#resume"
              className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-slate-800 dark:border-[#293444] dark:bg-[#182230] dark:text-[#F1F5F9] dark:hover:border-[#FB923C]/50 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5 text-[#FB923C]" />
              Resume
            </a>

            {personal.social.github && (
              <a
                href={personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hidden h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-[#293444] dark:bg-[#182230]/60 dark:text-[#9CA3AF] dark:hover:border-[#FB923C]/50 dark:hover:text-[#F1F5F9] sm:inline-flex"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
            )}

            {personal.social.linkedin && (
              <a
                href={personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hidden h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-[#293444] dark:bg-[#182230]/60 dark:text-[#9CA3AF] dark:hover:border-[#FB923C]/50 dark:hover:text-[#F1F5F9] sm:inline-flex"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-[#293444] dark:bg-[#182230]/60 dark:text-[#9CA3AF] dark:hover:border-[#FB923C]/50 dark:hover:text-[#F1F5F9]"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 dark:border-[#293444] dark:bg-[#182230]/60 dark:text-[#F1F5F9] dark:hover:bg-[#182230] md:hidden"
            >
              {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="mx-auto mt-2 max-h-[calc(100dvh-5.5rem)] max-w-7xl overflow-y-auto rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-elevated backdrop-blur-md dark:border-[#293444] dark:bg-[#131B26]/95 md:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${activeId === link.id
                    ? 'bg-slate-900 text-white dark:bg-[#182230] dark:text-[#FB923C]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-[#9CA3AF] dark:hover:bg-[#182230] dark:hover:text-[#F1F5F9]'
                    }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href="#resume"
              onClick={() => setMobileOpen(false)}
              className="mt-2.5 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] px-3 py-2.5 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            {(personal.social.github || personal.social.linkedin) && (
              <div className="mt-2.5 flex items-center gap-2 border-t border-slate-200/80 pt-2.5 dark:border-[#293444]">
                {personal.social.github && (
                  <a
                    href={personal.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-[#FB923C]/50 dark:border-[#293444] dark:bg-[#182230] dark:text-[#F1F5F9]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                )}
                {personal.social.linkedin && (
                  <a
                    href={personal.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-[#FB923C]/50 dark:border-[#293444] dark:bg-[#182230] dark:text-[#F1F5F9]"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
