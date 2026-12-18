'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { cn } from '@/utils/cn';
import { useState } from 'react';

interface Faq {
  question: string;
  answer: string;
  pending?: boolean; // ⚠ true = awaiting client copy, excluded from FAQ schema
}

const faqs: Faq[] = [
  {
    question: 'Is Activ8 Asia a good place to work?',
    answer:
      'Activ8 Asia is Great Place to Work Certified in Sri Lanka for April 2026 to April 2027, based on employee feedback about their workplace experience.',
  },
  {
    question: 'What BPO jobs are available at Activ8 Asia in Sri Lanka?',
    answer:
      'Activ8 Asia offers career opportunities across customer support, back-office operations, digital marketing, IT, HR and quality assurance, depending on current vacancies.',
  },
  {
    question: 'Does Activ8 Asia provide training for new employees?',
    answer:
      'Yes. Activ8 Asia supports new employees through an onboarding process designed to help them understand the company, their roles, responsibilities, internal processes, and the tools they will use. Employees also receive guidance and support from their respective teams to help them settle into their roles and develop their skills.',
    pending: true,
  },
  {
    question: 'How can I apply for a job at Activ8 Asia?',
    answer:
      'You can apply for available positions through the Activ8 Asia careers or recruitment process. Check current vacancies for open roles and application instructions.',
  },
  {
    question: 'What qualifications do I need to work at Activ8 Asia?',
    answer:
      'Requirements vary by position. Some roles may require relevant qualifications or experience, while others may focus on communication skills, technical ability and willingness to learn.',
  },
  {
    question: 'What career growth opportunities are available at Activ8 Asia?',
    answer:
      'Activ8 Asia supports professional development through on-the-job coaching, learning programmes and certification opportunities, with opportunities to progress into roles such as team leads, trainers and managers.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs
    .filter((f) => !f.pending)
    .map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
};

const LifeAtActiv8AsiaSection7 = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="dark:bg-background-6 bg-neutral-light py-14 md:py-20 lg:py-24"
      aria-labelledby="life-faq-heading">
      {/* FAQ rich results for SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="main-container">
        <div className="mx-auto max-w-[780px]">
          {/* heading */}
          <div className="mb-8 text-center md:mb-10">
            <RevealAnimation delay={0.1}>
              <h2
                id="life-faq-heading"
                className="dark:text-accent text-neutral-dark text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[48px]">
                Frequently Asked Questions
              </h2>
            </RevealAnimation>
          </div>

          {/* accordion */}
          <div className="space-y-3">
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;
              const id = `life-faq-${index}`;
              return (
                <RevealAnimation key={item.question} delay={0.2 + index * 0.06}>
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
                          {item.answer}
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

LifeAtActiv8AsiaSection7.displayName = 'LifeAtActiv8AsiaSection7';
export default LifeAtActiv8AsiaSection7;
