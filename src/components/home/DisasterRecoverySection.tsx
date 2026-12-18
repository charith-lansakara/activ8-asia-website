'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { sendContact } from '@/lib/contact';
import { cn } from '@/utils/cn';
import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';

/* Content: Activ8-Disaster-Recovery-Web-Content.docx (Homepage, section id "disaster-recovery") */

type Status = 'idle' | 'loading' | 'success' | 'error';

const benefits = [
  'A dedicated backup site, ready if our main operations are disrupted',
  'Your customers keep getting answers, even on the worst days',
  'Peace of mind no other Sri Lankan CX partner can offer',
];

const inputClass =
  'w-full rounded-xl border border-brand-secondary-200 bg-white px-4 text-[15px] text-neutral-dark outline-none transition placeholder:text-neutral-dark/40 focus:border-brand-secondary-dark focus:ring-4 focus:ring-brand-secondary-dark/10';
const errorBorder = 'border-red-400 focus:border-red-500 focus:ring-red-500/10';

const CheckIcon = ({ className = 'size-3.5' }: { className?: string }) => (
  <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ---------------- lead form (same backend as "Book Your Free BPO Consultation") ---------------- */
const ContinuityForm = () => {
  const [form, setForm] = useState({ name: '', email: '', website: '' }); // website = honeypot
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const startedAt = useRef(0); // bot timing check (the API rejects forms filled in under 3s)

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const update = (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = 'Please enter a valid work email.';
    setFieldErrors(errors);
    if (Object.keys(errors).length) return setError('Please check the highlighted fields.');

    setStatus('loading');
    const result = await sendContact(
      {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        subject: 'Free business continuity consultation request',
        message: 'Requested a free business continuity consultation (Disaster Recovery Center section).',
        extra: {
          Interest: 'Business continuity / Disaster Recovery Center',
          Source: 'Homepage disaster recovery form',
          Page: typeof window !== 'undefined' ? window.location.href : '',
        },
      },
      { honeypot: form.website, startedAt: startedAt.current },
    );

    if (result.ok) {
      setStatus('success');
      return;
    }
    setStatus('error');
    setError(result.message);
    setFieldErrors(result.errors || {});
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)] md:p-8">
      {status === 'success' ? (
        <div className="py-10 text-center" role="status" aria-live="polite">
          <span className="bg-brand-secondary-100 text-brand-secondary-dark mx-auto mb-5 flex size-14 items-center justify-center rounded-full">
            <CheckIcon className="size-7" />
          </span>
          <h3 className="text-neutral-dark mb-2 text-xl font-bold">Thanks, {form.name.trim().split(' ')[0]}!</h3>
          <p className="text-neutral-dark/70 text-base">
            Your request is in. Our team will be in touch to book your free business continuity consultation.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate aria-labelledby="dr-form-title">
          <h3 id="dr-form-title" className="text-neutral-dark mb-2 text-xl leading-snug font-bold md:text-2xl">
            Is Your Customer Service Protected?
          </h3>
          <p className="text-neutral-dark/70 mb-6 text-base leading-relaxed">
            Get a free business continuity consultation and see how Activ8 keeps your support running, no matter what.
          </p>

          {/* honeypot: hidden from people and screen readers, bots fill it */}
          <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
            <label htmlFor="dr-website">Website</label>
            <input id="dr-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={update('website')} />
          </div>

          <label htmlFor="dr-name" className="text-neutral-dark mb-1.5 block text-sm font-semibold">
            Full name <span className="text-brand-cta">*</span>
          </label>
          <input
            id="dr-name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={update('name')}
            placeholder="Your name"
            aria-invalid={!!fieldErrors.name}
            aria-describedby={fieldErrors.name ? 'dr-name-error' : undefined}
            className={cn(inputClass, 'h-12', fieldErrors.name && errorBorder)}
          />
          {fieldErrors.name && (
            <p id="dr-name-error" className="mt-1.5 text-xs text-red-600">
              {fieldErrors.name}
            </p>
          )}

          <label htmlFor="dr-email" className="text-neutral-dark mt-4 mb-1.5 block text-sm font-semibold">
            Work email <span className="text-brand-cta">*</span>
          </label>
          <input
            id="dr-email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={update('email')}
            placeholder="you@company.com"
            aria-invalid={!!fieldErrors.email}
            aria-describedby={fieldErrors.email ? 'dr-email-error' : undefined}
            className={cn(inputClass, 'h-12', fieldErrors.email && errorBorder)}
          />
          {fieldErrors.email && (
            <p id="dr-email-error" className="mt-1.5 text-xs text-red-600">
              {fieldErrors.email}
            </p>
          )}

          {error && !Object.keys(fieldErrors).length && (
            <p className="mt-4 text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="group from-brand-secondary to-brand-cta mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r px-6 py-4 font-semibold text-white shadow-[0_14px_35px_rgba(252,71,71,0.30)] transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70">
            {status === 'loading' ? (
              <>
                <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                Sending…
              </>
            ) : (
              <>
                Get My Free Consultation
                <svg viewBox="0 0 16 16" fill="none" className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </>
            )}
          </button>

          <ul className="text-neutral-dark/60 mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            <li className="inline-flex items-center gap-1.5">
              <CheckIcon />
              No obligation
            </li>
            <li className="inline-flex items-center gap-1.5">
              <CheckIcon />
              Free of charge
            </li>
          </ul>
        </form>
      )}
    </div>
  );
};

/* ---------------- section ---------------- */
const DisasterRecoverySection = () => {
  return (
    <section
      id="disaster-recovery"
      className="relative scroll-mt-28 bg-white py-[80px] xl:py-[112px]"
      aria-labelledby="disaster-recovery-heading">
      <div className="main-container">
        <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden rounded-[32px] bg-gradient-to-br p-6 sm:p-8 md:p-12 lg:p-14">
          {/* soft glows */}
          <span className="bg-brand-secondary/30 pointer-events-none absolute -bottom-24 -left-24 size-96 rounded-full blur-3xl" aria-hidden="true" />
          <span className="bg-brand-cta/25 pointer-events-none absolute -top-24 -right-24 size-96 rounded-full blur-3xl" aria-hidden="true" />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* ---------- left: message ---------- */}
            <div className="text-center lg:col-span-7 lg:text-left">
              <RevealAnimation delay={0.1}>
                <span className="border-brand-cta/40 bg-brand-cta/10 text-brand-cta mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold tracking-[0.12em] uppercase">
                  <span className="bg-brand-cta size-1.5 rounded-full" aria-hidden="true" />
                  Unmatched in Sri Lanka&apos;s CX Industry
                </span>
              </RevealAnimation>

              <RevealAnimation delay={0.15}>
                <h2
                  id="disaster-recovery-heading"
                  className="mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] text-white md:text-[44px] xl:text-[52px]">
                  What Happens to Your Customers{' '}
                  <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                    When Disaster Strikes?
                  </span>
                </h2>
              </RevealAnimation>

              <RevealAnimation delay={0.2}>
                <p className="mx-auto mb-8 max-w-[620px] text-base leading-relaxed text-white/75 md:text-lg lg:mx-0">
                  With Activ8, they&apos;re still taken care of. We are the{' '}
                  <strong className="font-semibold text-white">
                    only CX company based in Sri Lanka with a Disaster Recovery Center
                  </strong>
                  , so your customer service has a backup plan built in from day one.
                </p>
              </RevealAnimation>

              <RevealAnimation delay={0.25}>
                <ul className="mx-auto mb-8 max-w-[620px] space-y-3 text-left lg:mx-0">
                  {benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-base leading-relaxed text-white/90">
                      <span className="from-brand-secondary to-brand-cta mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md bg-gradient-to-br text-white">
                        <CheckIcon />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </RevealAnimation>

              <RevealAnimation delay={0.3}>
                <div className="inline-flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 py-3 pr-6 pl-3 text-left backdrop-blur">
                  <span className="from-brand-secondary to-brand-cta flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-6" aria-hidden="true">
                      <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.4-7.5 9.5-4.3-1.1-7.5-4.9-7.5-9.5V6L12 3z" strokeLinejoin="round" />
                      <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span>
                    <span className="block text-sm text-white/60">Disaster Recovery Center</span>
                    <span className="block text-base font-bold text-white">Kurunegala, Sri Lanka</span>
                  </span>
                </div>
              </RevealAnimation>
            </div>

            {/* ---------- right: lead form ---------- */}
            <div className="mx-auto w-full max-w-[520px] lg:col-span-5">
              <RevealAnimation delay={0.25} direction="left">
                <div>
                  <ContinuityForm />
                </div>
              </RevealAnimation>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

DisasterRecoverySection.displayName = 'DisasterRecoverySection';
export default DisasterRecoverySection;
