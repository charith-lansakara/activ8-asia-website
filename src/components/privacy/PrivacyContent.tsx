import Link from 'next/link';
import { ReactNode } from 'react';
import RevealAnimation from '../animation/RevealAnimation';

interface SubSection {
  title: string;
  text?: string;
  items?: string[];
}

interface PolicySection {
  id: string;
  title: string;
  paragraphs?: string[];
  listIntro?: string;
  items?: string[];
  subsections?: SubSection[];
  note?: string; // highlighted statement shown after the list
  outro?: ReactNode;
}

const linkClass =
  'text-brand-secondary-dark dark:text-brand-secondary-light font-semibold underline-offset-4 hover:underline';

const sections: PolicySection[] = [
  {
    id: 'introduction',
    title: 'Introduction',
    paragraphs: [
      'Welcome to Activ8 Asia (In this Privacy Policy, ‘we,’ ‘our,’ and ‘us’ refer to Activ8 Asia.). As a leading Business Process Outsourcing (BPO) partner, we value the trust you place in us. This Privacy Policy outlines how we manage and protect your personal data in accordance with applicable laws and our commitment to integrity and client success.',
    ],
  },
  {
    id: 'information-we-collect',
    title: 'Information We Collect',
    paragraphs: ['We may collect the following types of information:'],
    subsections: [
      {
        title: 'a) Personal Information',
        items: [
          'Name, email address, phone number, company name, job title',
          'Information provided when you contact us, request a quote, or subscribe to updates',
        ],
      },
      {
        title: 'b) Non-Personal Information',
        items: [
          'Browser type, device information, and operating system',
          'IP address and approximate location',
          'Website usage data (pages visited, time spent, referral sources)',
        ],
      },
      {
        title: 'c) Cookies and Tracking Technologies',
        text: 'We use cookies and similar tools to improve user experience, analyze website traffic, and personalize content. You may disable cookies in your browser settings, though some features may not work correctly.',
      },
    ],
  },
  {
    id: 'how-we-use-your-information',
    title: 'How We Use Your Information',
    listIntro: 'We use collected information to:',
    items: [
      'Respond to inquiries and provide requested services',
      'Improve our website and service offerings',
      'Send updates, newsletters, or marketing communications (with your consent)',
      'Ensure compliance with legal obligations and prevent misuse',
    ],
  },
  {
    id: 'data-retention',
    title: 'Data Retention',
    paragraphs: [
      'We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy or as required by law. Once no longer needed, data will be securely deleted or anonymized.',
    ],
  },
  {
    id: 'data-sharing',
    title: 'Data Sharing',
    listIntro: 'We may share information in the following cases:',
    items: [
      'With trusted service providers (e.g., IT, hosting, email services) who support our operations and are bound by confidentiality obligations',
      'When required by law or legal processes',
    ],
    note: 'We do not sell or trade your personal information to third parties for marketing purposes',
  },
  {
    id: 'security',
    title: 'Security',
    paragraphs: [
      'We apply appropriate technical and organizational safeguards to protect your personal data against unauthorized access, alteration, or disclosure.',
    ],
  },
  {
    id: 'your-rights',
    title: 'Your Rights',
    listIntro: 'You may have the right to:',
    items: [
      'Access, correct, or delete your personal data',
      'Object to or restrict processing of your data',
      'Withdraw consent for marketing communications',
    ],
    outro: (
      <>
        To exercise these rights, please{' '}
        <a href="#contact" className={linkClass}>
          contact us using the details below
        </a>
        .
      </>
    ),
  },
  {
    id: 'childrens-privacy',
    title: 'Children’s Privacy',
    paragraphs: [
      'Our services are not intended for individuals under 18. We do not knowingly collect personal data from children. If you believe a child has provided us information, please contact us to have it removed.',
    ],
  },
  {
    id: 'international-transfers',
    title: 'International Transfers',
    paragraphs: [
      'As a Sri Lanka–based company, we may transfer data internationally when required to deliver services. We ensure such transfers are carried out securely and in compliance with applicable data protection laws.',
    ],
  },
  {
    id: 'updates',
    title: 'Updates to This Policy',
    paragraphs: [
      'We may update this Privacy Policy from time to time. Changes will be reflected by the “Last Updated” date. Continued use of our website after updates means you accept the revised policy.',
    ],
  },
  {
    id: 'contact',
    title: 'Contact Us',
    paragraphs: ['If you have any questions or requests regarding this Privacy Policy, please contact us:'],
  },
];

