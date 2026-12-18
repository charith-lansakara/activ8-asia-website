import RevealAnimation from '@/components/animation/RevealAnimation';
import SolutionIcon from '@/components/solutions/SolutionIcon';
import { IL2AgenticAi } from '@/interface/solutions';
import { cn } from '@/utils/cn';
import SolutionL2LeadCapture, { BookingLink } from './SolutionL2LeadCapture';
import SolutionL2QuickFaq from './SolutionL2QuickFaq';

interface Props {
  agenticAi: IL2AgenticAi;
}

/* alternate purple / CTA accents */
const isCta = (index: number) => index % 2 === 1;

const CheckIcon = () => (
  <span
    className="bg-brand-cta-soft text-brand-cta-dark mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md"
    aria-hidden="true">
    <svg viewBox="0 0 16 16" fill="none" className="size-3">
      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

/* Agentic AI Customer Service (Customer Experience Solutions) */
const SolutionL2Section7 = ({ agenticAi }: Props) => {
  const { badge, heading, answer, points, form, tasks, steps, faq } = agenticAi;

  return (
    <section
      id="agentic-ai-customer-service"
      className="dark:bg-background-6 relative scroll-mt-28 overflow-hidden bg-white py-16 md:py-20 lg:py-24"
      aria-labelledby="agentic-ai-heading">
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
          {/* ================= intro + lead form ================= */}
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* left: copy */}
            <div className="text-center lg:col-span-6 lg:text-left">
              <RevealAnimation delay={0.1}>
                <span className="text-tagline-3 bg-brand-secondary-100 text-brand-secondary-dark mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-bold tracking-[0.12em] uppercase">
                  <span className="bg-brand-secondary-dark size-1.5 rounded-full" aria-hidden="true" />
                  {badge}
                </span>
              </RevealAnimation>

              <RevealAnimation delay={0.15}>
                <h2
                  id="agentic-ai-heading"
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

              <ul className="grid grid-cols-1 gap-x-8 gap-y-4 text-left sm:grid-cols-2">
                {points.map((point, i) => (
                  <RevealAnimation key={point} delay={0.25 + i * 0.06}>
                    <li className="dark:text-accent/85 text-neutral-dark/85 flex items-start gap-3 text-[15px] leading-snug">
                      <CheckIcon />
                      {point}
                    </li>
                  </RevealAnimation>
                ))}
              </ul>
            </div>

            {/* right: form card + tasks */}
            <div className="flex flex-col gap-5 lg:col-span-6 lg:gap-6">
              <RevealAnimation delay={0.2} direction="right" offset={60}>
                <div className="dark:bg-background-5 relative overflow-hidden rounded-[28px] bg-white p-6 shadow-[0_30px_80px_rgba(127,68,159,0.18)] md:p-8">
                  <span
                    className="from-brand-secondary-dark via-brand-secondary to-brand-cta pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r"
                    aria-hidden="true"
                  />

                  <div className="border-brand-secondary-200 mb-6 border-b pb-6 dark:border-white/10">
                    {form.liveBadge && (
                      <span className="text-tagline-3 bg-brand-secondary-100 text-brand-secondary-dark mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 font-bold tracking-[0.12em] uppercase">
                        <span className="relative flex size-2" aria-hidden="true">
                          <span className="bg-brand-cta absolute inline-flex size-full animate-ping rounded-full opacity-60" />
                          <span className="bg-brand-cta relative inline-flex size-2 rounded-full" />
                        </span>
                        {form.liveBadge}
                      </span>
                    )}
                    <h3 className="dark:text-accent text-neutral-dark mb-2 text-xl leading-snug font-semibold md:text-2xl">
                      {form.heading}
                    </h3>
                    {form.description && (
                      <p className="dark:text-accent/60 text-neutral-dark/60 text-sm leading-relaxed md:text-[15px]">
                        {form.description}
                      </p>
                    )}
                  </div>

                  <SolutionL2LeadCapture form={form} source="CX: Agentic AI customer service" />

                  {form.bookingCta && (
                    <>
                      <div className="my-5 flex items-center gap-4" aria-hidden="true">
                        <span className="bg-brand-secondary-200 h-px flex-1 dark:bg-white/10" />
                        <span className="dark:text-accent/40 text-neutral-dark/40 text-tagline-3 font-bold tracking-[0.12em] uppercase">
                          or
                        </span>
                        <span className="bg-brand-secondary-200 h-px flex-1 dark:bg-white/10" />
                      </div>
                      <BookingLink cta={form.bookingCta} />
                    </>
                  )}
                </div>
              </RevealAnimation>

              {tasks && tasks.items.length > 0 && (
                <RevealAnimation delay={0.3} direction="right" offset={60}>
                  <div className="dark:bg-background-5 border-brand-secondary-200 rounded-[28px] border bg-white p-6 md:p-7 dark:border-white/10">
                    <p className="dark:text-accent text-neutral-dark mb-4 font-semibold">{tasks.heading}</p>
                    <ul className="flex flex-wrap gap-2.5">
                      {tasks.items.map((task) => (
                        <li
                          key={task}
                          className="bg-brand-secondary-50 border-brand-secondary-200 text-neutral-dark/80 dark:text-accent/70 text-tagline-2 rounded-full border px-4 py-2 font-medium dark:border-white/10 dark:bg-white/5">
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                </RevealAnimation>
              )}
            </div>
          </div>

          {/* ================= how it works ================= */}
          <div>
            <div className="mb-8 text-center md:mb-10 lg:text-left">
              <RevealAnimation delay={0.1}>
                <h3 className="dark:text-accent text-neutral-dark text-[28px] leading-[1.1] font-extrabold tracking-[-0.03em] md:text-[34px] xl:text-[38px]">
                  {steps.heading}
                </h3>
              </RevealAnimation>
              <RevealAnimation delay={0.15}>
                <span
                  className="from-brand-secondary-dark to-brand-cta mx-auto mt-4 block h-1 w-16 rounded-full bg-gradient-to-r lg:mx-0"
                  aria-hidden="true"
                />
              </RevealAnimation>
            </div>

            <ol className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
              {steps.items.map((step, index) => {
                const cta = isCta(index);
                const isLast = index === steps.items.length - 1;
                return (
                  <RevealAnimation key={step.title} delay={0.2 + index * 0.08} className="h-full">
                    <li className="relative h-full">
                      <article
                        className={cn(
                          'group dark:bg-background-5 border-brand-secondary-200 relative flex h-full flex-col overflow-hidden rounded-4xl border bg-white p-7 transition-all duration-300 hover:-translate-y-1 lg:p-8 dark:border-white/10',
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

                        <div className="mb-6 flex items-start justify-between">
                          <span
                            className={cn(
                              'flex size-12 items-center justify-center rounded-full transition-colors duration-300 group-hover:text-white',
                              cta
                                ? 'bg-brand-cta/10 text-brand-cta group-hover:bg-brand-cta'
                                : 'bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark',
                            )}>
                            {step.icon ? (
                              <SolutionIcon name={step.icon} className="size-6" />
                            ) : (
                              <span className="text-lg font-bold">{index + 1}</span>
                            )}
                          </span>
                          <span
                            className={cn(
                              'dark:text-accent/15 text-4xl leading-none font-bold transition-colors duration-300',
                              cta
                                ? 'text-neutral-dark/15 group-hover:text-brand-cta/30'
                                : 'text-neutral-dark/15 group-hover:text-brand-secondary/40',
                            )}>
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </div>

                        {step.tag && (
                          <span
                            className={cn(
                              'text-tagline-3 mb-3 inline-flex w-fit items-center rounded-full px-3 py-1 font-bold tracking-[0.12em] uppercase',
                              cta ? 'bg-brand-cta/10 text-brand-cta' : 'bg-brand-secondary-100 text-brand-secondary-dark',
                            )}>
                            {step.tag}
                          </span>
                        )}
                        <h4 className="dark:text-accent text-neutral-dark mb-3 text-xl leading-[130%] font-semibold">
                          {step.title}
                        </h4>
                        <p className="dark:text-accent/70 text-neutral-dark/70">{step.description}</p>
                      </article>

                      {/* connector to next step (desktop) */}
                      {!isLast && (
                        <span
                          className="dark:bg-background-5 border-brand-secondary-200 text-brand-secondary-dark absolute top-1/2 -right-[26px] z-10 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full border bg-white shadow-[0_6px_20px_rgba(127,68,159,0.10)] md:flex lg:-right-[28px] dark:border-white/10"
                          aria-hidden="true">
                          <svg viewBox="0 0 16 16" fill="none" className="size-3.5">
                            <path
                              d="M3 8h10M9 4l4 4-4 4"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      )}
                    </li>
                  </RevealAnimation>
                );
              })}
            </ol>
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

export default SolutionL2Section7;
