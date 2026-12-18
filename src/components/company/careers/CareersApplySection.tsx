import RevealAnimation from '@/components/animation/RevealAnimation';
import { ICareerOption } from '@/interface/careers';
import CareerApplyForm from './CareerApplyForm';
import CareerIcon from './CareerIcon';

interface Props {
  positions: ICareerOption[];
  heading?: string;
  highlight?: string;
  description?: string;
  /** Layer 2: the job title, locked in the form */
  position?: string;
}

const steps = [
  { title: 'Send your CV', text: 'Fill in the form and attach your CV.' },
  { title: 'We review it', text: 'Our recruitment team reads every application.' },
  { title: 'We get in touch', text: 'Shortlisted candidates are invited to interview.' },
];

/* CV form band, used on the careers page and every job page */
const CareersApplySection = ({
  positions,
  heading = "Don't See the Right Role? Send Your CV",
  highlight = 'Send Your CV',
  description = "We're always looking for talented people. Send us your CV and we'll get in touch when the right opportunity comes up.",
  position,
}: Props) => {
  const i = heading.indexOf(highlight);
  const before = i >= 0 ? heading.slice(0, i) : heading;
  const after = i >= 0 ? heading.slice(i + highlight.length) : '';

  return (
    <section id="apply" className="bg-neutral-light dark:bg-background-6 relative scroll-mt-24 py-12 md:py-20 lg:py-24">
      <div className="main-container">
        <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden rounded-3xl bg-gradient-to-br px-4 py-8 sm:rounded-[32px] sm:p-8 md:p-10 lg:p-14">
          {/* glows */}
          <span className="bg-brand-secondary/30 pointer-events-none absolute -top-24 -left-24 size-60 rounded-full blur-3xl md:size-80" aria-hidden="true" />
          <span className="bg-brand-cta/25 pointer-events-none absolute -right-24 -bottom-24 size-60 rounded-full blur-3xl md:size-80" aria-hidden="true" />

          <div className="relative grid min-w-0 grid-cols-1 items-center gap-8 md:gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            {/* text */}
            <div className="min-w-0 max-lg:text-center">
              <RevealAnimation delay={0.1}>
                <span className="text-brand-cta mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold ring-1 ring-white/15">
                  <span className="bg-brand-cta size-1.5 rounded-full" aria-hidden="true" />
                  {position ? 'Apply now' : 'Join our team'}
                </span>
              </RevealAnimation>
              <RevealAnimation delay={0.15}>
                <h2 className="mb-5 text-[28px] leading-[1.1] font-extrabold tracking-[-0.03em] break-words text-white sm:text-[32px] md:text-[40px] xl:text-[46px]">
                  {before}
                  {i >= 0 && (
                    <span className="from-brand-secondary-light to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                      {highlight}
                    </span>
                  )}
                  {after}
                </h2>
              </RevealAnimation>
              <RevealAnimation delay={0.2}>
                <p className="mb-6 text-base leading-relaxed text-white/75 md:mb-8 md:text-lg">{description}</p>
              </RevealAnimation>

              <RevealAnimation delay={0.25}>
                <ol className="space-y-3 text-left max-lg:mx-auto max-lg:max-w-[440px]">
                  {steps.map((step, index) => (
                    <li key={step.title} className="flex items-center gap-3 rounded-2xl bg-white/5 p-3 ring-1 ring-white/10 sm:gap-4 sm:p-3.5">
                      <span
                        className={
                          index % 2 === 1
                            ? 'bg-brand-cta flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white'
                            : 'bg-brand-secondary-dark flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white'
                        }>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-white">{step.title}</span>
                        <span className="block text-sm text-white/65">{step.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </RevealAnimation>

              <RevealAnimation delay={0.3}>
                <p className="mt-6 inline-flex items-center gap-2 text-sm text-white/60">
                  <CareerIcon name="check" className="text-brand-cta size-4" />
                  PDF, DOC or DOCX, up to 5 MB
                </p>
              </RevealAnimation>
            </div>

            {/* form (reveal animation lives inside the client component, so it is never streamed as a lazy node) */}
            <CareerApplyForm positions={positions} defaultPosition={position} lockPosition={!!position} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersApplySection;
