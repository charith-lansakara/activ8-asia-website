import RevealAnimation from '@/components/animation/RevealAnimation';
import { ArrowIcon } from '@/components/industries/IndustryShared';
import { ICaseStudy } from '@/interface/caseStudies';
import { CASE_STUDY_CONTACT_HREF, CASE_STUDY_PHONE } from '@/utils/caseStudyConstants';
import Link from 'next/link';

/* "Facing a similar challenge?" band */
const CaseStudyCtaBand = ({ cta }: { cta?: ICaseStudy['cta'] }) => {
  const heading = cta?.heading || 'Facing a similar challenge?';
  const text =
    cta?.text ||
    "Tell us your goals and we'll show you how our team would reach them. It's a free 30-minute call, with no obligation.";

  return (
    <section className="dark:bg-background-6 bg-white py-16 md:py-20 lg:py-24">
      <div className="main-container">
        <RevealAnimation delay={0.1}>
          <div className="bg-brand-cta relative flex flex-col items-center gap-8 overflow-hidden rounded-[28px] p-8 text-center md:p-10 lg:flex-row lg:justify-between lg:p-14 lg:text-left">
            <span className="pointer-events-none absolute -top-20 -left-24 size-64 rounded-full bg-white/15 blur-3xl" aria-hidden="true" />
            <div className="relative max-w-[640px]">
              <h2 className="mb-3 text-[28px] leading-tight font-extrabold tracking-[-0.02em] text-white md:text-[40px]">{heading}</h2>
              <p className="text-base leading-relaxed text-white/85 md:text-lg">{text}</p>
            </div>
            <div className="relative flex shrink-0 flex-col items-center gap-4 sm:flex-row">
              <Link
                href={CASE_STUDY_CONTACT_HREF}
                className="group bg-brand-primary-900 hover:bg-brand-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-white transition-colors duration-300">
                Book a Discovery Call
                <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href={`tel:${CASE_STUDY_PHONE.replace(/[^\d+]/g, '')}`}
                className="text-sm font-semibold text-white underline underline-offset-4 hover:text-white">
                or call {CASE_STUDY_PHONE}
              </a>
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default CaseStudyCtaBand;
