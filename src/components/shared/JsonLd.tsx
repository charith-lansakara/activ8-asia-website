import { getPageSchema, getSiteSchema } from '@/utils/seo';

/* Renders JSON-LD structured data. Server component (reads SEO data at build time). */

const serialize = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

export const JsonLd = ({ data }: { data: Record<string, unknown>[] }) => (
  <>
    {data.map((block, i) => (
      <script
        key={`${String(block['@type'])}-${i}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serialize(block) }}
      />
    ))}
  </>
);

/** Page-specific schema from src/data/seo/pageSeo.json (renders nothing for routes without a tab) */
export const PageSchema = ({ route }: { route: string }) => <JsonLd data={getPageSchema(route)} />;

/** Organization + WebSite schema (root layout only) */
export const SiteSchema = () => <JsonLd data={getSiteSchema()} />;

export default PageSchema;
