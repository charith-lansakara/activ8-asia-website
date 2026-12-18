import RevealAnimation from '@/components/animation/RevealAnimation';
import ContactForm from './ContactForm';
import { CONTACT_EMAIL, contactLocations, toTel } from './contactData';

const headOffice = contactLocations[0].offices[0];

const ContactInfo = () => {
  return (
    <section
      className="bg-neutral-light dark:bg-background-6 relative overflow-hidden pt-[150px] pb-16 md:pb-20 lg:pb-24 xl:pt-[180px]"
      aria-labelledby="contact-heading">
      {/* soft glows */}
      <span
        className="bg-brand-secondary/20 pointer-events-none absolute top-24 -left-32 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/10 pointer-events-none absolute -right-32 bottom-10 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* ---------- LEFT: copy ---------- */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <RevealAnimation instant delay={0.1}>
              <span className="text-tagline-3 bg-brand-secondary-100 text-brand-secondary-dark mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-bold tracking-[0.12em] uppercase">
                <span className="bg-brand-secondary-dark size-1.5 rounded-full" aria-hidden="true" />
                Contact Us
              </span>
            </RevealAnimation>

            <RevealAnimation instant delay={0.15}>
              <h1
                id="contact-heading"
                className="dark:text-accent text-neutral-dark mb-6 text-[40px] leading-[1.04] font-extrabold tracking-[-0.03em] md:text-[54px] xl:text-[62px]">
                Get in Touch:{' '}
                <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
                  Contact Us Today
                </span>
              </h1>
            </RevealAnimation>

            <RevealAnimation instant delay={0.2}>
              <p className="dark:text-accent/70 text-neutral-dark/70 mx-auto mb-8 max-w-[560px] text-base leading-relaxed md:text-lg lg:mx-0">
                Your journey to enhanced business solutions begins here. Our doors at Activ8 Asia are open, and
                we&apos;re eager to hear from you. Whether you have questions about our services, want to discuss a
                potential partnership, or simply need assistance, our team is ready to assist you every step of the way!
              </p>
            </RevealAnimation>

            {/* Let's Innovate Together */}
            <RevealAnimation instant delay={0.25}>
              <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative mx-auto max-w-[560px] overflow-hidden rounded-[24px] bg-gradient-to-br p-6 text-left md:p-7 lg:mx-0">
                <span
                  className="pointer-events-none absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                    backgroundSize: '22px 22px',
                  }}
                  aria-hidden="true"
                />
                <span
                  className="bg-brand-cta/25 pointer-events-none absolute -right-16 -bottom-16 size-48 rounded-full blur-3xl"
                  aria-hidden="true"
                />
                <div className="relative z-10">
                  <p className="mb-2 text-lg font-bold text-white md:text-xl">
                    Let&apos;s{' '}
                    <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text text-transparent">
                      Innovate Together!
                    </span>
                  </p>
                  <p className="text-sm leading-relaxed text-white/75 md:text-[15px]">
                    We believe that the most remarkable achievements are born out of collaboration. Contact us today to
                    explore how our expertise can align with your business objectives. Together, we can unlock new
                    opportunities, fuel growth, and create a brighter future. Don&apos;t hesitate to get in touch. We
                    look forward to starting this transformative journey with you.
                  </p>
                </div>
              </div>
            </RevealAnimation>

            {/* quick contact */}
            <RevealAnimation instant delay={0.3}>
              <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="group border-brand-secondary-200 dark:bg-background-5 inline-flex items-center gap-3 rounded-full border bg-white py-2 pr-5 pl-2 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(127,68,159,0.15)] dark:border-white/10">
                  <span className="bg-brand-secondary-100 text-brand-secondary-dark group-hover:bg-brand-secondary-dark flex size-8 items-center justify-center rounded-full transition-colors duration-300 group-hover:text-white">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2.5" />
                      <path d="M3.5 6.5l8.5 6 8.5-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="dark:text-accent text-neutral-dark">{CONTACT_EMAIL}</span>
                </a>
                <a
                  href={toTel(headOffice.phone)}
                  className="group border-brand-secondary-200 dark:bg-background-5 inline-flex items-center gap-3 rounded-full border bg-white py-2 pr-5 pl-2 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(252,71,71,0.12)] dark:border-white/10">
                  <span className="bg-brand-cta/10 text-brand-cta group-hover:bg-brand-cta flex size-8 items-center justify-center rounded-full transition-colors duration-300 group-hover:text-white">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4" aria-hidden="true">
                      <path
                        d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="dark:text-accent text-neutral-dark">{headOffice.phone}</span>
                </a>
              </div>
            </RevealAnimation>
          </div>

          {/* ---------- RIGHT: form ---------- */}
          <div className="lg:col-span-6">
            <RevealAnimation instant delay={0.2} direction="right" offset={60}>
              <div>
                <ContactForm />
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
