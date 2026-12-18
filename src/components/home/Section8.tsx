'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { cn } from '@/utils/cn';
import { useLenis } from 'lenis/react';
import { ReactNode, useEffect, useRef, useState } from 'react';

interface ProcessStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  highlight: string;
}

const stepsData: ProcessStep[] = [
  {
    id: 'step-1',
    stepNumber: 1,
    title: 'Understand',
    description: 'We listen and ask the right questions about your current operations and outsourcing goals.',
    highlight: 'Discovery session',
  },
  {
    id: 'step-2',
    stepNumber: 2,
    title: 'Plan',
    description:
      'We design a tailored BPO delivery plan mapped to your back-office, finance or verification needs, with a named delivery lead and a documented onboarding timeline.',
    highlight: 'Named delivery lead',
  },
  {
    id: 'step-3',
    stepNumber: 3,
    title: 'Execute',
    description:
      'We stand up your outsourced operations, seamlessly and on schedule, against the timeline agreed in step 2.',
    highlight: 'On-schedule go-live',
  },
  {
    id: 'step-4',
    stepNumber: 4,
    title: 'Manage',
    description:
      'We continuously monitor performance and operational quality, with transparent reporting shared on an agreed cadence.',
    highlight: 'Transparent reporting',
  },
  {
    id: 'step-5',
    stepNumber: 5,
    title: 'Optimise',
    description:
      'We drive incremental, measurable improvement across your outsourced operations, reviewed with you on a regular cycle.',
    highlight: 'Regular review cycle',
  },
];

const pad = (n: number) => String(n).padStart(2, '0');

/* alternate purple / CTA accents (even steps = CTA) */
const isCta = (stepNumber: number) => stepNumber % 2 === 0;

/* ---------------- step visuals ---------------- */

