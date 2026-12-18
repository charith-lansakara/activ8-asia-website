import BlogListWrapper from '@/components/blog/BlogListWrapper';
import CTA from '@/components/shared/cta/CTA';
import { pageMetadata } from '@/utils/seo';
import { Metadata } from 'next';

export const metadata: Metadata = pageMetadata('/resources/blog/', {
  title: 'BPO & Outsourcing Insights Blog | Activ8 Asia',
  description:
    'Read the Activ8 Asia blog for practical insights on BPO, customer experience, AI and managed operations from our team in Sri Lanka.',
});

const page = () => {
  return (
    <main className="bg-background-3 dark:bg-background-5">
      <BlogListWrapper />
      {/* <CTA
        className="dark:bg-background-7 bg-white"
        badgeClass="!badge-yellow-v2"
        badgeText="Get started"
        ctaHeading="Build a complete website using the assistance"
        description="Start your free trial today and see your ideas come to life easily and creatively."
        ctaBtnText="Get started"
      /> */}
    </main>
  );
};

export default page;
