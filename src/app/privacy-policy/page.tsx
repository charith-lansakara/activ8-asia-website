import PrivacyContent from '@/components/privacy/PrivacyContent';
import PrivacyHero from '@/components/privacy/PrivacyHero';
import { pageMetadata } from '@/utils/seo';
import { Metadata } from 'next';

export const metadata: Metadata = pageMetadata('/privacy-policy/', {
  title: 'Privacy Policy | Activ8 Asia (Pvt) Ltd',
  description:
    'How Activ8 Asia (Pvt) Ltd. collects, uses, shares and protects your personal information, and the rights you have over your data.',
});

const page = () => {
  return (
    <main className="bg-neutral-light dark:bg-background-6">
      <PrivacyHero />
      <PrivacyContent />
    </main>
  );
};

export default page;
