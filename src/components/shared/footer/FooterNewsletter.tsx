'use client';

import { subscribeNewsletter } from '@/lib/contact';
import { useEffect, useRef, useState } from 'react';

/* Static export: posts to the Activ8 API (api.activ8.asia/api/newsletter, see src/lib/contact.ts) */
const FooterNewsletter = () => {
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState(''); // honeypot: real people never fill this
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const startedAt = useRef(0); // bot timing check

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const trimmed = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setMessage('');
    const result = await subscribeNewsletter(trimmed, { honeypot: website, startedAt: startedAt.current });

    if (result.ok) {
      setStatus('success');
      setMessage(result.message);
      setEmail('');
      return;
    }
    setStatus('error');
    setMessage(result.errors?.email || result.message);
  };

  return (
    <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden rounded-3xl bg-gradient-to-br p-6 shadow-[0_24px_60px_rgba(57,24,74,0.25)] md:p-8">
      <span
        className="bg-brand-secondary/30 pointer-events-none absolute -top-16 -right-16 size-48 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/25 pointer-events-none absolute -bottom-16 -left-10 size-44 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '22px 22px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-start sm:gap-4 sm:text-left">
          <span className="text-brand-cta flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="size-6"
              aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2.5" />
              <path d="M3.5 6.5l8.5 6 8.5-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div>
            <p className="text-lg font-semibold text-white">
              Stay in the{' '}
              <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text text-transparent">
                loop
              </span>
            </p>
            <p className="text-tagline-2 text-white/65">BPO insights and updates, straight to your inbox.</p>
          </div>
        </div>

        {status === 'success' ? (
          <p
            className="flex items-center justify-center gap-2 self-center rounded-full bg-white/10 px-5 py-3 text-center text-sm font-medium text-white ring-1 ring-white/15 md:self-auto"
            role="status"
            aria-live="polite">
            <span
              className="bg-brand-cta flex size-5 shrink-0 items-center justify-center rounded-full text-white"
              aria-hidden="true">
              ✓
            </span>
            {message || 'Thanks for signing up!'}
          </p>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="relative w-full md:max-w-[420px]">
            {/* honeypot: hidden from people and screen readers, bots fill it */}
            <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor="footer-newsletter-website">Website</label>
              <input
                id="footer-newsletter-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div
              className={`flex items-center gap-1.5 rounded-full border bg-white/10 p-1.5 backdrop-blur transition focus-within:bg-white/15 ${
                status === 'error' ? 'border-red-300/70' : 'border-white/15 focus-within:border-white/40'
              }`}>
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                placeholder="Enter your email"
                aria-invalid={status === 'error'}
                aria-describedby={status === 'error' ? 'footer-newsletter-error' : undefined}
                className="text-tagline-1 w-full min-w-0 bg-transparent px-4 py-2 text-white outline-none placeholder:text-white/50"
              />
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="text-tagline-2 bg-brand-cta hover:bg-brand-cta-hover shrink-0 cursor-pointer rounded-full px-5 py-2.5 font-semibold text-white transition-all hover:shadow-[0_8px_24px_rgba(252,71,71,0.4)] disabled:cursor-not-allowed disabled:opacity-60">
                {status === 'submitting' ? 'Signing up…' : 'Sign Up'}
              </button>
            </div>
            {status === 'error' && message && (
              <p
                id="footer-newsletter-error"
                className="text-tagline-2 mt-2 text-center text-red-300 sm:pl-4 sm:text-left"
                role="alert">
                {message}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
};

export default FooterNewsletter;
