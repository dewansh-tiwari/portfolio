import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const ROLES = [
  {
    text: 'Aspiring Software Engineer',
    fontClass:
      'font-serif italic font-semibold tracking-normal normal-case text-base sm:text-xl text-[#EA580C] dark:text-[#FB923C]',
    cursorClass: 'bg-[#EA580C] dark:bg-[#FB923C]',
    dotClass: 'bg-[#EA580C] dark:bg-[#FB923C]',
  },
  {
    text: 'AIML Engineer',
    fontClass:
      'font-mono font-semibold uppercase tracking-[0.14em] text-xs sm:text-sm text-[#0284C7] dark:text-[#38BDF8]',
    cursorClass: 'bg-[#0284C7] dark:bg-[#38BDF8]',
    dotClass: 'bg-[#0284C7] dark:bg-[#38BDF8]',
  },
  {
    text: 'C++ & DSA Problem Solver',
    fontClass:
      'font-display font-bold tracking-tight normal-case text-sm sm:text-lg text-[#059669] dark:text-[#34D399]',
    cursorClass: 'bg-[#059669] dark:bg-[#34D399]',
    dotClass: 'bg-[#059669] dark:bg-[#34D399]',
  },
  {
    text: 'Web Developer',
    fontClass:
      'font-serif italic font-medium tracking-wide normal-case text-base sm:text-xl text-[#7C3AED] dark:text-[#A78BFA]',
    cursorClass: 'bg-[#7C3AED] dark:bg-[#A78BFA]',
    dotClass: 'bg-[#7C3AED] dark:bg-[#A78BFA]',
  },
  {
    text: 'B.Tech CSE (AIML) Student',
    fontClass:
      'font-mono font-medium uppercase tracking-[0.12em] text-xs sm:text-sm text-[#E11D48] dark:text-[#FB7185]',
    cursorClass: 'bg-[#E11D48] dark:bg-[#FB7185]',
    dotClass: 'bg-[#E11D48] dark:bg-[#FB7185]',
  },
];

const TYPE_SPEED_MS = 68;
const DELETE_SPEED_MS = 38;
const HOLD_MS = 1650;
const PAUSE_BEFORE_NEXT_MS = 280;

export default function RoleTypewriter() {
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(prefersReduced ? ROLES[0].text.length : 0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentRole = ROLES[roleIndex];
  const fullText = currentRole.text;

  useEffect(() => {
    if (prefersReduced) {
      setCharCount(fullText.length);
      return;
    }

    let timeoutId;

    if (!isDeleting && charCount < fullText.length) {
      timeoutId = window.setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, TYPE_SPEED_MS);
    } else if (!isDeleting && charCount === fullText.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, HOLD_MS);
    } else if (isDeleting && charCount > 0) {
      timeoutId = window.setTimeout(() => {
        setCharCount((prev) => prev - 1);
      }, DELETE_SPEED_MS);
    } else if (isDeleting && charCount === 0) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, PAUSE_BEFORE_NEXT_MS);
    }

    return () => window.clearTimeout(timeoutId);
  }, [charCount, isDeleting, fullText.length, prefersReduced]);

  return (
    <div
      className="mt-3 flex min-h-[2.1rem] flex-wrap items-center gap-2 sm:min-h-[2.25rem]"
      aria-live="polite"
    >
      <span
        aria-hidden="true"
        className={`inline-flex h-2 w-2 shrink-0 rounded-full transition-colors duration-300 ${currentRole.dotClass}`}
      />
      <p
        className={`inline-flex max-w-full items-center break-words transition-colors duration-300 ${currentRole.fontClass}`}
      >
        <span>{fullText.slice(0, charCount)}</span>
        <span
          aria-hidden="true"
          className={`ml-0.5 inline-block h-[1.05em] w-[2px] shrink-0 animate-pulse rounded-full transition-colors duration-300 ${currentRole.cursorClass}`}
        />
      </p>
    </div>
  );
}
