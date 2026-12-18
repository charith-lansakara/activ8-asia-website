import GlossaryHero from '@/components/resources/glossary/GlossaryHero';
import GlossarySection1 from '@/components/resources/glossary/GlossarySection1';

import { PageSchema } from '@/components/shared/JsonLd';
import { pageMetadata } from '@/utils/seo';
import { Metadata } from 'next';

export const metadata: Metadata = pageMetadata('/resources/glossary/');

const page = () => {
  return (
    <main className="bg-white">
      <PageSchema route="/resources/glossary/" />
      <GlossaryHero />
      <GlossarySection1 />
    </main>
  );
};

export default page;
