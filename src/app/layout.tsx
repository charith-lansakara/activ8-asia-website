import ScrollTriggerRefresh from '@/components/animation/ScrollTriggerRefresh';
import HeaderWrapper from '@/components/shared/HeaderWrapper';
import SmoothScrollProvider from '@/components/shared/SmoothScroll';
import { SiteSchema } from '@/components/shared/JsonLd';
import Footer from '@/components/shared/footer/Footer';
import ThemeProvider from '@/components/shared/theme/ThemeProvider';
import { AppContextProvider } from '@/context/AppContext';
import { figtree, poppins } from '@/utils/font';
import { DEFAULT_URL, generateMetadata } from '@/utils/generateMetaData';
import type { Metadata, Viewport } from 'next';
import { ReactNode } from 'react';
import './globals.css';

/* Google Analytics 4. Only on the live site, so demo/local builds don't add test visits. */
const GA_ID = 'G-46RGP52QYD';
const IS_LIVE_SITE = DEFAULT_URL === 'https://activ8.asia/';

export const metadata: Metadata = {
  ...generateMetadata(),
};

/* the site supports both themes: browsers must not auto-darken it */
export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: '#39184a',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {IS_LIVE_SITE && (
          <>
            {/* Google tag (gtag.js) */}
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`,
              }}
            />
          </>
        )}
      </head>
      <body className={`${figtree.variable} ${poppins.variable} antialiased`}>
        <SiteSchema />
        <ThemeProvider>
          <AppContextProvider>
            <SmoothScrollProvider>
              <HeaderWrapper />

              {children}
              <Footer />
              <ScrollTriggerRefresh />
            </SmoothScrollProvider>
          </AppContextProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
