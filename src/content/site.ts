export const site = {
  name: 'Trustpeak Advisory',
  tagline: 'Bid. Bond. Fund.',
  domain: 'https://www.trustpeakadvisory.com',
  phones: [
    { display: '+91 98450 26720', tel: '+919845026720', whatsapp: '919845026720' },
    { display: '+91 90193 76574', tel: '+9190193 76574', whatsapp: '9190193 76574' },
  ],
  email: 'marketing@trustpeakadvisory.com',
  address: {
    line1: 'GF-06, Winds Of Change',
    line2: 'Judicial Layout, Thalaghattapura',
    city: 'Bangalore',
    state: 'Karnataka',
    pin: '560062',
  },
  hours: 'Mon–Sat, 10:00 am – 6:00 pm IST',
  whatsappMessage: 'Hi Trustpeak, I need help with a tender / surety bond / loan.',
  suretyMode: 'advisory' as 'advisory' | 'licensed',
  irdaiRegNo: '',
  showTestimonials: false,
  showStats: false,
};

export type Phone = (typeof site.phones)[number];

export function waLink(phone: Phone, message?: string): string {
  const text = message ? `${message}` : site.whatsappMessage;
  return `https://wa.me/${phone.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function fullAddress(): string {
  const a = site.address;
  return `${a.line1}, ${a.line2}, ${a.city}, ${a.state} - ${a.pin}`;
}
