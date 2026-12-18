import GlobalPresenceHero from '@/components/company/global-presence/GlobalPresenceHero';
import GlobalPresenceSection1 from '@/components/company/global-presence/GlobalPresenceSection1';
import GlobalPresenceSection2 from '@/components/company/global-presence/GlobalPresenceSection2';
import GlobalPresenceSection3 from '@/components/company/global-presence/GlobalPresenceSection3';
import GlobalPresenceSection4 from '@/components/company/global-presence/GlobalPresenceSection4';
import GlobalPresenceSection5 from '@/components/company/global-presence/GlobalPresenceSection5';
import GlobalPresenceSection6 from '@/components/company/global-presence/GlobalPresenceSection6';

import { PageSchema } from '@/components/shared/JsonLd';
import { pageMetadata } from '@/utils/seo';
import { Metadata } from 'next';

export const metadata: Metadata = pageMetadata('/company/global-presence/');

const page = () => {
  return (
    <main className="bg-white">
      <PageSchema route="/company/global-presence/" />
      <GlobalPresenceHero />
      <GlobalPresenceSection1 />
      <GlobalPresenceSection2 />
      <GlobalPresenceSection3 />
      <GlobalPresenceSection4 />
      <GlobalPresenceSection5 />
      <GlobalPresenceSection6 />
    </main>
  );
};

export default page;
