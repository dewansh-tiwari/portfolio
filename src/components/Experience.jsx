import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  Bell,
  Briefcase,
  Check,
  Code2,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

function ExperienceList({ items }) {
  return (
    <div className="relative space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-gradient-to-b before:from-[#FB923C]/60 before:via-[#EA580C]/35 before:to-transparent sm:before:left-6">
      {items.map((item, idx) => (
        <Reveal key={`${item.company}-${item.role}`} delay={idx * 0.06}>
          <div className="relative flex gap-5 sm:gap-7">
            <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FB923C] via-[#F97316] to-[#EA580C] font-display text-xs font-bold text-white shadow-sm sm:h-12 sm:w-12 sm:text-sm">
              {item.monogram}
            </div>

            <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-6 shadow-subtle transition-colors hover:border-[#FB923C]/45 dark:border-[#293444] dark:bg-[#131B26]">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-[#F1F5F9]">
                    {item.role}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-[#9CA3AF]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-900 dark:text-[#F1F5F9]">
                      <Briefcase className="h-3.5 w-3.5 text-[#FB923C]" />
                      {item.company}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-[#9CA3AF]">
                      <MapPin className="h-3.5 w-3.5" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-start gap-1 sm:items-end">
                  <span className="font-mono text-xs font-medium text-slate-500 dark:text-[#9CA3AF]">
                    {item.duration}
                  </span>
                  <span className="rounded-lg border border-[#FB923C]/30 bg-[#FB923C]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#EA580C] dark:text-[#FB923C]">
                    {item.type}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF]">
                {item.responsibilities.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FB923C]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {item.outcome && (
                <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-700 dark:border-[#293444] dark:bg-[#0B0E17]/70 dark:text-[#F1F5F9]">
                  <span className="font-semibold text-[#F97316] dark:text-[#FB923C]">
                    Outcome:{' '}
                  </span>
                  {item.outcome}
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-[#293444] dark:bg-[#182230] dark:text-[#9CA3AF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function Experience({
  experiences = portfolioData.experience,
  personal = portfolioData.personal,
}) {
  const prefersReduced = useReducedMotion();
  const [notified, setNotified] = useState(false);

  const hasExperience = Array.isArray(experiences) && experiences.length > 0;

  const socialLinks = [
    {
      label: 'GitHub',
      href: personal?.social?.github,
      icon: Github,
    },
    {
      label: 'LinkedIn',
      href: personal?.social?.linkedin,
      icon: Linkedin,
    },
    {
      label: 'LeetCode',
      href:
        personal?.social?.leetcode ||
        personal?.social?.geeksforgeeks ||
        personal?.social?.hackerrank,
      icon: Code2,
    },
  ].filter((item) => Boolean(item.href));

  const handleNotifyClick = () => {
    setNotified(true);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
      const firstInput = contactSection.querySelector('input, textarea');
      if (firstInput) {
        setTimeout(() => firstInput.focus({ preventScroll: true }), 450);
      }
    }
    setTimeout(() => setNotified(false), 3000);
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-slate-200/80 bg-white py-16 dark:border-[#293444]/80 dark:bg-[#0B0E17] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Work experience."
            description="Internships, engineering roles, and collaborative work experiences."
          />
        </Reveal>

        {hasExperience ? (
          <ExperienceList items={experiences} />
        ) : (
          <Reveal delay={0.05}>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-subtle dark:border-[#293444] dark:bg-[#131B26] sm:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                {/* Left Content */}
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FB923C]/30 bg-[#FB923C]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#EA580C] dark:text-[#FB923C]">
                    <Sparkles className="h-3 w-3" />
                    Career Journey
                  </span>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F1F5F9] sm:text-3xl">
                    A new chapter is{' '}
                    <span className="bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] bg-clip-text text-transparent">
                      taking shape.
                    </span>
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-[#9CA3AF] sm:text-base">
                    Open to internships, entry-level software developer roles, and
                    freelance collaborations. Professional experience highlights will
                    appear here as soon as they are added.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleNotifyClick}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-95"
                    >
                      {notified ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Bell className="h-4 w-4" />
                      )}
                      <span>{notified ? 'Opening Contact' : 'Get in touch'}</span>
                    </button>

                    {socialLinks.map(({ label, href, icon: Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        title={label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:border-[#FB923C]/50 hover:text-[#FB923C] dark:border-[#293444] dark:bg-[#182230] dark:text-[#9CA3AF] dark:hover:border-[#FB923C]/50 dark:hover:text-[#FB923C]"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Right Clean Icon Card */}
                <div className="flex justify-center lg:col-span-5 lg:justify-end">
                  <div className="flex h-44 w-full max-w-xs flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center dark:border-[#293444] dark:bg-[#0B0E17]/70">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FB923C]/10 text-[#F97316] dark:text-[#FB923C]">
                      <Briefcase className="h-6 w-6" />
                    </span>
                    <p className="mt-3 font-display text-sm font-bold text-slate-900 dark:text-[#F1F5F9]">
                      Open for Opportunities
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-[#9CA3AF]">
                      Internships · SWE · Freelance
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
