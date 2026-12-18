import SolutionL1Section1 from '@/components/solutions/solutions-l1/SolutionL1Section1';
import SolutionL1Section2 from '@/components/solutions/solutions-l1/SolutionL1Section2';
import SolutionL1Section3 from '@/components/solutions/solutions-l1/SolutionL1Section3';
import SolutionL1Section4 from '@/components/solutions/solutions-l1/SolutionL1Section4';
import SolutionL1Section5 from '@/components/solutions/solutions-l1/SolutionL1Section5';
import SolutionL1Section6 from '@/components/solutions/solutions-l1/SolutionL1Section6';
import SolutionL1Section7 from '@/components/solutions/solutions-l1/SolutionL1Section7';
import SolutionL1Section8 from '@/components/solutions/solutions-l1/SolutionL1Section8';

import { PageSchema } from '@/components/shared/JsonLd';
import { pageMetadata } from '@/utils/seo';
import { getL2Cards } from '@/utils/solutions';
import { Metadata } from 'next';

export const metadata: Metadata = pageMetadata('/solutions/');

const page = () => {
  const practices = getL2Cards();

  return (
    <main className="bg-background-1">
      <PageSchema route="/solutions/" />
      <SolutionL1Section1 />
      <SolutionL1Section2 />
      <SolutionL1Section3 practices={practices} />
      <SolutionL1Section4 />
      <SolutionL1Section5 />
      <SolutionL1Section6 />
      <SolutionL1Section7 />
      <SolutionL1Section8 />
    </main>
  );
};

export default page;
