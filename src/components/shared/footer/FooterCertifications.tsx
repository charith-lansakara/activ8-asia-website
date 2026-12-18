import { cn } from '@/utils/cn';
import Image from 'next/image';
import Link from 'next/link';

interface Certification {
  label: string;
  src: string;
}

// ⚠ Confirm Activ8 actually holds each of these before launch
const certifications: Certification[] = [
  { label: 'Proud 3cx Partner', src: '/images/footer/3cx.png' },
  { label: 'Platinum Awards', src: '/images/footer/platinum.png' },
  { label: 'Great Place to Work', src: '/images/footer/gptw.png' },
];

const Badge = ({ label, src, cta }: Certification & { cta?: boolean }) => (
  <li className="group relative">
    <div
      className={cn(
        'relative flex size-[92px] items-center justify-center overflow-hidden rounded-3xl border border-white bg-white/80 p-3 shadow-[0_6px_18px_rgba(57,24,74,0.06)] transition-all duration-300 group-hover:-translate-y-1 md:size-[112px] md:p-3.5 dark:border-white/10 dark:bg-brand-primary-700',
        cta
          ? 'group-hover:shadow-[0_14px_30px_rgba(252,71,71,0.18)]'
          : 'group-hover:shadow-[0_14px_30px_rgba(127,68,159,0.20)]',
      )}>
      <span
        className={cn(
          'absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-300 group-hover:scale-x-100',
          cta ? 'from-brand-cta to-brand-secondary' : 'from-brand-secondary-dark to-brand-cta',
        )}
        aria-hidden="true"
      />
      {/* dark mode: badge shown as a light monochrome mark (its white background drops out) */}
      <div className="relative size-full grayscale-[5%] transition-all duration-300 group-hover:grayscale-0 dark:mix-blend-screen dark:grayscale dark:invert dark:group-hover:grayscale">
        <Image src={src} alt={label} fill sizes="(min-width: 768px) 90px, 72px" className="object-contain" />
      </div>
    </div>
    {/* tooltip */}
    <span className="from-brand-primary-900 to-brand-primary pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 translate-y-1 rounded-lg bg-gradient-to-br px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
      {label}
    </span>
  </li>
);

const FooterCertifications = () => {
  return (
    <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
        <p className="text-secondary/50 flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase">
          <span className="from-brand-secondary-dark to-brand-cta h-px w-6 bg-gradient-to-r" aria-hidden="true" />
          Certified &amp; Compliant
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {certifications.map((cert, i) => (
            <Badge key={cert.label} {...cert} cta={i % 2 === 1} />
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-5">
        <Link
          href="/privacy-policy"
          className="footer-link text-secondary/75 text-tagline-2 before:bg-brand-secondary-dark hover:text-brand-secondary-dark">
          Privacy Policy
        </Link>
        <span className="bg-brand-cta/40 size-1 rounded-full" aria-hidden="true" />
        <Link
          href="/terms-conditions"
          className="footer-link text-secondary/75 text-tagline-2 before:bg-brand-cta hover:text-brand-cta">
          Terms & Conditions
        </Link>
      </div>
    </div>
  );
};

export default FooterCertifications;
