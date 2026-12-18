import IndustryL1Section1 from '@/components/industries/industries-l1/IndustryL1Section1';
import IndustryL1Section2 from '@/components/industries/industries-l1/IndustryL1Section2';
import IndustryL1Section3 from '@/components/industries/industries-l1/IndustryL1Section3';
import IndustryL1Section4 from '@/components/industries/industries-l1/IndustryL1Section4';
import IndustryL1Section5 from '@/components/industries/industries-l1/IndustryL1Section5';
import IndustryL1Section6 from '@/components/industries/industries-l1/IndustryL1Section6';
import IndustryL2Section9 from '@/components/industries/industries-l2/IndustryL2Section9';
import { JsonLd } from '@/components/shared/JsonLd';
import { IIndustryHubCard } from '@/interface/industries';
import { getAllIndustryL2, getIndustryHubCards, getIndustryHubStories, getIndustryL1 } from '@/utils/industries';
import { absoluteUrl, getPageSchema, pageMetadata } from '@/utils/seo';
import type { Metadata } from 'next';

const ROUTE = '/industries/';

export function generateMetadata(): Metadata {
  const page = getIndustryL1();
  return pageMetadata(ROUTE, { title: page.metaTitle, description: page.metaDescription });
}

/** Used until /industries/ gets its own tab in src/data/seo/pageSeo.json */
const fallbackSchema = (title: string, description: string, cards: IIndustryHubCard[]): Record<string, unknown>[] => {
  const url = absoluteUrl(ROUTE);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: 'en',
      breadcrumb: { '@id': `${url}#breadcrumb` },
      mainEntity: { '@id': `${url}#industries` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Industries', item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      '@id': `${url}#industries`,
      itemListElement: cards.map((card, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: card.title,
        url: absoluteUrl(card.href),
      })),
    },
  ];
};

const IndustriesPage = () => {
  const page = getIndustryL1();
  const industries = getAllIndustryL2();
  const cards = getIndustryHubCards(industries);
  const stories = getIndustryHubStories(industries);
  const count = cards.reduce((n, card) => n + card.links.length, 0);

  const sheetSchema = getPageSchema(ROUTE);
  const schema = sheetSchema.length ? sheetSchema : fallbackSchema(page.metaTitle, page.metaDescription, cards);

  // form dropdown: one option per hub + "Other"
  const contact = {
    ...page.contact,
    industryOptions: page.contact.industryOptions ?? [...cards.map((card) => card.title), 'Other'],
  };

  return (
    <main className="bg-background-1">
      <JsonLd data={schema} />
      <IndustryL1Section1 hero={page.hero} cards={cards} count={count} />
      <IndustryL1Section2 groups={page.groups} cards={cards} />
      <IndustryL1Section3 proof={page.proof} />
      <IndustryL1Section4 adapt={page.adapt} />
      <IndustryL1Section5 results={page.results} stories={stories} />
      {page.faq && <IndustryL1Section6 faq={page.faq} />}
      <IndustryL2Section9 contact={contact} industryName="Industries" source="Industries main page form" />
    </main>
  );
};

export default IndustriesPage;
