'use client';

import { IL3QuoteForm } from '@/interface/solutions';
import { sendContact } from '@/lib/contact';
import { cn } from '@/utils/cn';
import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import RevealAnimation from '../../animation/RevealAnimation';

interface Props {
  quoteForm: IL3QuoteForm;
  solutionName: string;
}

const DEFAULT_SEAT_OPTIONS = [
  '1 - 10 seats',
  '11 - 25 seats',
  '26 - 50 seats',
  '51 - 100 seats',
  '100+ seats',
  'Not sure yet',
];

// Static export: posts to the Activ8 API (api.activ8.asia/api/contact, see src/lib/contact.ts)

type Status = 'idle' | 'loading' | 'success' | 'error';

const inputClass =
  'w-full rounded-xl border border-neutral-dark/8 bg-brand-secondary-50 px-4 text-[15px] text-neutral-dark outline-none transition placeholder:text-neutral-dark/40 focus:border-brand-secondary-dark focus:bg-white focus:ring-4 focus:ring-brand-secondary-dark/10';
const labelClass = 'mb-2 block text-[13px] font-semibold text-neutral-dark';
const errorBorder = 'border-red-400 focus:border-red-500 focus:ring-red-500/10';

const FieldError = ({ id, message }: { id: string; message?: string }) =>
  message ? (
    <p id={id} className="mt-1.5 text-xs text-red-600">
      {message}
    </p>
  ) : null;

const Required = () => (
  <span className="text-brand-secondary-dark" aria-hidden="true">
    {' '}
    *
  </span>
);

