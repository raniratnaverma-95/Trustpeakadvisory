import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '@/components/Seo';

const links = [
  { to: '/', label: 'Home' },
  { to: '/services/surety-bonds', label: 'Surety Bond Advisory' },
  { to: '/services/tender-advisory', label: 'Tender Advisory & Bid Management' },
  { to: '/services/tender-finance', label: 'Contractor & Tender Finance' },
];

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page not found"
        description="The page you are looking for does not exist. Explore Trustpeak Advisory's services instead."
        path="/404"
      />
      <section className="bg-white py-20">
        <div className="container-page text-center">
          <p className="eyebrow">404</p>
          <h1 className="mt-3 text-4xl font-extrabold text-brand-900 sm:text-5xl">
            This page doesn&apos;t exist
          </h1>
          <p className="mx-auto mt-4 max-w-md text-lg text-slate-700">
            The link may be old or mistyped. Here is where you can go instead:
          </p>
          <ul className="mx-auto mt-8 grid max-w-2xl gap-4 sm:grid-cols-2">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="card card-hover flex items-center justify-between gap-3 p-5 text-left">
                  <span className="text-sm font-semibold text-brand-900">{l.label}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
