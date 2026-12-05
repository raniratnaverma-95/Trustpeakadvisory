export const home = {
  hero: {
    eyebrow: 'Bid. Bond. Fund.',
    h1: 'From tender to funding: bonds, bids and finance for contractors',
    sub: 'We help contractors and suppliers find and win government tenders, furnish bid and performance bonds without locking cash, and arrange the finance to execute the work.',
  },
  services: [
    {
      slug: '/services/surety-bonds',
      title: 'Surety Bond Advisory & Placement',
      description: 'Replace cash-backed bank guarantees with insurance surety bonds.',
      bullets: [
        'Bid, performance, advance payment and retention bonds',
        'Proposal and underwriting file prepared for you',
        'Bonds issued by IRDAI-registered insurers',
      ],
    },
    {
      slug: '/services/tender-advisory',
      title: 'Tender Advisory & Bid Management',
      description: 'Find the right tenders and submit compliant, competitive bids.',
      bullets: [
        'Tender search and eligibility (PQ) check',
        'Technical and financial bid preparation',
        'GeM, CPPP and state portal support',
      ],
    },
    {
      slug: '/services/tender-finance',
      title: 'Contractor & Tender Finance',
      description: 'Fund your bid and the work once you win.',
      bullets: [
        'Work order financing',
        'Working capital, BG and LC limits',
        'Bill discounting and equipment loans',
      ],
    },
  ],
  lifecycle: [
    { step: 1, title: 'Find the tender', detail: 'Alerts, PQ check', service: 'Tender' as const },
    { step: 2, title: 'Prepare the bid', detail: 'Technical + financial', service: 'Tender' as const },
    { step: 3, title: 'Submit with bond', detail: 'Bid bond as EMD', service: 'Surety' as const },
    { step: 4, title: 'Win the award', detail: 'Clarifications, reverse auction', service: 'Tender' as const },
    { step: 5, title: 'Sign the contract', detail: 'Performance bond', service: 'Surety' as const },
    { step: 6, title: 'Take the advance', detail: 'Advance payment bond', service: 'Surety' as const },
    { step: 7, title: 'Fund the work', detail: 'Work order finance', service: 'Finance' as const },
    { step: 8, title: 'Release retention', detail: 'Retention money bond', service: 'Surety' as const },
  ],
  bgComparison: {
    footnote:
      "Acceptance depends on the tender's security clause. Terms are set by the issuing insurer.",
    rows: [
      {
        aspect: 'Cash margin / FD lien',
        bg: 'Usually required',
        surety: 'Generally not required',
      },
      {
        aspect: 'Effect on bank limits',
        bg: 'Uses your non-fund limit',
        surety: 'Keeps bank limits free for working capital',
      },
      {
        aspect: 'Issued by',
        bg: 'Bank',
        surety: 'IRDAI-registered general insurer',
      },
      {
        aspect: 'Collateral',
        bg: 'Often property / FD',
        surety: "Usually indemnity-based, per the insurer's underwriting",
      },
    ],
  },
  segments: [
    { title: 'Roads & highways contractors' },
    { title: 'Building & civil contractors' },
    { title: 'EPC & infrastructure firms' },
    { title: 'Power, water & railway contractors' },
    { title: 'Suppliers on GeM' },
    { title: 'Service providers & MSMEs' },
  ],
  whyUs: [
    'Banking and surety underwriting experience',
    'One team for bid, bond and funding',
    'Insurer- and lender-neutral advice',
    'Paperwork prepared the way underwriters and credit teams expect',
  ],
  eligibilityTeaser: {
    heading: 'Get a quick, indicative read on your eligibility',
    questions: [
      { id: 'need', label: 'What do you need?', options: ['Surety bond', 'Tender advisory', 'Finance'] },
      { id: 'years', label: 'Years in business', options: ['<1', '1–3', '3–5', '5+'] },
      {
        id: 'turnover',
        label: 'Annual turnover',
        options: ['<₹1 Cr', '₹1–10 Cr', '₹10–50 Cr', '₹50–250 Cr', '₹250 Cr+'],
      },
    ],
  },
  process: [
    { title: 'Share your tender', detail: 'Send us the tender or work order and what you need.' },
    { title: 'We assess eligibility', detail: 'A clear, upfront read on what is possible.' },
    {
      title: 'We prepare documents and approach insurers / lenders',
      detail: 'Your file is built the way underwriters and credit teams expect.',
    },
    {
      title: 'You submit and execute; we track renewals and expiries',
      detail: 'We stay with you through the contract.',
    },
  ],
  finalCta: {
    heading: 'Have a tender in hand? Let’s look at it together.',
  },
};

export const testimonials: { quote: string; name: string; role: string }[] = [];
export const stats: { label: string; value: string }[] = [];
