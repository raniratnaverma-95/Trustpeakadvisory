import { useLocation } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone, Navigation } from 'lucide-react';
import Seo from '@/components/Seo';
import { site, waLink } from '@/content/site';

const mapSrc =
  'https://www.google.com/maps?q=Winds+Of+Change+Judicial+Layout+Thalaghattapura+Bangalore+560062&output=embed';
const directionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=Winds+Of+Change+Judicial+Layout+Thalaghattapura+Bangalore+560062';

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Us"
        description="Call, WhatsApp or email Trustpeak Advisory in Bangalore for surety bonds, tender advisory and contractor finance."
        path="/contact"
      />
      <section className="bg-white py-14">
        <div className="container-page">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-3 text-4xl font-extrabold text-brand-900 sm:text-5xl">Contact Us</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-700">
            Call, WhatsApp or email us – we respond during business hours.
          </p>
        </div>
      </section>

      <section className="bg-sky-50 py-14">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <div className="card p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-brand-600">
              <Phone className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-lg font-bold text-brand-900">Call us</h2>
            <ul className="mt-3 space-y-2">
              {site.phones.map((p) => (
                <li key={p.tel}>
                  <a
                    href={`tel:${p.tel}`}
                    className="text-sm font-medium text-brand-700 hover:underline"
                  >
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-brand-600">
              <MessageCircle className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-lg font-bold text-brand-900">WhatsApp us</h2>
            <ul className="mt-3 space-y-2">
              {site.phones.map((p) => (
                <li key={p.whatsapp}>
                  <a
                    href={waLink(p)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-brand-700 hover:underline"
                  >
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-brand-600">
              <Mail className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-lg font-bold text-brand-900">Email us</h2>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent('Enquiry from website')}`}
              className="mt-3 block text-sm font-medium text-brand-700 hover:underline"
            >
              {site.email}
            </a>
          </div>

          <div className="card p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-brand-600">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-lg font-bold text-brand-900">Office</h2>
            <address className="mt-3 not-italic text-sm leading-relaxed text-slate-700">
              {site.address.line1},<br />
              {site.address.line2},<br />
              {site.address.city}, {site.address.state} - {site.address.pin}
            </address>
            <p className="mt-3 text-sm text-slate-700">
              <span className="font-semibold">Hours:</span> {site.hours}
            </p>
          </div>
        </div>

        <div className="container-page mt-10">
          <div className="card overflow-hidden">
            <iframe
              title="Trustpeak Advisory office location"
              src={mapSrc}
              loading="lazy"
              className="h-80 w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="border-t border-slate-200 p-4">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-800"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
