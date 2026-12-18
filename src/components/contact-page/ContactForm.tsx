'use client';

import { sendContact } from '@/lib/contact';
import { cn } from '@/utils/cn';
import { ChangeEvent, FormEvent, ReactNode, useEffect, useRef, useState } from 'react';

// Static export: posts to the Activ8 API (api.activ8.asia/api/contact, see src/lib/contact.ts)

type Status = 'idle' | 'loading' | 'success' | 'error';

const inputClass =
  'w-full rounded-xl border border-brand-secondary-200 bg-brand-secondary-50 pl-11 pr-4 text-[15px] text-brand-primary-900 outline-none transition placeholder:text-neutral-dark/45 focus:border-brand-secondary-dark focus:bg-white focus:ring-4 focus:ring-brand-secondary-dark/10';
const labelClass = 'mb-1.5 block text-sm font-medium text-brand-primary-900';
const errorBorder = 'border-red-400 focus:border-red-500 focus:ring-red-500/10';

const FieldError = ({ id, message }: { id: string; message?: string }) =>
  message ? (
    <p id={id} className="mt-1.5 text-xs text-red-600">
      {message}
    </p>
  ) : null;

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

const icons: Record<'user' | 'mail' | 'tag' | 'chat', ReactNode> = {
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
  tag: (
    <svg {...iconProps}>
      <path d="M4 12V5a1 1 0 0 1 1-1h7l8 8-8 8-8-8z" />
      <circle cx="8.5" cy="8.5" r="1.3" />
    </svg>
  ),
  chat: (
    <svg {...iconProps}>
      <path d="M4 5h16v11H9l-5 4V5z" />
    </svg>
  ),
};

const FieldIcon = ({ name, top }: { name: keyof typeof icons; top?: boolean }) => (
  <span
    className={cn(
      'text-brand-secondary-dark/70 pointer-events-none absolute left-4',
      top ? 'top-3.5' : 'top-1/2 -translate-y-1/2',
    )}>
    {icons[name]}
  </span>
);

const Required = () => <span className="text-brand-cta">*</span>;

const ContactForm = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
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

  const update = (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const describedBy = (key: string) => (fieldErrors[key] ? `cf-${key}-error` : undefined);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'loading') return;
    setError('');

    // same rules as the API, so most mistakes are caught before sending
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = 'Please enter a valid email address.';
    if (!form.subject.trim()) errors.subject = 'Please add a subject.';
    if (!form.message.trim()) errors.message = 'Please write a short message.';
    setFieldErrors(errors);
    if (Object.keys(errors).length) return setError('Please check the highlighted fields.');

    setStatus('loading');
    const result = await sendContact(
      {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        extra: {
          Source: 'Contact page',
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
    <div className="relative overflow-hidden rounded-[28px] bg-white p-6 shadow-[0_30px_80px_rgba(127,68,159,0.18)] md:p-8 lg:p-10">
      <span
        className="from-brand-secondary-dark via-brand-secondary to-brand-cta pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r"
        aria-hidden="true"
      />

      {status === 'success' ? (
        <div className="py-14 text-center" role="status" aria-live="polite">
          <span className="bg-brand-secondary-100 text-brand-secondary-dark mx-auto mb-5 flex size-14 items-center justify-center rounded-full">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-7" aria-hidden="true">
              <path d="M4 12.5l5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h3 className="text-brand-primary-900 mb-2 text-xl font-semibold">Thanks, {form.name.split(' ')[0]}!</h3>
          <p className="text-brand-primary-900/70">Your message is on its way. Our team will be in touch shortly.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate aria-labelledby="contact-form-title">
          <div className="border-brand-secondary-200 mb-6 border-b pb-6">
            <h2 id="contact-form-title" className="text-brand-primary-900 mb-1 text-xl font-semibold md:text-2xl">
              Send Us a{' '}
              <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                Message
              </span>
            </h2>
            <p className="text-brand-primary-900/60 text-sm">Fill in the form and our team will get back to you.</p>
          </div>

          {/* honeypot: hidden from people and screen readers, bots fill it */}
          <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="cf-website">Website</label>
            <input
              id="cf-website"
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
              <label htmlFor="cf-name" className={labelClass}>
                Your Name <Required />
              </label>
              <div className="relative">
                <FieldIcon name="user" />
                <input
                  id="cf-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Jane Perera"
                  aria-invalid={!!fieldErrors.name}
                  aria-describedby={describedBy('name')}
                  className={cn(inputClass, 'h-12', fieldErrors.name && errorBorder)}
                />
              </div>
              <FieldError id="cf-name-error" message={fieldErrors.name} />
            </div>

            <div>
              <label htmlFor="cf-email" className={labelClass}>
                Your Email <Required />
              </label>
              <div className="relative">
                <FieldIcon name="mail" />
                <input
                  id="cf-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={update('email')}
                  placeholder="jane@company.com"
                  aria-invalid={!!fieldErrors.email}
                  aria-describedby={describedBy('email')}
                  className={cn(inputClass, 'h-12', fieldErrors.email && errorBorder)}
                />
              </div>
              <FieldError id="cf-email-error" message={fieldErrors.email} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="cf-subject" className={labelClass}>
                Subject <Required />
              </label>
              <div className="relative">
                <FieldIcon name="tag" />
                <input
                  id="cf-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={update('subject')}
                  placeholder="How can we help?"
                  aria-invalid={!!fieldErrors.subject}
                  aria-describedby={describedBy('subject')}
                  className={cn(inputClass, 'h-12', fieldErrors.subject && errorBorder)}
                />
              </div>
              <FieldError id="cf-subject-error" message={fieldErrors.subject} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="cf-message" className={labelClass}>
                Message <Required />
              </label>
              <div className="relative">
                <FieldIcon name="chat" top />
                <textarea
                  id="cf-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={update('message')}
                  placeholder="Tell us a little about what you need"
                  aria-invalid={!!fieldErrors.message}
                  aria-describedby={describedBy('message')}
                  className={cn(inputClass, 'resize-none py-3', fieldErrors.message && errorBorder)}
                />
              </div>
              <FieldError id="cf-message-error" message={fieldErrors.message} />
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
            className="group bg-brand-cta hover:bg-brand-cta-hover mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-white shadow-[0_14px_35px_rgba(252,71,71,0.30)] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-70">
            {status === 'loading' ? (
              <>
                <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                Sending…
              </>
            ) : (
              <>
                Send Message
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </>
            )}
          </button>

          <p className="text-brand-primary-900/55 mt-4 flex items-center justify-center gap-1.5 text-xs">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand-secondary-dark size-3.5 shrink-0" aria-hidden="true">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
            We respect your privacy and keep you spam free.
          </p>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
