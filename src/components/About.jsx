import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';

const VALUE_ICONS = [Layers, Sparkles, Users];

export default function About() {
  const { about, personal } = portfolioData;
  const prefersReduced = useReducedMotion();

  const [leadParagraph, ...otherParagraphs] = about.paragraphs || [];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-b border-[#E7DCD1] bg-[#FAF7F2] py-16 text-[#1F1612] dark:border-[#293444]/80 dark:bg-[#0E0C0B] dark:text-[#FAF4EE] sm:py-24"
    >
      {/* Subtle warm ambient washes */}
      <div
        className="pointer-events-none absolute -right-28 top-10 h-80 w-80 rounded-full bg-[#FDE2C8]/60 blur-3xl dark:bg-[#EA580C]/8"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#FAD9BE]/45 blur-3xl dark:bg-[#FB923C]/6"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Heading */}
        <Reveal>
          <div className="mb-12 max-w-3xl sm:mb-14">
            <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C2410C] dark:text-[#FB923C]">
              About Me
            </p>
            <h2
              id="about-heading"
              className="font-display text-4xl font-extrabold tracking-tight text-[#1F1612] dark:text-[#FAF4EE] sm:text-5xl"
            >
              Background &amp; engineering{' '}
              <span className="font-serif font-medium italic text-[#C2410C] dark:text-[#FB923C]">
                approach.
              </span>
            </h2>
          </div>
        </Reveal>

        {/* Two-column Editorial Layout */}
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Narrative + Core Principles */}
          <div className="space-y-8 lg:col-span-7">
            <Reveal className="space-y-5">
              {leadParagraph && (
                <p className="border-l-2 border-[#C2410C] pl-5 text-lg font-medium leading-8 text-[#2B1F1A] dark:border-[#FB923C] dark:text-[#F3EAE2] sm:text-[1.15rem]">
                  {leadParagraph}
                </p>
              )}

              <div className="space-y-4 pt-1">
                {otherParagraphs.map((text, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-7 text-[#5C4E43] dark:text-[#B8A99A]"
                  >
                    {text}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Minimal Editorial Info Row */}
            <Reveal delay={0.05}>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-[#E7DCD1] py-4 text-xs text-[#5C4E43] dark:border-[#2D241E] dark:text-[#B8A99A] sm:text-sm">
                <span className="inline-flex items-center gap-2 font-medium text-[#1F1612] dark:text-[#FAF4EE]">
                  <GraduationCap className="h-4 w-4 text-[#C2410C] dark:text-[#FB923C]" />
                  B.Tech {personal.shortBranch} · {personal.graduationYear}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#C2410C] dark:text-[#FB923C]" />
                  {personal.location}
                </span>
                <a
                  href="#contact"
                  className="ml-auto inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C] transition-colors hover:text-[#9A3412] dark:text-[#FB923C] dark:hover:text-[#FDBA74]"
                >
                  Let&apos;s connect
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>

            {/* 3-Card Core Values Grid */}
            <div className="grid gap-4 sm:grid-cols-3">
              {about.values.map((item, idx) => {
                const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
                return (
                  <motion.div
                    key={item.title}
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.35,
                      delay: prefersReduced ? 0 : idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={prefersReduced ? undefined : { y: -4 }}
                    className="group flex h-full flex-col rounded-2xl border border-[#E7DCD1] bg-white/85 p-5 shadow-[0_8px_24px_-16px_rgba(31,22,18,0.14)] transition-colors hover:border-[#C2410C]/45 dark:border-[#2D241E] dark:bg-[#16110E]/95 dark:hover:border-[#FB923C]/45"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAF2E8] text-[#C2410C] transition-transform duration-300 group-hover:scale-105 dark:bg-[#231B16] dark:text-[#FB923C]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-[11px] font-medium text-[#A8998B] dark:text-[#6E5E52]">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-sm font-bold text-[#1F1612] dark:text-[#FAF4EE]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#6E5E52] dark:text-[#B8A99A]">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Editorial Framed Portrait (zero overlays on photo) */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[400px]">
              {/* Subtle offset geometric back-plate */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full rounded-[28px] border border-[#C2410C]/25 bg-gradient-to-br from-[#FDE6D2]/60 to-[#FAD4B4]/40 dark:border-[#FB923C]/25 dark:from-[#231B16]/70 dark:to-[#181310]/50"
              />

              {/* Clean outer mat frame */}
              <div className="relative rounded-[26px] border border-[#E7DCD1] bg-white p-3 shadow-[0_24px_60px_-24px_rgba(31,22,18,0.28)] dark:border-[#3A2E26] dark:bg-[#16110E] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]">
                <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-[18px] bg-[#EFE5DA] dark:bg-[#201914]">
                  {personal.avatarUrl ? (
                    <img
                      src={personal.avatarUrl}
                      alt={`Portrait of ${personal.fullName}`}
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                      loading="lazy"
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
