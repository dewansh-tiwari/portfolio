import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';

export default function About() {
  const { about, personal } = portfolioData;

  const [leadParagraph, ...otherParagraphs] = about.paragraphs || [];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-b border-[#E7DCD1] bg-[#FAF7F2] py-16 text-[#1F1612] dark:border-[#293444]/80 dark:bg-[#0E0C0B] dark:text-[#FAF4EE] sm:py-24"
    >
      {/* Subtle warm ambient washes */}
      <div
        className="pointer-events-none absolute -left-28 top-10 h-80 w-80 rounded-full bg-[#FDE2C8]/65 blur-3xl dark:bg-[#EA580C]/8"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#FAD9BE]/50 blur-3xl dark:bg-[#FB923C]/6"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two-column Editorial Layout: Photo Left · Story Right */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Framed Portrait (zero overlays on photo) */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[400px]">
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

          {/* Right Column: Editorial Heading + Story + Highlights Strip + CTAs */}
          <Reveal delay={0.08} className="space-y-7 lg:col-span-7">
            <div>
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

            {leadParagraph && (
              <p className="border-l-2 border-[#C2410C] pl-5 text-lg font-medium leading-8 text-[#2B1F1A] dark:border-[#FB923C] dark:text-[#F3EAE2] sm:text-[1.15rem]">
                {leadParagraph}
              </p>
            )}

            <div className="space-y-4">
              {otherParagraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="text-base leading-7 text-[#5C4E43] dark:text-[#B8A99A]"
                >
                  {text}
                </p>
              ))}
            </div>

            {/* Clean Editorial Metadata Row */}
            <div className="grid gap-3 border-y border-[#E7DCD1] py-5 dark:border-[#2D241E] sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF2E8] text-[#C2410C] dark:bg-[#231B16] dark:text-[#FB923C]">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#8C7B6C] dark:text-[#9A8B7C]">
                    Degree
                  </p>
                  <p className="text-xs font-semibold text-[#1F1612] dark:text-[#FAF4EE]">
                    B.Tech {personal.shortBranch}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF2E8] text-[#C2410C] dark:bg-[#231B16] dark:text-[#FB923C]">
                  <Building2 className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#8C7B6C] dark:text-[#9A8B7C]">
                    College
                  </p>
                  <p className="text-xs font-semibold text-[#1F1612] dark:text-[#FAF4EE]">
                    RKGIT ({personal.graduationYear})
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF2E8] text-[#C2410C] dark:bg-[#231B16] dark:text-[#FB923C]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#8C7B6C] dark:text-[#9A8B7C]">
                    Location
                  </p>
                  <p className="text-xs font-semibold text-[#1F1612] dark:text-[#FAF4EE]">
                    {personal.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Links */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#skills"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-95"
              >
                Explore Skills
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD2C4] bg-white/85 px-5 py-2.5 text-sm font-medium text-[#1F1612] transition-all hover:-translate-y-0.5 hover:border-[#C2410C]/60 dark:border-[#3A2E26] dark:bg-[#16110E] dark:text-[#FAF4EE] dark:hover:border-[#FB923C]/60"
              >
                Let&apos;s connect
                <ArrowUpRight className="h-4 w-4 text-[#C2410C] dark:text-[#FB923C]" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
