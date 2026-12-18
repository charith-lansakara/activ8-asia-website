import type { ClientTestimonial } from '@/data/testimonials';

/* ================= Shared ================= */

export interface ICta {
  label: string;
  href: string;
}

export interface IHeroHeading {
  before: string;
  highlight?: string;
  after?: string;
}

export interface ISolutionCard {
  title: string;
  description: string;
  icon: string;
  tags?: string[];
  linkLabel?: string;
}

/** Lean card shape used by the L1 practices grid */
export interface ISolutionL2Card extends ISolutionCard {
  slug: string;
}

/* ================= Level 2 ================= */

export interface IL2Hero {
  badge: string;
  heading: IHeroHeading;
  description: string;
  image: string;
  alt: string;
  primaryCta: ICta;
  secondaryCta?: ICta;
  statCard?: { value: string; label: string };
}

export interface IL2Overview {
  badge: string;
  heading: string;
  description: string;
  image: string;
  alt: string;
  points: string[];
}

export interface IL2CapabilityItem {
  slug: string; // L3 slug → /solutions/<l2-slug>/<slug>
  title: string;
  heading: string;
  description: string;
  ctaLabel: string;
  icon: string;
}

export interface IL2Capabilities {
  badge: string;
  heading: string;
  description?: string;
  initialCount?: number;
  items: IL2CapabilityItem[];
}

export interface IL2Process {
  badge: string;
  heading: string;
  steps: { title: string; description: string }[];
}

export interface IL2Outcomes {
  badge?: string;
  heading: string;
  description?: string;
  items: { title: string; description: string; icon: string }[];
}

export interface IL2Testimonials {
  badge: string;
  heading: string;
  /** filled at build time from src/data/testimonials.ts (best match for the page first) */
  items?: ClientTestimonial[];
}

export interface IL2Cta {
  heading: string;
  description: string;
  button: ICta;
}

/* ---------- shared: email lead capture + compact FAQ ---------- */

export interface IL2LeadCapture {
  placeholder: string;
  submitLabel: string;
  promises?: string[];
  successMessage?: string;
  /** subject line of the lead email sent to the team */
  subject?: string;
  bookingCta?: { prefix?: string; label: string; href: string };
}

export interface IL2AnswerBlock {
  question: string;
  lead: string; // bold opening sentence (answer-first for AI search)
  body?: string;
}

export interface IL2QuickFaqItem {
  question: string;
  answer: string; // supports [label](href) links
}

/* ---------- CX: Agentic AI Customer Service ---------- */

export interface IL2AgenticAi {
  badge: string;
  heading: IHeroHeading;
  answer: IL2AnswerBlock;
  points: string[];
  form: IL2LeadCapture & { liveBadge?: string; heading: string; description?: string };
  tasks?: { heading: string; items: string[] };
  steps: {
    heading: string;
    items: { title: string; tag?: string; icon?: string; description: string }[];
  };
  faq?: IL2QuickFaqItem[];
}

/* ---------- Managed: Smarter Operations ---------- */

export interface IL2SmarterOps {
  badge: string;
  heading: IHeroHeading;
  answer: IL2AnswerBlock;
  form: IL2LeadCapture;
  benefits: { value: string; label: string; title: string; description: string }[];
  models?: {
    heading: string;
    items: string[];
    link?: { prefix?: string; label: string; suffix?: string; href: string };
  };
  faq?: IL2QuickFaqItem[];
}

export interface ISolutionL2 {
  slug: string;
  title: string;
  order: number;
  metaTitle: string;
  metaDescription: string;
  card: ISolutionCard;
  hero: IL2Hero;
  overview: IL2Overview;
  capabilities: IL2Capabilities;
  process: IL2Process;
  agenticAi?: IL2AgenticAi;
  outcomes?: IL2Outcomes;
  smarterOps?: IL2SmarterOps;
  midCta?: IL2Cta;
  testimonials?: IL2Testimonials;
  faq?: IL2Faq;
  cta: IL2Cta;
}

export interface IL2Faq {
  badge: string;
  heading: string;
  items: { question: string; answer: string }[]; // answer supports [label](href) links
}

/* ================= Level 3 ================= */

export interface IL3Hero {
  badge: string;
  heading: IHeroHeading;
  description: string;
  image: string;
  alt: string;
  primaryCta: ICta;
  secondaryCta?: ICta;
  liveBadge?: string;
  floatingStat?: { value: string; label: string; icon?: string };
}

export interface IL3Card {
  title?: string; // defaults to the page title
  heading: string;
  description: string;
  ctaLabel?: string; // defaults to "Explore <title>"
  icon: string;
}

export interface IL3Stat {
  label: string;
  number?: number;
  prefix?: string;
  suffix?: string;
  display?: string; // static value, no count-up
}

export interface IL3WhyCard {
  eyebrow: string;
  title: string;
  description?: string;
  pointIcon?: 'check' | 'cross'; // default: check
  points: string[];
}