const BulletList = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">
    {items.map((item) => (
      <li
        key={item}
        className="dark:text-accent/70 text-neutral-dark/70 flex gap-3 text-base leading-relaxed md:text-[17px]">
        <span
          className="from-brand-secondary-dark to-brand-secondary mt-[0.65em] size-1.5 shrink-0 rounded-full bg-gradient-to-br"
          aria-hidden="true"
        />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const bodyText = 'dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-[17px]';

const PinIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-5"
    aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
const MailIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-5"
    aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);
const PhoneIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-5"
    aria-hidden="true">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
);
const ShieldIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-5"
    aria-hidden="true">
    <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.4-7.5 9.5-4.3-1.1-7.5-4.9-7.5-9.5V6L12 3z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

const ContactCard = () => (
  <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative mt-6 overflow-hidden rounded-[24px] bg-gradient-to-br p-7 shadow-[0_24px_60px_rgba(57,24,74,0.30)] md:p-9">
    <span
      className="bg-brand-secondary/30 pointer-events-none absolute -top-24 -left-16 size-64 rounded-full blur-3xl"
      aria-hidden="true"
    />
    <span
      className="bg-brand-cta/25 pointer-events-none absolute -right-16 -bottom-24 size-64 rounded-full blur-3xl"
      aria-hidden="true"
    />
    <span
      className="pointer-events-none absolute inset-0 opacity-[0.06]"
      style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
        backgroundSize: '22px 22px',
      }}
      aria-hidden="true"
    />

    <div className="relative z-10">
      <p className="mb-6 text-xl font-bold text-white md:text-2xl">Activ8 Asia (Pvt) Ltd.</p>
      <ul className="space-y-4">
        <li className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
            <PinIcon />
          </span>
          <address className="pt-2 text-base text-white/85 not-italic">
            No 11, Castle Lane, Colombo 04, Sri Lanka
          </address>
        </li>
        <li className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
            <MailIcon />
          </span>
          <p className="pt-2 text-base text-white/85">
            Email:{' '}
            <a
              href="mailto:inquiries@activ8.asia"
              className="hover:text-brand-secondary-light font-semibold text-white underline-offset-4 hover:underline">
              inquiries@activ8.asia
            </a>
          </p>
        </li>
        <li className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
            <PhoneIcon />
          </span>
          <p className="pt-2 text-base text-white/85">
            Phone:{' '}
            <a
              href="tel:+94112227888"
              className="hover:text-brand-secondary-light font-semibold text-white underline-offset-4 hover:underline">
              011 222 7888
            </a>
          </p>
        </li>
      </ul>
    </div>
  </div>
);

const PrivacyContent = () => {
  return (
    <section
      className="dark:bg-background-6 relative overflow-clip bg-white py-16 md:py-20 lg:py-24"
      aria-label="Privacy policy">
      <span
        className="bg-brand-secondary/15 pointer-events-none absolute top-1/3 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 bottom-0 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* ---------- table of contents ---------- */}
          <aside className="lg:col-span-4">
            <RevealAnimation delay={0.1}>
              <nav
                aria-label="Privacy policy sections"
                className="bg-brand-secondary-50 border-brand-secondary-200 dark:bg-background-5 rounded-[24px] border p-6 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto dark:border-white/10">
                <p className="dark:text-accent text-neutral-dark mb-4 text-lg font-bold">On this page</p>
                <ol className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1">
                  {sections.map((section, index) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="dark:text-accent/80 text-neutral-dark/75 hover:bg-brand-secondary-100 hover:text-brand-secondary-dark focus-visible:ring-brand-secondary flex items-baseline gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none dark:hover:bg-white/10">
                        <span className="text-brand-secondary-dark dark:text-brand-secondary-light w-5 shrink-0 font-bold">
                          {index + 1}.
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </RevealAnimation>
          </aside>

          {/* ---------- policy text ---------- */}
          <div className="space-y-12 lg:col-span-8 lg:space-y-14">
            {sections.map((section, index) => (
              <RevealAnimation key={section.id} delay={0.1}>
                <article id={section.id} className="scroll-mt-32" aria-labelledby={`${section.id}-heading`}>
                  <header className="mb-5 flex items-center gap-4">
                    <span className="from-brand-secondary-dark to-brand-secondary flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-base font-extrabold text-white shadow-[0_10px_24px_rgba(57,24,74,0.20)]">
                      {index + 1}
                    </span>
                    <h2
                      id={`${section.id}-heading`}
                      className="dark:text-accent text-neutral-dark text-2xl leading-tight font-extrabold tracking-[-0.02em] md:text-[30px]">
                      {section.title}
                    </h2>
                  </header>

                  <div className="space-y-5">
                    {section.paragraphs?.map((p) => (
                      <p key={p} className={bodyText}>
                        {p}
                      </p>
                    ))}

                    {section.subsections?.map((sub) => (
                      <div
                        key={sub.title}
                        className="dark:bg-background-5 border-brand-secondary-200 rounded-[20px] border bg-white p-6 dark:border-white/10">
                        <h3 className="dark:text-accent text-neutral-dark mb-3 text-lg font-bold tracking-[-0.01em]">
                          {sub.title}
                        </h3>
                        {sub.text && <p className={bodyText}>{sub.text}</p>}
                        {sub.items && <BulletList items={sub.items} />}
                      </div>
                    ))}

                    {section.listIntro && <p className={bodyText}>{section.listIntro}</p>}
                    {section.items && <BulletList items={section.items} />}

                    {section.note && (
                      <div className="bg-brand-secondary-50 border-brand-secondary-200 flex items-start gap-4 rounded-[20px] border p-5 dark:border-white/10 dark:bg-white/5">
                        <span className="from-brand-secondary-dark to-brand-secondary flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white">
                          <ShieldIcon />
                        </span>
                        <p className="dark:text-accent text-neutral-dark pt-1.5 text-base leading-relaxed font-semibold md:text-[17px]">
                          {section.note}
                        </p>
                      </div>
                    )}

                    {section.outro && <p className={bodyText}>{section.outro}</p>}

                    {section.id === 'contact' && <ContactCard />}
                  </div>
                </article>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

PrivacyContent.displayName = 'PrivacyContent';
export default PrivacyContent;
