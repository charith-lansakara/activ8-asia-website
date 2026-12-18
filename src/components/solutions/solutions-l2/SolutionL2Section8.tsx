import RevealAnimation from '@/components/animation/RevealAnimation';
import { IL2SmarterOps } from '@/interface/solutions';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import SolutionL2LeadCapture from './SolutionL2LeadCapture';
import SolutionL2QuickFaq from './SolutionL2QuickFaq';

interface Props {
  smarterOps: IL2SmarterOps;
}

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

/* Smarter Operations, powered by AI CX solutions (Managed Operational Solutions) */
const SolutionL2Section8 = ({ smarterOps }: Props) => {
  const { badge, heading, answer, form, benefits, models, faq } = smarterOps;

  return (
    <section
      id="smarter-operations"
      className="dark:bg-background-6 relative scroll-mt-28 overflow-hidden bg-white py-16 md:py-20 lg:py-24"
      aria-labelledby="smarter-ops-heading">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute top-20 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 bottom-20 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        <div className="space-y-14 md:space-y-16">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* ================= left: copy + lead form ================= */}
            <div className="text-center lg:col-span-6 lg:text-left">
              <RevealAnimation delay={0.1}>
                <span className="text-tagline-3 bg-brand-secondary-100 text-brand-secondary-dark mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-bold tracking-[0.12em] uppercase">
                  <span className="bg-brand-secondary-dark size-1.5 rounded-full" aria-hidden="true" />
                  {badge}
                </span>
              </RevealAnimation>

              <RevealAnimation delay={0.15}>
                <h2
                  id="smarter-ops-heading"
                  className="dark:text-accent text-neutral-dark mb-8 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[52px]">
                  {heading.before}
                  {heading.highlight && (
                    <>
                      {' '}
                      <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                        {heading.highlight}
                      </span>
                    </>
                  )}
                  {heading.after}
                </h2>
              </RevealAnimation>

              {/* answer-first block (AI search / featured snippet) */}
              <RevealAnimation delay={0.2}>
                <div className="mb-8 text-left">
                  <p className="text-brand-secondary-dark mb-3 flex items-start gap-2.5 font-bold">
                    <span
                      className="bg-brand-secondary-100 text-brand-secondary-dark flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                      aria-hidden="true">
                      ?
                    </span>
                    {answer.question}
                  </p>
                  <p className="dark:text-accent/70 text-neutral-dark/70 border-brand-cta border-l-2 pl-4 leading-relaxed md:text-lg">
                    <strong className="dark:text-accent text-neutral-dark font-semibold">{answer.lead}</strong>
                    {answer.body && <> {answer.body}</>}
                  </p>
                </div>
              </RevealAnimation>

              <RevealAnimation delay={0.25}>
                <div className="max-w-[600px] text-left">
                  <SolutionL2LeadCapture form={form} source="Managed: Smarter operations" showBooking />
                </div>
              </RevealAnimation>
            </div>

            {/* ================= right: benefits + delivery models ================= */}
            <div className="flex flex-col gap-4 lg:col-span-6 lg:gap-5">
              <ul className="flex flex-col gap-4 lg:gap-5">
                {benefits.map((benefit, index) => {
                  const cta = isCta(index);
                  return (
                    <RevealAnimation key={benefit.title} delay={0.2 + index * 0.08} direction="right" offset={60}>
                      <li
                        className={cn(
                          'group dark:bg-background-5 border-brand-secondary-200 relative flex items-stretch gap-4 overflow-hidden rounded-[28px] border bg-white p-4 transition-all duration-300 hover:-translate-y-1 sm:gap-5 md:p-5 dark:border-white/10',
                          cta
                            ? 'hover:border-brand-cta/30 hover:shadow-[0_24px_50px_rgba(252,71,71,0.12)]'
                            : 'hover:border-brand-secondary/40 hover:shadow-[0_24px_50px_rgba(127,68,159,0.15)]',
                        )}>
                        {/* top accent bar */}
                        <span
                          className={cn(
                            'absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-500 group-hover:scale-x-100',
                            cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
                          )}
                          aria-hidden="true"
                        />

                        <div
                          className={cn(
                            'flex w-[104px] shrink-0 flex-col items-center justify-center rounded-2xl px-2 py-4 text-center sm:w-[124px]',
                            cta ? 'bg-brand-cta/10' : 'bg-brand-secondary-100',
                          )}>
                          <span
                            className={cn(
                              'text-[26px] leading-none font-extrabold tracking-[-0.02em] md:text-[28px]',
                              cta ? 'text-brand-cta' : 'text-brand-secondary-dark',
                            )}>
                            {benefit.value}
                          </span>
                          <span className="text-neutral-dark/60 text-tagline-3 mt-2.5 font-bold tracking-[0.12em] uppercase">
                            {benefit.label}
                          </span>
                        </div>

                        <div className="min-w-0 self-center">
                          <h3 className="dark:text-accent text-neutral-dark mb-1.5 text-lg leading-[130%] font-semibold md:text-xl">
                            {benefit.title}
                          </h3>
                          <p className="dark:text-accent/70 text-neutral-dark/70 text-sm leading-relaxed md:text-[15px]">
                            {benefit.description}
                          </p>
                        </div>
                      </li>
                    </RevealAnimation>
                  );
                })}
              </ul>

              {models && models.items.length > 0 && (
                <RevealAnimation delay={0.45} direction="right" offset={60}>
                  <div className="dark:bg-background-5 border-brand-secondary-200 rounded-[28px] border bg-white p-6 md:p-7 dark:border-white/10">
                    <p className="dark:text-accent text-neutral-dark mb-4 font-semibold">{models.heading}</p>
                    <ul className="flex flex-wrap gap-2.5">
                      {models.items.map((model) => (
                        <li
                          key={model}
                          className="bg-brand-secondary-50 border-brand-secondary-200 text-neutral-dark/80 dark:text-accent/70 text-tagline-2 rounded-full border px-4 py-2 font-medium dark:border-white/10 dark:bg-white/5">
                          {model}
                        </li>
                      ))}
                    </ul>

                    {models.link && (
                      <Link
                        href={models.link.href}
                        className="group text-brand-secondary-dark border-brand-secondary-200 text-tagline-2 mt-5 flex w-full items-center gap-2 border-t pt-5 font-medium dark:border-white/10">
                        <span className="leading-snug">
                          {models.link.prefix && <>{models.link.prefix} </>}
                          <span className="font-bold">{models.link.label}</span>
                          {models.link.suffix && <> {models.link.suffix}</>}
                        </span>
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true">
                          <path
                            d="M3 8h10M9 4l4 4-4 4"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </Link>
                    )}
                  </div>
                </RevealAnimation>
              )}
            </div>
          </div>

          {/* ================= quick FAQ ================= */}
          {faq && faq.length > 0 && (
            <RevealAnimation delay={0.2}>
              <div>
                <SolutionL2QuickFaq items={faq} />
              </div>
            </RevealAnimation>
          )}
        </div>
      </div>
    </section>
  );
};

export default SolutionL2Section8;
