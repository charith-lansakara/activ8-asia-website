import RevealAnimation from '@/components/animation/RevealAnimation';
import SolutionL2LeadCapture, { BookingLink } from '@/components/solutions/solutions-l2/SolutionL2LeadCapture';
import { IL3AiHero } from '@/interface/solutions';
import { cn } from '@/utils/cn';
import { CheckIcon, CheckTile, SectionBadge } from './SolutionL3AiShared';

interface Props {
  hero: IL3AiHero;
  solutionName: string;
}

/* ---------- visual: customer chat with AI agent + human handover ---------- */
const ChatMockup = ({ chat }: { chat: NonNullable<IL3AiHero['chat']> }) => {
  const [topBadge, bottomBadge] = chat.badges ?? [];

  return (
    <div className="relative mx-auto w-full max-w-[520px] pt-16 pb-10 lg:mr-0">
      {/* offset gradient block */}
      <div
        className="from-brand-secondary-dark to-brand-cta pointer-events-none absolute inset-x-0 top-16 bottom-10 translate-x-3 translate-y-3 rounded-[28px] bg-gradient-to-br opacity-20 md:translate-x-5 md:translate-y-5"
        aria-hidden="true"
      />

      <div className="dark:bg-background-5 relative rounded-[28px] bg-white p-5 shadow-[0_30px_80px_rgba(127,68,159,0.18)] md:p-6">
        {/* header */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="dark:text-accent text-neutral-dark text-sm font-semibold">{chat.title}</p>
          {chat.status && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
              <span className="relative flex size-1.5" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
              </span>
              {chat.status}
            </span>
          )}
        </div>

        {/* conversation */}
        <ul className="bg-brand-secondary-50 space-y-3 rounded-2xl p-4 dark:bg-white/5">
          {chat.messages.map((m, i) => {
            if (m.from === 'agent') {
              return (
                <li
                  key={i}
                  className="from-brand-secondary-dark to-brand-primary ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-br px-4 py-3 text-sm text-white shadow-sm">
                  {m.label && <span className="mb-1 block text-[11px] font-semibold text-white/70">{m.label}</span>}
                  {m.text}
                </li>
              );
            }
            if (m.from === 'action') {
              return (
                <li
                  key={i}
                  className="bg-brand-secondary-100 text-brand-secondary-dark ml-auto flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold">
                  <CheckIcon />
                  {m.text}
                </li>
              );
            }
            if (m.from === 'handover') {
              return (
                <li
                  key={i}
                  className="border-brand-cta/40 dark:bg-background-5 flex items-center gap-3 rounded-2xl border border-dashed bg-white p-3">
                  <span className="from-brand-secondary-dark to-brand-cta flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white">
                    {m.initials ?? 'A8'}
                  </span>
                  <span className="text-sm">
                    {m.label && (
                      <span className="dark:text-accent text-neutral-dark block font-semibold">{m.label}</span>
                    )}
                    <span className="dark:text-accent/60 text-neutral-dark/60 text-xs">{m.text}</span>
                  </span>
                </li>
              );
            }
            return (
              <li
                key={i}
                className="text-neutral-dark w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-sm shadow-sm">
                {m.label && <span className="text-neutral-dark/50 mb-1 block text-[11px] font-semibold">{m.label}</span>}
                {m.text}
              </li>
            );
          })}
        </ul>
      </div>

      {/* floating stats */}
      {topBadge && (
        <div className="dark:bg-background-5 absolute top-0 -right-2 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_20px_50px_rgba(127,68,159,0.18)] backdrop-blur md:-right-6">
          <p className="text-brand-cta text-xl leading-none font-extrabold tracking-[-0.02em]">{topBadge.value}</p>
          <p className="dark:text-accent/60 text-neutral-dark/60 mt-1 text-xs font-semibold">{topBadge.label}</p>
        </div>
      )}
      {bottomBadge && (
        <div className="dark:bg-background-5 absolute bottom-0 -left-2 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_20px_50px_rgba(127,68,159,0.18)] backdrop-blur md:-left-6">
          <p className="text-brand-secondary-dark text-xl leading-none font-extrabold tracking-[-0.02em]">
            {bottomBadge.value}
          </p>
          <p className="dark:text-accent/60 text-neutral-dark/60 mt-1 text-xs font-semibold">{bottomBadge.label}</p>
        </div>
      )}
    </div>
  );
};

