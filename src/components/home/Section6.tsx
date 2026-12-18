'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import { requestGuide } from '@/lib/contact';
import { cn } from '@/utils/cn';
import gradientBg from '@public/images/ns-img-523.png';
import Image from 'next/image';
import { FormEvent, useEffect, useRef, useState } from 'react';

const guideTopics = [
  'What to ask a BPO provider about data security',
  'How to evaluate BPO pricing models',
  'Red flags in an outsourcing contract',
  'A practical outsourcing readiness checklist',
];

// Company emails only (the API applies the same rule)
const REQUIRE_COMPANY_EMAIL = true;
const FREE_EMAIL_DOMAINS = [
  'gmail.com',
  'googlemail.com',
  'yahoo.com',
  'ymail.com',
  'hotmail.com',
  'outlook.com',
  'icloud.com',
  'me.com',
  'live.com',
  'msn.com',
  'aol.com',
  'proton.me',
  'protonmail.com',
  'gmx.com',
  'mail.com',
];

// Static export: posts to the Activ8 API (api.activ8.asia/api/guide, see src/lib/contact.ts)
const inputBase =
  'text-secondary dark:text-accent border-brand-secondary-200 bg-brand-secondary-50 placeholder:text-neutral-dark focus:border-brand-secondary-dark focus:ring-brand-secondary-dark/10 h-12 w-full rounded-xl border px-4 transition outline-none focus:bg-white focus:ring-4 dark:border-white/10 dark:bg-white/5';
const inputError = 'border-red-400 focus:border-red-500 focus:ring-red-500/10 dark:border-red-400';

type Status = 'idle' | 'loading' | 'success' | 'error';

