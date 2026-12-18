import FaqsHero from '@/components/resources/faqs/FaqsHero';
import FaqsSection1 from '@/components/resources/faqs/FaqsSection1';

import { PageSchema } from '@/components/shared/JsonLd';
import { pageMetadata } from '@/utils/seo';
import { Metadata } from 'next';

export const metadata: Metadata = pageMetadata('/resources/faqs/');

const page = () => {
  return (
    <main className="bg-white">
      <PageSchema route="/resources/faqs/" />
      <FaqsHero />
      <FaqsSection1 />
    </main>
  );
};

export default page;
