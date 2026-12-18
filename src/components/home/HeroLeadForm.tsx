'use client';

import { sendContact } from '@/lib/contact';
import { cn } from '@/utils/cn';
import { ChangeEvent, FormEvent, ReactNode, useEffect, useRef, useState } from 'react';

const services = [
  'Back Office Operations',
  'Accounting & Finance',
  'Revenue Cycle Management',
  'Background Verification',
  'Data Processing',
  'Business Support',
  'Not sure yet',
];

type Status = 'idle' | 'loading' | 'success' | 'error';

const inputClass =
  'h-12 w-full rounded-xl border border-brand-secondary-200 bg-brand-secondary-50 pl-11 pr-4 text-brand-primary-900 outline-none transition placeholder:text-neutral-dark focus:border-brand-secondary-dark focus:bg-white focus:ring-4 focus:ring-brand-secondary-dark/10';
const labelClass = 'mb-1.5 block text-sm font-medium text-brand-primary-900';

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'size-[18px]',
  'aria-hidden': true,
};

const icons: Record<'user' | 'mail' | 'phone' | 'search' | 'chat', ReactNode> = {
  user: (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5.5 20v-1a6.5 6.5 0 0 1 13 0v1" />
    </svg>
  ),
  mail: (
    <svg {...iconProps}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 6.5l8.5 6 8.5-6" />
    </svg>
  ),
  phone: (
    <svg {...iconProps}>
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  ),
  search: (
    <svg {...iconProps}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M20 20l-4.2-4.2" />
    </svg>
  ),
  chat: (
    <svg {...iconProps}>
      <path d="M4 5h16v11H9l-5 4V5z" />
    </svg>
  ),
};

/* icon sitting inside the left of an input */
const FieldIcon = ({ name, top }: { name: keyof typeof icons; top?: boolean }) => (
  <span
    className={`text-brand-secondary-dark/70 pointer-events-none absolute left-4 ${top ? 'top-3.5' : 'top-1/2 -translate-y-1/2'}`}>
    {icons[name]}
  </span>
);

const Optional = () => <span className="text-brand-primary-900/45 font-normal">(optional)</span>;
const Required = () => <span className="text-brand-cta">*</span>;

const FieldError = ({ id, message }: { id: string; message?: string }) =>
  message ? (
    <p id={id} className="mt-1.5 text-xs text-red-600">
      {message}
    </p>
  ) : null;