const CheckIcon = () => (
  <span className="bg-brand-cta mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md" aria-hidden="true">
    <svg viewBox="0 0 16 16" fill="none" className="size-3">
      <path d="M3.5 8.5l3 3 6-7" stroke="#1c0b25" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

const Section6 = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState(''); // honeypot: real people never fill this
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [delivered, setDelivered] = useState(true);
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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'loading') return;
    setError('');

    const trimmedEmail = email.trim().toLowerCase();
    const errors: Record<string, string> = {};
    if (!name.trim()) errors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) errors.email = 'Please enter a valid email address.';
    else if (REQUIRE_COMPANY_EMAIL && FREE_EMAIL_DOMAINS.includes(trimmedEmail.split('@')[1]))
      errors.email = 'Please use your company email address.';
    setFieldErrors(errors);
    if (Object.keys(errors).length) return;

    setStatus('loading');
    const result = await requestGuide(
      { name: name.trim(), email: trimmedEmail },
      { honeypot: website, startedAt: startedAt.current },
    );

    if (result.ok) {
      setDelivered(result.delivered !== false);
      setStatus('success');
      return;
    }
    setStatus('error');
    setFieldErrors(result.errors || {});
    if (!result.errors || !Object.keys(result.errors).length) setError(result.message);
  };

  return (
    <section id="bpo-buyers-guide" className="py-[50px] md:py-20 lg:py-[100px]" aria-labelledby="bpo-guide-heading">
      <div className="mx-auto px-5 lg:max-w-[980px] xl:max-w-[1260px] xl:px-0 2xl:max-w-[1440px]">
        <RevealAnimation delay={0.1}>
          <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden rounded-[28px] bg-gradient-to-br px-6 py-12 md:px-10 md:py-16 xl:px-20 xl:py-20">
            {/* decorative */}
            <RevealAnimation delay={0.1} offset={200}>
              <div className="pointer-events-none absolute -bottom-52 left-7 z-0 h-[600px] w-[600px] -translate-x-1/2 rotate-120 opacity-40 mix-blend-screen select-none">
                <figure>
                  <Image src={gradientBg} alt="Activ8 Asia brand gradient background" aria-hidden="true" className="h-full w-full object-cover" />
                </figure>
              </div>
            </RevealAnimation>
            <span
              className="bg-brand-secondary/30 pointer-events-none absolute -top-32 -right-32 size-96 rounded-full blur-3xl"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                backgroundSize: '24px 24px',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-16">
              {/* ---------- LEFT: offer ---------- */}
              <div className="text-center lg:col-span-7 lg:text-left">
                <RevealAnimation delay={0.15}>
                  <span className="text-brand-cta mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-[0.12em] uppercase backdrop-blur">
                    <span className="bg-brand-cta size-1.5 rounded-full" aria-hidden="true" />
                    Free BPO Buyer&apos;s Guide
                  </span>
                </RevealAnimation>

                <RevealAnimation delay={0.2}>
                  <h2
                    id="bpo-guide-heading"
                    className="mx-auto mb-5 max-w-[620px] text-[34px] lg:mx-0 leading-[1.05] font-extrabold tracking-[-0.03em] text-white md:text-[44px] xl:text-[52px]">
                    The SME&apos;s Guide to Choosing a{' '}
                    <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text text-transparent">
                      Business Process Outsourcing Partner
                    </span>
                  </h2>
                </RevealAnimation>

                <RevealAnimation delay={0.25}>
                  <p className="mx-auto mb-8 max-w-[560px] text-white/70 lg:mx-0">
                    Not ready to talk to sales yet? Start here. A short, practical checklist-style guide that answers
                    the questions every business should ask before signing with an outsourcing provider.
                  </p>
                </RevealAnimation>

                <RevealAnimation delay={0.3}>
                  <p className="text-tagline-2 mb-4 font-semibold text-white">What&apos;s inside:</p>
                </RevealAnimation>
                <ul className="grid grid-cols-1 gap-x-8 gap-y-4 text-left sm:grid-cols-2" aria-label="Guide contents">
                  {guideTopics.map((topic, i) => (
                    <RevealAnimation key={topic} delay={0.35 + i * 0.06}>
                      <li className="flex items-start gap-3 text-white/85">
                        <CheckIcon />
                        <span className="text-tagline-2">{topic}</span>
                      </li>
                    </RevealAnimation>
                  ))}
                </ul>
              </div>

              {/* ---------- RIGHT: form card ---------- */}
              <div className="lg:col-span-5">
                <RevealAnimation delay={0.3} direction="right" offset={60}>
                  <div className="relative mx-auto w-full max-w-[460px] pt-14">
                    {/* guide cover mockup */}
                    <div
                      className="from-brand-cta to-brand-cta absolute top-0 right-6 z-20 w-[118px] rotate-6 rounded-lg bg-gradient-to-br p-3 shadow-[0_20px_40px_rgba(0,0,0,0.35)] transition-transform duration-500 hover:rotate-2"
                      aria-hidden="true">
                      <span className="bg-brand-primary-900/70 block h-1 w-6 rounded-full" />
                      <p className="text-brand-primary-900 mt-2 text-[10px] leading-tight font-bold">
                        The SME&apos;s Guide to Choosing a BPO Partner
                      </p>
                      <div className="mt-3 space-y-1">
                        <span className="bg-brand-primary-900/25 block h-0.5 w-full rounded" />
                        <span className="bg-brand-primary-900/25 block h-0.5 w-4/5 rounded" />
                        <span className="bg-brand-primary-900/25 block h-0.5 w-3/5 rounded" />
                      </div>
                      <p className="text-brand-primary-900/70 mt-3 text-[8px] font-semibold tracking-wider uppercase">
                        Activ8 Asia
                      </p>
                    </div>

                    <div className="dark:bg-background-5 relative z-10 rounded-3xl bg-white p-7 shadow-[0_30px_80px_rgba(0,0,0,0.35)] md:p-8">
                      {status === 'success' ? (
                        <div className="py-6 text-center" role="status" aria-live="polite">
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
                          <h3 className="text-secondary dark:text-accent mb-2 text-xl font-semibold">
                            {delivered ? 'Check your inbox' : 'Thank you!'}
                          </h3>
                          <p className="text-secondary/70 dark:text-accent/70">
                            {delivered ? (
                              <>
                                Your BPO Buyer&apos;s Guide is on its way to <strong>{email.trim()}</strong>. If you
                                can&apos;t see it in a few minutes, check your spam folder.
                              </>
                            ) : (
                              <>
                                Our team will send the BPO Buyer&apos;s Guide to <strong>{email.trim()}</strong>{' '}
                                shortly.
                              </>
                            )}
                          </p>
                        </div>
                      ) : (
                        <form onSubmit={handleSubmit} noValidate aria-describedby="guide-form-note">
                          <h3 className="text-secondary dark:text-accent mb-1 pr-24 text-xl font-semibold">
                            Get the free guide
                          </h3>
                          <p className="text-secondary/60 dark:text-accent/60 text-tagline-2 mb-6 pr-24">
                            Delivered straight to your inbox as a PDF.
                          </p>

                          {/* honeypot: hidden from people and screen readers, bots fill it */}
                          <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                            <label htmlFor="guide-website">Website</label>
                            <input
                              id="guide-website"
                              name="website"
                              type="text"
                              tabIndex={-1}
                              autoComplete="off"
                              value={website}
                              onChange={(e) => setWebsite(e.target.value)}
                            />
                          </div>

                          <div className="space-y-4">
                            <div>
                              <label
                                htmlFor="guide-name"
                                className="text-secondary dark:text-accent text-tagline-2 mb-1.5 block font-medium">
                                Name
                              </label>
                              <input
                                id="guide-name"
                                type="text"
                                autoComplete="name"
                                value={name}
                                onChange={(e) => {
                                  setName(e.target.value);
                                  clearFieldError('name');
                                }}
                                placeholder="Jane Perera"
                                aria-invalid={!!fieldErrors.name}
                                aria-describedby={fieldErrors.name ? 'guide-name-error' : undefined}
                                className={cn(inputBase, fieldErrors.name && inputError)}
                                required
                              />
                              {fieldErrors.name && (
                                <p id="guide-name-error" className="mt-1.5 text-xs text-red-600">
                                  {fieldErrors.name}
                                </p>
                              )}
                            </div>
                            <div>
                              <label
                                htmlFor="guide-email"
                                className="text-secondary dark:text-accent text-tagline-2 mb-1.5 block font-medium">
                                Company Email
                              </label>
                              <input
                                id="guide-email"
                                type="email"
                                autoComplete="email"
                                value={email}
                                onChange={(e) => {
                                  setEmail(e.target.value);
                                  clearFieldError('email');
                                }}
                                placeholder="jane@company.com"
                                aria-invalid={!!fieldErrors.email}
                                aria-describedby={fieldErrors.email ? 'guide-email-error' : undefined}
                                className={cn(inputBase, fieldErrors.email && inputError)}
                                required
                              />
                              {fieldErrors.email && (
                                <p id="guide-email-error" className="mt-1.5 text-xs text-red-600">
                                  {fieldErrors.email}
                                </p>
                              )}
                            </div>
                          </div>

                          {error && (
                            <p className="text-tagline-2 mt-4 rounded-lg bg-red-50 px-3 py-2 text-red-600" role="alert">
                              {error}
                            </p>
                          )}

                          <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="bg-brand-secondary-dark hover:bg-brand-primary mt-6 flex h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:shadow-[0_12px_30px_rgba(127,68,159,0.35)] disabled:cursor-not-allowed disabled:opacity-70">
                            {status === 'loading' ? (
                              <>
                                <span
                                  className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                                  aria-hidden="true"
                                />
                                Sending…
                              </>
                            ) : (
                              <>Download the Free BPO Buyer&apos;s Guide</>
                            )}
                          </button>

                          <p
                            id="guide-form-note"
                            className="text-secondary/50 dark:text-accent/50 mt-4 flex items-center justify-center gap-1.5 text-center text-xs">
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              className="size-3.5"
                              aria-hidden="true">
                              <rect x="5" y="11" width="14" height="10" rx="2" />
                              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                            </svg>
                            No spam. Unsubscribe anytime.
                          </p>
                        </form>
                      )}
                    </div>
                  </div>
                </RevealAnimation>
              </div>
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default Section6;