/* ---------- visual: sample managed-team dashboard ---------- */
const DashboardMockup = ({ dashboard }: { dashboard: NonNullable<IL3AiHero['dashboard']> }) => {
  const split = Math.min(100, Math.max(0, dashboard.bar?.split ?? 50));

  return (
    <div className="dark:bg-background-5 border-brand-secondary-200 rounded-[28px] border bg-white p-6 md:p-7 dark:border-white/10">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="dark:text-accent text-neutral-dark text-sm font-semibold">{dashboard.title}</p>
        {dashboard.tag && (
          <span className="bg-brand-secondary-100 text-brand-secondary-dark rounded-full px-2.5 py-1 text-xs font-semibold">
            {dashboard.tag}
          </span>
        )}
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3">
        {dashboard.stats.map((stat, i) => (
          <div
            key={stat.label}
            className={cn(
              'flex items-center gap-2.5 rounded-2xl px-4 py-3',
              i % 2 === 0 ? 'bg-brand-cta/10' : 'bg-brand-secondary-100',
            )}>
            <span
              className={cn(
                'text-2xl leading-none font-extrabold tracking-[-0.02em]',
                i % 2 === 0 ? 'text-brand-cta' : 'text-brand-secondary-dark',
              )}>
              {stat.value}
            </span>
            <span className="dark:text-accent/70 text-neutral-dark/70 text-sm leading-tight">{stat.label}</span>
          </div>
        ))}
      </div>

      {dashboard.bar && (
        <div className="mb-5">
          <div className="dark:text-accent text-neutral-dark mb-2 flex items-center justify-between text-xs font-semibold">
            <span>{dashboard.bar.label}</span>
            {dashboard.bar.endLabel && <span>{dashboard.bar.endLabel}</span>}
          </div>
          <div className="bg-brand-cta h-2.5 overflow-hidden rounded-full" aria-hidden="true">
            <div className="bg-brand-secondary-dark h-full rounded-full" style={{ width: `${split}%` }} />
          </div>
          {dashboard.bar.legend.length > 0 && (
            <ul className="dark:text-accent/60 text-neutral-dark/60 mt-2.5 flex flex-wrap gap-x-5 gap-y-1 text-xs">
              {dashboard.bar.legend.map((item, i) => (
                <li key={item} className="flex items-center gap-1.5">
                  <span
                    className={cn('size-2 rounded-full', i === 0 ? 'bg-brand-secondary-dark' : 'bg-brand-cta')}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {dashboard.update && (
        <div className="border-brand-cta/40 flex items-center gap-3 rounded-2xl border border-dashed p-3">
          <span className="from-brand-secondary-dark to-brand-cta flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white">
            {dashboard.update.initials}
          </span>
          <p className="dark:text-accent/70 text-neutral-dark/70 text-sm leading-snug">
            <span className="dark:text-accent text-neutral-dark font-semibold">{dashboard.update.label}</span>{' '}
            {dashboard.update.text}
          </p>
        </div>
      )}
    </div>
  );
};

/* ---------- form card (placement: card) ---------- */
const FormCard = ({ form, source }: { form: IL3AiHero['form']; source: string }) => (
  <div className="dark:bg-background-5 relative overflow-hidden rounded-[28px] bg-white p-6 shadow-[0_30px_80px_rgba(127,68,159,0.18)] md:p-8">
    <span
      className="from-brand-secondary-dark via-brand-secondary to-brand-cta pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r"
      aria-hidden="true"
    />

    {(form.badge || form.heading || form.description) && (
      <div className="border-brand-secondary-200 mb-6 border-b pb-6 dark:border-white/10">
        {form.badge && (
          <span className="text-tagline-3 bg-brand-secondary-100 text-brand-secondary-dark mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 font-bold tracking-[0.12em] uppercase">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="bg-brand-cta absolute inline-flex size-full animate-ping rounded-full opacity-60" />
              <span className="bg-brand-cta relative inline-flex size-2 rounded-full" />
            </span>
            {form.badge}
          </span>
        )}
        {form.heading && (
          <h2 className="dark:text-accent text-neutral-dark mb-2 text-xl leading-snug font-semibold md:text-2xl">
            {form.heading}
          </h2>
        )}
        {form.description && (
          <p className="dark:text-accent/60 text-neutral-dark/60 text-sm leading-relaxed md:text-[15px]">
            {form.description}
          </p>
        )}
      </div>
    )}

    <SolutionL2LeadCapture form={form} source={source} />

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
);

/* Hero: answer-first copy, email lead capture and a product visual */
const SolutionL3AiSection1 = ({ hero, solutionName }: Props) => {
  const { badge, heading, answer, points, chips, form, chat, dashboard } = hero;
  const formAsCard = form.placement === 'card';
  const source = `${solutionName}: hero`;

  return (
    <section
      className="dark:bg-background-6 bg-neutral-light relative overflow-hidden pt-[150px] pb-16 md:pb-20 xl:pt-[180px] xl:pb-24"
      aria-labelledby="solution-hero-heading">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute top-24 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 bottom-10 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* ---------- LEFT: copy ---------- */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <RevealAnimation delay={0.1}>
              <div className="mb-5">
                <SectionBadge>{badge}</SectionBadge>
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.15}>
              <h1
                id="solution-hero-heading"
                className="dark:text-accent text-neutral-dark mb-8 text-[40px] leading-[1.03] font-extrabold tracking-[-0.03em] md:text-[56px] xl:text-[64px]">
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
              </h1>
            </RevealAnimation>

            {/* answer-first block (AI search / featured snippet) */}
            <RevealAnimation delay={0.2}>
              <div className="mb-8 text-left">
                <h2 className="text-brand-secondary-dark mb-3 flex items-start gap-2.5 text-base font-bold">
                  <span
                    className="bg-brand-secondary-100 text-brand-secondary-dark flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                    aria-hidden="true">
                    ?
                  </span>
                  {answer.question}
                </h2>
                <p className="dark:text-accent/70 text-neutral-dark/70 border-brand-cta border-l-2 pl-4 leading-relaxed md:text-lg">
                  <strong className="dark:text-accent text-neutral-dark font-semibold">{answer.lead}</strong>
                  {answer.body && <> {answer.body}</>}
                </p>
              </div>
            </RevealAnimation>

            {points && points.length > 0 && (
              <ul className="mb-8 grid grid-cols-1 gap-x-8 gap-y-4 text-left sm:grid-cols-2">
                {points.map((point, i) => (
                  <RevealAnimation key={point} delay={0.25 + i * 0.05}>
                    <li className="dark:text-accent/85 text-neutral-dark/85 flex items-start gap-3 text-[15px] leading-snug">
                      <CheckTile />
                      {point}
                    </li>
                  </RevealAnimation>
                ))}
              </ul>
            )}

            {chips && chips.items.length > 0 && (
              <RevealAnimation delay={0.35}>
                <div className="mb-8">
                  <p className="dark:text-accent text-neutral-dark mb-3 font-semibold">{chips.heading}</p>
                  <ul className="flex flex-wrap justify-center gap-2.5 lg:justify-start">
                    {chips.items.map((chip) => (
                      <li
                        key={chip}
                        className="bg-brand-secondary-50 border-brand-secondary-200 text-neutral-dark/80 dark:text-accent/70 text-tagline-2 rounded-full border px-4 py-2 font-medium dark:border-white/10 dark:bg-white/5">
                        {chip}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealAnimation>
            )}

            {!formAsCard && (
              <RevealAnimation delay={0.3}>
                <div className="max-w-[600px] text-left">
                  <SolutionL2LeadCapture form={form} source={source} showBooking />
                </div>
              </RevealAnimation>
            )}
          </div>

          {/* ---------- RIGHT: form card and/or visual ---------- */}
          <div className="flex flex-col gap-5 lg:col-span-6 lg:gap-6">
            {formAsCard && (
              <RevealAnimation delay={0.2} direction="right" offset={60}>
                <div>
                  <FormCard form={form} source={source} />
                </div>
              </RevealAnimation>
            )}
            {chat && (
              <RevealAnimation delay={0.3} direction="right" offset={60}>
                <div className={cn(!formAsCard && 'lg:pl-6')}>
                  <ChatMockup chat={chat} />
                </div>
              </RevealAnimation>
            )}
            {dashboard && (
              <RevealAnimation delay={0.35} direction="right" offset={60}>
                <div>
                  <DashboardMockup dashboard={dashboard} />
                </div>
              </RevealAnimation>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionL3AiSection1;
