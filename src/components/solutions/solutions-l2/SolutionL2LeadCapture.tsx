'use client';

import { IL2LeadCapture } from '@/interface/solutions';
import { sendContact } from '@/lib/contact';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import { FormEvent, useEffect, useId, useRef, useState } from 'react';

// Static export: posts to the Activ8 API (api.activ8.asia/api/contact, see src/lib/contact.ts)

type Status = 'idle' | 'loading' | 'success' | 'error';

interface Props {
  form: IL2LeadCapture;
  /** shown in the lead email so the team knows which section converted */
  source: string;
  /** show the "Prefer to talk?" booking link under the form */
  showBooking?: boolean;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ArrowIcon = () => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
    aria-hidden="true">
    <path
      d="M3 8h10M9 4l4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* "Prefer to talk? Book a free call" pill */
export const BookingLink = ({ cta }: { cta: NonNullable<IL2LeadCapture['bookingCta']> }) => (
  <Link
    href={cta.href}
    className="group dark:bg-background-5 border-brand-secondary-200 hover:border-brand-cta/40 inline-flex max-w-full items-center gap-3 rounded-full border bg-white py-2 pr-5 pl-2 text-sm transition-all duration-300 hover:shadow-[0_14px_35px_rgba(252,71,71,0.12)] dark:border-white/10">
    <span className="bg-brand-cta/10 text-brand-cta flex size-8 shrink-0 items-center justify-center rounded-full">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
        aria-hidden="true">
        <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
        <path d="M3.5 10h17M8 3v4M16 3v4" />
      </svg>
    </span>
    <span className="leading-snug">
      {cta.prefix && (
        <>
          <span className="dark:text-accent/70 text-neutral-dark/70">{cta.prefix}</span>{' '}
        </>
      )}
      <span className="text-brand-cta font-semibold">{cta.label}</span>
    </span>
  </Link>
);

const SolutionL2LeadCapture = ({ form, source, showBooking = false }: Props) => {
  const uid = useId();
  const inputId = `${uid}-email`;
  const errorId = `${uid}-error`;

  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState(''); // honeypot: real people never fill this
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const startedAt = useRef(0); // bot timing check (the API rejects forms filled in under 3s)

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'loading') return;

    const value = email.trim().toLowerCase();
    if (!EMAIL_RE.test(value)) {
      setStatus('error');
      setError('Please enter a valid work email.');
      return;
    }

    setError('');
    setStatus('loading');
    const result = await sendContact(
      {
        name: value.split('@')[0], // email-only form: the API needs a name
        email: value,
        subject: form.subject ?? form.submitLabel,
        message: '',
        extra: {
          Source: source,
          Page: typeof window !== 'undefined' ? window.location.href : '',
        },
      },
      { honeypot: website, startedAt: startedAt.current },
    );

    if (result.ok) {
      setStatus('success');
      return;
    }
    setStatus('error');
    setError(result.errors?.email || result.message);
  };

  return (
    <div>
      {status === 'success' ? (
        <div
          className="bg-brand-secondary-50 border-brand-secondary-200 flex items-center gap-4 rounded-2xl border p-4 dark:border-white/10 dark:bg-white/5"
          role="status"
          aria-live="polite">
          <span className="bg-brand-secondary-100 text-brand-secondary-dark flex size-11 shrink-0 items-center justify-center rounded-full">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="size-5"
              aria-hidden="true">
              <path d="M4 12.5l5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <p className="dark:text-accent text-neutral-dark text-[15px] font-medium">
            {form.successMessage ?? 'Thanks! A specialist will reply within 1 business day.'}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="relative">
          {/* honeypot: hidden from people and screen readers, bots fill it */}
          <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor={`${uid}-website`}>Website</label>
            <input
              id={`${uid}-website`}
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div
            className={cn(
              'border-brand-secondary-200 bg-brand-secondary-50 focus-within:border-brand-secondary-dark focus-within:ring-brand-secondary-dark/10 flex flex-col gap-2 rounded-3xl border p-1.5 transition focus-within:bg-white focus-within:ring-4 sm:flex-row sm:items-center sm:rounded-full dark:border-white/10 dark:bg-white/5',
              status === 'error' && 'border-red-400 focus-within:border-red-500 focus-within:ring-red-500/10',
            )}>
            <label htmlFor={inputId} className="sr-only">
              Work email
            </label>
            <input
              id={inputId}
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === 'error') {
                  setStatus('idle');
                  setError('');
                }
              }}
              placeholder={form.placeholder}
              aria-invalid={status === 'error'}
              aria-describedby={error ? errorId : undefined}
              className="dark:text-accent text-neutral-dark placeholder:text-neutral-dark/45 h-12 min-w-0 flex-1 bg-transparent px-4 text-[15px] outline-none dark:placeholder:text-white/40"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="group bg-brand-cta hover:bg-brand-cta-hover flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-6 font-semibold whitespace-nowrap text-white shadow-[0_14px_35px_rgba(252,71,71,0.30)] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-70">
              {status === 'loading' ? (
                <>
                  <span
                    className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                    aria-hidden="true"
                  />
                  Sending…
                </>
              ) : (
                <>
                  {form.submitLabel}
                  <ArrowIcon />
                </>
              )}
            </button>
          </div>

          {error && (
            <p id={errorId} className="mt-1.5 px-4 text-xs text-red-600" role="alert">
              {error}
            </p>
          )}
        </form>
      )}

      {/* trust line */}
      {form.promises && form.promises.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {form.promises.map((promise) => (
            <li
              key={promise}
              className="dark:text-accent/60 text-neutral-dark/60 text-tagline-2 flex items-center gap-1.5">
              <svg viewBox="0 0 16 16" fill="none" className="text-brand-cta size-3.5 shrink-0" aria-hidden="true">
                <path
                  d="M3.5 8.5l3 3 6-7"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {promise}
            </li>
          ))}
        </ul>
      )}

      {showBooking && form.bookingCta && (
        <div className="mt-6">
          <BookingLink cta={form.bookingCta} />
        </div>
      )}
    </div>
  );
};

export default SolutionL2LeadCapture;
