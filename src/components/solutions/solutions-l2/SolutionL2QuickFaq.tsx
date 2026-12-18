'use client';

import { IL2QuickFaqItem } from '@/interface/solutions';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import { ReactNode, useId, useState } from 'react';

interface Props {
  items: IL2QuickFaqItem[];
}

/* Supports inline markdown links in answers: "Explore [Label](/path)." */
const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g;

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

/* Two-column version of the L2 FAQ accordion, used inside feature sections (first item open) */
const SolutionL2QuickFaq = ({ items }: Props) => {
  const uid = useId();
  const [open, setOpen] = useState<number[]>([0]);

  if (!items.length) return null;

  const toggle = (index: number) =>
    setOpen((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]));

  return (
    <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-2 md:gap-5">
      {items.map((item, index) => {
        const isOpen = open.includes(index);
        const id = `${uid}-${index}`;
        return (
          <div
            key={item.question}
            className={cn(
              'dark:bg-background-5 rounded-[20px] border bg-white transition-all duration-300 dark:border-white/10',
              isOpen
                ? 'border-brand-secondary-dark/20 shadow-[0_16px_40px_rgba(127,68,159,0.08)]'
                : 'border-brand-secondary-200 hover:border-brand-secondary-dark/20',
            )}>
            <h3>
              <button
                type="button"
                id={`${id}-btn`}
                aria-expanded={isOpen}
                aria-controls={`${id}-panel`}
                onClick={() => toggle(index)}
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
                    <path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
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
        );
      })}
    </div>
  );
};

export default SolutionL2QuickFaq;
