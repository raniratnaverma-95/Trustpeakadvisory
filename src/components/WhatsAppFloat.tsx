import { MessageCircle } from 'lucide-react';
import { site, waLink } from '@/content/site';

export function WhatsAppFloat() {
  return (
    <a
      href={waLink(site.phones[0])}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:bg-[#1EB855]"
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </a>
  );
}
