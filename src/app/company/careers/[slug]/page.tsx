import CareersApplySection from '@/components/company/careers/CareersApplySection';
import CareerDetailBody from '@/components/company/careers/careers-l2/CareerDetailBody';
import CareerDetailHero from '@/components/company/careers/careers-l2/CareerDetailHero';
import { ICareer } from '@/interface/careers';
import { getAllCareerSlugs, getCareer, getCareerOptions } from '@/utils/careers';
import { absoluteUrl, pageMetadata } from '@/utils/seo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCareerSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = getCareer(slug);
  if (!job) return {};

  const title = job.metaTitle || `${job.title} | Careers | Activ8 Asia`;
  const description = job.metaDescription || job.shortDescription;

  return pageMetadata(`/company/careers/${slug}/`, { title, description });
}

/* markdown -> plain text for structured data */
const toPlainText = (md: string) =>
  md
    .replace(/^#+\s*/gm, '')
    .replace(/[*_`>]/g, '')
    .replace(/^\s*-\s+/gm, '')
    .replace(/\n{2,}/g, '\n')
    .trim();

const EMPLOYMENT_TYPES: Record<string, string> = {
  'full-time': 'FULL_TIME',
  'part-time': 'PART_TIME',
  contract: 'CONTRACTOR',
  temporary: 'TEMPORARY',
  internship: 'INTERN',
};

/* Google for Jobs (JobPosting) structured data */
const jobPostingSchema = (job: ICareer) => {
  const [locality, country] = [job.location.split(',')[0].trim(), job.location.split(',').pop()?.trim()];
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: toPlainText(job.content) || job.shortDescription,
    datePosted: job.datePosted,
    ...(job.expirationDate && { validThrough: job.expirationDate }),
    employmentType: EMPLOYMENT_TYPES[job.employmentType.toLowerCase()] ?? job.employmentType,
    hiringOrganization: {
      '@type': 'Organization',
      '@id': `${absoluteUrl('/')}#organization`,
      name: 'Activ8 Asia',
      sameAs: absoluteUrl('/'),
    },
    jobLocation: {
      '@type': 'Place',
      address: { '@type': 'PostalAddress', addressLocality: locality, addressCountry: country === 'Sri Lanka' ? 'LK' : country },
    },
    ...(job.workMode?.toLowerCase() === 'remote' && { jobLocationType: 'TELECOMMUTE' }),
  };
};

const CareerPage = async ({ params }: Props) => {
  const { slug } = await params;
  const job = getCareer(slug);
  if (!job) notFound();

  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingSchema(job)) }} />
      <CareerDetailHero job={job} />
      <CareerDetailBody job={job} />
      <CareersApplySection
        positions={getCareerOptions()}
        position={job.title}
        heading={`Apply for ${job.title}`}
        highlight={job.title}
        description="Ready to join the team? Send us your details and CV below. Our recruitment team reviews every application."
      />
    </main>
  );
};

export default CareerPage;
