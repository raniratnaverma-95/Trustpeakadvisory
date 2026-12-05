import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Banknote,
  Building2,
  FileSearch,
  FileText,
  Landmark,
  MessageCircle,
  Mountain,
  ShieldCheck,
  Shield,
  HardHat,
  Factory,
  Wrench,
  Zap,
  Package,
  Users,
} from 'lucide-react';
import Seo from '@/components/Seo';
import ContactCta from '@/components/ContactCta';
import FaqAccordion from '@/components/FaqAccordion';
import SavingsCalculator from '@/components/tools/SavingsCalculator';
import { site, waLink } from '@/content/site';
import { home, testimonials, stats } from '@/content/home';
import { faqs } from '@/content/faqs';

const serviceIcons = [ShieldCheck, FileSearch, Landmark];

const segmentIcons = [HardHat, Building2, Factory, Wrench, Package, Users];

const lifecycleColors = {
  Tender: 'bg-navy-700 text-white',
  Surety: 'bg-brand-600 text-white',
  Finance: 'bg-violet-500 text-white',
} as const;

const lifecycleDot = {
  Tender: 'bg-navy-700',
  Surety: 'bg-brand-600',
  Finance: 'bg-violet-500',
} as const;

function HeroIllustration() {
  return (
    <div className="relative mx-auto flex w-full max-w-md flex-col items-center gap-4" aria-hidden="true">
      <div className="card flex w-full items-center gap-4 p-5 shadow-sm">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-brand-600">
          <FileText className="h-6 w-6" />
        </span>
        <div>
          <p className="text-sm font-semibold text-brand-900">Tender document</p>
          <p className="text-xs text-slate-500">GeM, CPPP or state portal</p>
        </div>
      </div>
      <ArrowRight className="h-5 w-5 rotate-90 text-brand-600" />
      <div className="card flex w-full items-center gap-4 p-5 shadow-sm">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-brand-600">
          <Shield className="h-6 w-6" />
        </span>
        <div>
          <p className="text-sm font-semibold text-brand-900">Surety bond</p>
          <p className="text-xs text-slate-500">Bid, performance, advance, retention</p>
        </div>
      </div>
      <ArrowRight className="h-5 w-5 rotate-90 text-brand-600" />
      <div className="card flex w-full items-center gap-4 p-5 shadow-sm">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-brand-600">
          <Banknote className="h-6 w-6" />
        </span>
        <div>
          <p className="text-sm font-semibold text-brand-900">Finance to execute</p>
          <p className="text-xs text-slate-500">Work order and working capital</p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: site.name,
    url: site.domain,
    email: site.email,
    telephone: site.phones.map((p) => p.display),
    areaServed: 'India',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.pin,
      addressCountry: 'IN',
    },
  };

  return (
    <>
      <Seo
        title="Bid. Bond. Fund. | Tender, surety bond and finance advisory for contractors"
        description="Trustpeak Advisory helps contractors and suppliers with surety bonds, tender and bid management, and contractor finance for government tenders across India."
        path="/"
        jsonLd={jsonLd}
      />

      {/* Hero */}
      <section className="bg-navy-700">
        <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#86EFAC]">{home.hero.eyebrow}</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              {home.hero.h1}
            </h1>
            <div className="mt-4 h-1 w-10 rounded-full bg-violet-500" aria-hidden="true" />
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-50">{home.hero.sub}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/eligibility-check" className="btn-primary">
                Check eligibility
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={waLink(site.phones[0])}
                target="_blank"
                rel="noreferrer"
                className="btn-outline-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp us
              </a>
            </div>
          </div>
          <HeroIllustration />
        </div>
      </section>

      {/* Service cards */}
      <section className="bg-sky-50 py-16" aria-label="Our services">
        <div className="container-page">
          <h2 className="text-center text-3xl font-bold text-brand-900">What we do</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {home.services.map((s, i) => {
              const Icon = serviceIcons[i];
              return (
                <div key={s.slug} className="card card-hover flex flex-col p-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-brand-600">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-brand-900">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-700">{s.description}</p>
                  <ul className="mt-4 flex-1 space-y-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-2 text-sm text-slate-700">
                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={s.slug}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lifecycle */}
      <section className="bg-white py-16" aria-label="How we work with you">
        <div className="container-page">
          <h2 className="text-center text-3xl font-bold text-brand-900">
            One partner from tender to retention release
          </h2>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-700">
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-navy-700" aria-hidden="true" /> Tender Advisory
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-brand-600" aria-hidden="true" /> Surety
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-violet-500" aria-hidden="true" /> Finance
            </span>
          </div>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {home.lifecycle.map((s, i) => (
              <li key={s.step} className="relative">
                <div className="card h-full p-5">
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${lifecycleColors[s.service]}`}
                  >
                    {s.step}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-brand-900">{s.title}</h3>
                  <p className="mt-1 text-sm text-slate-700">{s.detail}</p>
                </div>
                {i < home.lifecycle.length - 1 && (
                  <ArrowRight
                    className="absolute -right-4 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-brand-600 lg:block"
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* BG vs surety comparison + calculator */}
      <section className="bg-green-50 py-16" aria-label="Bank guarantee versus surety bond">
        <div className="container-page">
          <h2 className="text-center text-3xl font-bold text-brand-900">
            Why a surety bond instead of a bank guarantee
          </h2>
          <div className="mx-auto mt-10 max-w-4xl overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse overflow-hidden rounded-xl border border-slate-200 bg-white text-left text-sm">
              <thead>
                <tr className="bg-navy-900 text-white">
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Aspect
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Bank guarantee
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Surety bond
                  </th>
                </tr>
              </thead>
              <tbody>
                {home.bgComparison.rows.map((r) => (
                  <tr key={r.aspect} className="border-t border-slate-200">
                    <th scope="row" className="px-5 py-4 font-medium text-brand-900">
                      {r.aspect}
                    </th>
                    <td className="px-5 py-4 text-slate-700">{r.bg}</td>
                    <td className="px-5 py-4 text-slate-700">{r.surety}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mx-auto mt-3 max-w-4xl text-xs text-slate-500">{home.bgComparison.footnote}</p>
          <div className="mx-auto mt-12 max-w-5xl">
            <SavingsCalculator />
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="bg-sky-50 py-16" aria-label="Who we serve">
        <div className="container-page">
          <h2 className="text-center text-3xl font-bold text-brand-900">Who we serve</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {home.segments.map((s, i) => {
              const Icon = segmentIcons[i];
              return (
                <div key={s.title} className="card card-hover flex items-center gap-4 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-brand-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-sm font-semibold text-brand-900">{s.title}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Trustpeak */}
      <section className="bg-white py-16" aria-label="Why Trustpeak">
        <div className="container-page">
          <h2 className="text-center text-3xl font-bold text-brand-900">Why Trustpeak</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {home.whyUs.map((w, i) => (
              <div key={w} className="card flex items-start gap-4 p-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <p className="text-sm leading-relaxed text-slate-700">{w}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility teaser */}
      <section className="bg-green-50 py-16" aria-label="Quick eligibility">
        <div className="container-page mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-bold text-brand-900">
            {home.eligibilityTeaser.heading}
          </h2>
          <div className="mt-10 space-y-6">
            {home.eligibilityTeaser.questions.map((q) => (
              <TeaserQuestion key={q.id} id={q.id} label={q.label} options={q.options} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <TeaserButton />
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-sky-50 py-16" aria-label="Our process">
        <div className="container-page">
          <h2 className="text-center text-3xl font-bold text-brand-900">How we work</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {home.process.map((p, i) => (
              <div key={p.title} className="card p-6">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-3 text-base font-semibold text-brand-900">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-700">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials / stats – rendered only when enabled in content/site.ts */}
      {site.showStats && stats.length > 0 && (
        <section className="bg-white py-12" aria-label="Key figures">
          <div className="container-page grid gap-6 text-center sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-extrabold text-brand-700">{s.value}</p>
                <p className="mt-1 text-sm text-slate-700">{s.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      {site.showTestimonials && testimonials.length > 0 && (
        <section className="bg-white py-12" aria-label="Testimonials">
          <div className="container-page grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote key={t.name} className="card p-6">
                <p className="text-sm italic leading-relaxed text-slate-700">“{t.quote}”</p>
                <footer className="mt-4 text-sm font-semibold text-brand-900">
                  {t.name}, <span className="font-normal text-slate-700">{t.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="bg-white py-16" aria-label="Frequently asked questions">
        <div className="container-page mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-bold text-brand-900">
            Frequently asked questions
          </h2>
          <div className="mt-10">
            <FaqAccordion items={faqs.homeFaqs} />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-brand-600 py-16 text-white">
        <div className="container-page text-center">
          <Mountain className="mx-auto h-10 w-10 text-white/80" aria-hidden="true" />
          <h2 className="mt-4 text-3xl font-bold text-white">{home.finalCta.heading}</h2>
          <a href={`tel:${site.phones[0].tel}`} className="btn-outline-white mt-8">
            Call us
          </a>
        </div>
      </section>
      <ContactCta />
    </>
  );
}

function TeaserQuestion({
  id,
  label,
  options,
}: {
  id: string;
  label: string;
  options: string[];
}) {
  return (
    <fieldset className="card p-5">
      <legend className="px-1 text-sm font-semibold text-brand-900">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2" data-teaser={id}>
        {options.map((o) => (
          <label
            key={o}
            className="cursor-pointer rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 transition has-[:checked]:border-brand-600 has-[:checked]:bg-brand-50 has-[:checked]:text-brand-800"
          >
            <input
              type="radio"
              name={`teaser-${id}`}
              value={o}
              className="sr-only"
            />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function TeaserButton() {
  const params = new URLSearchParams();
  document.querySelectorAll<HTMLElement>('[data-teaser]').forEach((group) => {
    const key = group.getAttribute('data-teaser');
    const checked = group.querySelector<HTMLInputElement>('input:checked');
    if (key && checked) params.set(key === 'need' ? 'need' : key, checked.value);
  });
  return (
    <Link to={`/eligibility-check?${params.toString()}`} className="btn-primary">
      Check my eligibility
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}
