import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { CalendarDays, Clock } from 'lucide-react';
import Seo from '@/components/Seo';
import ContactCta from '@/components/ContactCta';
import { getGuide } from '@/lib/guides';
import NotFound from './NotFound';
import { site } from '@/content/site';
import { formatDate } from './Resources';

export default function GuidePage() {
  const { slug } = useParams();
  const guide = slug ? getGuide(slug) : undefined;
  if (!guide) return <NotFound />;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.description,
    datePublished: guide.date,
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name, url: site.domain },
  };

  return (
    <>
      <Seo title={guide.title} description={guide.description} path={`/resources/${guide.slug}`} jsonLd={articleJsonLd} />
      <article className="bg-white py-14">
        <div className="container-page mx-auto max-w-3xl">
          <p className="text-sm text-brand-700">
            <Link to="/resources" className="hover:underline">
              Resources
            </Link>{' '}
            / {guide.title}
          </p>
          <h1 className="mt-4 text-3xl font-extrabold text-brand-900 sm:text-4xl">{guide.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              {formatDate(guide.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {guide.readingTime} min read
            </span>
          </div>
          <div className="prose-guide mt-8">
            <ReactMarkdown>{guide.body}</ReactMarkdown>
          </div>
        </div>
      </article>
      <ContactCta />
    </>
  );
}
