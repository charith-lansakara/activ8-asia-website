'use client';

import { cn } from '@/utils/cn';
import { useState } from 'react';

const btnClass =
  'flex size-10 cursor-pointer items-center justify-center rounded-xl border border-white/20 text-white/85 transition-all duration-300 hover:bg-white/10 hover:text-white';

/* LinkedIn, email and copy-link share buttons (on the dark hero) */
const CaseStudyShare = ({ title }: { title: string }) => {
  const [copied, setCopied] = useState(false);

  const url = () => (typeof window !== 'undefined' ? window.location.href : '');

  const shareLinkedIn = () =>
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url())}`, '_blank', 'noopener,noreferrer');

  const shareEmail = () => {
    window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url())}`;
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
      <span className="mr-1 text-sm text-white/60">Share this case study:</span>
      <button type="button" onClick={shareLinkedIn} className={btnClass} aria-label="Share on LinkedIn">
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3v-11zm6.5 0h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11z" />
        </svg>
      </button>
      <button type="button" onClick={shareEmail} className={btnClass} aria-label="Share by email">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M3.5 6.5l8.5 6 8.5-6" />
        </svg>
      </button>
      <button
        type="button"
        onClick={copyLink}
        className={cn(btnClass, copied && 'border-brand-cta bg-brand-cta text-white')}
        aria-label={copied ? 'Link copied' : 'Copy link'}>
        {copied ? (
          <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
            <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4" aria-hidden="true">
            <path d="M10 14a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11.5 5.43" strokeLinecap="round" />
            <path d="M14 10a5 5 0 0 0-7.07 0L4.1 12.83a5 5 0 0 0 7.07 7.07l1.33-1.33" strokeLinecap="round" />
          </svg>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Link copied' : ''}
      </span>
    </div>
  );
};

export default CaseStudyShare;
