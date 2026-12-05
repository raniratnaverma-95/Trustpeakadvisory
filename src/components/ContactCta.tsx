import { Mail, MessageCircle, Phone } from 'lucide-react';
import { site, waLink } from '@/content/site';

type ContactCtaProps = {
  service?: string;
};

export default function ContactCta({ service }: ContactCtaProps) {
  const waText = service
    ? `${site.whatsappMessage} (About: ${service})`
    : site.whatsappMessage;
  const emailSubject = service
    ? `Enquiry from website – ${service}`
    : 'Enquiry from website';

  const cards = [
    {
      title: 'Call us',
      icon: Phone,
      body: (
        <ul className="space-y-2">
          {site.phones.map((p) => (
            <li key={p.tel}>
              <a
                href={`tel:${p.tel}`}
                className="text-sm font-medium text-brand-700 hover:text-brand-800 hover:underline"
              >
                {p.display}
              </a>
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: 'WhatsApp us',
      icon: MessageCircle,
      body: (
        <ul className="space-y-2">
          {site.phones.map((p) => (
            <li key={p.whatsapp}>
              <a
                href={waLink(p, waText)}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-brand-700 hover:text-brand-800 hover:underline"
              >
                {p.display}
              </a>
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: 'Email us',
      icon: Mail,
      body: (
        <a
          href={`mailto:${site.email}?subject=${encodeURIComponent(emailSubject)}`}
          className="text-sm font-medium text-brand-700 hover:text-brand-800 hover:underline"
        >
          {site.email}
        </a>
      ),
    },
  ];

  return (
    <section className="bg-sky-50 py-16" aria-label="Contact options">
      <div className="container-page">
        <h2 className="text-center text-3xl font-bold text-brand-900">
          Talk to us about your tender
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-700">
          {service
            ? `Send us the details and we will come back with a clear, upfront read on your ${service.toLowerCase()} requirement.`
            : 'Send us the details and we will come back with a clear, upfront read on what is possible.'}
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {cards.map((c) => (
            <div key={c.title} className="card card-hover p-6 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-brand-600">
                <c.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-brand-900">{c.title}</h3>
              <div className="mt-3">{c.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
