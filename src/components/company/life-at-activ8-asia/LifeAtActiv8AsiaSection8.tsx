import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/Button';

// ⚠ CLIENT TO CONFIRM: where CVs should go (e.g. a careers form page or 'mailto:careers@activ8.asia')
const SEND_CV_HREF = '/company/careers/';

const LifeAtActiv8AsiaSection8 = () => {
  return (
    <section className="dark:bg-background-6 bg-white py-16 md:py-20 lg:py-24" aria-labelledby="life-final-cta-heading">
      <div className="main-container">
        <RevealAnimation delay={0.1}>
          <div className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative overflow-hidden rounded-[32px] bg-gradient-to-br px-6 py-14 text-center md:px-12 md:py-20">
            {/* decorative layers */}
            <span
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                backgroundSize: '22px 22px',
              }}
              aria-hidden="true"
            />
            <span
              className="bg-brand-secondary/30 pointer-events-none absolute -top-24 -left-24 size-80 rounded-full blur-3xl"
              aria-hidden="true"
            />
            <span
              className="bg-brand-cta/25 pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto max-w-[760px]">
              <RevealAnimation delay={0.15}>
                <h2
                  id="life-final-cta-heading"
                  className="mb-5 text-[32px] leading-[1.08] font-extrabold tracking-[-0.03em] text-white md:text-[42px] xl:text-[48px]">
                  Ready to Take the Next Step in{' '}
                  <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text text-transparent">
                    Your Career?
                  </span>
                </h2>
              </RevealAnimation>

              <RevealAnimation delay={0.2}>
                <p className="mx-auto mb-9 max-w-[620px] text-base leading-relaxed text-white/75 md:text-lg">
                  Join Activ8 Asia and grow your skills through learning, professional development and opportunities to
                  progress.
                </p>
              </RevealAnimation>

              <RevealAnimation delay={0.25}>
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <LinkButton
                    href="/company/careers/"
                    btnClass="btn-lg-v2 border-0 !bg-brand-cta !text-white hover:!bg-brand-cta-hover shadow-[0_14px_35px_rgba(252,71,71,0.35)]">
                    View Open Roles
                  </LinkButton>
                  <LinkButton
                    href={SEND_CV_HREF}
                    btnClass="btn-lg-v2 !bg-white/10 !text-white border border-white/40 backdrop-blur hover:!bg-white/20">
                    Send Us Your CV
                  </LinkButton>
                </div>
              </RevealAnimation>
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

LifeAtActiv8AsiaSection8.displayName = 'LifeAtActiv8AsiaSection8';
export default LifeAtActiv8AsiaSection8;
