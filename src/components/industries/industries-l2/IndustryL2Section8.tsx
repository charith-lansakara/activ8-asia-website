'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { headingClass, HeadingText, SectionBadge } from '@/components/industries/IndustryShared';
import { IIndustryFaq } from '@/interface/industries';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import { ReactNode, useState } from 'react';

interface Props {
  faq: IIndustryFaq;
}

/* Supports inline markdown links in answers: "Explore [Label](/path)." */
const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g;

const toPlainText = (text: string) => text.replace(LINK_RE, '$1');

const renderAnswer = (text: string): ReactNode[] => {
  const parts: ReactNode[] = [];
  let last = 0;

  Array.from(text.matchAll(LINK_RE)).forEach((m) => {
    const start = m.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      <Link
        key={start}
        href={m[2]}
        className="text-brand-secondary-dark hover:text-brand-secondary font-semibold underline underline-offset-2 transition-colors">
        {m[1]}
      </Link>,
    );
    last = start + m[0].length;
  });

  if (last < text.length) parts.push(text.slice(last));
  return parts;
};

/* Section 8: FAQs */
const IndustryL2Section8 = ({ faq }: Props) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faq.items.length) return null;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: toPlainText(f.answer) },
    })),
  };

  return (
    <section
      className="dark:bg-background-6 bg-neutral-light py-16 md:py-20 lg:py-24"
      aria-labelledby="industry-faq-heading">
      {/* FAQ rich results for SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="main-container">
        <div className="mx-auto max-w-[820px]">
          {/* heading */}
          <div className="mb-8 text-center md:mb-10">
            {faq.badge && (
              <RevealAnimation delay={0.1}>
                <div>
                  <SectionBadge>{faq.badge}</SectionBadge>
                </div>
              </RevealAnimation>
            )}
            <RevealAnimation delay={0.15}>
              <h2 id="industry-faq-heading" className={cn('dark:text-accent text-neutral-dark', headingClass)}>
                <HeadingText text={faq.heading} highlight={faq.highlight} />
              </h2>
            </RevealAnimation>
          </div>

          {/* accordion */}
          <div className="space-y-3">
            {faq.items.map((item, index) => {
              const isOpen = openIndex === index;
              const id = `industry-faq-${index}`;
              return (
                <RevealAnimation key={item.question} delay={0.2 + Math.min(index, 6) * 0.05}>
                  <div
                    className={cn(
                      'dark:bg-background-5 rounded-[20px] border bg-white transition-all duration-300 dark:border-white/10',
                      isOpen
                        ? 'border-brand-secondary-dark/20 shadow-[0_16px_40px_rgba(127,68,159,0.08)]'
                        : 'border-neutral-dark/6 hover:border-brand-secondary-dark/20',
                    )}>
                    <h3>
                      <button
                        type="button"
                        id={`${id}-btn`}
                        aria-expanded={isOpen}
                        aria-controls={`${id}-panel`}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left md:px-7 md:py-6">
                        <span className="dark:text-accent text-neutral-dark text-base font-bold md:text-lg">
                          {item.question}
                        </span>
                        <span
                          className={cn(
                            'flex size-8 shrink-0 items-center justify-center rounded-full transition-all duration-300',
                            isOpen
                              ? 'bg-brand-secondary-dark rotate-180 text-white'
                              : 'bg-brand-secondary-100 text-brand-secondary-dark',
                          )}
                          aria-hidden="true">
                          <svg viewBox="0 0 20 20" fill="none" className="size-3.5">
                            <path
                              d="M5 8l5 5 5-5"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </button>
                    </h3>

                    {/* smooth height animation via grid rows */}
                    <div
                      id={`${id}-panel`}
                      role="region"
                      aria-labelledby={`${id}-btn`}
                      className={cn(
                        'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                      )}>
                      <div className="overflow-hidden">
                        <p className="dark:text-accent/60 text-neutral-dark/60 px-6 pb-6 text-sm leading-relaxed md:px-7 md:text-[15px]">
                          {renderAnswer(item.answer)}
                        </p>
                      </div>
                    </div>
                  </div>
                </RevealAnimation>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustryL2Section8;
