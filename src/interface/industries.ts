/* ================= Shared ================= */

export interface IIndustryCta {
  label: string;
  href: string;
}

export interface IIndustryHeading {
  before: string;
  highlight?: string;
  after?: string;
}

/* ================= Level 2 (industry hub pages) ================= */

/** Section 1: Hero */
export interface IIndustryL2Hero {
  heading: IIndustryHeading;
  lead: string;
  description: string;
  image: string;
  alt: string;
  caption?: string;
  primaryCta: IIndustryCta;
  secondaryCta?: IIndustryCta;
}

/** Section 2: one sub-industry card (points to an L3 page) */
export interface IIndustrySector {
  slug: string; // L3 slug → /industries/<l2-slug>/<slug>/
  title: string;
  descriptor: string;
  description: string;
  chips: string[];
  ctaLabel: string;
  icon: string;
}

export interface IIndustrySectors {
  heading: string;
  highlight?: string; // part of the heading shown in the gradient
  description?: string;
  items: IIndustrySector[];
}

/** Section 3: proof strip */
export interface IIndustryProof {
  heading: string;
  highlight?: string; // part of the heading shown in the gradient
  description?: string;
  badges: { label: string; icon: string }[];
  recognition?: { title: string; description: string };
}

/** Section 4: featured stories */
export interface IIndustryCaseStudy {
  /** id from src/data/testimonials.ts: fills quote, name, role and company */
  testimonial?: string;
  result: string;
  quote: string;
  name: string;
  role: string;
  company?: string;
  href?: string; // link to the full story
  linkLabel?: string; // default "Read the full story"
}

export interface IIndustryStories {
  heading: string;
  highlight?: string; // part of the heading shown in the gradient
  description?: string;
  caseStudy?: IIndustryCaseStudy;
  blog?: {
    title: string;
    teaser: string;
    author?: string; // author or source
    href: string;
    image?: string; // e.g. /images/industries/stories/<slug>.webp (1280x720)
    linkLabel?: string; // default "Read the article"
  };
  topics?: string[];
}

/** Section 5: how it works */
export interface IIndustryProcess {
  heading: string;
  highlight?: string; // part of the heading shown in the gradient
  description?: string;
  steps: { title: string; description: string }[];
  cta?: IIndustryCta;
}

/** Section 6: why choose us */
export interface IIndustryWhy {
  heading: string;
  highlight?: string; // part of the heading shown in the gradient
  points: { label: string; text: string; icon: string }[];
  cta?: IIndustryCta;
}

/** Section 7: security & compliance */
export interface IIndustrySecurity {
  heading: string;
  highlight?: string; // part of the heading shown in the gradient
  description: string;
  regulationsLabel?: string;
  regulations: string[];
  capabilitiesLabel?: string;
  capabilities: string[];
  download?: IIndustryCta;
  cta?: IIndustryCta;
}

/** Section 8: FAQs */
export interface IIndustryFaq {
  badge?: string;
  heading: string;
  highlight?: string; // part of the heading shown in the gradient
  items: { question: string; answer: string }[]; // answer supports [label](href) links
}

/** Section 9: closing CTA & form */
export interface IIndustryContact {
  heading: string;
  highlight?: string; // part of the heading shown in the gradient
  description?: string;
  submitLabel: string;
  industryLabel?: string;
  industryOptions: string[];
  messageLabel?: string;
  successMessage: string;
  offices: { name: string; address?: string; phone: string }[];
  email: string;
}

export interface IIndustryL2 {
  slug: string;
  title: string;
  order: number;
  metaTitle: string;
  metaDescription: string;
  hero: IIndustryL2Hero;
  sectors: IIndustrySectors;
  proof: IIndustryProof;
  stories?: IIndustryStories;
  process: IIndustryProcess;
  why: IIndustryWhy;
  security: IIndustrySecurity;
  faq?: IIndustryFaq;
  contact: IIndustryContact;
  /** card + story shown on the /industries/ main page */
  hub?: IIndustryHub;
}

/** Sector card enriched on the server: is the L3 page built yet? */
export interface IIndustrySectorCard extends IIndustrySector {
  href: string;
  hasPage: boolean;
}

/* ================= Level 1 (industries main page, /industries/) ================= */

/** Result story for one hub, set in the L2 .md (`hub.story`) */
export interface IIndustryHubStory {
  caseStudy?: string; // slug in src/data/case-studies/ → /case-studies/<slug>/
  client: string;
  headline: string;
  summary: string;
  stats?: { value: string; label: string }[]; // shown on the featured (first) story
}

/** Hub card content, set in the L2 .md (`hub`) */
export interface IIndustryHub {
  tag: string; // small label, e.g. "Regulated"
  title: string; // card title (defaults to the L2 title)
  descriptor: string;
  description: string;
  icon: string; // IndustryIcon name
  ctaLabel: string;
  story?: IIndustryHubStory;
}

/** Hub card enriched on the server (sub-industry links come from the L2 `sectors`) */
export interface IIndustryHubCard extends Omit<IIndustryHub, 'story'> {
  slug: string;
  href: string;
  links: { title: string; href: string }[];
}

/** Story card enriched on the server */
export interface IIndustryHubStoryCard extends Omit<IIndustryHubStory, 'caseStudy'> {
  slug: string;
  tag: string; // hub title
  icon: string;
  href?: string; // only when the case study page exists
}

export interface IIndustryL1Hero {
  eyebrow: string;
  heading: IIndustryHeading;
  lead: string;
  description: string;
  image: string; // 1190x1280, same as the L2 hero image
  alt: string;
  primaryCta: IIndustryCta;
  secondaryCta?: IIndustryCta;
  chips: string[]; // "{count}" is replaced with the number of sub-industries
  finder: { title: string; description?: string };
}

export interface IIndustryL1Groups {
  badge?: string;
  heading: string;
  highlight?: string;
  description?: string;
}

export interface IIndustryL1Proof {
  badge?: string;
  heading: string;
  highlight?: string;
  description?: string;
  stats: { value: string; label: string }[];
  award?: { title: string; description?: string };
}

export interface IIndustryL1Adapt {
  badge?: string;
  heading: string;
  highlight?: string;
  description?: string;
  points: { title: string; description: string }[];
  steps: string[];
  cta?: IIndustryCta;
}

export interface IIndustryL1Results {
  badge?: string;
  heading: string;
  highlight?: string;
  description?: string;
  link?: IIndustryCta;
  linkLabel?: string; // per card, default "Read the story"
}

export interface IIndustryL1Faq extends IIndustryFaq {
  description?: string; // shown under the heading
  link?: IIndustryCta; // e.g. "Speak with our team"
}

export interface IIndustryL1 {
  metaTitle: string;
  metaDescription: string;
  hero: IIndustryL1Hero;
  groups: IIndustryL1Groups;
  proof: IIndustryL1Proof;
  adapt: IIndustryL1Adapt;
  results: IIndustryL1Results;
  faq?: IIndustryL1Faq;
  /** industryOptions are optional here: the page fills them from the hub titles + "Other" */
  contact: Omit<IIndustryContact, 'industryOptions'> & { industryOptions?: string[] };
}
