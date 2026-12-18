import SolutionIcon from '@/components/solutions/SolutionIcon';
import { IL3WhatYouGet } from '@/interface/solutions';
import Image from 'next/image';
import RevealAnimation from '../../animation/RevealAnimation';

interface Props {
  whatYouGet: IL3WhatYouGet;
}

const SolutionL3Section4 = ({ whatYouGet }: Props) => {
  return (
    <section
      className="dark:bg-background-6 bg-neutral-light py-14 md:py-20 lg:py-24"
      aria-labelledby="what-you-get-heading">
      <div className="main-container">
        <div className="flex flex-col items-center gap-y-12 lg:flex-row lg:gap-x-12 xl:gap-x-16">
          {/* ---------- image ---------- */}
          <div className="order-2 w-full lg:order-1 lg:w-[48%] lg:shrink-0">
            <RevealAnimation delay={0.2} direction="left" offset={60}>
              {/* photo — fixed at 1190x1280 */}
              <figure className="bg-neutral-light relative mx-auto aspect-[1190/1280] w-full max-w-[1190px] overflow-hidden rounded-[24px] shadow-[0_24px_60px_rgba(51,51,51,0.12)] lg:mx-0">
                <Image
                  src={whatYouGet.image}
                  alt={whatYouGet.alt}
                  fill
                  sizes="(min-width: 1024px) 1190px, 100vw"
                  className="object-cover"
                />
              </figure>
            </RevealAnimation>
          </div>

          {/* ---------- content ---------- */}
          <div className="order-1 w-full flex-1 text-center lg:order-2 lg:text-left">
            <RevealAnimation delay={0.1}>
              <span className="bg-brand-secondary-100 text-brand-secondary-dark mb-5 inline-block rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] uppercase">
                {whatYouGet.badge}
              </span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h2
                id="what-you-get-heading"
                className="dark:text-accent text-neutral-dark mb-4 text-[32px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[42px] xl:text-[48px]">
                {whatYouGet.heading}
              </h2>
            </RevealAnimation>
            {whatYouGet.description && (
              <RevealAnimation delay={0.3}>
                <p className="dark:text-accent/60 text-neutral-dark/60 mb-8 text-base leading-relaxed">
                  {whatYouGet.description}
                </p>
              </RevealAnimation>
            )}

            <ul className="grid grid-cols-1 gap-3 text-left sm:grid-cols-2 md:gap-4">
              {whatYouGet.features.map((f, index) => (
                <RevealAnimation key={f.title} delay={0.3 + index * 0.06}>
                  <li className="group dark:bg-background-5 border-neutral-dark/6 hover:border-brand-cta/40 flex h-full flex-col rounded-[18px] border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(252,71,71,0.12)] dark:border-white/10">
                    <span className="bg-brand-cta-soft text-brand-cta-dark group-hover:bg-brand-cta group-hover:text-neutral-dark mb-4 flex size-10 items-center justify-center rounded-xl transition-colors duration-300">
                      <SolutionIcon name={f.icon} className="size-[18px]" />
                    </span>
                    <h3 className="dark:text-accent text-neutral-dark mb-1 text-[15px] font-bold">{f.title}</h3>
                    <p className="dark:text-accent/60 text-neutral-dark/60 text-sm leading-relaxed">{f.description}</p>
                  </li>
                </RevealAnimation>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionL3Section4;
