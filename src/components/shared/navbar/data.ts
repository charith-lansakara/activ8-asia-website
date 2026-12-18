import { FooterOneData } from '@/interface';
import type { MobileMenuGroup, MobileMenuItem } from '../mobile-menu/MobileMenu';

export type { MobileMenuGroup };

/* ------------------------------------------------------------------ */
/* Types                                                              */
/* ------------------------------------------------------------------ */

export const NAV_ICON_KEYS = [
  'headset',
  'layers',
  'bolt',
  'users',
  'shield',
  'bag',
  'chip',
  'truck',
  'building',
  'info',
  'team',
  'star',
  'briefcase',
  'heart',
  'globe',
  'book',
  'document',
  'chart',
  'glossary',
  'question',
  'scale',
  'compass',
] as const;

export type NavIconKey = (typeof NAV_ICON_KEYS)[number];

export type MenuId = 'solutions' | 'industries' | 'company' | 'resources';

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  description?: string;
  icon?: NavIconKey;
}

/** Built at build time from data/solutions/level-2 + level-3 (see getSolutionsNav.ts) */
export interface SolutionPillar {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  href: string;
  icon: NavIconKey;
  solutions: NavLinkItem[];
}

export interface IndustryGroup {
  id: string; // = L2 slug → /industries/<id>/
  title: string;
  href: string;
  icon: NavIconKey;
  items: NavLinkItem[];
}

export interface PrimaryNavItem {
  id: MenuId;
  label: string;
  href: string;
  match: string[];
  /** true = the top-level label itself navigates to `href` */
  linkable: boolean;
}

/* ------------------------------------------------------------------ */
/* Hubs & primary nav                                                 */
/* ------------------------------------------------------------------ */

export const navHubs = {
  solutions: '/solutions/',
  industries: '/industries/',
  company: '/company/',
  resources: '/resources/',
  contact: '/contact-us/',
} as const;

export const navCta = { label: 'Get started', href: navHubs.contact };

export const primaryNav: PrimaryNavItem[] = [
  { id: 'solutions', label: 'Solutions', href: navHubs.solutions, match: ['/solutions'], linkable: true },
  { id: 'industries', label: 'Industries', href: navHubs.industries, match: ['/industries'], linkable: true },
  { id: 'company', label: 'Company', href: navHubs.company, match: ['/company'], linkable: false },
  { id: 'resources', label: 'Resources', href: navHubs.resources, match: ['/resources', '/case-studies'], linkable: false },
];

/* ------------------------------------------------------------------ */
/* Industries (mega-menu)                                             */
/* ------------------------------------------------------------------ */

/**
 * L2 hub: /industries/<group>/   (src/data/industries/level-2/<group>.md)
 * L3 page: /industries/<group>/<slug>/   (src/data/industries/level-3/<group>/<slug>.md)
 * Until the L3 pages are built, items link to their card on the L2 hub (#industry-<slug>).
 * When an L3 page goes live, add `true` as the third value, e.g. ['fintech-bpo', 'Fintech & Crypto', true].
 */
const ind = (group: string, slug: string, label: string, ready = false): NavLinkItem => ({
  id: slug,
  label,
  href: ready ? `/industries/${group}/${slug}/` : `/industries/${group}/#industry-${slug}`,
});

/** items: [l3Slug, label, ready?] */
const group = (
  id: string,
  title: string,
  icon: NavIconKey,
  items: [slug: string, label: string, ready?: boolean][],
): IndustryGroup => ({
  id,
  title,
  href: `/industries/${id}/`,
  icon,
  items: items.map(([slug, label, ready]) => ind(id, slug, label, ready)),
});

export const industryGroups: IndustryGroup[] = [
  group('regulated-financial', 'Regulated & Financial', 'shield', [
    ['financial-services-bpo', 'Financial Services'],
    ['insurance-outsourcing-services', 'Insurance'],
    ['healthcare-bpo-services', 'Healthcare'],
    ['fintech-bpo', 'Fintech & Crypto'],
  ]),
  group('consumer-commerce', 'Consumer & Commerce', 'bag', [
    ['ecommerce-bpo', 'Retail & E-Commerce'],
    ['travel-hospitality-bpo', 'Travel & Hospitality'],
    ['real-estate-bpo', 'Real Estate & Property Management'],
    ['marketplace-bpo-services', 'Marketplace & Platform Operations'],
  ]),
  group('technology-saas-services', 'Technology & SaaS', 'chip', [
    ['technology-saas-bpo', 'Technology & SaaS'],
    ['professional-services-outsourcing', 'Professional Services'],
    ['telecommunication-bpo', 'Telecommunications'],
    ['education-bpo', 'Education & EdTech'],
  ]),
  group('infrastructure-operations', 'Infrastructure & Operations', 'truck', [
    ['transportation-bpo-services', 'Transportation & Mobility'],
    ['logistics-bpo-services', 'Logistics & Supply Chain'],
    ['builder-support-bpo-services', 'Construction & Builder Support'],
    ['utilities-bpo-services', 'Utilities & Field Services'],
  ]),
];

/* ------------------------------------------------------------------ */
/* Company & Resources (dropdowns)                                    */
/* ------------------------------------------------------------------ */

