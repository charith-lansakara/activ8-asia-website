/* Case studies: one file per case study in src/data/case-studies/<slug>.md */

export interface ICaseStudyStat {
  value: string; // e.g. "20% → 5%"
  label: string;
}

export interface ICaseStudyLink {
  label: string;
  href: string;
}

/** Before / after bar (bar = width in %, 0 to 100) */
export interface ICaseStudyMetric {
  label: string;
  note?: string; // e.g. "Lower is better"
  before: { label: string; value: string; bar: number };
  after: { label: string; value: string; bar: number };
}

export interface ICaseStudyOperation {
  title: string;
  summary?: string;
  challenge: string[];
  actions: string[]; // "What we did"
  results: string[];
  whyItMatters?: string;
}

export interface ICaseStudy {
  slug: string; // = file name -> /case-studies/<slug>/
  order?: number;
  metaTitle: string;
  metaDescription: string;
  metaKeywords?: string[]; // primary keyword first
  sticky?: string; // sticky bottom bar text on the case study page

  category: string; // short label, e.g. "Mobility" (switcher pills, card header)
  icon?: string; // CaseStudyIcon name: car, pizza, card, sparkle, graduation
  industry: string; // long label, e.g. "Ride-hailing & Transport" (Layer 1 "Pick your industry")
  filters: string[]; // service filters on the Layer 1 grid

  /* Layer 1 card */
  card: {
    title: string;
    client: string; // e.g. "Leading ride-hailing & mobility platform"
    meta?: string; // e.g. "5 operations" (also "What we ran" in the results table)
    short?: string; // e.g. "Ride-hailing platform" (Layer 1 hero strip)
    stat: ICaseStudyStat;
    statShort?: string; // e.g. "of driver sign-up target" (Layer 1 "Pick your industry")
    bandLabel?: string; // Layer 1 hero results band (falls back to stat.label)
    tags?: string[]; // tags shown on the card (falls back to filters)
    highlights: string[];
    moreTitle?: string; // shorter title for "More success stories"
    moreStat?: ICaseStudyStat;
  };

  /* Layer 2 */
  hero: {
    heading: string;
    highlight?: string;
    intro: string;
    topResult: ICaseStudyStat;
    clientNote?: string; // default "Client name kept private"
  };
  facts: { label: string; value: string }[];
  stats: ICaseStudyStat[];
  overview: {
    heading: string;
    highlight?: string;
    paragraphs: string[];
    takeaways: string[];
  };
  services: { intro?: string; items: ICaseStudyLink[] };
  numbers?: { heading?: string; highlight?: string; metrics: ICaseStudyMetric[] };
  operations: {
    badge?: string;
    heading: string;
    highlight?: string;
    intro?: string;
    items: ICaseStudyOperation[];
  };
  approach?: { heading: string; highlight?: string; description?: string; steps: { title: string; description: string }[] };
  glossary?: { heading?: string; highlight?: string; description?: string; items: { term: string; text: string }[] };
  faq?: { badge?: string; heading: string; highlight?: string; items: { question: string; answer: string }[] };
  cta?: { heading?: string; text?: string };
  contact: { heading: string; highlight?: string; description?: string };
}

/** Light version for cards (Layer 1 grid and "More success stories") */
export type ICaseStudyCard = Pick<ICaseStudy, 'slug' | 'category' | 'icon' | 'industry' | 'filters' | 'card'> & {
  operationsCount: number;
};