export interface IL3Why {
  badge: string;
  heading: string;
  lightCard: IL3WhyCard;
  darkCard: IL3WhyCard;
  cta?: ICta;
  description?: string;
}

export interface IL3WhatYouGet {
  badge: string;
  heading: string;
  description?: string;
  image: string;
  alt: string;
  features: { title: string; description: string; icon: string }[];
}

export interface IL3Proof {
  badge: string;
  heading: string;
  /** filled at build time from src/data/testimonials.ts (best match for the page) */
  testimonial?: { quote: string; name: string; role: string };
  stat: { value: string; label: string; note?: string };
}

export interface IL3Faq {
  badge: string;
  heading: string;
  items: { question: string; answer: string }[]; // answer supports [label](href) links
}

export interface IL3RelatedItem {
  slug: string;
  title: string;
  description: string;
  icon: string;
  ctaLabel?: string;
}

export interface IL3QuoteForm {
  badge: string;
  heading: string;
  description: string;
  promises: string[];
  formTitle: string;
  submitLabel: string;
  successMessage: string;
  seatOptions?: string[];
  seatsLabel?: string;
  messageLabel?: string;
}

export interface IL3Cta {
  heading: string;
  description: string;
  primaryButton: ICta;
  secondaryButton?: ICta;
}

export interface ISolutionL3 {
  template?: 'default';
  slug: string;
  parentSlug: string;
  title: string;
  order?: number;
  card?: IL3Card;
  metaTitle: string;
  metaDescription: string;
  hero: IL3Hero;
  stats: IL3Stat[];
  why: IL3Why;
  midCta?: IL3Cta;
  midCtaPosition?: 'afterWhy' | 'afterWhatYouGet';
  whatYouGet: IL3WhatYouGet;
  process: IL2Process;
  proof?: IL3Proof;
  testimonials?: IL2Testimonials;
  faq: IL3Faq;
  related?: { heading: string; slugs?: (string | IL3RelatedRef)[] };
  quoteForm: IL3QuoteForm;
  cta: IL3Cta;
}

export interface IL3RelatedRef {
  slug: string;
  title?: string; // fallback when the sibling L3 file doesn't exist yet
  icon?: string; // fallback when the sibling L3 file doesn't exist yet
  description?: string;
  ctaLabel?: string;
}
/* ================= Level 3: AI template (template: ai) ================= */

export interface IL3AiSectionHeading {
  badge?: string;
  heading: string;
  highlight?: string; // part of `heading` shown in the gradient
  description?: string;
}

export interface IL3AiChatMessage {
  from: 'customer' | 'agent' | 'action' | 'handover';
  label?: string;
  text: string;
  initials?: string; // handover avatar
}

export interface IL3AiHero {
  badge: string;
  heading: IHeroHeading;
  answer: IL2AnswerBlock;
  points?: string[];
  chips?: { heading: string; items: string[] };
  /** inline = under the copy (left), card = form card on the right */
  form: IL2LeadCapture & { placement?: 'inline' | 'card'; badge?: string; heading?: string; description?: string };
  chat?: {
    title: string;
    status?: string;
    messages: IL3AiChatMessage[];
    badges?: { value: string; label: string }[]; // max 2 floating stats
  };
  dashboard?: {
    title: string;
    tag?: string;
    stats: { value: string; label: string }[];
    bar?: { label: string; endLabel?: string; split: number; legend: string[] }; // split = % shown in purple
    update?: { initials: string; label: string; text: string };
  };
}

export interface IL3AiFeatures extends IL3AiSectionHeading {
  columns?: 2 | 3;
  items: {
    icon: string;
    tag?: string;
    tagHref?: string;
    eyebrow: string;
    title: string;
    description: string;
    outcome?: string;
  }[];
  included?: { heading: string; items: string[] };
}

export interface IL3AiSplit extends IL3AiSectionHeading {
  cards: { initials: string; title: string; items: string[] }[];
  note?: string;
}

export interface IL3AiSteps extends IL3AiSectionHeading {
  items: { title: string; description: string; note?: string }[];
}

export interface IL3AiFaq extends Partial<IL3AiSectionHeading> {
  items: IL2QuickFaqItem[];
}

export interface IL3AiAssessment {
  badge: string;
  heading: string;
  highlight?: string;
  description: string;
  points: string[];
  selects: { label: string; options: string[] }[];
  submitLabel: string;
  subject?: string;
  note?: string;
  successMessage: string;
}

export interface ISolutionL3Ai {
  template: 'ai';
  slug: string;
  parentSlug: string;
  title: string;
  order?: number;
  card?: IL3Card;
  metaTitle: string;
  metaDescription: string;
  hero: IL3AiHero;
  features: IL3AiFeatures;
  split?: IL3AiSplit;
  steps?: IL3AiSteps;
  faq?: IL3AiFaq;
  assessment: IL3AiAssessment;
}

/** Any L3 page: the default layout or the AI template */
export type ISolutionL3Page = ISolutionL3 | ISolutionL3Ai;