const HeroLeadForm = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '', website: '' });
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
      if (fieldErrors[key])
        setFieldErrors((prev) => {
          const next = { ...prev };
          delete next[key];
          return next;
        });
    };

  const invalid = (key: string) => (fieldErrors[key] ? 'border-red-400 focus:border-red-500 focus:ring-red-500/10' : '');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'loading') return;
    setError('');

    // same rules as the API, so most mistakes are caught before sending
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = 'Please enter a valid email address.';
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
        subject: 'Free BPO consultation request',
        message: form.message.trim(),
        extra: {
          'Service of interest': form.service || 'Not specified',
          Source: 'Homepage hero form',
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
    <div
      id="lead-form"
      className="relative scroll-mt-32 overflow-hidden rounded-3xl bg-white p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)] md:p-8">
      <span
        className="from-brand-secondary-dark via-brand-secondary to-brand-cta pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r"
        aria-hidden="true"
      />

      {status === 'success' ? (
        <div className="py-10 text-center" role="status" aria-live="polite">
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
          <h2 className="text-brand-primary-900 mb-2 text-xl font-semibold">Thanks, {form.name.split(' ')[0]}!</h2>
          <p className="text-brand-primary-900/70">A specialist will reply within 1 business day.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate aria-labelledby="lead-form-title">
          {/* ---------- header ---------- */}
          <div className="border-brand-secondary-200 mb-6 border-b pb-6">
            <span className="text-brand-secondary-dark bg-brand-secondary-100 mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold tracking-[0.12em] uppercase">
              <svg viewBox="0 0 20 20" className="fill-brand-cta size-3.5" aria-hidden="true">
                <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
              </svg>
              Free consultation
            </span>
            <h2
              id="lead-form-title"
              className="text-brand-primary-900 mb-2 text-xl leading-snug font-semibold md:text-2xl">
              Book Your{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Free
              </span>{' '}
              BPO Consultation
            </h2>
            <p className="text-brand-primary-900/60 text-sm leading-relaxed">
              Tell us what you need. A specialist will reply within 1 business day.
            </p>
          </div>

          {/* honeypot: hidden from people and screen readers, bots fill it */}
          <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="lf-website">Website</label>
            <input
              id="lf-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={update('website')}
            />
          </div>

          {/* ---------- fields ---------- */}
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label htmlFor="lf-name" className={labelClass}>
                Name <Required />
              </label>
              <div className="relative">
                <FieldIcon name="user" />
                <input
                  id="lf-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Jane Perera"
                  aria-invalid={!!fieldErrors.name}
                  aria-describedby={fieldErrors.name ? 'lf-name-error' : undefined}
                  className={cn(inputClass, invalid('name'))}
                />
              </div>
              <FieldError id="lf-name-error" message={fieldErrors.name} />
            </div>

            <div>
              <label htmlFor="lf-email" className={labelClass}>
                E-mail <Required />
              </label>
              <div className="relative">
                <FieldIcon name="mail" />
                <input
                  id="lf-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={update('email')}
                  placeholder="jane@company.com"
                  aria-invalid={!!fieldErrors.email}
                  aria-describedby={fieldErrors.email ? 'lf-email-error' : undefined}
                  className={cn(inputClass, invalid('email'))}
                />
              </div>
              <FieldError id="lf-email-error" message={fieldErrors.email} />
            </div>

            <div>
              <label htmlFor="lf-phone" className={labelClass}>
                Phone Number <Optional />
              </label>
              <div className="relative">
                <FieldIcon name="phone" />
                <input
                  id="lf-phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={update('phone')}
                  placeholder="+94 77 123 4567"
                  aria-invalid={!!fieldErrors.phone}
                  aria-describedby={fieldErrors.phone ? 'lf-phone-error' : undefined}
                  className={cn(inputClass, invalid('phone'))}
                />
              </div>
              <FieldError id="lf-phone-error" message={fieldErrors.phone} />
            </div>

            <div>
              <label htmlFor="lf-service" className={labelClass}>
                What are you looking for?
              </label>
              <div className="relative">
                <FieldIcon name="search" />
                <select
                  id="lf-service"
                  value={form.service}
                  onChange={update('service')}
                  className={`${inputClass} cursor-pointer appearance-none pr-10 ${form.service ? '' : 'text-neutral-dark'}`}>
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((s) => (
                    <option key={s} value={s} className="text-brand-primary-900">
                      {s}
                    </option>
                  ))}
                </select>
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="text-brand-secondary-dark pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2"
                  aria-hidden="true">
                  <path
                    d="M5 7.5l5 5 5-5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div>
              <label htmlFor="lf-message" className={labelClass}>
                Message <Optional />
              </label>
              <div className="relative">
                <FieldIcon name="chat" top />
                <textarea
                  id="lf-message"
                  rows={3}
                  value={form.message}
                  onChange={update('message')}
                  placeholder="Tell us a little about your requirements"
                  className={`${inputClass} h-auto resize-none py-3`}
                />
              </div>
            </div>
          </div>

          {error && (
            <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          {/* ---------- submit ---------- */}
          <button
            type="submit"
            disabled={status === 'loading'}
            className="group bg-brand-secondary-dark hover:bg-brand-primary mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:shadow-[0_12px_30px_rgba(127,68,159,0.35)] disabled:cursor-not-allowed disabled:opacity-70">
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
                Book My Free Consultation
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

          {/* ---------- trust line ---------- */}
          <div className="mt-4 space-y-1.5 text-center">
            <p className="text-brand-primary-900/55 flex items-center justify-center gap-1.5 text-xs">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-brand-cta size-3.5 shrink-0"
                aria-hidden="true">
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              No obligation · 100% confidential
            </p>
            {/* ⚠ placeholder figures, confirm before launch */}
            <p className="text-brand-primary-900/55 flex items-center justify-center gap-1.5 text-xs">
              <span className="flex gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg key={i} viewBox="0 0 20 20" className="fill-brand-cta size-3">
                    <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
                  </svg>
                ))}
              </span>
              Serving 7+ Industries
            </p>
          </div>
        </form>
      )}
    </div>
  );
};

export default HeroLeadForm;
