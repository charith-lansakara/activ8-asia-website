import Link from 'next/link';
import { ReactNode } from 'react';
import RevealAnimation from '../animation/RevealAnimation';

/*
 * ⚠ DRAFT LEGAL TEXT. Written as a sensible starting point for a Sri Lanka based BPO company's website terms.
 * CLIENT / THEIR LAWYER TO REVIEW AND APPROVE before launch, especially: Governing Law (section 14),
 * Limitation of Liability (section 10) and anything that should reference the client's standard service agreement.
 */

interface PolicySection {
  id: string;
  title: string;
  paragraphs?: string[];
  listIntro?: string;
  items?: string[];
  note?: string; // highlighted statement shown after the list
  outro?: ReactNode;
  cta?: { href: string; label: string };
}

const linkClass =
  'text-brand-secondary-dark dark:text-brand-secondary-light font-semibold underline-offset-4 hover:underline';

const sections: PolicySection[] = [
  {
    id: 'acceptance',
    title: 'Acceptance of Terms',
    paragraphs: [
      'These Terms & Conditions (“Terms”) apply to your access to and use of the Activ8 Asia website at activ8.asia (the “Website”). By visiting, browsing or using the Website, you confirm that you have read, understood and agreed to these Terms.',
      'If you do not agree with any part of these Terms, please stop using the Website.',
    ],
  },
  {
    id: 'about-us',
    title: 'About Activ8 Asia',
    paragraphs: [
      'The Website is owned and operated by Activ8 Asia (Pvt) Ltd., a Business Process Outsourcing (BPO) company based in Colombo, Sri Lanka. In these Terms, “we,” “our” and “us” refer to Activ8 Asia (Pvt) Ltd., and “you” refers to anyone who visits or uses the Website.',
      '“Services” means the customer experience, BPO, operational enablement and managed operations services we describe on the Website or provide to clients under a written agreement.',
    ],
  },
  {
    id: 'use-of-website',
    title: 'Use of the Website',
    paragraphs: [
      'You may use the Website for lawful purposes only, to learn about Activ8 Asia, explore our Services and get in touch with our team.',
    ],
    listIntro: 'When using the Website, you must not:',
    items: [
      'Use it in any way that breaks a law or regulation, or that is fraudulent or harmful',
      'Attempt to gain unauthorized access to the Website, our systems or any data stored on them',
      'Introduce viruses, malicious code or anything else that could damage or disrupt the Website',
      'Use automated tools such as bots or scrapers to collect content or data without our written permission',
      'Submit false, misleading or impersonating information through our forms',
      'Interfere with other people’s use of the Website or place an unreasonable load on our systems',
    ],
  },
  {
    id: 'services-and-agreements',
    title: 'Our Services and Client Agreements',
    paragraphs: [
      'Information on the Website about our Services is provided for general information only. Descriptions, features and examples may change from time to time and do not form an offer or a contract.',
      'We begin providing Services only once a written agreement, such as a master services agreement, statement of work or service level agreement (SLA), has been agreed and signed by both parties. If anything in these Terms conflicts with a signed agreement, the signed agreement applies to the Services.',
    ],
    outro: (
      <>
        You can learn more about what we offer on our{' '}
        <Link href="/solutions" className={linkClass}>
          Solutions
        </Link>{' '}
        pages.
      </>
    ),
  },
  {
    id: 'enquiries',
    title: 'Enquiries, Quotes and Communications',
    paragraphs: [
      'When you contact us, request a quote or subscribe to updates, you agree to give us accurate and complete information so that we can respond properly.',
      'Any quote, proposal or estimate we provide is a guide only until it is confirmed in a signed agreement. We may contact you using the details you provide to respond to your enquiry. Marketing communications are sent only with your consent, and you can opt out at any time.',
    ],
  },
  {
    id: 'confidentiality',
    title: 'Confidentiality',
    paragraphs: [
      'Please do not send us sensitive or confidential information through the Website’s contact forms or by email until appropriate protections are in place.',
      'Where agreed as part of an engagement, we enter into a non-disclosure agreement (NDA) to protect confidential business information shared during discovery calls and while delivering Services.',
    ],
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property',
    paragraphs: [
      'The Website and everything on it, including text, graphics, logos, images, videos, page layouts and software, belongs to Activ8 Asia (Pvt) Ltd. or its licensors and is protected by applicable intellectual property laws.',
      'You may view and print pages of the Website for your own personal or internal business use. You may not copy, reproduce, modify, distribute, republish or use our content or branding for any other purpose without our prior written permission.',
      'Materials, data and processes that clients provide to us remain the property of the client.',
    ],
  },
  {
    id: 'third-party-links',
    title: 'Third-Party Links and Services',
    paragraphs: [
      'The Website may contain links to third-party websites and may use third-party tools such as analytics or hosting services. We do not control these and are not responsible for their content, availability or privacy practices. Visiting them is at your own risk and subject to their own terms.',
    ],
  },
  {
    id: 'disclaimer',
    title: 'Disclaimer',
    paragraphs: [
      'We take care to keep the information on the Website accurate and up to date, but we do not guarantee that it is complete, current or error free. The Website is provided on an “as is” and “as available” basis.',
      'We do not promise that the Website will always be available, uninterrupted or free from errors or security issues. Nothing on the Website is legal, financial or professional advice.',
    ],
  },
  {
    id: 'limitation-of-liability',
    title: 'Limitation of Liability',
    paragraphs: [
      'To the fullest extent permitted by law, Activ8 Asia (Pvt) Ltd. will not be liable for any indirect, incidental, special or consequential loss or damage, including loss of data, profits or business, arising from your use of, or inability to use, the Website or its content.',
      'Our responsibilities for the Services we deliver to clients are set out in the relevant signed agreement. Nothing in these Terms excludes or limits any liability that cannot be excluded or limited under applicable law.',
    ],
  },
  {
    id: 'indemnity',
    title: 'Your Responsibility',
    paragraphs: [
      'You are responsible for your use of the Website. You agree to compensate us for any loss, claim or expense we reasonably incur because you broke these Terms or misused the Website.',
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy and Data Protection',
    paragraphs: [
      'We value your privacy. How we collect, use, share and protect your personal information is explained in our Privacy Policy, which forms part of these Terms. By using the Website, you acknowledge that you have read it.',
    ],
    cta: { href: '/privacy-policy', label: 'Read our Privacy Policy' },
  },
  {
    id: 'suspension',
    title: 'Suspension and Termination of Access',
    paragraphs: [
      'We may restrict, suspend or end your access to the Website at any time, without notice, if we reasonably believe you have broken these Terms or are using the Website in a way that could harm us, our clients or other users.',
    ],
  },
  {
    id: 'governing-law',
    title: 'Governing Law',
    paragraphs: [
      'These Terms are governed by the laws of Sri Lanka. Any dispute arising from them or from your use of the Website will be subject to the exclusive jurisdiction of the courts of Sri Lanka.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes to These Terms',
    paragraphs: [
      'We may update these Terms from time to time. Changes take effect when they are posted on this page, and the “Last updated” date at the top will show when they were last revised. Continued use of the Website after changes are posted means you accept the revised Terms.',
    ],
  },
  {
    id: 'contact',
    title: 'Contact Us',
    paragraphs: ['If you have any questions about these Terms & Conditions, please contact us:'],
  },
];

const bodyText = 'dark:text-accent/70 text-neutral-dark/70 text-base leading-relaxed md:text-[17px]';

const BulletList = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">
    {items.map((item) => (
      <li key={item} className={`${bodyText} flex gap-3`}>
        <span
          className="from-brand-secondary-dark to-brand-secondary mt-[0.65em] size-1.5 shrink-0 rounded-full bg-gradient-to-br"
          aria-hidden="true"
        />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'size-5',
  'aria-hidden': true,
};

const PinIcon = () => (
  <svg {...iconProps}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
const MailIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);
const PhoneIcon = () => (
  <svg {...iconProps}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
);
const ArrowIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" className="size-4" aria-hidden="true">
    <path
      d="M4 10h12M11 5l5 5-5 5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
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

const TermsConditionContent = () => {
  return (
    <section
      className="dark:bg-background-6 relative overflow-clip bg-white py-16 md:py-20 lg:py-24"
      aria-label="Terms and conditions">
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
                aria-label="Terms and conditions sections"
                className="bg-brand-secondary-50 border-brand-secondary-200 dark:bg-background-5 rounded-[24px] border p-6 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto dark:border-white/10">
                <p className="dark:text-accent text-neutral-dark mb-4 text-lg font-bold">On this page</p>
                <ol className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1">
                  {sections.map((section, index) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="dark:text-accent/80 text-neutral-dark/75 hover:bg-brand-secondary-100 hover:text-brand-secondary-dark focus-visible:ring-brand-secondary flex items-baseline gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none dark:hover:bg-white/10">
                        <span className="text-brand-secondary-dark dark:text-brand-secondary-light w-6 shrink-0 font-bold">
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

          {/* ---------- terms text ---------- */}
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

                    {section.listIntro && <p className={bodyText}>{section.listIntro}</p>}
                    {section.items && <BulletList items={section.items} />}

                    {section.note && (
                      <div className="bg-brand-secondary-50 border-brand-secondary-200 rounded-[20px] border p-5 dark:border-white/10 dark:bg-white/5">
                        <p className="dark:text-accent text-neutral-dark text-base leading-relaxed font-semibold md:text-[17px]">
                          {section.note}
                        </p>
                      </div>
                    )}

                    {section.outro && <p className={bodyText}>{section.outro}</p>}

                    {section.cta && (
                      <Link
                        href={section.cta.href}
                        className="group bg-neutral-dark inline-flex items-center gap-4 rounded-full py-2 pr-2 pl-6 text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_12px_30px_rgba(51,51,51,0.25)]">
                        {section.cta.label}
                        <span className="bg-brand-cta text-neutral-dark flex size-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1">
                          <ArrowIcon />
                        </span>
                      </Link>
                    )}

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

TermsConditionContent.displayName = 'TermsConditionContent';
export default TermsConditionContent;
