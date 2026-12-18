import CareersApplySection from '@/components/company/careers/CareersApplySection';
import CareersSection1 from '@/components/company/careers/CareersSection1';
import CareersSection2 from '@/components/company/careers/CareersSection2';
import { getCareerOptions } from '@/utils/careers';
import { pageMetadata } from '@/utils/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = pageMetadata('/company/careers/', {
  title: 'BPO Jobs & Careers in Sri Lanka | Activ8 Asia',
  description:
    'Explore open positions at Activ8 Asia in Sri Lanka. Join a collaborative BPO and customer experience team, grow your skills and send us your CV.',
});

const CareersPage = () => {
  return (
    <main className="bg-white">
      <CareersSection1 />
      <CareersSection2 />
      <CareersApplySection positions={getCareerOptions()} />
    </main>
  );
};

export default CareersPage;
