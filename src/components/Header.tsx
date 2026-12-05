import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, Mountain, Phone as PhoneIcon, X } from 'lucide-react';
import { site, waLink, type Phone } from '@/content/site';

const serviceLinks = [
  { to: '/services/surety-bonds', label: 'Surety Bond Advisory' },
  { to: '/services/tender-advisory', label: 'Tender Advisory & Bid Management' },
  { to: '/services/tender-finance', label: 'Contractor & Tender Finance' },
];

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.2-8.23 8.2Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

export { WhatsAppGlyph };

function PhoneLinks({ phone, stacked = false }: { phone: Phone; stacked?: boolean }) {
  return (
    <span className={stacked ? 'flex items-center gap-2' : 'inline-flex items-center gap-2'}>
      <a
        href={`tel:${phone.tel}`}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-brand-200"
      >
        <PhoneIcon className="h-4 w-4 text-brand-200" aria-hidden="true" />
        {phone.display}
      </a>
      <a
        href={waLink(phone)}
        target="_blank"
        rel="noreferrer"
        aria-label={`WhatsApp ${phone.display}`}
        className="text-brand-200 hover:text-white"
      >
        <WhatsAppGlyph className="h-4 w-4" />
      </a>
    </span>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    setServicesOpen(false);
  }, [navigate]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive ? 'text-brand-200' : 'text-white hover:text-brand-200'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 bg-navy-900 transition-shadow ${
        scrolled ? 'border-b border-white/10 shadow-sm' : 'border-b border-transparent'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2" aria-label={`${site.name} home`}>
          <Mountain className="h-7 w-7 text-violet-500" aria-hidden="true" />
          <span className="text-lg font-bold tracking-tight text-white">{site.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-white hover:text-brand-200"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((v) => !v)}
            >
              Services
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
            {servicesOpen && (
              <div className="absolute left-0 top-full w-72 rounded-xl border border-slate-200 bg-white py-2 shadow-lg">
                {serviceLinks.map((s) => (
                  <NavLink
                    key={s.to}
                    to={s.to}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 text-sm ${
                        isActive
                          ? 'bg-brand-50 font-semibold text-brand-800'
                          : 'text-slate-700 hover:bg-brand-50 hover:text-brand-800'
                      }`
                    }
                  >
                    {s.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
          <NavLink to="/how-it-works" className={navLinkClass}>
            How it works
          </NavLink>
          <NavLink to="/resources" className={navLinkClass}>
            Resources
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <PhoneLinks phone={site.phones[0]} />
          <Link to="/eligibility-check" className="btn-primary !px-4 !py-2.5">
            Get free assessment
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-white lg:hidden"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
          aria-expanded={drawerOpen}
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-slate-900/40"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute right-0 top-0 flex h-full w-80 max-w-[85%] flex-col bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-4">
              <span className="flex items-center gap-2 text-base font-bold text-navy-900">
                <Mountain className="h-6 w-6 text-violet-500" aria-hidden="true" />
                {site.name}
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="rounded-lg p-2 text-slate-700 hover:bg-slate-100"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-4" aria-label="Mobile navigation">
              <ul className="space-y-1">
                <li>
                  <span className="block px-3 pt-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Services
                  </span>
                </li>
                {serviceLinks.map((s) => (
                  <li key={s.to}>
                    <Link
                      to={s.to}
                      className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-800"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/how-it-works"
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-800"
                  >
                    How it works
                  </Link>
                </li>
                <li>
                  <Link
                    to="/eligibility-check"
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-800"
                  >
                    Eligibility check
                  </Link>
                </li>
                <li>
                  <Link
                    to="/resources"
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-800"
                  >
                    Resources
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-800"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>
            <div className="space-y-3 border-t border-slate-200 p-4">
              {site.phones.map((p) => (
                <PhoneLinks key={p.tel} phone={p} stacked />
              ))}
              <Link to="/eligibility-check" className="btn-primary w-full">
                Get free assessment
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
