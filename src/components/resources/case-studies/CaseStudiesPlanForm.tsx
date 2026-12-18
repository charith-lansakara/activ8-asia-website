'use client';

import { sendContact } from '@/lib/contact';
import { CASE_STUDY_SERVICE_OPTIONS, RESPONSE_TIME } from '@/utils/caseStudyConstants';
import { cn } from '@/utils/cn';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { Tick, TrendIcon } from './CaseStudyShared';

type Status = 'idle' | 'loading' | 'success' | 'error';

/* the hero form uses the shorter list from the content doc */
const SERVICES = CASE_STUDY_SERVICE_OPTIONS.filter((s) => !['Verification & Background Checks', 'Reporting & Analytics'].includes(s));

const inputClass =
  'w-full rounded-xl border border-brand-secondary-200 bg-brand-secondary-50 px-4 text-[15px] text-neutral-dark outline-none transition placeholder:text-neutral-dark/40 focus:border-brand-secondary-dark focus:bg-white focus:ring-4 focus:ring-brand-secondary-dark/10';

/* Hero card: "Get a free results plan" (work email + service) */
const CaseStudiesPlanForm = () => {
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICES[0]);
  const [website, setWebsite] = useState(''); // honeypot
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const startedAt = useRef(0); // bot timing check (the API rejects forms filled in under 3s)

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const clean = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) return setError('Please enter a valid work email.');

    setStatus('loading');
    const result = await sendContact(
      {
        name: clean.split('@')[0],
        email: clean,
        subject: 'Free results plan request (Case Studies)',
        message: `Requested a free results plan for: ${service}`,
        extra: {
          'Needs help with': service,
          Source: 'case-studies-hero',
          Page: typeof window !== 'undefined' ? window.location.href : '',
        },
      },
      { honeypot: website, startedAt: startedAt.current },
    );

    if (result.ok) return setStatus('success');
    setStatus('error');
    setError(result.message);
  };

  return (
    <div className="dark:bg-background-5 relative overflow-hidden rounded-[28px] bg-white p-6 shadow-[0_30px_80px_rgba(0,0,0,0.25)] md:p-8">
      <span className="from-brand-secondary-dark to-brand-cta absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r" aria-hidden="true" />

      {status === 'success' ? (
        <div className="py-8 text-center" role="status" aria-live="polite">
          <span className="bg-brand-secondary-100 text-brand-secondary-dark mx-auto mb-4 flex size-14 items-center justify-center rounded-full">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-7" aria-hidden="true">
              <path d="M4 12.5l5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h2 className="text-neutral-dark mb-2 text-xl font-bold">Thanks! Your plan is on its way.</h2>
          <p className="text-neutral-dark/65 text-sm">Our team will be in touch with the results we could deliver for you.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate aria-labelledby="plan-form-title">
          <div className="mb-5 flex items-start gap-3">
            <span className="bg-brand-cta-soft text-brand-cta flex size-11 shrink-0 items-center justify-center rounded-xl">
              <TrendIcon />
            </span>
            <div>
              <h2 id="plan-form-title" className="dark:text-accent text-neutral-dark text-xl font-bold">
                Get a free results plan
              </h2>
              <p className="dark:text-accent/60 text-neutral-dark/60 mt-1 text-sm leading-relaxed">
                Tell us what you want to improve. We&apos;ll show you the results our team could deliver for you.
              </p>
            </div>
          </div>

          {/* honeypot */}
          <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
            <label htmlFor="plan-website">Website</label>
            <input id="plan-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </div>

          <label htmlFor="plan-email" className="text-neutral-dark mb-1.5 block text-[13px] font-semibold">
            Work email <span className="text-brand-cta">*</span>
          </label>
          <input
            id="plan-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={cn(inputClass, 'mb-4 h-12')}
          />

          <label htmlFor="plan-service" className="text-neutral-dark mb-1.5 block text-[13px] font-semibold">
            What do you need help with?
          </label>
          <div className="relative mb-5">
            <select
              id="plan-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={cn(inputClass, 'h-12 cursor-pointer appearance-none pr-10')}>
              {SERVICES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <svg viewBox="0 0 16 16" fill="none" className="text-brand-secondary-dark pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2" aria-hidden="true">
              <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {error && (
            <p className="mb-3 text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="bg-brand-cta hover:bg-brand-cta-hover flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-white shadow-[0_14px_35px_rgba(252,71,71,0.30)] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-70">
            {status === 'loading' ? (
              <>
                <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                Sending…
              </>
            ) : (
              'Get My Free Results Plan'
            )}
          </button>

          <ul className="dark:text-accent/55 text-neutral-dark/55 mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs">
            <li className="inline-flex items-center gap-1.5">
              <Tick className="size-3.5" />
              Free, no obligation
            </li>
            {RESPONSE_TIME && (
              <li className="inline-flex items-center gap-1.5">
                <Tick className="size-3.5" />
                Reply within {RESPONSE_TIME}
              </li>
            )}
            <li className="inline-flex items-center gap-1.5">
              <Tick className="size-3.5" />
              Your details stay private
            </li>
          </ul>
        </form>
      )}
    </div>
  );
};

export default CaseStudiesPlanForm;
