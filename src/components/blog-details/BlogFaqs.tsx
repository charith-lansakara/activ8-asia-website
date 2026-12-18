'use client';

import { useState } from 'react';
import RevealAnimation from '../animation/RevealAnimation';

export interface BlogFaqItem {
  question: string;
  answer: string;
}

const BlogFaqs = ({ faqs }: { faqs?: BlogFaqItem[] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Conditional render: nothing is shown at all if this post has no FAQs
  if (!faqs || faqs.length === 0) return null;

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="details-body mx-auto pt-14 pb-14 sm:pt-16 md:pb-16 lg:pb-[88px]">
      <RevealAnimation delay={0.1}>
        <h3 className="mb-6 md:mb-8">Frequently Asked Questions</h3>
      </RevealAnimation>

      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <RevealAnimation key={index} delay={0.1 + index * 0.05}>
              <div
                className="overflow-hidden rounded-2xl border transition-colors duration-300 dark:!border-white/10 dark:!bg-white/5"
                style={{
                  backgroundColor: isOpen ? 'var(--color-background-1)' : 'var(--color-background-1)',
                  borderColor: isOpen ? 'var(--color-secondary-pastel-border)' : 'var(--color-stroke-1)',
                }}>
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left sm:px-8 sm:py-6">
                  <span
                    className="text-tagline-1 sm:text-heading-6 dark:!text-accent font-medium transition-colors duration-300"
                    style={{ color: isOpen ? 'var(--color-secondary)' : 'var(--color-secondary)' }}>
                    {faq.question}
                  </span>
                  <span
                    className="flex size-9 shrink-0 items-center justify-center rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: isOpen ? 'var(--color-highlight-secondary)' : 'var(--color-secondary-pastel)',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M3 5.25L7 9.25L11 5.25"
                        stroke={isOpen ? '#FFFFFF' : 'var(--color-highlight-secondary)'}
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}>
                  <div className="min-h-0">
                    <p
                      className="text-tagline-2 dark:!text-accent px-6 pr-10 pb-6 font-normal sm:px-8 sm:pb-8"
                      style={{ color: 'var(--color-secondary)', opacity: 0.65 }}>
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </RevealAnimation>
          );
        })}
      </div>
    </section>
  );
};

export default BlogFaqs;
