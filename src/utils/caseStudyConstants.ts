/* Client-safe shared content for the case studies module (no fs imports) */

import { IIndustryContact } from '@/interface/industries';

export const CASE_STUDIES_PATH = '/resources/case-studies';
export const caseStudyHref = (slug: string) => `${CASE_STUDIES_PATH}/${slug}/`;

/** id of the contact form section (IndustryL2Section9) */
export const CASE_STUDY_CONTACT_HREF = '#industry-contact';

/** Service filters on the Layer 1 grid, in display order */
export const CASE_STUDY_FILTERS = [
  'Customer Experience',
  'Contact Centre',
  'Customer Support',
  'Inbound & Outbound',
  'Tele Sales',
  'Back Office & Data',
];

/** ⚠ Reply time shown under the forms, e.g. '1 business day'. Leave empty to hide the line. */
export const RESPONSE_TIME = '';

/** Options for "What do you need help with?" (both forms) */
export const CASE_STUDY_SERVICE_OPTIONS = [
  'Customer Experience',
  'Contact Centre Operations',
  'Customer Support',
  'Inbound & Outbound Calls',
  'Tele Sales',
  'Back Office & Data Processing',
  'Verification & Background Checks',
  'Reporting & Analytics',
  'Not sure yet',
];

/** Phone shown in the "Facing a similar challenge?" band */
export const CASE_STUDY_PHONE = '+94 11 222 7888';

/** Default "How Activ8 Asia takes over a new operation" steps (a case study can override them) */
export const DEFAULT_APPROACH = {
  heading: 'How Activ8 Asia takes over a new operation',
  highlight: 'a new operation',
  description:
    'The same four steps sit behind every result on this page. They help a new team get up to speed fast, and keep quality steady as volumes grow.',
  steps: [
    {
      title: 'Learn your process and targets',
      description:
        'We agree on clear goals with you, such as call time, calls answered on time, quality and sales, before we start.',
    },
    {
      title: 'Write clear guides and train the team',
      description:
        'We write step-by-step guides (SOPs) and run weekly and monthly training, so every agent works the same way.',
    },
    {
      title: 'Go live with backup agents',
      description:
        "Trained backup agents are ready from day one, so absences, resignations and busy days don't stop your service.",
    },
    {
      title: 'Review every week and improve',
      description:
        'Weekly quality reviews find what is holding results back. We fix it on a set timeline and share progress with you.',
    },
  ],
};

/** Shared contact form content (heading and description come from each page) */
export const caseStudyContact = (
  heading: string,
  highlight?: string,
  description?: string,
): IIndustryContact => ({
  heading,
  highlight,
  description,
  submitLabel: 'Request a Consultation',
  industryLabel: 'What do you need help with?',
  industryOptions: CASE_STUDY_SERVICE_OPTIONS,
  messageLabel: 'What would you like to improve?',
  successMessage: 'Thanks for reaching out. Our team will come back to you with a plan built around your goals.', // ⚠ CONFIRM response time
  offices: [
    { name: 'Colombo', address: 'No 11, Castle Lane, Colombo 04', phone: '(+94) 1122 27888' },
    { name: 'Kurunegala', address: '160A, Dambulla Rd', phone: '(+94) 37 220 8888' },
    { name: 'United Kingdom', phone: '(+44) 7848 178966' },
    { name: 'Australia', phone: '(+61) 25 503 9290' },
  ],
  email: 'inquiries@activ8.asia',
});
