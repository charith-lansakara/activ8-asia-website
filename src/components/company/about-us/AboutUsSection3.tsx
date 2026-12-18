import RevealAnimation from '@/components/animation/RevealAnimation';
import { cn } from '@/utils/cn';

const items = [
  {
    label: 'Mission',
    title: 'Empowering Dreams.',
    text: 'We help businesses and people reach their full potential through innovative, reliable outsourcing services.',
  },
  {
    label: 'Vision',
    text: 'To empower businesses worldwide with outsourcing solutions that let them focus on what they do best.',
  },
];

const AboutUsSection3 = ({ className }: { className?: string }) => {
  return (
    <section
      className={cn('dark:bg-background-6 bg-white py-16 md:py-20 lg:py-24', className)}
      aria-labelledby="mission-vision-heading">
      <div className="main-container">
        <RevealAnimation delay={0.1}>
          <h2
            id="mission-vision-heading"
            className="dark:text-accent text-neutral-dark mb-10 text-center text-[34px] leading-[1.05] font-extrabold tracking-[-0.03em] md:mb-14 md:text-[44px] xl:text-[52px]">
            Our Mission and Vision
          </h2>
        </RevealAnimation>

        <div className="mx-auto grid max-w-[1000px] grid-cols-1 gap-5 md:grid-cols-2">
          {items.map((item, index) => (
            <RevealAnimation key={item.label} delay={0.2 + index * 0.1}>
              <article
                className={cn(
                  'relative h-full overflow-hidden rounded-[24px] p-8 md:p-10',
                  index === 0
                    ? 'bg-brand-secondary-100 dark:bg-brand-primary-900'
                    : 'from-brand-primary-700 via-brand-primary to-brand-primary bg-gradient-to-br text-white',
                )}>
                <p
                  className={cn(
                    'mb-4 text-[11px] font-bold tracking-[0.14em] uppercase',
                    index === 0 ? 'text-brand-secondary-dark' : 'text-brand-cta',
                  )}>
                  {item.label}
                </p>
                {item.title && (
                  <h3
                    className={cn(
                      'mb-3 text-2xl font-bold tracking-[-0.01em] md:text-[28px]',
                      index === 0 ? 'dark:text-accent text-neutral-dark' : 'text-white',
                    )}>
                    {item.title}
                  </h3>
                )}
                <p
                  className={cn(
                    'text-base leading-relaxed md:text-lg',
                    index === 0 ? 'dark:text-accent/70 text-neutral-dark/70' : 'text-white/85',
                  )}>
                  {item.text}
                </p>
              </article>
            </RevealAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection3;