const Check = () => (
  <svg viewBox="0 0 16 16" fill="none" className="size-3" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const VisualUnderstand = () => (
  <div className="w-full max-w-[340px] space-y-3">
    <div className="text-secondary w-fit max-w-[80%] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-sm shadow-sm">
      What does your current process look like?
    </div>
    <div className="from-brand-secondary-dark to-brand-primary ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-gradient-to-br px-4 py-3 text-sm text-white shadow-sm">
      Month-end close takes too long and our team is stretched.
    </div>
    <div className="text-secondary w-fit max-w-[80%] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-sm shadow-sm">
      Where would outsourcing help most?
    </div>
    <div className="flex gap-1 pl-2" aria-hidden="true">
      {[0, 1, 2].map((d) => (
        <span
          key={d}
          className={cn(
            'size-1.5 animate-pulse rounded-full',
            d === 2 ? 'bg-brand-cta/60' : 'bg-brand-secondary-dark/50',
          )}
          style={{ animationDelay: `${d * 0.2}s` }}
        />
      ))}
    </div>
  </div>
);

const VisualPlan = () => (
  <div className="w-full max-w-[340px] rounded-2xl bg-white p-5 shadow-sm">
    <div className="mb-4 flex items-center gap-3">
      <span className="from-brand-secondary-dark to-brand-cta flex size-10 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white">
        DL
      </span>
      <div>
        <p className="text-secondary text-sm font-semibold">Your Delivery Lead</p>
        <p className="text-secondary/50 text-xs">Accountable from day one</p>
      </div>
    </div>
    <div className="border-brand-secondary-200 space-y-3 border-t pt-4">
      {['Process mapping', 'Team & SLA setup', 'Onboarding timeline'].map((item, i) => (
        <div key={item} className="flex items-center gap-3">
          <span
            className={cn(
              'flex size-5 items-center justify-center rounded-full',
              i < 2 ? 'bg-brand-secondary-dark text-white' : 'border-brand-cta/50 border-2 border-dashed',
            )}>
            {i < 2 && <Check />}
          </span>
          <span className="text-secondary/80 text-sm">{item}</span>
        </div>
      ))}
    </div>
  </div>
);

const VisualExecute = () => (
  <div className="w-full max-w-[340px] rounded-2xl bg-white p-5 shadow-sm">
    <div className="mb-3 flex items-center justify-between">
      <p className="text-secondary text-sm font-semibold">Go-live progress</p>
      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">On schedule</span>
    </div>
    <div className="bg-brand-secondary-50 mb-5 h-2.5 overflow-hidden rounded-full">
      <div className="from-brand-secondary-dark to-brand-cta h-full w-[86%] rounded-full bg-gradient-to-r" />
    </div>
    <div className="grid grid-cols-3 gap-2 text-center">
      {['Setup', 'Training', 'Live'].map((s, i) => (
        <div
          key={s}
          className={cn(
            'rounded-xl py-2 text-xs font-medium',
            i < 2 ? 'bg-brand-secondary-100 text-brand-secondary-dark' : 'bg-brand-cta/10 text-brand-cta',
          )}>
          {s}
        </div>
      ))}
    </div>
  </div>
);

const VisualManage = () => (
  <div className="w-full max-w-[340px] rounded-2xl bg-white p-5 shadow-sm">
    <div className="mb-4 flex items-center justify-between">
      <p className="text-secondary text-sm font-semibold">Performance report</p>
      <span className="bg-brand-secondary-100 text-brand-secondary-dark rounded-full px-2.5 py-1 text-xs font-semibold">
        SLA met
      </span>
    </div>
    <div className="flex h-24 items-end gap-2.5" aria-hidden="true">
      {[45, 60, 52, 72, 68, 85, 92].map((h, i) => (
        <span
          key={i}
          className={cn(
            'flex-1 rounded-t-md',
            i === 6 ? 'from-brand-cta to-brand-secondary-dark bg-gradient-to-t' : 'bg-brand-secondary-200',
          )}
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
    <p className="text-secondary/50 mt-3 text-xs">Shared on your agreed cadence</p>
  </div>
);

const VisualOptimise = () => (
  <div className="w-full max-w-[340px] rounded-2xl bg-white p-5 shadow-sm">
    <div className="mb-2 flex items-center justify-between">
      <p className="text-secondary text-sm font-semibold">Continuous improvement</p>
      <span className="text-sm font-bold text-emerald-600">↑ Trending up</span>
    </div>
    <svg viewBox="0 0 300 110" className="h-28 w-full" aria-hidden="true">
      <defs>
        <linearGradient id="a8-opt-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7f449f" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#7f449f" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="a8-opt-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7f449f" />
          <stop offset="100%" stopColor="#fc4747" />
        </linearGradient>
      </defs>
      <path d="M0 95 L50 85 L100 88 L150 65 L200 55 L250 35 L300 15 L300 110 L0 110 Z" fill="url(#a8-opt-fill)" />
      <path
        d="M0 95 L50 85 L100 88 L150 65 L200 55 L250 35 L300 15"
        fill="none"
        stroke="url(#a8-opt-line)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[
        [150, 65, '#7f449f'],
        [250, 35, '#c84f7a'],
        [300, 15, '#fc4747'],
      ].map(([x, y, c]) => (
        <circle key={String(x)} cx={x} cy={y} r="5" fill="#fff" stroke={String(c)} strokeWidth="3" />
      ))}
    </svg>
    <p className="text-secondary/50 mt-1 text-xs">Reviewed with you every cycle</p>
  </div>
);

const visuals: Record<number, ReactNode> = {
  1: <VisualUnderstand />,
  2: <VisualPlan />,
  3: <VisualExecute />,
  4: <VisualManage />,
  5: <VisualOptimise />,
};

/* ---------------- step card ---------------- */

const StepCard = ({ step, cardRef }: { step: ProcessStep; cardRef: (el: HTMLDivElement | null) => void }) => {
  const cta = isCta(step.stepNumber);
  return (
    <div
      id={step.id}
      ref={cardRef}
      data-step={step.stepNumber}
      className={cn(
        'group dark:bg-background-5 relative w-full max-w-[560px] overflow-hidden rounded-4xl border bg-white transition-all duration-500 dark:border-white/10',
        cta
          ? 'border-brand-secondary-200 hover:border-brand-cta/30 hover:shadow-[0_30px_70px_rgba(252,71,71,0.12)]'
          : 'border-brand-secondary-200 hover:border-brand-secondary/40 hover:shadow-[0_30px_70px_rgba(127,68,159,0.16)]',
      )}>
      {/* top accent bar */}
      <span
        className={cn(
          'absolute inset-x-0 top-0 z-20 h-1 bg-gradient-to-r',
          cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
        )}
        aria-hidden="true"
      />

      {/* visual */}
      <div className="from-brand-secondary-50 via-brand-secondary-50 to-brand-cta-soft dark:from-brand-primary-700 dark:via-brand-primary-900 dark:to-brand-primary-900 relative flex h-[260px] items-center justify-center overflow-hidden bg-gradient-to-br px-6 md:h-[300px]">
        {/* dot pattern */}
        <span
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(127,68,159,0.18) 1px, transparent 0)',
            backgroundSize: '18px 18px',
          }}
          aria-hidden="true"
        />
        <span
          className={cn(
            'pointer-events-none absolute -right-4 -bottom-10 text-[180px] leading-none font-bold select-none',
            cta ? 'text-brand-cta/[0.08]' : 'text-brand-secondary-dark/[0.07]',
          )}
          aria-hidden="true">
          {pad(step.stepNumber)}
        </span>
        <div className="relative z-10 flex w-full justify-center transition-transform duration-500 group-hover:-translate-y-1">
          {visuals[step.stepNumber]}
        </div>
      </div>

      {/* content */}
      <div className="space-y-4 p-7 md:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={cn(
              'text-tagline-3 font-bold tracking-[0.12em] uppercase',
              cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
            )}>
            Step {pad(step.stepNumber)}
          </span>
          <span
            className={cn(
              'rounded-full px-3 py-1 text-xs font-semibold',
              cta ? 'bg-brand-cta/10 text-brand-cta' : 'bg-brand-secondary-100 text-brand-secondary-dark',
            )}>
            {step.highlight}
          </span>
        </div>
        <h3 className="text-secondary dark:text-accent text-heading-5 font-semibold">{step.title}</h3>
        <p className="text-secondary/70 dark:text-accent/70">{step.description}</p>
      </div>
    </div>
  );
};

