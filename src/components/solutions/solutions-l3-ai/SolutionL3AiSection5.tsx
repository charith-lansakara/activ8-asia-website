import RevealAnimation from '@/components/animation/RevealAnimation';
import SolutionL2QuickFaq from '@/components/solutions/solutions-l2/SolutionL2QuickFaq';
import { IL3AiFaq } from '@/interface/solutions';
import { SectionGlows, SectionHeading } from './SolutionL3AiShared';

interface Props {
  faq: IL3AiFaq;
}

const toPlainText = (text: string) => text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '$1');

/* FAQ: two-column accordion + FAQPage schema */
const SolutionL3AiSection5 = ({ faq }: Props) => {
  if (!faq.items.length) return null;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: toPlainText(f.answer) },
    })),
  };

  return (
    <section
      className="dark:bg-background-6 relative overflow-hidden bg-white py-16 md:py-20 lg:py-24"
      aria-labelledby={faq.heading ? 'ai-faq-heading' : undefined}
      aria-label={faq.heading ? undefined : 'Frequently asked questions'}>
      {/* FAQ rich results for SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SectionGlows />

      <div className="main-container relative z-10">
        {faq.heading && <SectionHeading data={faq} id="ai-faq-heading" />}

        <RevealAnimation delay={0.2}>
          <div className="mx-auto max-w-[1100px]">
            <SolutionL2QuickFaq items={faq.items} />
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default SolutionL3AiSection5;
