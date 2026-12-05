import { Helmet } from 'react-helmet-async';
import { site } from '@/content/site';

type SeoProps = {
  title: string;
  description: string;
  path?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

export default function Seo({ title, description, path = '/', jsonLd }: SeoProps) {
  const canonical = `${site.domain}${path}`;
  const fullTitle = `${title} | ${site.name}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={`${site.domain}/og-image.png`} />
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
}
