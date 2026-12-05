import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Clock } from 'lucide-react';
import Seo from '@/components/Seo';
import ContactCta from '@/components/ContactCta';
import { allGuides } from '@/lib/guides';

function formatDate(iso: string): string {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function Resources() {
  return (
    <>
      <Seo
        title="Resources"
        description="Practical guides on surety bonds, GeM and e-tender bids, and work order financing for contractors and suppliers."
        path="/resources"
      />
      <section className="bg-white py-14">
        <div className="container-page">
          <p className="eyebrow">Resources</p>
          <h1 className="mt-3 text-4xl font-extrabold text-brand-900 sm:text-5xl">
            Guides for contractors
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-700">
            Plain-English explainers on bonds, bids and finance. No jargon, no sales pitch.
          </p>
        </div>
      </section>

      <section className="bg-brand-50 py-14">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {allGuides.map((g) => (
            <Link key={g.slug} to={`/resources/${g.slug}`} className="card card-hover flex flex-col p-6">
              <h2 className="text-lg font-bold text-brand-900">{g.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-700">{g.description}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatDate(g.date)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {g.readingTime} min read
                </span>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                Read guide
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  );
}

export { formatDate };
