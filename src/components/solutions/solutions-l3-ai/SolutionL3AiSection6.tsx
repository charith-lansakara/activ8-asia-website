'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { IL3AiAssessment } from '@/interface/solutions';
import { sendContact } from '@/lib/contact';
import { cn } from '@/utils/cn';
import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import { HeadingText, SectionBadge } from './SolutionL3AiShared';

interface Props {
  assessment: IL3AiAssessment;
  solutionName: string;
}

// Static export: posts to the Activ8 API (api.activ8.asia/api/contact, see src/lib/contact.ts)

type Status = 'idle' | 'loading' | 'success' | 'error';

const inputClass =
  'h-12 w-full rounded-xl border border-brand-secondary-200 bg-brand-secondary-50 px-4 text-[15px] text-neutral-dark outline-none transition placeholder:text-neutral-dark/40 focus:border-brand-secondary-dark focus:bg-white focus:ring-4 focus:ring-brand-secondary-dark/10';
const labelClass = 'mb-1.5 block text-[13px] font-semibold text-neutral-dark';
const errorBorder = 'border-red-400 focus:border-red-500 focus:ring-red-500/10';

const FieldError = ({ id, message }: { id: string; message?: string }) =>
  message ? (
    <p id={id} className="mt-1.5 text-xs text-red-600">
      {message}
    </p>
  ) : null;

const Required = () => (
  <span className="text-brand-cta" aria-hidden="true">
    {' '}
    *
  </span>
);

