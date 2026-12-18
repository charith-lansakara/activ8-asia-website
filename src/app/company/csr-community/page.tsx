import CSRHero from '@/components/company/csr-community/CSRHero';
import CSRSection1 from '@/components/company/csr-community/CSRSection1';
import CSRSection2 from '@/components/company/csr-community/CSRSection2';
import CSRSection3 from '@/components/company/csr-community/CSRSection3';
import CSRSection4 from '@/components/company/csr-community/CSRSection4';
import CSRSection5 from '@/components/company/csr-community/CSRSection5';

import { PageSchema } from '@/components/shared/JsonLd';
import { pageMetadata } from '@/utils/seo';
import { Metadata } from 'next';

export const metadata: Metadata = pageMetadata('/company/csr-community/');

const page = () => {
  return (
    <main className="bg-white">
      <PageSchema route="/company/csr-community/" />
      <CSRHero />
      <CSRSection1 />
      <CSRSection2 />
      <CSRSection3 />
      <CSRSection4 />
      <CSRSection5 />
    </main>
  );
};

export default page;
