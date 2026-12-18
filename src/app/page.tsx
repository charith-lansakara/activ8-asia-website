import Hero from '@/components/home/Hero';
import Section1 from '@/components/home/Section1';
import Section2 from '@/components/home/Section2';
import Section3 from '@/components/home/Section3';
import DisasterRecoverySection from '@/components/home/DisasterRecoverySection';
import Section4 from '@/components/home/Section4';
import Section5 from '@/components/home/Section5';
import Section6 from '@/components/home/Section6';
import Section7 from '@/components/home/Section7';
import Section8 from '@/components/home/Section8';
import Section9 from '@/components/home/Section9';
import Section10 from '@/components/home/Section10';
import Section11 from '@/components/home/Section11';
import Section12 from '@/components/home/Section12';
import Section13 from '@/components/home/Section13';

import { PageSchema } from '@/components/shared/JsonLd';
import { pageMetadata } from '@/utils/seo';
import { Metadata } from 'next';

export const metadata: Metadata = {
  ...pageMetadata('/'),
  // Google Search Console ownership (home page only, keep it in place)
  verification: { google: 'kWT4dHrWJ9IAfbT2krRKeUGN1gr6HaRfqw3-g7kwzlk' },
};

const page = () => {
  return (
    <main className="bg-white">
      <PageSchema route="/" />
      <Hero />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <DisasterRecoverySection />
      <Section5 />
      <Section6 />
      <Section7 />
      <Section8 />
      <Section9 />
      <Section10 />
      <Section11 />
      <Section13 />
      <Section12 />
    </main>
  );
};

export default page;
