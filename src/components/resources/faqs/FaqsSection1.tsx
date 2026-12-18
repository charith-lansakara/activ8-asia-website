'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import { Fragment, useState } from 'react';
import { faqGroups, faqLinks } from '@/data/resources/faqs/faqsData';

/* alternate purple / CTA accents, matching the other sections */
const isCta = (index: number) => index % 2 === 1;

const ChevronIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const linkClass = 'text-brand-cta font-semibold underline-offset-4 hover:underline';

/** Turns "[label]" segments into links (or highlighted text when no URL is set yet). */
const renderAnswer = (answer: string) =>
  answer.split(/(\[[^\]]+\])/g).map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]$/);
    if (!match) return <Fragment key={i}>{part}</Fragment>;
    const label = match[1];
    const href = faqLinks[label];
    return href ? (
      <Link key={i} href={href} className={linkClass}>
        {label}
      </Link>
    ) : (
      <span key={i} className="text-brand-cta font-semibold">
        {label}
      </span>
    );
  });

const plainText = (answer: string) => answer.replace(/\[([^\]]+)\]/g, '$1');

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqGroups.flatMap((g) =>
    g.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: plainText(item.answer) },
    })),
  ),
};

const FaqsSection1 = () => {
  const [open, setOpen] = useState<Set<string>>(new Set());

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  let counter = 0;

  return (
    <section
      className="dark:bg-background-6 relative overflow-hidden bg-white py-16 md:py-20 lg:py-24"
      aria-labelledby="faqs-heading">
      {/* FAQ rich-result data, built from the same content shown on the page */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      {/* soft glows */}
      <span
        className="bg-brand-secondary/20 pointer-events-none absolute top-0 -left-24 size-80 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-24 bottom-0 size-80 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        <h2 id="faqs-heading" className="sr-only">
          Frequently asked questions
        </h2>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* ---------- topic navigation ---------- */}
          <aside className="lg:col-span-4">
            <nav aria-label="FAQ topics" className="lg:sticky lg:top-28">
              <RevealAnimation delay={0.1}>
                <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0">
                  {faqGroups.map((group, index) => (
                    <li key={group.id} className="shrink-0">
                      <a
                        href={`#${group.id}`}
                        className={cn(
                          'focus-visible:ring-brand-secondary flex items-center justify-between gap-4 rounded-full border px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:outline-none lg:rounded-2xl lg:border-0 lg:px-5 lg:py-3.5 lg:text-base lg:whitespace-normal',
                          'dark:text-accent text-neutral-dark/80 dark:bg-background-5 border-brand-secondary-200 bg-white lg:bg-transparent dark:border-white/10 lg:dark:bg-transparent',
                          isCta(index)
                            ? 'hover:bg-brand-cta/10 hover:text-brand-cta'
                            : 'hover:bg-brand-secondary-100 hover:text-brand-secondary-dark dark:hover:bg-white/10',
                        )}>
                        <span>{group.title}</span>
                        <span className="dark:text-accent/50 text-neutral-dark/40 hidden text-sm font-medium lg:inline">
                          {group.items.length}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </RevealAnimation>
            </nav>
          </aside>

          {/* ---------- question groups ---------- */}
          <div className="space-y-12 lg:col-span-8">
            {faqGroups.map((group, groupIndex) => (
              <div key={group.id} id={group.id} className="scroll-mt-32">
                <RevealAnimation delay={0.1}>
                  <div className="mb-5">
                    <h3
                      className={cn(
                        'text-2xl leading-tight font-extrabold tracking-[-0.02em] md:text-[28px]',
                        'dark:text-accent text-neutral-dark',
                      )}>
                      {group.title}
                    </h3>
                    <span
                      className={cn(
                        'mt-3 block h-1 w-14 rounded-full bg-gradient-to-r',
                        isCta(groupIndex)
                          ? 'from-brand-cta to-brand-secondary'
                          : 'from-brand-secondary-dark to-brand-cta',
                      )}
                      aria-hidden="true"
                    />
                  </div>
                </RevealAnimation>

                <ul className="space-y-3">
                  {group.items.map((item) => {
                    const id = `faq-${++counter}`;
                    const isOpen = open.has(id);
                    return (
                      <li key={id}>
                        <article
                          className={cn(
                            'dark:bg-background-5 relative overflow-hidden rounded-[20px] border bg-white transition-all duration-300 dark:border-white/10',
                            isOpen
                              ? 'border-brand-secondary/50 shadow-[0_20px_50px_rgba(127,68,159,0.12)]'
                              : 'border-brand-secondary-200 hover:border-brand-secondary/40',
                          )}>
                          {/* accent bar, visible when open */}
                          <span
                            className={cn(
                              'absolute inset-y-0 left-0 w-1 transition-opacity duration-300',
                              isCta(groupIndex) ? 'bg-brand-cta' : 'bg-brand-secondary-dark',
                              isOpen ? 'opacity-100' : 'opacity-0',
                            )}
                            aria-hidden="true"
                          />

                          <h4>
                            <button
                              type="button"
                              id={`${id}-button`}
                              aria-expanded={isOpen}
                              aria-controls={`${id}-panel`}
                              onClick={() => toggle(id)}
                              className="focus-visible:ring-brand-secondary flex w-full items-center justify-between gap-4 rounded-[20px] px-6 py-5 text-left focus-visible:ring-2 focus-visible:outline-none md:px-7">
                              <span className="dark:text-accent text-neutral-dark text-base leading-snug font-bold md:text-lg">
                                {item.question}
                              </span>
                              <span
                                className={cn(
                                  'flex size-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300',
                                  isOpen
                                    ? 'from-brand-secondary-dark to-brand-cta bg-gradient-to-br text-white'
                                    : 'bg-brand-secondary-100 text-brand-secondary-dark dark:text-accent dark:bg-white/10',
                                )}>
                                <ChevronIcon
                                  className={cn(
                                    'size-5 transition-transform duration-300 motion-reduce:transition-none',
                                    isOpen && 'rotate-180',
                                  )}
                                />
                              </span>
                            </button>
                          </h4>

                          <div
                            id={`${id}-panel`}
                            role="region"
                            aria-labelledby={`${id}-button`}
                            className={cn(
                              'grid transition-[grid-template-rows,visibility] duration-300 motion-reduce:transition-none',
                              isOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]',
                            )}>
                            <div className="overflow-hidden">
                              <p className="dark:text-accent/70 text-neutral-dark/70 px-6 pb-6 leading-relaxed md:px-7 md:text-[17px]">
                                {renderAnswer(item.answer)}
                              </p>
                            </div>
                          </div>
                        </article>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqsSection1;