/* ---------------- section ---------------- */

const Section8 = () => {
  const [activeStep, setActiveStep] = useState(1);
  const stepCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lenis = useLenis();

  // Active step = last card whose top has passed the middle of the viewport
  useEffect(() => {
    let frame = 0;

    const updateActiveStep = () => {
      frame = 0;
      const cards = stepCardRefs.current.filter((ref): ref is HTMLDivElement => ref !== null);
      if (!cards.length) return;

      const triggerLine = window.innerHeight * 0.5;
      let current = 1;
      cards.forEach((card) => {
        if (card.getBoundingClientRect().top <= triggerLine) {
          current = Number(card.dataset.step || 1);
        }
      });
      setActiveStep((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateActiveStep);
    };

    updateActiveStep();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    lenis?.on('scroll', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      lenis?.off('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [lenis]);

  const handleStepClick = (stepNumber: number) => {
    const targetCard = document.getElementById(`step-${stepNumber}`);
    if (!targetCard) return;

    if (lenis) {
      lenis.scrollTo(`#step-${stepNumber}`, {
        offset: -156,
        duration: 1.5,
        easing: (t: number) => 1 - Math.pow(1 - t, 3),
      });
    } else {
      const targetPosition = targetCard.getBoundingClientRect().top + window.pageYOffset - 156;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
    setActiveStep(stepNumber);
  };

  const progress = (activeStep / stepsData.length) * 100;
  const current = stepsData[activeStep - 1];

  return (
    <section
      id="how-we-deliver"
      className="relative py-[80px] md:py-[120px] lg:py-[156px]"
      aria-labelledby="how-we-deliver-heading">
      {/* soft glows (in their own clipped layer so sticky columns keep working) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="bg-brand-secondary/15 absolute top-24 -left-32 size-96 rounded-full blur-3xl" />
        <span className="bg-brand-cta/10 absolute -right-32 bottom-24 size-96 rounded-full blur-3xl" />
      </div>

      <div className="main-container relative z-10">
        <div className="flex flex-col items-center gap-y-[58px] lg:flex-row lg:items-start lg:gap-x-10 xl:gap-x-[58px]">
          {/* ---------- heading (sticky) ---------- */}
          <div className="w-full text-center lg:sticky lg:top-[156px] lg:w-[38%] lg:shrink-0 lg:text-left">
            <RevealAnimation delay={0.1}>
              <div className="space-y-5">
                <span className="text-tagline-3 bg-brand-secondary-100 text-brand-secondary-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-bold tracking-[0.12em] uppercase">
                  <span className="bg-brand-secondary-dark size-1.5 rounded-full" aria-hidden="true" />
                  How We Deliver
                </span>
                <h2
                  id="how-we-deliver-heading"
                  className="text-secondary dark:text-accent text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
                  A Simple BPO Process.{' '}
                  <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                    Consistent Results.
                  </span>
                </h2>
                <p className="text-secondary/70 dark:text-accent/70 mx-auto max-w-[440px] lg:mx-0">
                  A clear, named methodology, so you always know what happens next with your operations.
                </p>
              </div>
            </RevealAnimation>

            {/* active step summary (desktop) */}
            <RevealAnimation delay={0.2}>
              <div className="mt-8 hidden lg:block" aria-live="polite">
                <div className="dark:bg-background-5 border-brand-secondary-200 relative overflow-hidden rounded-2xl border bg-white p-5 shadow-[0_16px_40px_rgba(127,68,159,0.08)] dark:border-white/10">
                  <span
                    className="from-brand-secondary-dark to-brand-cta absolute inset-x-0 top-0 h-1 bg-gradient-to-r"
                    aria-hidden="true"
                  />
                  <div className="flex items-center gap-4">
                    <span className="from-brand-primary-900 via-brand-primary-700 to-brand-primary flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-lg font-bold text-white shadow-[0_10px_25px_rgba(57,24,74,0.25)] transition-all duration-300">
                      {pad(activeStep)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-secondary/50 dark:text-accent/50 text-xs">
                        Step {activeStep} of {stepsData.length}
                      </p>
                      <p
                        key={current.id}
                        className="text-secondary dark:text-accent animate-[fadeIn_0.4s_ease] font-semibold">
                        {current.title}
                      </p>
                    </div>
                    <span
                      className={cn(
                        'rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap',
                        isCta(activeStep)
                          ? 'bg-brand-cta/10 text-brand-cta'
                          : 'bg-brand-secondary-100 text-brand-secondary-dark',
                      )}>
                      {current.highlight}
                    </span>
                  </div>
                  <div className="bg-brand-secondary-50 mt-4 h-1.5 overflow-hidden rounded-full">
                    <div
                      className="from-brand-secondary-dark to-brand-cta h-full rounded-full bg-gradient-to-r transition-[width] duration-500 ease-out"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <ol className="mt-4 flex justify-between">
                    {stepsData.map((s) => (
                      <li
                        key={s.id}
                        className={cn(
                          'text-xs font-medium transition-colors duration-300',
                          s.stepNumber === activeStep
                            ? 'text-brand-cta'
                            : s.stepNumber < activeStep
                              ? 'text-brand-secondary-dark'
                              : 'text-secondary/35 dark:text-accent/35',
                        )}>
                        {s.title}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </RevealAnimation>
          </div>

          {/* ---------- vertical progress bar (sticky) ---------- */}
          <div className="hidden self-stretch lg:block">
            <div className="bg-brand-secondary-200 sticky top-[156px] h-[564px] w-px overflow-hidden dark:bg-white/10">
              <div
                className="from-brand-secondary-dark to-brand-cta w-full bg-gradient-to-b transition-[height] duration-500 ease-out"
                style={{ height: `${progress}%` }}
              />
            </div>
          </div>

          {/* ---------- cards ---------- */}
          <div className="w-full min-w-0 flex-1">
            <RevealAnimation delay={0.2}>
              <div className="flex flex-col items-center space-y-8 lg:items-start lg:space-y-60">
                {stepsData.map((step) => (
                  <StepCard
                    key={step.id}
                    step={step}
                    cardRef={(el) => {
                      stepCardRefs.current[step.stepNumber - 1] = el;
                    }}
                  />
                ))}
              </div>
            </RevealAnimation>
          </div>

          {/* ---------- step numbers (sticky) ---------- */}
          <div className="hidden self-stretch lg:block">
            <div className="sticky top-[156px] flex flex-col gap-y-2">
              <RevealAnimation delay={0.3}>
                <div className="flex flex-col gap-y-2">
                  {stepsData.map((step) => (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => handleStepClick(step.stepNumber)}
                      className={cn(
                        'step-number text-tagline-2 flex h-15 w-[44px] cursor-pointer items-center justify-center rounded-full px-4 py-[15px] font-semibold transition-all duration-300 ease-in-out',
                        activeStep === step.stepNumber
                          ? 'from-brand-primary-900 via-brand-primary-700 to-brand-primary ring-brand-cta/40 bg-gradient-to-b text-white shadow-[0_10px_25px_rgba(57,24,74,0.35)] ring-2'
                          : activeStep > step.stepNumber
                            ? 'bg-brand-secondary-100 text-brand-secondary-dark'
                            : 'bg-ns-ivory text-secondary/40 hover:text-secondary/70',
                      )}
                      data-step-number={step.stepNumber}
                      aria-label={`Go to step ${step.stepNumber}: ${step.title}`}
                      aria-current={activeStep === step.stepNumber ? 'step' : undefined}>
                      {pad(step.stepNumber)}
                    </button>
                  ))}
                </div>
              </RevealAnimation>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section8;
