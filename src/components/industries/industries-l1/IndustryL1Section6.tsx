'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { Eyebrow, headingClass, HeadingText } from '@/components/industries/IndustryShared';
import { IIndustryL1Faq } from '@/interface/industries';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import { ReactNode, useState } from 'react';

interface Props {
  faq: IIndustryL1Faq;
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

/* Section 6: FAQs (heading on the left, accordion on the right) */
const IndustryL1Section6 = ({ faq }: Props) => {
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
    <section className="dark:bg-background-6 bg-white py-16 md:py-20 lg:py-24" aria-labelledby="industry-faq-heading">
      {/* FAQ rich results for SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="main-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* ---------- heading ---------- */}
          <div className="text-center lg:col-span-5 lg:text-left">
            {faq.badge && (
              <RevealAnimation delay={0.05}>
                <div>
                  <Eyebrow>{faq.badge}</Eyebrow>
                </div>
              </RevealAnimation>
            )}
            <RevealAnimation delay={0.1}>
              <h2 id="industry-faq-heading" className={cn('dark:text-accent text-neutral-dark mb-5', headingClass)}>
                <HeadingText text={faq.heading} highlight={faq.highlight} />
              </h2>
            </RevealAnimation>
            {(faq.description || faq.link) && (
              <RevealAnimation delay={0.15}>
                <p className="dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed">
                  {faq.description}{' '}
                  {faq.link && (
                    <Link
                      href={faq.link.href}
                      className="text-brand-secondary-dark hover:text-brand-cta font-semibold transition-colors duration-300">
                      {faq.link.label}
                    </Link>
                  )}
                </p>
              </RevealAnimation>
            )}
          </div>

          {/* ---------- accordion ---------- */}
          <div className="lg:col-span-7">
            <div className="border-brand-secondary-200 border-t dark:border-white/10">
              {faq.items.map((item, index) => {
                const isOpen = openIndex === index;
                const id = `industry-faq-${index}`;
                return (
                  <RevealAnimation key={item.question} delay={0.2 + Math.min(index, 6) * 0.05}>
                    <div className="border-brand-secondary-200 border-b dark:border-white/10">
                      <h3>
                        <button
                          type="button"
                          id={`${id}-btn`}
                          aria-expanded={isOpen}
                          aria-controls={`${id}-panel`}
                          onClick={() => setOpenIndex(isOpen ? null : index)}
                          className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left">
                          <span
                            className={cn(
                              'text-base font-bold transition-colors duration-300 md:text-lg',
                              isOpen ? 'text-brand-secondary-dark' : 'dark:text-accent text-neutral-dark',
                            )}>
                            {item.question}
                          </span>
                          <span
                            className={cn(
                              'flex size-8 shrink-0 items-center justify-center rounded-full transition-all duration-300',
                              isOpen
                                ? 'bg-brand-secondary-dark rotate-45 text-white'
                                : 'bg-brand-secondary-100 text-brand-secondary-dark',
                            )}
                            aria-hidden="true">
                            <svg viewBox="0 0 20 20" fill="none" className="size-3.5">
                              <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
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
                          <p className="dark:text-accent/60 text-neutral-dark/60 pr-10 pb-6 text-sm leading-relaxed md:text-[15px]">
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
      </div>
    </section>
  );
};

export default IndustryL1Section6;
