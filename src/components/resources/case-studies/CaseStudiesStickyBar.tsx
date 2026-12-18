'use client';

import { CASE_STUDY_CONTACT_HREF } from '@/utils/caseStudyConstants';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import { ReactNode, useEffect, useState } from 'react';

/* Slim bottom bar: appears after the hero, hides when the contact form is on screen */
const CaseStudiesStickyBar = ({ text }: { text: ReactNode }) => {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const form = document.getElementById(CASE_STUDY_CONTACT_HREF.slice(1));
    const observer = form
      ? new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting), { threshold: 0.1 })
      : null;
    if (form && observer) observer.observe(form);

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
    };
  }, []);

  const show = pastHero && !formVisible;

  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-white/95 shadow-3 backdrop-blur transition-transform duration-500 dark:bg-background-5',
        show ? 'translate-y-0' : 'translate-y-full',
      )}
      aria-hidden={!show}>
      <div className="main-container flex items-center justify-between gap-4 py-3">
        <p className="dark:text-accent/75 text-neutral-dark/75 hidden text-sm md:block">{text}</p>
        <Link
          href={CASE_STUDY_CONTACT_HREF}
          tabIndex={show ? 0 : -1}
          className="bg-brand-cta hover:bg-brand-cta-hover w-full rounded-full px-6 py-2.5 text-center text-sm font-semibold text-white transition-colors duration-300 sm:w-auto">
          Book a Discovery Call
        </Link>
      </div>
    </div>
  );
};

export default CaseStudiesStickyBar;
