export type ServiceOffering = { title: string; description: string };
export type ServiceStep = { title: string; detail?: string };

export type Service = {
  slug: string;
  eyebrow: string;
  title: string;
  h1: string;
  sub: string;
  whoFor: string[];
  offerings: ServiceOffering[];
  benefits: string[];
  eligibilityIndicators: string[];
  eligibilityNote?: string;
  documents: string[];
  process: ServiceStep[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: '/services/surety-bonds',
    eyebrow: 'Surety Bond Advisory & Placement',
    title: 'Surety Bond Advisory & Placement',
    h1: 'Surety bonds that free up your working capital',
    sub: 'Replace cash-backed bank guarantees with insurance surety bonds for bid, performance, advance payment and retention requirements. We prepare your case and take it to IRDAI-registered insurers.',
    whoFor: [
      'Infrastructure and civil contractors',
      'EPC companies',
      'Suppliers to government and PSUs',
      'Developers and sub-contractors',
    ],
    offerings: [
      {
        title: 'Bid bond',
        description:
          'Replaces the EMD / bid security; protects the buyer if the winning bidder refuses to sign or furnish performance security.',
      },
      {
        title: 'Performance bond',
        description:
          'Performance security after award; protects the owner if the contractor fails to perform.',
      },
      {
        title: 'Advance payment (mobilisation) bond',
        description: 'Secures the advance paid by the owner until recovered from bills.',
      },
      {
        title: 'Retention money bond',
        description:
          'Releases retention money held back during the defect liability period.',
      },
      {
        title: 'Customs bond',
        description: 'Security for customs duty obligations, where accepted.',
      },
      {
        title: 'Court bond',
        description: 'Security required in court proceedings, where accepted.',
      },
    ],
    benefits: [
      'No cash margin or FD lien in most cases',
      'Keeps your bank limits free for working capital',
      'Issued by IRDAI-registered general insurers',
      'Recognised under the IRDAI (Surety Insurance Contracts) Guidelines, 2022',
      'We track expiry and renewals for you',
    ],
    eligibilityIndicators: [
      'Years in business and track record of similar contracts',
      'Audited financials, turnover and positive net worth',
      'Credit rating and banking conduct',
      'Order book and project details',
    ],
    eligibilityNote: 'Final eligibility and pricing are decided by the insurer.',
    documents: [
      'Proposal form',
      'Tender / contract or LoA copy',
      'Last 3 years audited financials and ITR',
      'Latest GST returns',
      'Credit rating report (if any)',
      'Net worth certificate',
      'Work-in-hand / order book statement',
      'Indemnity agreement (signed at issuance)',
    ],
    process: [
      {
        title: 'Share your tender or contract and the bond required',
      },
      {
        title: 'We review the security clause and your eligibility',
      },
      {
        title: 'We prepare the underwriting file and approach insurers',
      },
      {
        title:
          'The insurer issues the bond (premium paid by you directly to the insurer)',
      },
      {
        title:
          'You submit the bond; we track validity, extensions and release',
      },
    ],
    related: ['/services/tender-advisory', '/services/tender-finance'],
  },
  {
    slug: '/services/tender-advisory',
    eyebrow: 'Tender Advisory & Bid Management',
    title: 'Tender Advisory & Bid Management',
    h1: 'Find the right tenders. Submit bids that qualify.',
    sub: 'From tender search to reverse auction, we help you prepare compliant, competitive bids for central, state, PSU and GeM tenders.',
    whoFor: [
      'First-time bidders',
      'Contractors expanding to new states or departments',
      'OEMs and suppliers on GeM',
      'Service providers and MSMEs',
    ],
    offerings: [
      {
        title: 'Tender search & alerts',
        description:
          'We track central, state, PSU and GeM portals for tenders that match your profile.',
      },
      {
        title: 'Eligibility (PQ) and go/no-go review',
        description:
          'A clear read on whether you qualify before you spend effort on a bid.',
      },
      {
        title: 'Portal registration & DSC support',
        description:
          'GeM, CPPP and state e-procurement registration, including digital signature certificates.',
      },
      {
        title: 'Technical bid preparation',
        description:
          'Compliance matrix, experience and financial documents, and methodology statements.',
      },
      {
        title: 'Financial bid & BoQ pricing support',
        description:
          'Structured pricing against the bill of quantities, with margins and risks made explicit.',
      },
      {
        title: 'Submission, reverse auction and post-bid clarifications',
        description:
          'Support through submission, live auctions and the clarifications that follow.',
      },
    ],
    benefits: [
      'Fewer rejections at technical evaluation',
      'Clear go/no-go before you spend effort',
      'Bond and finance arranged alongside the bid',
      'One point of contact',
    ],
    eligibilityIndicators: [
      'Company registration, PAN and GST in place',
      'Past work orders or relevant experience',
      'Basic financial records for the years you have been operating',
      'A digital signature certificate for e-tendering',
    ],
    documents: [
      'Company registration and PAN/GST',
      'MSME/Udyam certificate (if any)',
      'Past work orders and completion certificates',
      'Last 3 years financials and CA certificates',
      'DSC',
      'OEM authorisations (supply tenders)',
    ],
    process: [
      { title: 'Profile your business' },
      { title: 'Identify tenders' },
      { title: 'Go/no-go and PQ check' },
      { title: 'Prepare the bid' },
      { title: 'Submit and support the reverse auction' },
      { title: 'Post-bid follow-up and award' },
    ],
    related: ['/services/surety-bonds', '/services/tender-finance'],
  },
  {
    slug: '/services/tender-finance',
    eyebrow: 'Contractor & Tender Finance',
    title: 'Contractor & Tender Finance',
    h1: 'Finance to bid, win and execute',
    sub: 'We help contractors arrange working capital and project-linked finance from banks and NBFCs, so a won tender does not stall for want of cash.',
    whoFor: [
      'Contractors with government work orders in hand',
      'Suppliers with PO-backed receivables',
      'MSMEs needing BG/LC limits',
      'Firms buying equipment for a new contract',
    ],
    offerings: [
      {
        title: 'Work order finance',
        description:
          'Credit against a confirmed government or PSU work order.',
      },
      {
        title: 'Working capital',
        description: 'Cash credit, overdraft and WCDL facilities.',
      },
      {
        title: 'Bank guarantee and LC limits',
        description:
          'Non-fund limits for your bank guarantee and letter of credit needs.',
      },
      {
        title: 'Bill / invoice discounting, including TReDS',
        description:
          'Convert confirmed invoices and receivables into cash sooner.',
      },
      {
        title: 'EMD and bid-stage funding',
        description: 'Funding for bid security and pre-award costs.',
      },
      {
        title: 'Equipment and term loans',
        description: 'Finance for machinery and equipment bought for a contract.',
      },
    ],
    benefits: [
      'Proposal prepared the way bank credit teams assess it',
      'Right product for the stage of the contract',
      'Help comparing sanction terms',
      'Finance planned together with your bonds',
    ],
    eligibilityIndicators: [
      'Work orders or purchase orders in hand',
      'Receivables from government or PSU buyers',
      'Audited financials and filed returns',
      'Reasonable banking conduct',
    ],
    eligibilityNote:
      'We work with banks and NBFCs. Lender names are shared on request. Sanction is at the lender’s discretion.',
    documents: [
      'KYC of business and promoters',
      'Last 3 years audited financials and ITR',
      '12 months bank statements',
      'GST returns',
      'Work orders in hand and order book',
      'Receivables ageing',
      'Existing loan sanction letters',
    ],
    process: [
      { title: 'Share your requirement and work orders' },
      { title: 'We assess eligibility and structure the facility' },
      { title: 'We prepare the proposal and approach suitable lenders' },
      { title: 'Lender sanctions (at its discretion)' },
      { title: 'Disbursement and ongoing support' },
    ],
    related: ['/services/surety-bonds', '/services/tender-advisory'],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
