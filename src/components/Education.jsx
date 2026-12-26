import { Award, BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';

const isPlaceholder = (value) =>
  !value || /\badd\b/i.test(value.trim());

const LEVEL_ICONS = [GraduationCap, BookOpen, Award];

export default function Education({ education = portfolioData.education }) {
  const validEducation = (education || []).filter(
    (edu) => !isPlaceholder(edu.degree)
  );

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative overflow-hidden border-b border-slate-200/80 bg-slate-50 py-16 text-slate-900 transition-colors duration-200 dark:border-[#293444]/80 dark:bg-[#0B0E17] dark:text-[#F1F5F9] sm:py-24"
    >
      {/* Background Picture (preserved from previous design, adapts to light & dark theme) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/images/education-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-20 dark:opacity-55"
          loading="lazy"
        />
        {/* Light theme atmospheric veil */}
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(248, 250, 252, 0.90) 0%, rgba(248, 250, 252, 0.80) 50%, rgba(248, 250, 252, 0.94) 100%)',
          }}
        />
        {/* Dark theme atmospheric veil */}
        <div
          className="absolute inset-0 hidden dark:block"
          style={{
            background:
              'linear-gradient(180deg, rgba(11, 14, 23, 0.88) 0%, rgba(11, 14, 23, 0.72) 50%, rgba(11, 14, 23, 0.92) 100%)',
          }}
        />
        {/* Subtle ambient accent glows */}
        <div className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#FB923C]/12 blur-[110px] dark:bg-[#FB923C]/10" />
        <div className="absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-[#D4A574]/12 blur-[120px] dark:bg-[#D4A574]/10" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 max-w-2xl sm:mb-12">
            <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#F97316] dark:text-[#FB923C]">
              Education
            </p>
            <h2
              id="education-heading"
              className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F1F5F9] sm:text-4xl"
            >
              Academic{' '}
              <span className="bg-gradient-to-r from-[#FB923C] to-[#EA580C] bg-clip-text text-transparent">
                background.
              </span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF] sm:text-base">
              Foundational schooling through undergraduate engineering in Computer Science &amp; AIML.
            </p>
          </div>
        </Reveal>

        {/* 3-Tier Academic Timeline */}
        <div className="relative space-y-6 before:absolute before:bottom-6 before:left-5 before:top-6 before:w-px before:bg-gradient-to-b before:from-[#FB923C]/60 before:via-[#EA580C]/40 before:to-transparent sm:before:left-6">
          {validEducation.map((edu, idx) => {
            const Icon = LEVEL_ICONS[idx % LEVEL_ICONS.length];
            const showGrade = edu.grade && !isPlaceholder(edu.grade);
            const showDuration = edu.duration && !isPlaceholder(edu.duration);
            const showInstitution =
              edu.institution && !isPlaceholder(edu.institution);
            const cleanHighlights = (edu.highlights || []).filter(
              (h) => !isPlaceholder(h)
            );
            const hasBgImage = Boolean(edu.backgroundImage);

            return (
              <Reveal key={edu.degree} delay={idx * 0.06}>
                <div className="relative flex gap-4 sm:gap-7">
                  {/* Timeline Node */}
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FB923C]/40 bg-white/95 text-[#F97316] shadow-[0_0_20px_-4px_rgba(251,146,60,0.3)] backdrop-blur-md dark:bg-[#131B26]/90 dark:text-[#FB923C] dark:shadow-[0_0_20px_-4px_rgba(251,146,60,0.35)] sm:h-12 sm:w-12">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>

                  {/* Glassmorphic Education Card */}
                  <div
                    className={`relative flex-1 overflow-hidden rounded-2xl border p-5 backdrop-blur-md transition-all duration-300 sm:p-6 ${
                      hasBgImage
                        ? 'border-slate-300/80 bg-[#0B0E17] text-[#F1F5F9] shadow-[0_18px_45px_-20px_rgba(0,0,0,0.5)] hover:border-[#FB923C]/50 dark:border-[#293444]/90 dark:bg-[#131B26]/80 dark:shadow-[0_18px_45px_-20px_rgba(0,0,0,0.85)]'
                        : 'border-slate-200 bg-white/85 text-slate-900 shadow-subtle hover:border-[#FB923C]/45 dark:border-[#293444]/90 dark:bg-[#131B26]/80 dark:text-[#F1F5F9] dark:shadow-[0_18px_45px_-20px_rgba(0,0,0,0.85)] dark:hover:bg-[#131B26]/90'
                    }`}
                  >
                    {hasBgImage && (
                      <div
                        className="pointer-events-none absolute inset-0"
                        aria-hidden="true"
                      >
                        <img
                          src={edu.backgroundImage}
                          alt=""
                          style={{
                            objectPosition: edu.backgroundPosition || 'center 62%',
                          }}
                          className="h-full w-full object-cover opacity-75 brightness-75 contrast-110 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              'linear-gradient(120deg, rgba(11, 14, 23, 0.78) 0%, rgba(11, 14, 23, 0.55) 55%, rgba(11, 14, 23, 0.70) 100%)',
                          }}
                        />
                      </div>
                    )}

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          {edu.level && (
                            <span
                              className={`mb-2 inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                                hasBgImage
                                  ? 'border-[#FB923C]/30 bg-[#FB923C]/15 text-[#FB923C]'
                                  : 'border-[#FB923C]/30 bg-[#FB923C]/10 text-[#EA580C] dark:border-[#FB923C]/25 dark:text-[#FB923C]'
                              }`}
                            >
                              {edu.level}
                            </span>
                          )}
                          <h3
                            className={`font-display text-base font-bold sm:text-lg ${
                              hasBgImage
                                ? 'text-[#F1F5F9]'
                                : 'text-slate-900 dark:text-[#F1F5F9]'
                            }`}
                          >
                            {edu.degree}
                          </h3>
                          {(showInstitution || edu.location) && (
                            <div
                              className={`mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm ${
                                hasBgImage
                                  ? 'text-[#CBD5E1]'
                                  : 'text-slate-600 dark:text-[#CBD5E1]'
                              }`}
                            >
                              {showInstitution &&
                                (edu.institutionUrl ? (
                                  <a
                                    href={edu.institutionUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`font-medium underline decoration-[#FB923C]/40 underline-offset-4 transition-colors hover:text-[#FB923C] ${
                                      hasBgImage
                                        ? 'text-[#F1F5F9]/95'
                                        : 'text-slate-900 dark:text-[#F1F5F9]/90'
                                    }`}
                                  >
                                    {edu.institution}
                                  </a>
                                ) : (
                                  <span
                                    className={`font-medium ${
                                      hasBgImage
                                        ? 'text-[#F1F5F9]/95'
                                        : 'text-slate-900 dark:text-[#F1F5F9]/90'
                                    }`}
                                  >
                                    {edu.institution}
                                  </span>
                                ))}
                              {edu.location && (
                                <span
                                  className={`inline-flex items-center gap-1 text-xs ${
                                    hasBgImage
                                      ? 'text-[#CBD5E1]/90'
                                      : 'text-slate-500 dark:text-[#9CA3AF]'
                                  }`}
                                >
                                  <MapPin className="h-3.5 w-3.5 text-[#FB923C]/85" />
                                  {edu.location}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        {(showDuration || showGrade) && (
                          <div className="flex flex-col items-start gap-1.5 sm:items-end">
                            {showDuration && (
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs ${
                                  hasBgImage
                                    ? 'border-white/20 bg-[#0B0E17]/70 text-[#F1F5F9]'
                                    : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-[#293444] dark:bg-[#0B0E17]/70 dark:text-[#CBD5E1]'
                                }`}
                              >
                                <Calendar className="h-3 w-3 text-[#FB923C]" />
                                {edu.duration}
                              </span>
                            )}
                            {showGrade && (
                              <span className="rounded-lg border border-[#FB923C]/30 bg-[#FB923C]/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#EA580C] dark:bg-[#182230]/90 dark:text-[#FB923C]">
                                {edu.grade}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {cleanHighlights.length > 0 && (
                        <ul
                          className={`mt-4 space-y-2 border-t pt-3.5 text-sm leading-relaxed ${
                            hasBgImage
                              ? 'border-white/15 text-[#E2E8F0]'
                              : 'border-slate-200/80 text-slate-600 dark:border-[#293444]/70 dark:text-[#9CA3AF]'
                          }`}
                        >
                          {cleanHighlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FB923C]" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
