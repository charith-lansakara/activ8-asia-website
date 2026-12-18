import LifeAtActiv8AsiaHero from '@/components/company/life-at-activ8-asia/LifeAtActiv8AsiaHero';
import LifeAtActiv8AsiaSection1 from '@/components/company/life-at-activ8-asia/LifeAtActiv8AsiaSection1';
import LifeAtActiv8AsiaSection2 from '@/components/company/life-at-activ8-asia/LifeAtActiv8AsiaSection2';
import LifeAtActiv8AsiaSection3 from '@/components/company/life-at-activ8-asia/LifeAtActiv8AsiaSection3';
import LifeAtActiv8AsiaSection4 from '@/components/company/life-at-activ8-asia/LifeAtActiv8AsiaSection4';
import LifeAtActiv8AsiaSection5 from '@/components/company/life-at-activ8-asia/LifeAtActiv8AsiaSection5';
import LifeAtActiv8AsiaSection6 from '@/components/company/life-at-activ8-asia/LifeAtActiv8AsiaSection6';
import LifeAtActiv8AsiaSection7 from '@/components/company/life-at-activ8-asia/LifeAtActiv8AsiaSection7';
import LifeAtActiv8AsiaSection8 from '@/components/company/life-at-activ8-asia/LifeAtActiv8AsiaSection8';

import { PageSchema } from '@/components/shared/JsonLd';
import { pageMetadata } from '@/utils/seo';
import { Metadata } from 'next';

export const metadata: Metadata = pageMetadata('/company/life-at-activ8-asia/');

const page = () => {
  return (
    <main className="bg-white">
      <PageSchema route="/company/life-at-activ8-asia/" />
      <LifeAtActiv8AsiaHero />
      <LifeAtActiv8AsiaSection1 />
      <LifeAtActiv8AsiaSection2 />
      <LifeAtActiv8AsiaSection3 />
      <LifeAtActiv8AsiaSection4 />
      <LifeAtActiv8AsiaSection5 />
      <LifeAtActiv8AsiaSection6 />
      <LifeAtActiv8AsiaSection7 />
      <LifeAtActiv8AsiaSection8 />
    </main>
  );
};

export default page;