const SolutionL3Section10 = ({ quoteForm, solutionName }: Props) => {
  const seatOptions = quoteForm.seatOptions?.length ? quoteForm.seatOptions : DEFAULT_SEAT_OPTIONS;

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    seats: '',
    message: '',
    website: '', // honeypot: real people never fill this
  });
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const startedAt = useRef(0); // bot timing check (the API rejects forms filled in under 3s)

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const update =
    (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      setFieldErrors((prev) => {
        if (!prev[key]) return prev;
        const next = { ...prev };
        delete next[key];
        return next;
      });
    };

  const describedBy = (key: string) => (fieldErrors[key] ? `q-${key}-error` : undefined);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'loading') return;
    setError('');

    // same rules as the API, so most mistakes are caught before sending
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = 'Please enter a valid work email.';
    if (form.phone.trim() && !/^[\d\s+()-]{6,30}$/.test(form.phone.trim()))
      errors.phone = 'Please enter a valid phone number.';
    if (!form.company.trim()) errors.company = 'Please enter your company name.';
    setFieldErrors(errors);
    if (Object.keys(errors).length) return setError('Please check the highlighted fields.');

    setStatus('loading');
    const result = await sendContact(
      {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        subject: `Quote request: ${solutionName}`,
        message: form.message.trim(),
        extra: {
          Company: form.company.trim(),
          Solution: solutionName,
          [quoteForm.seatsLabel ?? 'Seats needed']: form.seats || 'Not specified',
          Source: 'Solution quote form',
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
    <section
      id="lead-form"
      className="dark:bg-background-6 bg-neutral-light scroll-mt-28 py-14 md:py-20 lg:py-24"
      aria-labelledby="quote-heading">
      <div className="main-container">
        <div className="bg-brand-secondary-100 dark:bg-brand-primary-900 relative overflow-hidden rounded-[32px] p-6 sm:p-8 md:p-12 lg:p-14">
          <span
            className="bg-brand-secondary/20 pointer-events-none absolute -right-24 -bottom-24 size-96 rounded-full blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-12 xl:gap-16">
            {/* ---------- LEFT: copy ---------- */}
            <div className="flex-1 text-center lg:text-left">
              <RevealAnimation delay={0.1}>
                <span className="bg-brand-cta text-neutral-dark mb-5 inline-block rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase">
                  {quoteForm.badge}
                </span>
              </RevealAnimation>
              <RevealAnimation delay={0.2}>
                <h2
                  id="quote-heading"
                  className="dark:text-accent text-neutral-dark mb-5 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[48px]">
                  {quoteForm.heading}
                </h2>
              </RevealAnimation>
              <RevealAnimation delay={0.3}>
                <p className="dark:text-accent/60 text-neutral-dark/60 mx-auto mb-7 max-w-[500px] text-base leading-relaxed md:text-lg lg:mx-0">
                  {quoteForm.description}
                </p>
              </RevealAnimation>
              <ul className="mx-auto w-fit space-y-3 text-left lg:mx-0">
                {quoteForm.promises.map((p, i) => (
                  <RevealAnimation key={p} delay={0.35 + i * 0.06}>
                    <li className="dark:text-accent text-neutral-dark flex items-center gap-3 text-[15px] font-medium">
                      <span
                        className="bg-brand-cta text-neutral-dark flex size-5 shrink-0 items-center justify-center rounded-full"
                        aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" className="size-3">
                          <path
                            d="M3.5 8.5l3 3 6-7"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      {p}
                    </li>
                  </RevealAnimation>
                ))}
              </ul>
            </div>

            {/* ---------- RIGHT: form ---------- */}
            <div className="w-full lg:w-[500px] lg:shrink-0">
              <RevealAnimation delay={0.3} direction="right" offset={60}>
                <div className="relative overflow-hidden rounded-[24px] bg-white p-6 shadow-[0_30px_80px_rgba(127,68,159,0.18)] md:p-8">
                  {status === 'success' ? (
                    <div className="py-12 text-center" role="status" aria-live="polite">
                      <span className="bg-brand-secondary-100 text-brand-secondary-dark mx-auto mb-5 flex size-14 items-center justify-center rounded-full">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="size-7"
                          aria-hidden="true">
                          <path d="M4 12.5l5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <h3 className="text-neutral-dark mb-2 text-xl font-bold">Thanks, {form.name.split(' ')[0]}!</h3>
                      <p className="text-neutral-dark/60">{quoteForm.successMessage}</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate aria-labelledby="quote-form-title">
                      <h3 id="quote-form-title" className="text-neutral-dark mb-1 text-xl font-bold">
                        {quoteForm.formTitle}
                      </h3>
                      <p className="text-neutral-dark/55 mb-6 text-sm">
                        Fields marked <span className="text-brand-secondary-dark">*</span> are enough to get started.
                      </p>

                      {/* honeypot: hidden from people and screen readers, bots fill it */}
                      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                        <label htmlFor="q-website">Website</label>
                        <input
                          id="q-website"
                          name="website"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={form.website}
                          onChange={update('website')}
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          <label htmlFor="q-name" className={labelClass}>
                            Full name
                            <Required />
                          </label>
                          <input
                            id="q-name"
                            type="text"
                            autoComplete="name"
                            required
                            value={form.name}
                            onChange={update('name')}
                            placeholder="Your name"
                            aria-invalid={!!fieldErrors.name}
                            aria-describedby={describedBy('name')}
                            className={cn(inputClass, 'h-12', fieldErrors.name && errorBorder)}
                          />
                          <FieldError id="q-name-error" message={fieldErrors.name} />
                        </div>

                        <div>
                          <label htmlFor="q-email" className={labelClass}>
                            Work email
                            <Required />
                          </label>
                          <input
                            id="q-email"
                            type="email"
                            autoComplete="email"
                            required
                            value={form.email}
                            onChange={update('email')}
                            placeholder="you@company.com"
                            aria-invalid={!!fieldErrors.email}
                            aria-describedby={describedBy('email')}
                            className={cn(inputClass, 'h-12', fieldErrors.email && errorBorder)}
                          />
                          <FieldError id="q-email-error" message={fieldErrors.email} />
                        </div>

                        <div>
                          <label htmlFor="q-phone" className={labelClass}>
                            Phone
                          </label>
                          <input
                            id="q-phone"
                            type="tel"
                            autoComplete="tel"
                            value={form.phone}
                            onChange={update('phone')}
                            placeholder="+1 000 000 0000"
                            aria-invalid={!!fieldErrors.phone}
                            aria-describedby={describedBy('phone')}
                            className={cn(inputClass, 'h-12', fieldErrors.phone && errorBorder)}
                          />
                          <FieldError id="q-phone-error" message={fieldErrors.phone} />
                        </div>

                        <div>
                          <label htmlFor="q-company" className={labelClass}>
                            Company
                            <Required />
                          </label>
                          <input
                            id="q-company"
                            type="text"
                            autoComplete="organization"
                            required
                            value={form.company}
                            onChange={update('company')}
                            placeholder="Company"
                            aria-invalid={!!fieldErrors.company}
                            aria-describedby={describedBy('company')}
                            className={cn(inputClass, 'h-12', fieldErrors.company && errorBorder)}
                          />
                          <FieldError id="q-company-error" message={fieldErrors.company} />
                        </div>

                        <div>
                          <label htmlFor="q-seats" className={labelClass}>
                            {quoteForm.seatsLabel ?? 'Seats needed'}
                          </label>
                          <div className="relative">
                            <select
                              id="q-seats"
                              value={form.seats}
                              onChange={update('seats')}
                              className={cn(
                                inputClass,
                                'h-12 cursor-pointer appearance-none pr-10',
                                !form.seats && 'text-neutral-dark/40',
                              )}>
                              <option value="">Select</option>
                              {seatOptions.map((o) => (
                                <option key={o} value={o} className="text-neutral-dark">
                                  {o}
                                </option>
                              ))}
                            </select>
                            <svg
                              viewBox="0 0 20 20"
                              fill="none"
                              className="text-neutral-dark pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2"
                              aria-hidden="true">
                              <path
                                d="M5 8l5 5 5-5"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                        </div>

                        <div className="sm:col-span-2">
                          <label htmlFor="q-message" className={labelClass}>
                            {quoteForm.messageLabel ?? 'What do you need?'}
                          </label>
                          <textarea
                            id="q-message"
                            rows={3}
                            value={form.message}
                            onChange={update('message')}
                            placeholder="Tell us about your volumes and goals"
                            className={cn(inputClass, 'resize-none py-3')}
                          />
                        </div>
                      </div>

                      {error && (
                        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600" role="alert">
                          {error}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="from-brand-secondary-dark to-brand-secondary mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:shadow-[0_14px_34px_rgba(127,68,159,0.4)] disabled:cursor-not-allowed disabled:opacity-70">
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
                            {quoteForm.submitLabel} <span aria-hidden="true">→</span>
                          </>
                        )}
                      </button>

                      <p className="text-neutral-dark/50 mt-4 flex items-center gap-2 text-xs">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#7f449f"
                          strokeWidth="2"
                          className="size-3.5 shrink-0"
                          aria-hidden="true">
                          <rect x="5" y="11" width="14" height="10" rx="2" />
                          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                        </svg>
                        We respect your privacy and keep you spam free.
                      </p>
                    </form>
                  )}
                </div>
              </RevealAnimation>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionL3Section10;
