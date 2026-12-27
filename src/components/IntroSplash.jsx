import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CornerDownLeft } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const CODE_SNIPPET = `const portfolio = {
  owner: "Dewansh Tiwari",
  role: "B.Tech CSE (AIML)",
  status: "ready"
};

portfolio.open();`;

const CLIMAX_SCENES = [
  {
    id: 'loading',
    label: '01 / 05',
    main: 'LOADING!',
    accent: false,
    className:
      'font-display text-4xl font-black uppercase tracking-[0.12em] text-[#FB923C] sm:text-7xl sm:tracking-[0.14em]',
    duration: 950,
  },
  {
    id: 'setting',
    label: '02 / 05',
    main: 'SETTING THINGS UP',
    accent: false,
    className:
      'font-display text-2xl font-extrabold uppercase tracking-[0.14em] text-[#FAF4EE] sm:text-6xl sm:tracking-[0.22em]',
    duration: 1100,
  },
  {
    id: 'almost',
    label: '03 / 05',
    main: 'ALMOST THERE',
    accent: false,
    className:
      'font-display text-3xl font-extrabold uppercase tracking-[0.14em] text-[#FDBA74] sm:text-6xl sm:tracking-[0.2em]',
    duration: 1050,
  },
  {
    id: 'ready',
    label: '04 / 05',
    main: 'READY !',
    accent: false,
    className:
      'font-display text-5xl font-black uppercase tracking-[0.14em] text-[#FAF4EE] sm:text-8xl sm:tracking-[0.18em]',
    duration: 1050,
  },
  {
    id: 'welcome',
    label: 'FINALE',
    isFinale: true,
    duration: 2100,
  },
];

const TYPE_SPEED_MS = 28;

