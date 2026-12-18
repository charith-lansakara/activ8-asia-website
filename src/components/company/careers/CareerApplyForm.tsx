'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { ICareerOption } from '@/interface/careers';
import { sendCareerApplication } from '@/lib/contact';
import { cn } from '@/utils/cn';
import { ChangeEvent, DragEvent, FormEvent, ReactNode, useEffect, useRef, useState } from 'react';

/*
 * Static export: the form posts multipart/form-data (with the CV) to the Activ8 API
 * (api.activ8.asia/api/careers, see src/lib/contact.ts), which emails it with the CV attached.
 */

const GENERAL_APPLICATION = 'General application';
const MAX_FILE_MB = 5;
const ACCEPTED_EXT = ['pdf', 'doc', 'docx'];

type Status = 'idle' | 'loading' | 'success' | 'error';

interface Props {
  positions: ICareerOption[];
  /** pre-selected position title (Layer 2) */
  defaultPosition?: string;
  /** hide the select and lock the position (Layer 2) */
  lockPosition?: boolean;
}

const inputClass =
  'w-full rounded-xl border border-brand-secondary-200 bg-brand-secondary-50 pl-11 pr-4 text-base text-brand-primary-900 sm:text-[15px] outline-none transition placeholder:text-neutral-dark/45 focus:border-brand-secondary-dark focus:bg-white focus:ring-4 focus:ring-brand-secondary-dark/10';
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

