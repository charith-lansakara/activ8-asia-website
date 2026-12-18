import RevealAnimation from '@/components/animation/RevealAnimation';
import { ILifeStory } from '@/interface/life';
import { toParagraphs } from '@/utils/life';
import Image from 'next/image';
import Link from 'next/link';

interface Props {
  story: ILifeStory;
}

/* Wraps the `highlight` part of the heading in the brand gradient */
const HeadingText = ({ text, highlight }: { text: string; highlight?: string }) => {
  const i = highlight ? text.indexOf(highlight) : -1;
  if (!highlight || i === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="from-brand-secondary-dark to-brand-cta bg-gradient-to-r bg-clip-text text-transparent">
        {highlight}
      </span>
      {text.slice(i + highlight.length)}
    </>
  );
};

/* Story page: heading, description and main image */
const LifeStoryHero = ({ story }: Props) => {
  const paragraphs = toParagraphs(story.description);

  return (
    <section className="bg-neutral-light dark:bg-background-6 relative pt-[150px] pb-16 md:pb-24 xl:pt-[180px]">
      {/* soft glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="bg-brand-secondary/15 absolute top-24 -left-32 size-96 rounded-full blur-3xl" />
        <span className="bg-brand-cta/10 absolute -right-32 bottom-10 size-96 rounded-full blur-3xl" />
      </div>

      <div className="main-container relative z-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 xl:gap-20">
          {/* text */}
          <div className="max-lg:text-center">
            <RevealAnimation delay={0.1}>
              <Link
                href="/company/life-at-activ8-asia/#life-moments"
                className="text-neutral-dark/60 hover:text-brand-secondary-dark dark:text-accent/60 mb-8 flex w-fit items-center max-lg:mx-auto gap-2 text-sm font-semibold transition-colors duration-300">
                <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true">
                  <path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                All moments
              </Link>
            </RevealAnimation>

            <RevealAnimation delay={0.15}>
              <span className="text-brand-secondary-dark ring-brand-secondary-200 mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold ring-1">
                <span className="bg-brand-cta size-1.5 rounded-full" aria-hidden="true" />
                {story.tag}
              </span>
            </RevealAnimation>

            <RevealAnimation delay={0.2}>
              <h1 className="dark:text-accent text-neutral-dark mb-6 text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:text-[44px] xl:text-[56px]">
                <HeadingText text={story.heading || story.title} highlight={story.highlight} />
              </h1>
            </RevealAnimation>

            <RevealAnimation delay={0.25}>
              <span
                className="from-brand-secondary-dark to-brand-cta mb-8 block h-1 w-16 rounded-full bg-gradient-to-r max-lg:mx-auto"
                aria-hidden="true"
              />
            </RevealAnimation>

            <RevealAnimation delay={0.3}>
              <div className="dark:text-accent/75 text-neutral-dark/75 space-y-5 text-base leading-relaxed md:text-lg">
                {paragraphs.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </RevealAnimation>
          </div>

          {/* main image */}
          <RevealAnimation delay={0.25} direction="left">
            <div className="relative mx-auto w-full max-w-[1190px] pt-4 pr-4 lg:sticky lg:top-32">
              <span className="bg-brand-cta-soft absolute top-0 right-0 h-[85%] w-[85%] rounded-[32px]" aria-hidden="true" />
              <div className="bg-brand-secondary-50 relative aspect-[1190/1280] overflow-hidden rounded-[28px] shadow-[0_30px_70px_rgba(57,24,74,0.18)]">
                <Image
                  src={story.image}
                  alt={story.heading || story.title}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default LifeStoryHero;
