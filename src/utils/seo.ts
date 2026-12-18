import seoData from '@/data/seo/pageSeo.json';
import { DEFAULT_IMAGE_ALT, DEFAULT_IMAGE_URL, DEFAULT_URL, SITE_NAME, defaultMetadata } from '@/utils/generateMetaData';
import fs from 'fs';
import type { Metadata } from 'next';
import path from 'path';

/* ---------------------------------------------------------------------------
 * Per-page SEO (title, description, robots, canonical, Open Graph, Twitter,
 * JSON-LD) from "Activ8_Asia_On-Page_Metadata_Schema.xlsx".
 *
 * Data: src/data/seo/pageSeo.json, keyed by the page's route (with trailing slash).
 * Server-only (uses fs to check that share images exist). Import it from
 * page.tsx / layout.tsx files only, never from a 'use client' component.
 * ------------------------------------------------------------------------- */

export interface PageSeo {
  sheet: string;
  title: string;
  description: string;
  robots: string | null;
  keywords: string[];
  og: {
    title: string;
    description: string;
    type: string;
    locale: string;
    imageFile: string | null;
    imageAlt: string | null;
  };
  twitter: { title: string; description: string; imageAlt: string | null };
  imageAlts: { file: string; alt: string }[];
  schema: Record<string, unknown>[];
}

interface SeoData {
  site: { organization: Record<string, unknown>; website: Record<string, unknown> };
  pages: Record<string, PageSeo>;
}

const data = seoData as unknown as SeoData;

/** The spreadsheet uses https://activ8.asia as the domain; DEFAULT_URL wins if it ever changes. */
const SHEET_ORIGIN = 'https://activ8.asia';
const SITE_ORIGIN = DEFAULT_URL.replace(/\/$/, '');

/** Social share images live in public/images/og/ using the file names from the spreadsheet. */
const OG_DIR = '/images/og/';

const publicFileExists = (urlPath: string) => {
  try {
    return fs.existsSync(path.join(process.cwd(), 'public', urlPath));
  } catch {
    return false;
  }
};

/** "/company/about-us" → "/company/about-us/" (matches trailingSlash: true) */
export const normalizeRoute = (route: string) => {
  const clean = `/${route}`.replace(/\/{2,}/g, '/');
  return clean.endsWith('/') ? clean : `${clean}/`;
};

export const getPageSeo = (route: string): PageSeo | null => data.pages[normalizeRoute(route)] ?? null;

export const absoluteUrl = (route: string) => `${SITE_ORIGIN}${normalizeRoute(route)}`;

/** "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large" → Metadata['robots'] */
const parseRobots = (value: string | null): Metadata['robots'] => {
  if (!value) return defaultMetadata.robots;
  const parts = value.split(',').map((p) => p.trim().toLowerCase());
  const index = !parts.includes('noindex');
  const follow = !parts.includes('nofollow');
  const directive = (key: string) => parts.find((p) => p.startsWith(`${key}:`))?.split(':')[1];
  const snippet = directive('max-snippet');
  const video = directive('max-video-preview');
  const image = directive('max-image-preview') as 'none' | 'standard' | 'large' | undefined;
  return {
    index,
    follow,
    googleBot: {
      index,
      follow,
      ...(snippet !== undefined && { 'max-snippet': Number(snippet) }),
      ...(video !== undefined && { 'max-video-preview': Number(video) }),
      ...(image && { 'max-image-preview': image }),
    },
  };
};

/** page image → site default image → none (never points at a file that doesn't exist) */
const shareImage = (seo: PageSeo | null): { url: string; alt: string } | null => {
  if (seo?.og.imageFile && publicFileExists(`${OG_DIR}${seo.og.imageFile}`)) {
    return { url: `${OG_DIR}${seo.og.imageFile}`, alt: seo.og.imageAlt ?? DEFAULT_IMAGE_ALT };
  }
  if (publicFileExists(DEFAULT_IMAGE_URL)) return { url: DEFAULT_IMAGE_URL, alt: DEFAULT_IMAGE_ALT };
  return null;
};

interface Fallback {
  title?: string;
  description?: string;
}

/**
 * Full Metadata for a route. Uses the spreadsheet values when the route has a tab,
 * otherwise the fallback title/description (e.g. markdown frontmatter) with the same
 * canonical / Open Graph / Twitter structure, so every page shares correctly.
 */
export const pageMetadata = (route: string, fallback: Fallback = {}): Metadata => {
  const seo = getPageSeo(route);
  const url = absoluteUrl(route);

  const title = seo?.title ?? fallback.title ?? (defaultMetadata.title as string);
  const description = seo?.description ?? fallback.description ?? (defaultMetadata.description as string);
  const image = shareImage(seo);

  return {
    ...defaultMetadata,
    title,
    description,
    ...(seo && { keywords: seo.keywords }),
    robots: parseRobots(seo?.robots ?? null),
    alternates: { canonical: url },
    openGraph: {
      ...defaultMetadata.openGraph,
      type: 'website',
      locale: seo?.og.locale ?? 'en_GB',
      siteName: SITE_NAME,
      url,
      title: seo?.og.title ?? title,
      description: seo?.og.description ?? description,
      images: image ? [{ url: image.url, width: 1200, height: 630, alt: image.alt }] : [],
    },
    twitter: {
      ...defaultMetadata.twitter,
      card: 'summary_large_image',
      title: seo?.twitter.title ?? title,
      description: seo?.twitter.description ?? description,
      images: image ? [{ url: image.url, alt: image.alt }] : [],
    },
  };
};

const withSiteOrigin = <T,>(value: T): T =>
  SITE_ORIGIN === SHEET_ORIGIN ? value : (JSON.parse(JSON.stringify(value).split(SHEET_ORIGIN).join(SITE_ORIGIN)) as T);

/** JSON-LD blocks for one page (WebPage, BreadcrumbList, Service, ItemList, LocalBusiness, …) */
export const getPageSchema = (route: string): Record<string, unknown>[] =>
  withSiteOrigin(getPageSeo(route)?.schema ?? []);

/** Organization + WebSite JSON-LD, rendered once site-wide from the root layout */
export const getSiteSchema = (): Record<string, unknown>[] =>
  withSiteOrigin([data.site.organization, data.site.website]);
