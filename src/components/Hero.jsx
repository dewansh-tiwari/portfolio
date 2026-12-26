import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const TYPE_SPEED_MS = 85;

export default function Hero({ startIntro = true }) {
  const { personal } = portfolioData;
  const prefersReduced = useReducedMotion();
  const fullName = personal.fullName;

  const [typedLength, setTypedLength] = useState(prefersReduced ? fullName.length : 0);
  const [nameDone, setNameDone] = useState(Boolean(prefersReduced));

  useEffect(() => {
    if (prefersReduced) {
      setTypedLength(fullName.length);
      setNameDone(true);
      return;
    }

    if (!startIntro) return;

    if (typedLength < fullName.length) {
      const timer = window.setTimeout(() => {
        setTypedLength((prev) => prev + 1);
      }, TYPE_SPEED_MS);
      return () => window.clearTimeout(timer);
    }

    const revealTimer = window.setTimeout(() => {
      setNameDone(true);
    }, 180);
    return () => window.clearTimeout(revealTimer);
  }, [typedLength, fullName.length, prefersReduced, startIntro]);

  const hasRealEmail =
    Boolean(personal.email) && !personal.email.includes('example.com');

  const socials = [
    { label: 'GitHub', href: personal.social.github, icon: Github },
    { label: 'LinkedIn', href: personal.social.linkedin, icon: Linkedin },
    { label: 'LeetCode', href: personal.social.leetcode, icon: Code2 },
    {
      label: 'Email',
      href: hasRealEmail ? `mailto:${personal.email}` : '#contact',
      icon: Mail,
    },
  ].filter((item) => Boolean(item.href));

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-50 dark:bg-[#0B0E17]"
    >
      {/* Subtle dotted-grid + soft ambient blue & teal background lighting */}
      <div
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-90 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 -top-28 h-96 w-96 rounded-full bg-[#FB923C]/12 blur-3xl dark:bg-[#FB923C]/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-12 h-96 w-96 rounded-full bg-[#F97316]/12 blur-3xl dark:bg-[#F97316]/15"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (~60%): Hero Typography & CTAs */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Availability indicator */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-slate-700 backdrop-blur-sm dark:border-[#293444] dark:bg-[#131B26]/90 dark:text-[#F1F5F9]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {personal.availability}
            </div>

            {/* Main heading with orange gradient typed name */}
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-950 dark:text-[#F1F5F9] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] bg-clip-text text-transparent">
                {fullName.slice(0, typedLength)}
              </span>
              {!nameDone && (
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-[0.88em] w-[3px] translate-y-[0.08em] animate-pulse rounded-full bg-[#FB923C]"
                />
              )}
            </h1>

            {/* Subtitle */}
            <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-[#FB923C] sm:text-sm">
              {personal.title}
            </p>

            {/* Description */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
              {personal.heroIntro}
            </p>

            {/* Inline information row */}
            <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2 font-mono text-xs text-slate-700 dark:border-[#293444] dark:bg-[#131B26]/80 dark:text-[#9CA3AF]">
              <span>
                Graduation: <strong className="font-semibold text-slate-900 dark:text-[#F1F5F9]">{personal.graduationYear}</strong>
              </span>
              <span className="text-slate-300 dark:text-[#293444]">|</span>
              <span>B.Tech {personal.shortBranch}</span>
              <span className="text-slate-300 dark:text-[#293444]">|</span>
              <span>{personal.college}</span>
            </div>

            {/* Primary CTA buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-95"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#resume"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-5 py-2.5 text-sm font-medium text-slate-900 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-slate-400 dark:border-[#293444] dark:bg-[#131B26]/90 dark:text-[#F1F5F9] dark:hover:border-[#FB923C]/60"
              >
                <Download className="h-4 w-4" />
                View Resume
              </a>
            </div>

          </motion.div>

          {/* Right Column (~40%): Profile Frame reveals right after name finishes typing */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.94 }}
            animate={
              nameDone
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 24, scale: 0.94 }
            }
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <div className="relative flex flex-col items-center gap-4 lg:flex-row lg:items-start lg:justify-end lg:gap-4">
              <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[380px] lg:mx-0">
              {/* Soft ambient warm glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[34px] bg-gradient-to-tr from-[#FB923C]/20 via-[#F97316]/10 to-[#EA580C]/20 blur-2xl"
              />

              {/* Subtle offset geometric back-plate */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -left-3 h-full w-full rounded-[28px] border border-[#C2410C]/25 bg-gradient-to-br from-[#FDE6D2]/60 to-[#FAD4B4]/40 dark:border-[#FB923C]/25 dark:from-[#231B16]/70 dark:to-[#181310]/50"
              />

              {/* Clean outer mat frame */}
              <div className="relative rounded-[26px] border border-[#E7DCD1] bg-white p-3 shadow-[0_24px_60px_-24px_rgba(31,22,18,0.28)] dark:border-[#3A2E26] dark:bg-[#16110E] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[18px] bg-[#EFE5DA] dark:bg-[#201914]">
                  {personal.avatarUrl ? (
                    <img
                      src={personal.avatarUrl}
                      alt={`Portrait of ${personal.fullName}`}
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-4xl font-bold text-[#1F1612] dark:text-[#FAF4EE]">
                      {personal.initials}
                    </div>
                  )}
                </div>

                {/* Clean minimal caption below the photo (never overlapping it) */}
                <div className="flex items-center justify-between px-1.5 pb-1 pt-3.5">
                  <div>
                    <p className="font-display text-sm font-bold text-[#1F1612] dark:text-[#FAF4EE]">
                      {personal.fullName}
                    </p>
                    <p className="font-mono text-[11px] text-[#7D6C5E] dark:text-[#9A8B7C]">
                      {personal.shortBranch} Undergraduate
                    </p>
                  </div>
                  <span className="rounded-full border border-[#E5D9CC] bg-[#FAF7F2] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#C2410C] dark:border-[#3A2E26] dark:bg-[#231B16] dark:text-[#FB923C]">
                    {personal.graduationYear}
                  </span>
                </div>
              </div>
              </div>

              {/* Pill-shaped straight-line social icon bar on upper right */}
              <div
                aria-label="Social links"
                className="flex flex-row items-center gap-2 rounded-full border border-slate-200/90 bg-white/85 p-1.5 shadow-glass backdrop-blur-md dark:border-[#293444] dark:bg-[#131B26]/90 lg:mt-2 lg:flex-col"
              >
                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    title={label}
                    className="group flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FB923C]/40 hover:bg-[#FB923C]/10 hover:text-[#F97316] dark:text-[#9CA3AF] dark:hover:border-[#FB923C]/45 dark:hover:bg-[#FB923C]/15 dark:hover:text-[#FB923C]"
                  >
                    <Icon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
