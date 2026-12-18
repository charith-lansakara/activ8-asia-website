import RevealAnimation from '@/components/animation/RevealAnimation';
import Image from 'next/image';

// ⚠ replace with the actual badge image path
const BADGE_SRC = '/images/life-at-activ8-asia/great-place-to-work-badge.png';

// ⚠ CLIENT TO CONFIRM: placeholder survey figures
const surveyStats = [
  { value: '94%', label: 'say this is a great place to work' },
  { value: '92%', label: 'feel proud to tell others they work here' },
  { value: '89%', label: 'feel a strong sense of belonging' },
];

const LifeAtActiv8AsiaSection1 = () => {
  return (
    <section
      className="from-brand-primary-900 via-brand-primary-700 to-brand-primary relative w-full overflow-hidden bg-gradient-to-br py-16 md:py-20 lg:py-24"
      aria-labelledby="gptw-heading">
      {/* dot pattern */}
      <span
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '22px 22px',
        }}
        aria-hidden="true"
      />
      {/* soft glows */}
      <span
        className="bg-brand-secondary/30 pointer-events-none absolute -top-24 -left-24 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <span
        className="bg-brand-cta/25 pointer-events-none absolute -right-24 -bottom-24 size-96 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="main-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* ---------- LEFT: badge ---------- */}
          <div className="lg:col-span-4">
            <RevealAnimation delay={0.1}>
              <div className="relative mx-auto w-fit">
                {/* halo rings */}
                <span
                  className="pointer-events-none absolute inset-[-28px] rounded-[40px] border border-white/10"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute inset-[-56px] rounded-[52px] border border-white/5"
                  aria-hidden="true"
                />

                <div className="relative flex h-[300px] w-[230px] items-center justify-center rounded-[32px] bg-white p-6 shadow-[0_30px_70px_rgba(0,0,0,0.30)] md:h-[340px] md:w-[260px]">
                  <div className="relative size-full">
                    <Image
                      src={BADGE_SRC}
                      alt="Great Place to Work Certified, Sri Lanka, May 2025 to May 2026"
                      fill
                      sizes="260px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </RevealAnimation>
          </div>

          {/* ---------- RIGHT: copy + stats ---------- */}
          <div className="lg:col-span-8">
            <RevealAnimation delay={0.15}>
              <h2
                id="gptw-heading"
                className="mb-5 text-center text-[32px] leading-[1.08] font-extrabold tracking-[-0.03em] text-white md:text-[42px] lg:text-left xl:text-[48px]">
                Certified a{' '}
                <span className="from-brand-secondary-light via-brand-secondary to-brand-cta bg-gradient-to-r via-70% bg-clip-text text-transparent">
                  Great Place to Work For 3 Consecutive Years
                </span>{' '}
                in Sri Lanka
              </h2>
            </RevealAnimation>

            <RevealAnimation delay={0.2}>
              <p className="mx-auto mb-10 max-w-[680px] text-center text-base leading-relaxed text-white/75 md:text-lg lg:mx-0 lg:text-left">
                Activ8 Asia is Great Place to Work Certified in Sri Lanka for April 2026 to April 2027, reflecting employee
                feedback on workplace trust, pride and belonging. The certification highlights our commitment to
                building a positive and people-focused workplace.
              </p>
            </RevealAnimation>

            {/* survey stats */}
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {surveyStats.map((stat, index) => (
                <li key={stat.label}>
                  <RevealAnimation delay={0.25 + index * 0.08} className="h-full">
                    <div className="group h-full rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-colors duration-300 hover:bg-white/10">
                      <p className="to-brand-secondary-light bg-gradient-to-r from-white bg-clip-text text-4xl leading-none font-bold text-transparent md:text-5xl">
                        {stat.value}
                      </p>
                      <span
                        className="bg-brand-cta mt-3 block h-[3px] w-6 rounded-full transition-all duration-300 group-hover:w-10"
                        aria-hidden="true"
                      />
                      <p className="mt-3 text-sm leading-snug text-white/70">{stat.label}</p>
                    </div>
                  </RevealAnimation>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

LifeAtActiv8AsiaSection1.displayName = 'LifeAtActiv8AsiaSection1';
export default LifeAtActiv8AsiaSection1;
