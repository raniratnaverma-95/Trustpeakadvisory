import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronRight, Mail, MessageCircle, Phone, Printer } from 'lucide-react';
import Seo from '@/components/Seo';
import ContactCta from '@/components/ContactCta';
import FaqAccordion from '@/components/FaqAccordion';
import SavingsCalculator from '@/components/tools/SavingsCalculator';
import { site, waLink } from '@/content/site';
import { getService, type Service } from '@/content/services';
import { faqs, type Faq } from '@/content/faqs';

const faqMap: Record<string, Faq[]> = {
  '/services/surety-bonds': faqs.suretyFaqs,
  '/services/tender-advisory': faqs.tenderFaqs,
  '/services/tender-finance': faqs.financeFaqs,
};

const waTitles: Record<string, string> = {
  '/services/surety-bonds': 'Surety Bond Advisory',
  '/services/tender-advisory': 'Tender Advisory & Bid Management',
  '/services/tender-finance': 'Contractor & Tender Finance',
};

export default function ServicePage({ service }: { service: Service }) {
  const faqItems = faqMap[service.slug] ?? [];
  const waText = `${site.whatsappMessage} (About: ${waTitles[service.slug] ?? service.title})`;

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.sub,
    provider: {
      '@type': 'FinancialService',
      name: site.name,
      url: site.domain,
    },
    areaServed: 'India',
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <Seo
        title={service.title}
        description={service.sub}
        path={service.slug}
        jsonLd={[serviceJsonLd, faqJsonLd]}
      />

      {/* Breadcrumb */}
      <nav className="border-b border-slate-200 bg-white py-3 no-print" aria-label="Breadcrumb">
        <ol className="container-page flex items-center gap-1.5 text-sm text-slate-500">
          <li>
            <Link to="/" className="hover:text-brand-700">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-4 w-4" />
          </li>
          <li aria-current="page" className="font-medium text-brand-800">
            {service.title}
          </li>
        </ol>
      </nav>

      <div className="grid lg:grid-cols-[1fr_320px]">
        <main>
          {/* Hero */}
          <section className="bg-white py-14">
            <div className="container-page lg:pr-0">
              <p className="eyebrow">{service.eyebrow}</p>
              <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-tight text-brand-900 sm:text-5xl">
                {service.h1}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-700">{service.sub}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/eligibility-check" className="btn-primary">
                  Check eligibility
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={waLink(site.phones[0], waText)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp us
                </a>
              </div>
            </div>
          </section>

          {/* Who it's for */}
          <section className="bg-brand-50 py-12" aria-label="Who this is for">
            <div className="container-page">
              <h2 className="text-2xl font-bold text-brand-900">Who it&apos;s for</h2>
              <ul className="mt-5 flex flex-wrap gap-3">
                {service.whoFor.map((w) => (
                  <li
                    key={w}
                    className="rounded-full border border-brand-200 bg-white px-4 py-1.5 text-sm font-medium text-brand-800"
                  >
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Offerings */}
          <section className="bg-white py-14" aria-label="What we offer">
            <div className="container-page">
              <h2 className="text-3xl font-bold text-brand-900">What we offer</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {service.offerings.map((o) => (
                  <div key={o.title} className="card card-hover p-6">
                    <h3 className="text-base font-semibold text-brand-900">{o.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">{o.description}</p>
                  </div>
                ))}
              </div>
              {service.slug === '/services/tender-advisory' && <EngagementModels />}
            </div>
          </section>

          {/* Benefits */}
          <section className="bg-brand-50 py-14" aria-label="Benefits">
            <div className="container-page">
              <h2 className="text-3xl font-bold text-brand-900">Benefits</h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-slate-700">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
              {service.slug === '/services/surety-bonds' && (
                <div className="mt-12">
                  <SavingsCalculator />
                </div>
              )}
            </div>
          </section>

          {/* Eligibility + Documents */}
          <section className="bg-white py-14" aria-label="Eligibility and documents">
            <div className="container-page grid gap-10 lg:grid-cols-2">
              <div>
                <h2 className="text-2xl font-bold text-brand-900">
                  {service.slug === '/services/surety-bonds'
                    ? 'What insurers usually look at'
                    : 'Eligibility indicators'}
                </h2>
                <ul className="mt-6 space-y-3">
                  {service.eligibilityIndicators.map((e) => (
                    <li key={e} className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                      {e}
                    </li>
                  ))}
                </ul>
                {service.eligibilityNote && (
                  <p className="mt-4 rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-800">
                    {service.eligibilityNote}
                  </p>
                )}
              </div>
              <div>
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-2xl font-bold text-brand-900">Documents checklist</h2>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-brand-700 hover:bg-brand-50 no-print"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    Print checklist
                  </button>
                </div>
                <ul className="mt-6 space-y-3">
                  {service.documents.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Process */}
          <section className="bg-brand-50 py-14" aria-label="Process">
            <div className="container-page">
              <h2 className="text-3xl font-bold text-brand-900">How it works</h2>
              <ol className="mt-8 space-y-4">
                {service.process.map((p, i) => (
                  <li key={p.title} className="card flex items-start gap-4 p-5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-brand-900">{p.title}</h3>
                      {p.detail && <p className="mt-1 text-sm text-slate-700">{p.detail}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* FAQ */}
          <section className="bg-white py-14" aria-label="Frequently asked questions">
            <div className="container-page">
              <h2 className="text-3xl font-bold text-brand-900">Frequently asked questions</h2>
              <div className="mt-8">
                <FaqAccordion items={faqItems} />
              </div>
            </div>
          </section>
        </main>

        {/* Sticky side card */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 p-6">
            <div className="card p-6">
              <h2 className="text-lg font-bold text-brand-900">Speak to an advisor</h2>
              <p className="mt-2 text-sm text-slate-700">
                A direct conversation is the fastest way to size up your requirement.
              </p>
              <ul className="mt-5 space-y-3">
                {site.phones.map((p) => (
                  <li key={p.tel} className="flex items-center gap-2">
                    <a
                      href={`tel:${p.tel}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-brand-700"
                    >
                      <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
                      {p.display}
                    </a>
                    <a
                      href={waLink(p, waText)}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`WhatsApp ${p.display}`}
                      className="text-brand-600 hover:text-brand-800"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(
                      `Enquiry from website – ${service.title}`
                    )}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-brand-700"
                  >
                    <Mail className="h-4 w-4 text-brand-600" aria-hidden="true" />
                    {site.email}
                  </a>
                </li>
              </ul>
              <Link to="/eligibility-check" className="btn-primary mt-6 w-full">
                Get free assessment
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <ContactCta service={waTitles[service.slug] ?? service.title} />

      {/* Related services */}
      <section className="bg-brand-50 py-14" aria-label="Related services">
        <div className="container-page">
          <h2 className="text-2xl font-bold text-brand-900">Related services</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {service.related.map((slug) => {
              const rel = getService(slug);
              if (!rel) return null;
              return (
                <Link key={slug} to={slug} className="card card-hover flex items-center justify-between gap-4 p-6">
                  <div>
                    <h3 className="text-base font-semibold text-brand-900">{rel.title}</h3>
                    <p className="mt-1 text-sm text-slate-700">{rel.h1}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

function EngagementModels() {
  const models = [
    {
      title: 'Per-tender support',
      detail: 'End-to-end help on one tender, from PQ review to submission and follow-up.',
    },
    {
      title: 'Ongoing bid desk (monthly)',
      detail: 'A standing arrangement: we track portals, flag fits and run your bids continuously.',
    },
    {
      title: 'GeM onboarding & catalogue setup',
      detail: 'Registration, catalogue structuring and bid participation on GeM.',
    },
  ];
  return (
    <div className="mt-12">
      <h3 className="text-xl font-bold text-brand-900">Engagement models</h3>
      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {models.map((m) => (
          <div key={m.title} className="card p-6">
            <h4 className="text-base font-semibold text-brand-900">{m.title}</h4>
            <p className="mt-2 text-sm text-slate-700">{m.detail}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-slate-500">Pricing on request.</p>
    </div>
  );
}
