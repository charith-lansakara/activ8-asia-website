import LeadershipTeamSection1 from '@/components/company/leadership-team/LeadershipTeamSection1';
import { pageMetadata } from '@/utils/seo';
import type { Metadata } from 'next';

// noindex until the leadership profiles are published (also left out of sitemap.xml)
export const metadata: Metadata = {
  ...pageMetadata('/company/leadership-team/', {
    title: 'Leadership Team | Activ8 Asia',
    description:
      'Meet the leadership team behind Activ8 Asia, the Sri Lanka based BPO and customer experience company serving clients in the USA, UK and Australia.',
  }),
  robots: { index: false, follow: true },
};

const page = () => {
  return (
    <main className="bg-white">
      <LeadershipTeamSection1 />
    </main>
  );
};

export default page;
