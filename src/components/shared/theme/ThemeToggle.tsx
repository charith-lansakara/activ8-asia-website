'use client';

import { cn } from '@/utils/cn';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

const SunIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="size-[18px]" aria-hidden="true">
    <circle cx="12" cy="12" r="4.2" />
    <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-[18px]" aria-hidden="true">
    <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z" />
  </svg>
);

/**
 * Light / dark switch. `tone="dark"` = sits on a dark background (navbar),
 * `tone="light"` = sits on a light background.
 */
const ThemeToggle = ({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // the theme is only known in the browser: render a neutral placeholder until then
  const isDark = mounted && resolvedTheme === 'dark';
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={mounted ? label : 'Toggle colour theme'}
      title={mounted ? label : undefined}
      className={cn(
        'flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-all duration-300 focus-visible:ring-2 focus-visible:outline-none',
        tone === 'dark'
          ? 'bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/20 focus-visible:ring-white'
          : 'bg-brand-secondary-100 text-brand-secondary-dark hover:bg-brand-secondary-200 focus-visible:ring-brand-secondary dark:bg-white/10 dark:text-white dark:hover:bg-white/20',
        className,
      )}>
      <span className={cn('transition-transform duration-300', mounted ? 'scale-100' : 'scale-0')}>
        {isDark ? <SunIcon /> : <MoonIcon />}
      </span>
    </button>
  );
};

export default ThemeToggle;
