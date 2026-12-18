'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import IndustryIcon from '@/components/industries/IndustryIcon';
import { ArrowIcon, DotPattern, HeadingText } from '@/components/industries/IndustryShared';
import { IIndustryContact } from '@/interface/industries';
import { sendContact } from '@/lib/contact';
import { cn } from '@/utils/cn';
import { INDUSTRY_CONTACT_ID } from '@/utils/industryConstants';
import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';

interface Props {
  contact: IIndustryContact;
  industryName: string;
  /** hidden lead source sent with the form (default: "Industry contact form") */
  source?: string;
}

// Static export: posts to the Activ8 API (api.activ8.asia/api/contact, see src/lib/contact.ts)

type Status = 'idle' | 'loading' | 'success' | 'error';

const inputClass =
  'w-full rounded-xl border border-brand-secondary-200 bg-brand-secondary-50 px-4 text-[15px] text-neutral-dark outline-none transition placeholder:text-neutral-dark/40 focus:border-brand-secondary-dark focus:bg-white focus:ring-4 focus:ring-brand-secondary-dark/10';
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

const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

/* Section 9: Closing CTA & form */
const IndustryL2Section9 = ({ contact, industryName, source = 'Industry contact form' }: Props) => {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    industry: '',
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

  const describedBy = (key: string) => (fieldErrors[key] ? `ind-${key}-error` : undefined);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'loading') return;
    setError('');

    // same rules as the API, so most mistakes are caught before sending
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = 'Please enter your full name.';
    if (!form.company.trim()) errors.company = 'Please enter your company name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = 'Please enter a valid business email.';
    if (form.phone.trim() && !/^[\d\s+()-]{6,30}$/.test(form.phone.trim()))
      errors.phone = 'Please enter a valid phone number.';
    setFieldErrors(errors);
    if (Object.keys(errors).length) return setError('Please check the highlighted fields.');

    setStatus('loading');
    const result = await sendContact(
      {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        subject: `Meeting request: ${industryName}`,
        message: form.message.trim(),
        extra: {
          Company: form.company.trim(),
          'Industry page': industryName,
          [contact.industryLabel ?? 'Industry']: form.industry || 'Not specified',
          Source: source,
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
      id={INDUSTRY_CONTACT_ID}
      className="dark:bg-background-6 scroll-mt-28 bg-white py-16 md:py-20 lg:py-24"
      aria-labelledby="industry-contact-heading">
      <div className="main-container">
        <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden rounded-[32px] bg-gradient-to-br p-6 sm:p-8 md:p-12 lg:p-14">
          <DotPattern />
          <span
            className="bg-brand-secondary/30 pointer-events-none absolute -top-24 -left-24 size-80 rounded-full blur-3xl"
            aria-hidden="true"
          />
          <span
            className="bg-brand-cta/25 pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12 xl:gap-16">
            {/* ---------- LEFT: headline + contact details ---------- */}
            <div className="flex-1 text-center lg:text-left">
              <RevealAnimation delay={0.1}>
                <h2
                  id="industry-contact-heading"
                  className="mb-5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.03em] text-white md:text-[42px] xl:text-[48px]">
                  <HeadingText text={contact.heading} highlight={contact.highlight} onDark />
                </h2>
              </RevealAnimation>
              {contact.description && (
                <RevealAnimation delay={0.15}>
                  <p className="mx-auto mb-8 max-w-[520px] text-base leading-relaxed text-white/75 md:text-lg lg:mx-0">
                    {contact.description}
                  </p>
                </RevealAnimation>
              )}

              {/* offices */}
              <RevealAnimation delay={0.2}>
                <ul className="mt-8 grid grid-cols-1 gap-3 text-left sm:grid-cols-2">
                  {contact.offices.map((office, index) => (
                    <li
                      key={office.name}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition-colors duration-300 hover:bg-white/10">
                      <p className="mb-1 flex items-center gap-2 text-sm font-bold text-white">
                        <span
                          className={cn('size-1.5 rounded-full', index % 2 ? 'bg-brand-cta' : 'bg-brand-secondary-light')}
                          aria-hidden="true"
                        />
                        {office.name}
                      </p>
                      {office.address && <p className="mb-1 text-xs leading-relaxed text-white/60">{office.address}</p>}
                      <a
                        href={telHref(office.phone)}
                        className="hover:text-brand-secondary-light text-sm font-medium text-white/85 transition-colors duration-300">
                        {office.phone}
                      </a>
                    </li>
                  ))}
                </ul>
              </RevealAnimation>

              <RevealAnimation delay={0.25}>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-5 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 py-2 pr-5 pl-2 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white/20">
                  <span className="text-brand-cta flex size-8 items-center justify-center rounded-full bg-white">
                    <IndustryIcon name="chat" className="size-4" />
                  </span>
                  {contact.email}
                </a>
              </RevealAnimation>
            </div>

            {/* ---------- RIGHT: form ---------- */}
            <div className="w-full lg:w-[500px] lg:shrink-0">
              <RevealAnimation delay={0.2} direction="right" offset={60}>
                <div className="relative overflow-hidden rounded-[24px] bg-white p-6 shadow-[0_30px_80px_rgba(0,0,0,0.25)] md:p-8">
                  <span
                    className="from-brand-secondary-dark to-brand-cta absolute inset-x-0 top-0 h-1 bg-gradient-to-r"
                    aria-hidden="true"
                  />

                  {status === 'success' ? (
                    <div className="py-12 text-center" role="status" aria-live="polite">
                      <span className="bg-brand-secondary-100 text-brand-secondary-dark mx-auto mb-5 flex size-14 items-center justify-center rounded-full">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-7" aria-hidden="true">
                          <path d="M4 12.5l5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <h3 className="text-neutral-dark mb-2 text-xl font-bold">Thanks, {form.name.split(' ')[0]}!</h3>
                      <p className="text-neutral-dark/60">{contact.successMessage}</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate aria-label="Book a meeting">
                      {/* honeypot: hidden from people and screen readers, bots fill it */}
                      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                        <label htmlFor="ind-website">Website</label>
                        <input
                          id="ind-website"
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
                          <label htmlFor="ind-name" className={labelClass}>
                            Full name
                            <Required />
                          </label>
                          <input
                            id="ind-name"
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
                          <FieldError id="ind-name-error" message={fieldErrors.name} />
                        </div>

                        <div>
                          <label htmlFor="ind-company" className={labelClass}>
                            Company
                            <Required />
                          </label>
                          <input
                            id="ind-company"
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
                          <FieldError id="ind-company-error" message={fieldErrors.company} />
                        </div>

                        <div>
                          <label htmlFor="ind-email" className={labelClass}>
                            Business email
                            <Required />
                          </label>
                          <input
                            id="ind-email"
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
                          <FieldError id="ind-email-error" message={fieldErrors.email} />
                        </div>

                        <div>
                          <label htmlFor="ind-phone" className={labelClass}>
                            Phone
                          </label>
                          <input
                            id="ind-phone"
                            type="tel"
                            autoComplete="tel"
                            value={form.phone}
                            onChange={update('phone')}
                            placeholder="+44 0000 000000"
                            aria-invalid={!!fieldErrors.phone}
                            aria-describedby={describedBy('phone')}
                            className={cn(inputClass, 'h-12', fieldErrors.phone && errorBorder)}
                          />
                          <FieldError id="ind-phone-error" message={fieldErrors.phone} />
                        </div>

                        <div>
                          <label htmlFor="ind-industry" className={labelClass}>
                            {contact.industryLabel ?? 'Industry'}
                          </label>
                          <div className="relative">
                            <select
                              id="ind-industry"
                              value={form.industry}
                              onChange={update('industry')}
                              className={cn(
                                inputClass,
                                'h-12 cursor-pointer appearance-none pr-10',
                                !form.industry && 'text-neutral-dark/40',
                              )}>
                              <option value="">Select</option>
                              {contact.industryOptions.map((o) => (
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
                              <path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                        </div>

                        <div className="sm:col-span-2">
                          <label htmlFor="ind-message" className={labelClass}>
                            {contact.messageLabel ?? "Anything else you'd like to share?"}
                          </label>
                          <textarea
                            id="ind-message"
                            rows={3}
                            value={form.message}
                            onChange={update('message')}
                            placeholder="Tell us about your volumes, channels and goals"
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
                        className="group bg-brand-cta hover:bg-brand-cta-hover mt-6 flex w-full cursor-pointer items-center justify-center gap-3 rounded-full px-6 py-3.5 font-semibold text-white shadow-[0_14px_35px_rgba(252,71,71,0.30)] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-70">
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
                            {contact.submitLabel}
                            <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                          </>
                        )}
                      </button>

                      <p className="text-neutral-dark/50 mt-4 flex items-center justify-center gap-2 text-xs">
                        <IndustryIcon name="lock" className="text-brand-secondary-dark size-3.5 shrink-0" />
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

export default IndustryL2Section9;
