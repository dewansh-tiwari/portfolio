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
import RoleTypewriter from './RoleTypewriter';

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
    {
      label: 'GitHub',
      href: personal.social.github,
      icon: Github,
      iconClass: 'text-[#181717] dark:text-white',
    },
    {
      label: 'LinkedIn',
      href: personal.social.linkedin,
      icon: Linkedin,
      iconClass: 'text-[#0A66C2]',
    },
    {
      label: 'LeetCode',
      href: personal.social.leetcode,
      icon: Code2,
      iconClass: 'text-[#FFA116]',
    },
    {
      label: 'Email',
      href: hasRealEmail ? `mailto:${personal.email}` : '#contact',
      icon: Mail,
      iconClass: 'text-[#EA4335]',
    },
  ].filter((item) => Boolean(item.href));

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-50 dark:bg-[#0B0E17]"
    >
      {/* Custom abstract obsidian & burnt-orange hero background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-15 dark:opacity-85"
          loading="eager"
        />
        {/* Soft atmospheric veil to keep text ultra-readable in both themes */}
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            background:
              'linear-gradient(110deg, rgba(248, 250, 252, 0.94) 0%, rgba(248, 250, 252, 0.84) 55%, rgba(254, 243, 232, 0.78) 100%)',
          }}
        />
        <div
          className="absolute inset-0 hidden dark:block"
          style={{
            background:
              'linear-gradient(180deg, rgba(11, 14, 23, 0.35) 0%, rgba(11, 14, 23, 0.25) 60%, rgba(11, 14, 23, 0.88) 100%)',
          }}
        />
      </div>

      {/* Subtle dotted-grid + soft ambient orange background lighting */}
      <div
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)] dark:opacity-40"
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

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (~60%): Hero Typography & CTAs */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Availability indicator */}
            <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-2xl border border-slate-200 bg-white/85 px-3.5 py-1.5 text-[11px] font-medium leading-snug text-slate-700 backdrop-blur-sm dark:border-[#293444] dark:bg-[#131B26]/90 dark:text-[#F1F5F9] sm:rounded-full sm:text-xs">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{personal.availability}</span>
            </div>

            {/* Main heading with orange gradient typed name */}
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-[#F1F5F9] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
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

            {/* Multi-font looping Role Typewriter (works on both laptop & mobile) */}
            <RoleTypewriter />

            {/* Description */}
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF] sm:mt-5 sm:text-base">
              {personal.heroIntro}
            </p>

            {/* Inline information row */}
            <div className="mt-5 flex w-fit max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2 font-mono text-[11px] text-slate-700 dark:border-[#293444] dark:bg-[#131B26]/80 dark:text-[#9CA3AF] sm:text-xs">
              <span>
                Graduation: <strong className="font-semibold text-slate-900 dark:text-[#F1F5F9]">{personal.graduationYear}</strong>
              </span>
              <span className="hidden text-slate-300 dark:text-[#293444] sm:inline">|</span>
              <span>B.Tech {personal.shortBranch}</span>
              <span className="hidden text-slate-300 dark:text-[#293444] sm:inline">|</span>
              <span className="w-full sm:w-auto">{personal.college}</span>
            </div>

            {/* Primary CTA buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-95 sm:px-5"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#resume"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/85 px-4 py-2.5 text-sm font-medium text-slate-900 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-slate-400 dark:border-[#293444] dark:bg-[#131B26]/90 dark:text-[#F1F5F9] dark:hover:border-[#FB923C]/60 sm:px-5"
              >
                <Download className="h-4 w-4" />
                View Resume
              </a>
            </div>

            {/* Secondary social buttons below Explore Projects */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {socials.map(({ label, href, icon: Icon, iconClass }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-[#293444] dark:bg-[#131B26]/70 dark:text-[#E2E8F0] dark:hover:border-[#FB923C]/50 dark:hover:text-white"
                >
                  <Icon className={`h-3.5 w-3.5 ${iconClass}`} />
                  <span>{label}</span>
                </a>
              ))}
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
            <div className="relative mx-auto w-[min(100%,21rem)] px-2 sm:w-[min(100%,25rem)] sm:px-0">
              {/* Soft ambient warm glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[34px] bg-gradient-to-tr from-[#FB923C]/20 via-[#F97316]/10 to-[#EA580C]/20 blur-2xl"
              />

              {/* Subtle offset geometric back-plate */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -left-1.5 h-full w-full rounded-[28px] border border-[#C2410C]/25 bg-gradient-to-br from-[#FDE6D2]/60 to-[#FAD4B4]/40 dark:border-[#FB923C]/25 dark:from-[#231B16]/70 dark:to-[#181310]/50 sm:-bottom-3 sm:-left-3"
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
