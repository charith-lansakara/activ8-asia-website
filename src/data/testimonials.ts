/* ---------------------------------------------------------------------------
 * Client testimonials: the single source for every testimonial on the site
 * (home, About Us, Solutions hub, solution pillar + solution pages, industry pages).
 *
 * `tags` = solution slugs the quote is most relevant to. Solution pages show the
 * best-matching quotes first (see pickTestimonials), then fill with the rest.
 * Edit a quote here once and it updates everywhere.
 * ------------------------------------------------------------------------- */

export interface ClientTestimonial {
  id: string;
  name: string;
  /** job title + company, as displayed under the name */
  role: string;
  /** job title only (used where company is shown separately) */
  title: string;
  company: string;
  quote: string;
  tags: string[];
}

export const testimonials: ClientTestimonial[] = [
  {
    id: 'dileep-udara-shyamantha',
    name: 'Dileep Udara Shyamantha',
    role: 'Head of Supply, Digital Mobility Solutions Lanka PLC (PickMe)',
    title: 'Head of Supply',
    company: 'Digital Mobility Solutions Lanka PLC (PickMe)',
    quote:
      'We received a customized solution from Activ8 Asia. PickMe Driver Registration is not a common requirement in BPO solutions, so the management team at Activ8 Asia accepted our requirement as a challenge and has been successfully delivering it for more than one year. Along with CX360 consultation, they are driving transformational change in the BPO sector. We highly recommend their ability to deliver efficient, effective, and wide-ranging services for any local or multinational company seeking large and innovative business solutions.',
    tags: [
      'customer-experience-solutions',
      'customer-experience-cx-management',
      'business-process-outsourcing-bpo',
      'administrative-processing',
      'data-processing-and-operational-support',
      'managed-operational-solutions',
      'custom-operational-delivery-models',
      'process-outsourcing-partnerships',
    ],
  },
  {
    id: 'mohamed-arshad',
    name: 'Mohamed Arshad',
    role: 'Head of Customer Service (PickMe)',
    title: 'Head of Customer Service',
    company: 'PickMe',
    quote:
      'We recently started working with Activ8 Asia, and the impact has already been significant. Partnering with them has enhanced the efficiency and performance of our growing driver network. Their structured yet friendly coordination, combined with strong operational processes, has streamlined driver registrations, reactivations, and financial support services. Clear reporting and consistent communication give us full visibility and confidence in our operations. Activ8 Asia has quickly become a trusted extension of our driver success team, supporting our sustainable growth.',
    tags: [
      'customer-experience-solutions',
      'customer-support-services',
      'contact-centre-operations',
      'business-process-outsourcing-bpo',
      'back-office-operations',
      'accounting-and-finance-services',
      'operational-enablement-solutions',
      'reporting-and-operational-analytics',
    ],
  },
  {
    id: 'sadani-naweendra-senadheera',
    name: 'Sadani Naweendra Senadheera',
    role: 'Manager of Customer Service (PickMe)',
    title: 'Manager of Customer Service',
    company: 'PickMe',
    quote:
      'We appreciate the excellent support provided by Activ8 Asia in handling our outbound operations related to driver reactivations and driver care. Their team has consistently demonstrated professionalism, reliability, and flexibility, making them very easy to work with and coordinate alongside our operational requirements. We value the partnership and look forward to continuing this collaboration.',
    tags: [
      'customer-experience-solutions',
      'inbound-and-outbound-operations',
      'contact-centre-operations',
      'customer-support-services',
      'helpdesk-and-customer-engagement-support',
      'omni-channel-customer-operations',
    ],
  },
  {
    id: 'anjana-chandratilake',
    name: 'Anjana Chandratilake',
    role: 'COO – QIB Campus',
    title: 'COO',
    company: 'QIB Campus',
    quote:
      'From day one, the team has been proactive, professional, and focused on results. The support from management was solid throughout, with smooth and easy collaboration.',
    tags: [
      'business-process-outsourcing-bpo',
      'business-support-services',
      'managed-operational-solutions',
      'operational-enablement-solutions',
      'process-optimization-support',
    ],
  },
  {
    id: 'rickaz-ismail',
    name: 'Rickaz Ismail',
    role: 'MD – Swiftcore Ireland',
    title: 'MD',
    company: 'Swiftcore Ireland',
    quote:
      'We initially started with just one agent through Activ8 Asia to support our quantity surveying operation, which is a relatively new area for outsourcing in the Sri Lankan market. Recruiting for QS roles locally was a real challenge at first, but Activ8 Asia handled it exceptionally well from the outset. Their training and onboarding process was thorough, and they didn’t just stop at recruiting. The infrastructure team provided was of a high standard, and their team managed everything from IT to HR seamlessly. Their management was always available and responsive, solving our operational issues and letting us focus on our business through a great experience working with them.',
    tags: [
      'managed-operational-solutions',
      'dedicated-resource-models',
      'scalable-workforce-solutions',
      'custom-operational-delivery-models',
      'process-outsourcing-partnerships',
      'business-process-outsourcing-bpo',
      'business-support-services',
    ],
  },
  {
    id: 'thushanth-rajendran',
    name: 'Thushanth Rajendran',
    role: 'Managing Director – Solo Sri Lankan',
    title: 'Managing Director',
    company: 'Solo Sri Lankan',
    quote:
      'We extend our sincere appreciation and best wishes to Activ8 Asia for their continued support to Solo Lanka Holidays across HR, IT solutions, and connectivity services. For a tourism company operating internationally, reliable IT systems and global connectivity are critical, and Activ8 has been a strong and dependable partner in these areas. As an SME, we value cost-effective partners who truly understand our challenges. Activ8 works as if they are in our own shoes, delivering practical solutions that support our growth. We highly appreciate their IT and 3CX connectivity support and confidently recommend Activ8 Asia as a trusted service partner.',
    tags: [
      'operational-enablement-solutions',
      '3cx-communication-solutions',
      'crm-enablement-services',
      'workflow-automation',
      'ai-enabled-operational-support',
      'managed-operational-solutions',
      'business-support-services',
    ],
  },
];

export const getTestimonial = (id: string): ClientTestimonial => {
  const found = testimonials.find((t) => t.id === id);
  if (!found) throw new Error(`[testimonials] unknown id "${id}"`);
  return found;
};

/**
 * Best-matching testimonials for a page.
 * keys = [specific slug, parent slug, ...]: the first key scores highest.
 * Every testimonial can still appear (fills up to `count`), so pages are never empty.
 */
export const pickTestimonials = (keys: string[], count: number, excludeIds: string[] = []): ClientTestimonial[] =>
  testimonials
    .filter((t) => !excludeIds.includes(t.id))
    .map((t, index) => ({
      t,
      index,
      score: keys.reduce((sum, key, i) => sum + (t.tags.includes(key) ? keys.length - i + 1 : 0), 0),
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, count)
    .map(({ t }) => t);

/** shape used by the existing testimonial components ({ quote, name, role }) */
export const toQuote = ({ quote, name, role }: ClientTestimonial) => ({ quote, name, role });
