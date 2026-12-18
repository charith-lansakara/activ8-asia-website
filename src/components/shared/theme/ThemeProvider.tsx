'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { ReactNode } from 'react';

/**
 * Light / dark theme for the whole site.
 * - Adds class="dark" to <html> when dark mode is on (Tailwind `dark:` classes + src/styles/dark-theme.css).
 * - Follows the device setting until the visitor picks a theme with the switch; the choice is remembered.
 * - Runs before the page paints, so there is no light flash in dark mode (works with the static export).
 */
const ThemeProvider = ({ children }: { children: ReactNode }) => (
  <NextThemesProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
    {children}
  </NextThemesProvider>
);

export default ThemeProvider;
