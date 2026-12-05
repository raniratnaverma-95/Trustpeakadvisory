import { Link } from 'react-router-dom';
import { Mail, MapPin, Mountain, Phone } from 'lucide-react';
import { site, waLink, fullAddress } from '@/content/site';
import { footerDisclaimer } from '@/content/disclaimers';
import { WhatsAppGlyph } from './Header';

const serviceLinks = [
  { to: '/services/surety-bonds', label: 'Surety Bond Advisory' },
  { to: '/services/tender-advisory', label: 'Tender Advisory & Bid Management' },
  { to: '/services/tender-finance', label: 'Contractor & Tender Finance' },
];

const companyLinks = [
  { to: '/how-it-works', label: 'How it works' },
  { to: '/eligibility-check', label: 'Eligibility check' },
  { to: '/resources', label: 'Resources' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-white" aria-label="Site footer">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="flex items-center gap-2 text-lg font-bold text-white">
            <Mountain className="h-6 w-6 text-white" aria-hidden="true" />
            {site.name}
          </span>
          <p className="mt-3 text-sm font-semibold text-slate-300">{site.tagline}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            One partner from tender to funding for contractors and suppliers across India.
          </p>
        </div>

        <nav aria-label="Services">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
            Services
          </h2>
          <ul className="mt-4 space-y-2.5">
            {serviceLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-slate-300 hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
            Company
          </h2>
          <ul className="mt-4 space-y-2.5">
            {companyLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-slate-300 hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
            Contact Us
          </h2>
          <address className="mt-4 space-y-3 not-italic">
            <p className="flex gap-2 text-sm leading-relaxed text-slate-300">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white" aria-hidden="true" />
              <span>
                {site.address.line1},<br />
                {site.address.line2},<br />
                {site.address.city}, {site.address.state} - {site.address.pin}
              </span>
            </p>
            {site.phones.map((p) => (
              <p key={p.tel} className="flex items-center gap-2 text-sm">
                <a
                  href={`tel:${p.tel}`}
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-white"
                >
                  <Phone className="h-4 w-4 text-white" aria-hidden="true" />
                  {p.display}
                </a>
                <a
                  href={waLink(p)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`WhatsApp ${p.display}`}
                  className="text-brand-200 hover:text-white"
                >
                  <WhatsAppGlyph className="h-4 w-4" />
                </a>
              </p>
            ))}
            <p>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"
              >
                <Mail className="h-4 w-4 text-white" aria-hidden="true" />
                {site.email}
              </a>
            </p>
            <p className="text-sm text-slate-300">{site.hours}</p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page space-y-3 py-6">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {[
              { to: '/legal/privacy', label: 'Privacy' },
              { to: '/legal/terms', label: 'Terms' },
              { to: '/legal/disclaimer', label: 'Disclaimer' },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-slate-300 underline-offset-2 hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-xs leading-relaxed text-slate-300">{footerDisclaimer()}</p>
          <p className="text-xs text-slate-300">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}

export { fullAddress };