const icons: Record<'user' | 'mail' | 'phone' | 'briefcase' | 'chat', ReactNode> = {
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
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  ),
  briefcase: (
    <svg {...iconProps}>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3 12.5h18" />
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

const FieldError = ({ id, message }: { id: string; message?: string }) =>
  message ? (
    <p id={id} className="mt-1.5 text-xs text-red-600">
      {message}
    </p>
  ) : null;

const errorBorder = 'border-red-400 focus:border-red-500 focus:ring-red-500/10';

const fileExt = (name: string) => name.split('.').pop()?.toLowerCase() ?? '';
const fileSize = (bytes: number) =>
  bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;

const CareerApplyForm = ({ positions, defaultPosition, lockPosition = false }: Props) => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    position: defaultPosition || '',
    message: '',
    website: '', // honeypot: real people never fill this
  });
  const [cv, setCv] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const fileRef = useRef<HTMLInputElement>(null);
  const startedAt = useRef(0); // bot timing check (the API rejects forms filled in under 3s)

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const clearFieldError = (key: string) =>
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });

  const update = (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    clearFieldError(key);
  };

  const describedBy = (key: string) => (fieldErrors[key] ? `cf-${key}-error` : undefined);

  const pickFile = (file?: File | null) => {
    setError('');
    if (!file) return;
    if (!ACCEPTED_EXT.includes(fileExt(file.name)))
      return setFieldErrors((f) => ({ ...f, cv: 'Please upload your CV as a PDF, DOC or DOCX file.' }));
    if (file.size > MAX_FILE_MB * 1024 * 1024)
      return setFieldErrors((f) => ({ ...f, cv: `Your CV must be ${MAX_FILE_MB} MB or smaller.` }));
    clearFieldError('cv');
    setCv(file);
  };

  const onDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setDragging(false);
    pickFile(e.dataTransfer.files?.[0]);
  };

  const clearFile = () => {
    setCv(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'loading') return;
    setError('');

    // same rules as the API, so most mistakes are caught before uploading
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = 'Please enter a valid email address.';
    if (!/^[\d\s+()-]{6,30}$/.test(form.phone.trim())) errors.phone = 'Please enter a valid phone number.';
    if (!form.position) errors.position = 'Please choose the position you are applying for.';
    if (!cv) errors.cv = 'Please attach your CV.';
    setFieldErrors(errors);
    if (Object.keys(errors).length || !cv) return setError('Please check the highlighted fields.');

    setStatus('loading');
    const result = await sendCareerApplication(
      {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        position: form.position,
        message: form.message.trim(),
      },
      cv,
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

  const content =
    status === 'success' ? (
      <div
        className="relative overflow-hidden rounded-[24px] bg-white px-5 py-12 text-center shadow-[0_30px_80px_rgba(127,68,159,0.18)] sm:rounded-[28px] md:px-10 md:py-14"
        role="status"
        aria-live="polite">
        <span className="from-brand-secondary-dark via-brand-secondary to-brand-cta absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r" aria-hidden="true" />
        <span className="bg-brand-secondary-100 text-brand-secondary-dark mx-auto mb-5 flex size-16 items-center justify-center rounded-full">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-8" aria-hidden="true">
            <path d="M4 12.5l5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="text-brand-primary-900 mb-2 text-2xl font-bold break-words">Thanks, {form.name.split(' ')[0]}!</h3>
        <p className="text-brand-primary-900/70 mx-auto max-w-[420px]">
          Your application for <strong className="text-brand-primary-900">{form.position}</strong> is with our
          recruitment team. We&apos;ll be in touch if your profile matches the role.
        </p>
      </div>
    ) : (
    <div className="relative overflow-hidden rounded-[24px] bg-white p-5 shadow-[0_30px_80px_rgba(127,68,159,0.18)] sm:rounded-[28px] sm:p-6 md:p-8 lg:p-10">
      <span className="from-brand-secondary-dark via-brand-secondary to-brand-cta absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r" aria-hidden="true" />

      <form onSubmit={handleSubmit} noValidate aria-labelledby="career-form-title">
        <div className="border-brand-secondary-200 mb-5 border-b pb-5 sm:mb-6 sm:pb-6">
          <h3 id="career-form-title" className="text-brand-primary-900 mb-1 text-xl font-semibold md:text-2xl">
            Submit Your{' '}
            <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">CV</span>
          </h3>
          <p className="text-brand-primary-900/60 text-sm">
            {lockPosition ? (
              <>
                Applying for <strong className="text-brand-primary-900">{form.position}</strong>
              </>
            ) : (
              'Tell us a little about yourself and attach your CV.'
            )}
          </p>
        </div>

        {/* honeypot (hidden from people and screen readers) */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label htmlFor="cf-website">Website</label>
          <input id="cf-website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={update('website')} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cf-name" className={labelClass}>
              Full name <Required />
            </label>
            <div className="relative">
              <FieldIcon name="user" />
              <input id="cf-name" type="text" autoComplete="name" required value={form.name} onChange={update('name')} placeholder="Jane Perera" aria-invalid={!!fieldErrors.name} aria-describedby={describedBy('name')} className={cn(inputClass, 'h-12', fieldErrors.name && errorBorder)} />
            </div>
            <FieldError id="cf-name-error" message={fieldErrors.name} />
          </div>

          <div>
            <label htmlFor="cf-email" className={labelClass}>
              Email <Required />
            </label>
            <div className="relative">
              <FieldIcon name="mail" />
              <input id="cf-email" type="email" autoComplete="email" required value={form.email} onChange={update('email')} placeholder="jane@email.com" aria-invalid={!!fieldErrors.email} aria-describedby={describedBy('email')} className={cn(inputClass, 'h-12', fieldErrors.email && errorBorder)} />
            </div>
            <FieldError id="cf-email-error" message={fieldErrors.email} />
          </div>

          <div className={cn(lockPosition && 'sm:col-span-2')}>
            <label htmlFor="cf-phone" className={labelClass}>
              Phone <Required />
            </label>
            <div className="relative">
              <FieldIcon name="phone" />
              <input id="cf-phone" type="tel" autoComplete="tel" required value={form.phone} onChange={update('phone')} placeholder="+94 77 123 4567" aria-invalid={!!fieldErrors.phone} aria-describedby={describedBy('phone')} className={cn(inputClass, 'h-12', fieldErrors.phone && errorBorder)} />
            </div>
            <FieldError id="cf-phone-error" message={fieldErrors.phone} />
          </div>

          {!lockPosition && (
            <div>
              <label htmlFor="cf-position" className={labelClass}>
                Position <Required />
              </label>
              <div className="relative">
                <FieldIcon name="briefcase" />
                <select
                  id="cf-position"
                  required
                  value={form.position}
                  onChange={update('position')}
                  aria-invalid={!!fieldErrors.position}
                  aria-describedby={describedBy('position')}
                  className={cn(inputClass, 'h-12 cursor-pointer appearance-none pr-10', !form.position && 'text-neutral-dark/45', fieldErrors.position && errorBorder)}>
                  <option value="" disabled>
                    Choose a position
                  </option>
                  {positions.map((p) => (
                    <option key={p.slug} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                  <option value={GENERAL_APPLICATION}>{GENERAL_APPLICATION}</option>
                </select>
                <svg viewBox="0 0 16 16" fill="none" className="text-brand-secondary-dark pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2" aria-hidden="true">
                  <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <FieldError id="cf-position-error" message={fieldErrors.position} />
            </div>
          )}

          <div className="sm:col-span-2">
            <label htmlFor="cf-message" className={labelClass}>
              Message
            </label>
            <div className="relative">
              <FieldIcon name="chat" top />
              <textarea id="cf-message" rows={4} value={form.message} onChange={update('message')} placeholder="Anything you'd like us to know (optional)" className={cn(inputClass, 'resize-none py-3')} />
            </div>
          </div>

          {/* CV upload */}
          <div className="sm:col-span-2">
            <span className={labelClass}>
              Your CV <Required />
            </span>
            {cv ? (
              <div className="border-brand-secondary-200 bg-brand-secondary-50 flex items-center gap-3 rounded-xl border p-3">
                <span className="bg-brand-secondary-dark flex size-11 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white uppercase">
                  {fileExt(cv.name)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="text-brand-primary-900 block truncate text-sm font-semibold">{cv.name}</span>
                  <span className="text-neutral-dark/55 block text-xs">{fileSize(cv.size)}</span>
                </span>
                <button
                  type="button"
                  onClick={clearFile}
                  aria-label="Remove CV"
                  className="text-neutral-dark/60 hover:text-brand-cta flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors duration-300 hover:bg-white">
                  <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
                    <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            ) : (
              <label
                htmlFor="cf-cv"
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
                className={cn(
                  'group flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-3 py-6 text-center sm:px-4 sm:py-7 transition-all duration-300',
                  dragging
                    ? 'border-brand-secondary-dark bg-brand-secondary-100'
                    : fieldErrors.cv
                      ? 'border-red-400 bg-red-50/40 hover:border-red-500 hover:bg-white'
                      : 'border-brand-secondary-200 bg-brand-secondary-50 hover:border-brand-secondary-dark hover:bg-white',
                )}>
                <span className="text-brand-secondary-dark group-hover:bg-brand-secondary-dark flex size-11 items-center justify-center rounded-full bg-white shadow-sm transition-colors duration-300 group-hover:text-white">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5" aria-hidden="true">
                    <path d="M12 16V4M7 9l5-5 5 5M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-brand-primary-900 text-sm font-semibold">
                  <span className="text-brand-secondary-dark underline underline-offset-2">Choose a file</span> or drag it here
                </span>
                <span className="text-neutral-dark/55 text-xs">PDF, DOC or DOCX, up to {MAX_FILE_MB} MB</span>
              </label>
            )}
            <input
              ref={fileRef}
              id="cf-cv"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              className="sr-only"
              aria-invalid={!!fieldErrors.cv}
              aria-describedby={describedBy('cv')}
              onChange={(e) => pickFile(e.target.files?.[0])}
            />
            <FieldError id="cf-cv-error" message={fieldErrors.cv} />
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
              Submit Application
              <svg viewBox="0 0 16 16" fill="none" className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </>
          )}
        </button>

        <p className="text-brand-primary-900/55 mt-4 flex items-start justify-center gap-1.5 text-center text-xs sm:items-center">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand-secondary-dark size-3.5 shrink-0" aria-hidden="true">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          Your details are only used for recruitment.
        </p>
      </form>
    </div>
    );

  return (
    <RevealAnimation delay={0.2}>
      <div className="min-w-0">{content}</div>
    </RevealAnimation>
  );
};

export default CareerApplyForm;