/* Free assessment: dark CTA panel with a short lead form */
const SolutionL3AiSection6 = ({ assessment, solutionName }: Props) => {
  const selects = assessment.selects.slice(0, 2);

  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', website: '' });
  const [choices, setChoices] = useState<string[]>(selects.map(() => ''));
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const startedAt = useRef(0); // bot timing check (the API rejects forms filled in under 3s)

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const update = (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const updateChoice = (index: number) => (e: ChangeEvent<HTMLSelectElement>) =>
    setChoices((prev) => prev.map((v, i) => (i === index ? e.target.value : v)));

  const describedBy = (key: string) => (fieldErrors[key] ? `ai-${key}-error` : undefined);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'loading') return;
    setError('');

    // same rules as the API, so most mistakes are caught before sending
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = 'Please enter a valid work email.';
    if (!form.company.trim()) errors.company = 'Please enter your company name.';
    if (form.phone.trim() && !/^[\d\s+()-]{6,30}$/.test(form.phone.trim()))
      errors.phone = 'Please enter a valid phone number.';
    setFieldErrors(errors);
    if (Object.keys(errors).length) return setError('Please check the highlighted fields.');

    const extra: Record<string, string> = {
      Company: form.company.trim(),
      Solution: solutionName,
    };
    selects.forEach((s, i) => {
      extra[s.label] = choices[i] || 'Not specified';
    });
    extra.Source = 'AI assessment form';
    extra.Page = typeof window !== 'undefined' ? window.location.href : '';

    setStatus('loading');
    const result = await sendContact(
      {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        subject: assessment.subject ?? `${assessment.submitLabel}: ${solutionName}`,
        message: '',
        extra,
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
      className="dark:bg-background-6 bg-neutral-light scroll-mt-28 py-16 md:py-20 lg:py-24"
      aria-labelledby="ai-assessment-heading">
      <div className="main-container">
        <RevealAnimation delay={0.1}>
          <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden rounded-[28px] bg-gradient-to-br px-6 py-10 shadow-[0_24px_60px_rgba(57,24,74,0.30)] md:px-10 md:py-14 xl:px-14 xl:py-16">
            {/* soft glows */}
            <span
              className="bg-brand-secondary/30 pointer-events-none absolute -top-24 -left-16 size-72 rounded-full blur-3xl"
              aria-hidden="true"
            />
            <span
              className="bg-brand-cta/25 pointer-events-none absolute -right-16 -bottom-28 size-72 rounded-full blur-3xl"
              aria-hidden="true"
            />
            {/* dot pattern */}
            <span
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                backgroundSize: '22px 22px',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
              {/* ---------- LEFT: copy ---------- */}
              <div className="text-center lg:col-span-6 lg:text-left">
                <div className="mb-5">
                  <SectionBadge dark>{assessment.badge}</SectionBadge>
                </div>
                <h2
                  id="ai-assessment-heading"
                  className="mb-5 text-[32px] leading-[1.05] font-extrabold tracking-[-0.03em] text-white md:text-[42px] xl:text-[48px]">
                  <HeadingText text={assessment.heading} highlight={assessment.highlight} onDark />
                </h2>
                <p className="mx-auto mb-8 max-w-[520px] text-base lg:mx-0 leading-relaxed text-white/70 md:text-lg">
                  {assessment.description}
                </p>
                <ul className="mx-auto w-fit space-y-3.5 text-left lg:mx-0">
                  {assessment.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-[15px] text-white/85">
                      <span
                        className="bg-brand-cta mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md"
                        aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" className="size-3">
                          <path
                            d="M3.5 8.5l3 3 6-7"
                            stroke="#1c0b25"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* ---------- RIGHT: form ---------- */}
              <div className="lg:col-span-6">
                <div className="dark:bg-background-5 relative overflow-hidden rounded-3xl bg-white p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)] md:p-8">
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
                      <h3 className="dark:text-accent text-neutral-dark mb-2 text-xl font-bold">
                        Thanks, {form.name.trim().split(' ')[0]}!
                      </h3>
                      <p className="dark:text-accent/60 text-neutral-dark/60">{assessment.successMessage}</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate aria-label={assessment.submitLabel}>
                      {/* honeypot: hidden from people and screen readers, bots fill it */}
                      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                        <label htmlFor="ai-website">Website</label>
                        <input
                          id="ai-website"
                          name="website"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={form.website}
                          onChange={update('website')}
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="ai-name" className={labelClass}>
                            Full name
                            <Required />
                          </label>
                          <input
                            id="ai-name"
                            type="text"
                            autoComplete="name"
                            required
                            value={form.name}
                            onChange={update('name')}
                            placeholder="Jane Perera"
                            aria-invalid={!!fieldErrors.name}
                            aria-describedby={describedBy('name')}
                            className={cn(inputClass, fieldErrors.name && errorBorder)}
                          />
                          <FieldError id="ai-name-error" message={fieldErrors.name} />
                        </div>

                        <div>
                          <label htmlFor="ai-email" className={labelClass}>
                            Work email
                            <Required />
                          </label>
                          <input
                            id="ai-email"
                            type="email"
                            autoComplete="email"
                            required
                            value={form.email}
                            onChange={update('email')}
                            placeholder="jane@company.com"
                            aria-invalid={!!fieldErrors.email}
                            aria-describedby={describedBy('email')}
                            className={cn(inputClass, fieldErrors.email && errorBorder)}
                          />
                          <FieldError id="ai-email-error" message={fieldErrors.email} />
                        </div>

                        <div>
                          <label htmlFor="ai-company" className={labelClass}>
                            Company
                            <Required />
                          </label>
                          <input
                            id="ai-company"
                            type="text"
                            autoComplete="organization"
                            required
                            value={form.company}
                            onChange={update('company')}
                            placeholder="Company name"
                            aria-invalid={!!fieldErrors.company}
                            aria-describedby={describedBy('company')}
                            className={cn(inputClass, fieldErrors.company && errorBorder)}
                          />
                          <FieldError id="ai-company-error" message={fieldErrors.company} />
                        </div>

                        <div>
                          <label htmlFor="ai-phone" className={labelClass}>
                            Phone
                          </label>
                          <input
                            id="ai-phone"
                            type="tel"
                            autoComplete="tel"
                            value={form.phone}
                            onChange={update('phone')}
                            placeholder="+44 7700 900000"
                            aria-invalid={!!fieldErrors.phone}
                            aria-describedby={describedBy('phone')}
                            className={cn(inputClass, fieldErrors.phone && errorBorder)}
                          />
                          <FieldError id="ai-phone-error" message={fieldErrors.phone} />
                        </div>

                        {selects.map((select, index) => (
                          <div key={select.label}>
                            <label htmlFor={`ai-select-${index}`} className={labelClass}>
                              {select.label}
                            </label>
                            <div className="relative">
                              <select
                                id={`ai-select-${index}`}
                                value={choices[index]}
                                onChange={updateChoice(index)}
                                className={cn(
                                  inputClass,
                                  'cursor-pointer appearance-none pr-10',
                                  !choices[index] && 'text-neutral-dark/40',
                                )}>
                                <option value="">Select</option>
                                {select.options.map((o) => (
                                  <option key={o} value={o} className="text-neutral-dark">
                                    {o}
                                  </option>
                                ))}
                              </select>
                              <svg
                                viewBox="0 0 20 20"
                                fill="none"
                                className="text-brand-secondary-dark pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2"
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
                        ))}
                      </div>

                      {error && (
                        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600" role="alert">
                          {error}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="group bg-brand-cta hover:bg-brand-cta-hover mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-white shadow-[0_14px_35px_rgba(252,71,71,0.30)] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-70">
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
                            {assessment.submitLabel}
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
                          </>
                        )}
                      </button>

                      {assessment.note && (
                        <p className="dark:text-accent/50 text-neutral-dark/50 mt-4 flex items-center justify-center gap-1.5 text-center text-xs">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="text-brand-secondary-dark size-3.5 shrink-0"
                            aria-hidden="true">
                            <rect x="5" y="11" width="14" height="10" rx="2" />
                            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                          </svg>
                          {assessment.note}
                        </p>
                      )}
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default SolutionL3AiSection6;
