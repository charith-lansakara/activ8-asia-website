import AboutUsHero from '@/components/company/about-us/AboutUsHero';
import AboutUsSection1 from '@/components/company/about-us/AboutUsSection1';
import AboutUsSection2 from '@/components/company/about-us/AboutUsSection2';
import AboutUsSection3 from '@/components/company/about-us/AboutUsSection3';
import AboutUsSection4 from '@/components/company/about-us/AboutUsSection4';
import AboutUsSection5 from '@/components/company/about-us/AboutUsSection5';
import AboutUsSection6 from '@/components/company/about-us/AboutUsSection6';
import AboutUsSection7 from '@/components/company/about-us/AboutUsSection7';

import { PageSchema } from '@/components/shared/JsonLd';
import { pageMetadata } from '@/utils/seo';
import { Metadata } from 'next';

export const metadata: Metadata = pageMetadata('/company/about-us/');

const page = () => {
  return (
    <main className="bg-white">
      <PageSchema route="/company/about-us/" />
      <AboutUsHero />
      <AboutUsSection1 />
      <AboutUsSection2 />
      <AboutUsSection3 />
      <AboutUsSection4 />
      <AboutUsSection5 />
      <AboutUsSection6 />
      <AboutUsSection7 />
    </main>
  );
};

export default page;