export default function IntroSplash({ onComplete }) {
  const { personal } = portfolioData;
  const prefersReduced = useReducedMotion();

  const [visible, setVisible] = useState(!prefersReduced);
  const [phase, setPhase] = useState('typing'); // 'typing' | 'waiting' | 'climax' | 'done'
  const [typedChars, setTypedChars] = useState(0);
  const [sceneIndex, setSceneIndex] = useState(-1);
  const finishedRef = useRef(false);

  const dismiss = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setPhase('done');
    setVisible(false);
    document.body.style.overflow = '';
    onComplete?.();
  }, [onComplete]);

  // Lock page scroll while intro is active, and always unlock on dismiss/unmount
  useEffect(() => {
    if (prefersReduced) {
      dismiss();
      return;
    }
    if (!visible) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [prefersReduced, visible, dismiss]);

  // Allow desktop visitors to scroll past the intro immediately with mouse wheel / trackpad
  // (touch scrolling is intentionally excluded so mobile users can tap Press Enter or Skip reliably)
  useEffect(() => {
    if (!visible) return;
    const onWheel = () => {
      if (phase === 'waiting') {
        dismiss();
      }
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
    };
  }, [visible, phase, dismiss]);

  // Phase 1: Auto-type the short code snippet inside the laptop
  useEffect(() => {
    if (prefersReduced || phase !== 'typing') return;

    if (typedChars < CODE_SNIPPET.length) {
      const ch = CODE_SNIPPET[typedChars];
      const delay = ch === '\n' ? 110 : TYPE_SPEED_MS;
      const timer = window.setTimeout(() => {
        setTypedChars((prev) => prev + 1);
      }, delay);
      return () => window.clearTimeout(timer);
    }

    const pauseTimer = window.setTimeout(() => {
      setPhase('waiting');
    }, 240);
    return () => window.clearTimeout(pauseTimer);
  }, [typedChars, phase, prefersReduced]);

  const triggerClimax = useCallback(() => {
    if (phase === 'waiting') {
      setPhase('climax');
      setSceneIndex(0);
    }
  }, [phase]);

  // Phase 2: Wait for Enter key press
  useEffect(() => {
    if (phase !== 'waiting') return;
    const onKeyDown = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        triggerClimax();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, triggerClimax]);

  // Phase 3: Advance full-screen cinematic climax scenes one by one
  useEffect(() => {
    if (phase !== 'climax' || sceneIndex < 0) return;

    const currentScene = CLIMAX_SCENES[sceneIndex];
    if (!currentScene) {
      dismiss();
      return;
    }

    const timer = window.setTimeout(() => {
      if (sceneIndex + 1 < CLIMAX_SCENES.length) {
        setSceneIndex((prev) => prev + 1);
      } else {
        dismiss();
      }
    }, currentScene.duration);

    return () => window.clearTimeout(timer);
  }, [phase, sceneIndex, dismiss]);

  if (prefersReduced) return null;

  const activeScene =
    phase === 'climax' && sceneIndex >= 0 ? CLIMAX_SCENES[sceneIndex] : null;
  const isLaptopVisible = phase === 'typing' || phase === 'waiting';
  const laptopProgress =
    phase === 'typing'
      ? Math.round((typedChars / CODE_SNIPPET.length) * 100)
      : 100;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label={`Loading ${personal.fullName}'s portfolio`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden overscroll-none bg-[#090706] px-4 text-[#FAF4EE] sm:px-5"
        >
          {/* Subtle architectural dot grid (fades during climax for pure cinema feel) */}
          <div
            className={`pointer-events-none absolute inset-0 transition-opacity duration-700 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)] ${
              isLaptopVisible ? 'opacity-25' : 'opacity-10'
            }`}
            style={{
              backgroundImage:
                'radial-gradient(rgba(251, 146, 60, 0.25) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
            }}
            aria-hidden="true"
          />

          {/* Cinematic pulsing ambient flare */}
          <motion.div
            aria-hidden="true"
            animate={
              phase === 'climax'
                ? {
                    scale: [1, 1.35, 1.15],
                    opacity: [0.22, 0.42, 0.28],
                  }
                : { scale: 1, opacity: 0.16 }
            }
            transition={{ duration: 1.1, ease: 'easeOut' }}
            key={phase === 'climax' ? `flare-${sceneIndex}` : 'flare-idle'}
            className="pointer-events-none absolute h-[460px] w-[720px] rounded-full bg-gradient-to-r from-[#EA580C]/40 via-[#FB923C]/30 to-[#EA580C]/40 blur-[130px]"
          />

          {/* Film letterbox bars appear dramatically during climax */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ y: phase === 'climax' ? '0%' : '-100%' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-10 bg-black sm:h-14"
          />
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ y: phase === 'climax' ? '0%' : '100%' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-black sm:h-14"
          />

          {/* Top-right Skip button */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute right-4 top-3 z-30 min-h-[36px] touch-manipulation rounded-full border border-white/15 bg-white/10 px-4 py-1.5 font-mono text-[10px] uppercase tracking-widest text-[#FAF4EE] backdrop-blur-sm transition-colors hover:border-[#FB923C]/60 hover:text-white sm:right-8 sm:top-4 sm:text-[11px]"
          >
            Skip
          </button>

          {/* ACTS 1 & 2: Laptop Typing + Press Enter Prompt */}
          <AnimatePresence mode="wait">
            {isLaptopVisible && (
              <motion.div
                key="laptop-stage"
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 1.18, filter: 'blur(8px)' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-full max-w-[min(42rem,94vw)]"
              >
                {/* Laptop Lid / Bezel */}
                <div className="relative rounded-t-2xl border border-[#3A2E26] bg-[#1A1512] p-2.5 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)] sm:rounded-t-3xl sm:p-3.5">
                  <div className="mb-2 flex justify-center">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3A2E26] ring-1 ring-white/10" />
                  </div>

                  {/* Terminal Screen */}
                  <div className="overflow-hidden rounded-xl border border-[#2D241E] bg-[#110E0C]">
                    <div className="flex items-center justify-between border-b border-[#241D18] bg-[#181310] px-4 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/85" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
                      </div>
                      <span className="font-mono text-[10px] text-[#B8A99A] sm:text-[11px]">
                        dewansh@portfolio:~
                      </span>
                      <span className="font-mono text-[10px] text-[#FB923C]">
                        {laptopProgress}%
                      </span>
                    </div>

                    <div className="min-h-[240px] p-4 font-mono text-xs leading-relaxed sm:min-h-[265px] sm:p-6 sm:text-sm">
                      <div className="flex items-center gap-2 text-[11px] text-[#9A8B7C]">
                        <span className="text-[#FB923C]">$</span>
                        <span>cat portfolio.js</span>
                      </div>

                      <pre className="mt-2.5 whitespace-pre-wrap break-words text-[#F3EAE2]">
                        <code>{CODE_SNIPPET.slice(0, typedChars)}</code>
                        {phase === 'typing' && (
                          <span
                            aria-hidden="true"
                            className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.15em] animate-pulse bg-[#FB923C]"
                          />
                        )}
                      </pre>

                      <AnimatePresence>
                        {phase === 'waiting' && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#241D18] pt-4"
                          >
                            <span className="text-[#FB923C]">&gt;</span>
                            <span className="text-[#D1C3B6]">
                              Press{' '}
                              <kbd className="rounded border border-[#FB923C]/50 bg-[#FB923C]/10 px-1.5 py-0.5 text-[11px] font-semibold text-[#FB923C]">
                                Enter
                              </kbd>{' '}
                              to launch
                            </span>
                            <button
                              type="button"
                              onClick={triggerClimax}
                              className="ml-auto inline-flex min-h-[40px] touch-manipulation items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#FB923C] to-[#EA580C] px-4 py-2 font-sans text-xs font-semibold text-white shadow-md transition-transform hover:scale-[1.03] active:scale-[0.98]"
                            >
                              Press Enter
                              <CornerDownLeft className="h-3.5 w-3.5" />
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="h-[2px] w-full bg-[#1F1814]">
                      <div
                        style={{ width: `${laptopProgress}%` }}
                        className="h-full bg-gradient-to-r from-[#FB923C] via-[#F97316] to-[#EA580C] transition-[width] duration-200"
                      />
                    </div>
                  </div>
                </div>

                {/* Laptop Base */}
                <div className="relative mx-auto h-3 w-[104%] -translate-x-[2%] rounded-b-xl border border-t-0 border-[#3F332A] bg-gradient-to-b from-[#3A3029] via-[#261F1B] to-[#1A1512] shadow-[0_18px_40px_-10px_rgba(0,0,0,0.85)] sm:h-4 sm:w-[108%] sm:-translate-x-[3.7%]">
                  <div className="mx-auto h-1.5 w-20 rounded-b-md bg-[#110E0C]/80 sm:w-24" />
                </div>

                <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E7F70] sm:text-[11px] sm:tracking-[0.2em]">
                  {phase === 'typing'
                    ? 'Writing startup script...'
                    : 'Press Enter or tap to launch · scroll to skip'}
                </p>
              </motion.div>
            )}

            {/* ACT 3: Full-Screen Cinematic Climax Outside the Laptop */}
            {phase === 'climax' && activeScene && (
              <motion.div
                key={activeScene.id}
                initial={{ opacity: 0, scale: 0.86, y: 20, filter: 'blur(10px)' }}
                animate={{
                  opacity: 1,
                  scale: activeScene.isFinale ? 1.04 : 1.02,
                  y: 0,
                  filter: 'blur(0px)',
                }}
                exit={{ opacity: 0, scale: 1.12, y: -12, filter: 'blur(8px)' }}
                transition={{
                  duration: activeScene.isFinale ? 0.65 : 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-10 flex max-w-5xl flex-col items-center text-center"
              >
                <span className="mb-4 font-mono text-[11px] uppercase tracking-[0.35em] text-[#FB923C]/90">
                  {activeScene.label}
                </span>

                {activeScene.isFinale ? (
                  <>
                    <p className="font-mono text-xs uppercase tracking-[0.4em] text-[#D1C3B6] sm:text-sm">
                      Welcome to
                    </p>
                    <h1 className="mt-3 font-display text-3xl font-black uppercase leading-[1.08] tracking-tight text-[#FAF4EE] sm:text-7xl lg:text-8xl">
                      <span className="font-serif font-medium italic normal-case text-[#FB923C]">
                        Dewansh&apos;s
                      </span>{' '}
                      Portfolio
                      <span className="text-[#FB923C]">.</span>
                    </h1>
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-6 h-[2px] w-48 origin-center bg-gradient-to-r from-transparent via-[#FB923C] to-transparent sm:w-72"
                    />
                  </>
                ) : (
                  <>
                    <h2 className={`leading-tight drop-shadow-[0_0_32px_rgba(251,146,60,0.28)] ${activeScene.className}`}>
                      {activeScene.main}
                    </h2>
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-5 h-[2px] w-28 origin-center bg-gradient-to-r from-transparent via-[#FB923C] to-transparent sm:w-44"
                    />
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