export const companyLinks: NavLinkItem[] = [
  { id: 'about-us', label: 'About Us', href: '/company/about-us/', description: 'Our story, mission and values', icon: 'info' },
  // { id: 'leadership-team', label: 'Leadership Team', href: '/company/leadership-team/', description: 'The people steering Activ8 Asia', icon: 'team' },
  // { id: 'why-activ8-asia', label: 'Why Activ8 Asia', href: '/company/why-activ8-asia/', description: 'What sets our delivery apart', icon: 'star' },
  { id: 'careers', label: 'Careers', href: '/company/careers/', description: 'Grow your career with us', icon: 'briefcase' },
  { id: 'life-at-activ8-asia', label: 'Life at Activ8 Asia', href: '/company/life-at-activ8-asia/', description: 'Our culture, people and moments', icon: 'team' },
  { id: 'csr-community', label: 'CSR & Community', href: '/company/csr-community/', description: 'How we give back', icon: 'heart' },
  { id: 'global-presence', label: 'Global Presence', href: '/company/global-presence/', description: 'Serving the USA, UK and Australia', icon: 'globe' },
];

export const resourceLinks: NavLinkItem[] = [
  { id: 'blog', label: 'Blog', href: '/resources/blog/', description: 'Ideas on CX, BPO and operations', icon: 'book' },
  { id: 'case-studies', label: 'Case Studies', href: '/resources/case-studies/', description: 'Real results for real clients', icon: 'document' },
  // { id: 'industry-insights', label: 'Industry Insights', href: '/resources/blog/?category=industry', description: 'Sector trends and analysis', icon: 'chart' },
  { id: 'glossary', label: 'Glossary', href: '/resources/glossary/', description: 'Outsourcing terms, explained', icon: 'glossary' },
  { id: 'faqs', label: 'FAQs', href: '/resources/faqs/', description: 'Answers to common questions', icon: 'question' },
  // { id: 'compare', label: 'Compare', href: '/resources/compare/', description: 'Side-by-side model comparisons', icon: 'scale' },
  // { id: 'guides', label: 'Guides', href: '/resources/guides/', description: 'Step-by-step playbooks', icon: 'compass' },
];

/* ------------------------------------------------------------------ */
/* Mobile menu (Solutions group built from the markdown pillars)      */
/* ------------------------------------------------------------------ */

const toMobile = ({ id, label, href, description, icon }: NavLinkItem): MobileMenuItem => ({
  id,
  label,
  href,
  description,
  icon,
});

export const buildMobileMenuData = (pillars: SolutionPillar[]): MobileMenuGroup[] => {
  const solutionCount = pillars.reduce((n, p) => n + p.solutions.length, 0);
  const industryCount = industryGroups.reduce((n, g) => n + g.items.length, 0);

  return [
    {
      id: 'solutions',
      title: 'Solutions',
      icon: 'layers',
      description: `${pillars.length} pillars · ${solutionCount} services`,
      href: navHubs.solutions,
      hrefLabel: 'Explore all solutions',
      submenu: pillars.map((p) => ({
        id: p.id,
        label: p.shortTitle,
        href: p.href,
        description: p.description,
        icon: p.icon,
        children: p.solutions.map(toMobile),
      })),
    },
    {
      id: 'industries',
      title: 'Industries',
      icon: 'building',
      description: `${industryGroups.length} sectors · ${industryCount} industries`,
      href: navHubs.industries,
      hrefLabel: 'Explore all industries',
      childNoun: 'industries',
      // each sector links to its L2 page, with its industries nested inside
      submenu: industryGroups.map((g) => ({
        id: g.id,
        label: g.title,
        href: g.href,
        icon: g.icon,
        children: g.items.map(toMobile),
      })),
    },
   {
      id: 'company',
      title: 'Company',
      icon: 'team',
      description: 'About us, leadership and careers',
      submenu: companyLinks.map(toMobile),
    },
    {
      id: 'resources',
      title: 'Resources',
      icon: 'book',
      description: 'Blog, case studies and FAQs',
      submenu: resourceLinks.map(toMobile),
    },
  ];
};

/* ------------------------------------------------------------------ */
/* Footer (built from the same data as the main nav)                  */
/* ------------------------------------------------------------------ */

/**
 * Footer link columns: Solutions, Industries, Company, Resources.
 * Solutions come from the markdown-generated pillars (solutions-nav.json), the rest
 * from industryGroups / companyLinks / resourceLinks above, so a link added to or
 * hidden from the nav changes the footer automatically.
 */
export const buildFooterColumns = (pillars: SolutionPillar[]): FooterOneData[] => [
  {
    title: 'Solutions',
    links: pillars.map((p) => ({ label: p.shortTitle || p.title, href: p.href })),
  },
  {
    title: 'Industries',
    links: industryGroups.map((g) => ({ label: g.title, href: g.href })),
  },
  {
    title: 'Company',
    links: [
      ...companyLinks.map((l) => ({ label: l.label, href: l.href })),
      { label: 'Contact Us', href: navHubs.contact },
    ],
  },
  {
    title: 'Resources',
    links: resourceLinks.map((l) => ({ label: l.label, href: l.href })),
  },
];