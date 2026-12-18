import type { Metadata } from 'next';

/* ---------------------------------------------------------------------------
 * Site-wide SEO defaults for Activ8 Asia.
 * Every page spreads `defaultMetadata` (or calls `generateMetadata()`), then
 * overrides `title` / `description` with its own copy.
 * ------------------------------------------------------------------------- */

export const SITE_NAME = 'Activ8 Asia';

// Site origin: canonical URLs, Open Graph URLs and relative image paths (og:image) resolve against this.
// It is read at build time (static export), so each environment gets links to ITS OWN domain:
//   demo build:        NEXT_PUBLIC_SITE_URL=https://demo.activ8.asia npm run build
//   production build:  NEXT_PUBLIC_SITE_URL=https://activ8.asia npm run build   (or leave it unset)
const PRODUCTION_URL = 'https://activ8.asia';
export const DEFAULT_URL = `${(process.env.NEXT_PUBLIC_SITE_URL || PRODUCTION_URL).replace(/\/+$/, '')}/`;

export const DEFAULT_TITLE = 'Activ8 Asia | BPO & Customer Experience Outsourcing from Sri Lanka';

export const DEFAULT_DESCRIPTION =
  'Activ8 Asia is a Sri Lanka based BPO and customer experience partner for businesses in the USA, UK and Australia. Back office operations, accounting and finance, data processing and customer support teams that cut costs and scale with you.';

// Social share image (1200 x 630). Place the file at public/images/og-image.jpeg
export const DEFAULT_IMAGE_URL = '/images/og-image.jpeg';
export const DEFAULT_IMAGE_ALT = 'Activ8 Asia: BPO and customer experience outsourcing from Sri Lanka';

export const DEFAULT_KEYWORDS = [
  'Activ8 Asia',
  'BPO Sri Lanka',
  'business process outsourcing',
  'outsourcing company Sri Lanka',
  'customer experience outsourcing',
  'back office outsourcing',
  'accounting and finance outsourcing',
  'data processing services',
  'offshore staffing',
  'BPO for USA',
  'BPO for UK',
  'BPO for Australia',
];

const defaultMetadata: Metadata = {
  metadataBase: new URL(DEFAULT_URL),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: DEFAULT_KEYWORDS,
  authors: [{ name: SITE_NAME, url: DEFAULT_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'Business Process Outsourcing',
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_GB',
    url: DEFAULT_URL,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: DEFAULT_IMAGE_URL, width: 1200, height: 630, alt: DEFAULT_IMAGE_ALT }],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_IMAGE_URL],
  },
};

const generateMetadata = (title?: string, description?: string, canonicaUrl?: string, imageUrl?: string): Metadata => {
  return {
    ...defaultMetadata,
    title: title ?? defaultMetadata.title,
    description: description ?? defaultMetadata.description,
    alternates: {
      canonical: canonicaUrl,
    },
    openGraph: {
      ...defaultMetadata.openGraph,
      title: title ?? defaultMetadata.openGraph?.title,
      description: description ?? defaultMetadata.openGraph?.description,
      url: canonicaUrl ?? defaultMetadata.openGraph?.url,
      images: imageUrl
        ? [{ url: imageUrl, width: 1200, height: 630, alt: title ?? DEFAULT_IMAGE_ALT }]
        : defaultMetadata.openGraph?.images,
    },
    twitter: {
      ...defaultMetadata.twitter,
      title: title ?? defaultMetadata.twitter?.title,
      description: description ?? defaultMetadata.twitter?.description,
      images: imageUrl ? [imageUrl] : defaultMetadata.twitter?.images,
    },
  };
};

export { defaultMetadata, generateMetadata };