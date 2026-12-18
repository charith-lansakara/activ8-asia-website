import TermsConditionContent from '@/components/terms-conditions/TermsConditionContent';
import TermsConditionHero from '@/components/terms-conditions/TermsConditionHero';
import { pageMetadata } from '@/utils/seo';
import { Metadata } from 'next';

export const metadata: Metadata = pageMetadata('/terms-conditions/', {
  title: 'Terms & Conditions | Activ8 Asia',
  description:
    'The terms that apply when you use the Activ8 Asia website, including use of the site, our services, intellectual property, liability and governing law.',
});

const page = () => {
  return (
    <main className="bg-neutral-light dark:bg-background-6">
      <TermsConditionHero />
      <TermsConditionContent />
    </main>
  );
};

export default page;
