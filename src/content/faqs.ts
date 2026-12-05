export const faqs = {
  homeFaqs: [
    {
      q: 'What is a surety bond and how is it different from a bank guarantee?',
      a: 'A surety bond is a three-party guarantee issued by an insurer on behalf of a contractor (principal) in favour of the project owner (obligee). Unlike a bank guarantee, it generally does not need a cash margin or FD lien, so your bank limits stay free for working capital.',
    },
    {
      q: 'Do government departments accept surety bonds?',
      a: 'Many central and state agencies accept insurance surety bonds as bid and performance security where the tender document allows it. We check the security clause of your tender before you apply.',
    },
    {
      q: 'Which bonds can you help with?',
      a: 'Bid bonds, performance bonds, advance payment (mobilisation) bonds and retention money bonds, plus customs and court bonds.',
    },
    {
      q: 'What does tender advisory include?',
      a: 'Tender search and alerts, eligibility (PQ) review, portal registration, technical and financial bid preparation, submission support, reverse auction support and post-bid clarifications.',
    },
    {
      q: 'What finance can I get against a government work order?',
      a: 'Depending on your profile: work order finance, working capital limits, bank guarantee and LC limits, bill discounting and equipment loans from banks and NBFCs.',
    },
    {
      q: 'Do you guarantee that I will win a tender or get a bond or loan?',
      a: 'No. Insurers and lenders take their own credit decisions, and tenders are awarded by the buyer. We improve your preparation and your chances, and tell you upfront if a case looks weak.',
    },
  ],
  suretyFaqs: [
    {
      q: 'Is a surety bond accepted in place of a bank guarantee?',
      a: 'Increasingly, yes. Since the IRDAI (Surety Insurance Contracts) Guidelines, 2022 came into effect on 1 April 2022, many central and state agencies accept insurance surety bonds where the tender permits. We check the security clause of your specific tender before you apply.',
    },
    {
      q: 'How long does issuance take?',
      a: 'It depends on the insurer and how complete your documents are. When your underwriting file is ready before you need the bond, timing is usually much smoother.',
    },
    {
      q: 'What does it cost?',
      a: 'A premium set by the insurer based on risk, bond type and tenure. No fixed rate is promised, and terms are subject to insurer approval.',
    },
    {
      q: 'What happens if the bond is invoked?',
      a: 'The insurer pays the obligee up to the bond amount and recovers the amount from the contractor under the indemnity agreement.',
    },
  ],
  tenderFaqs: [
    {
      q: 'Can you guarantee that I win?',
      a: 'No. Tenders are awarded by the buyer. We improve your preparation and compliance so that fewer bids fail at technical evaluation, and we tell you upfront when a tender looks like a poor fit.',
    },
    {
      q: 'Do you work on GeM?',
      a: 'Yes. We support GeM registration, catalogue setup and bid participation, along with CPPP and state e-procurement portals.',
    },
    {
      q: 'Can you help with EMD?',
      a: 'Yes. Depending on the tender clause, EMD can often be furnished as a bid bond from an insurer, or arranged through bid-stage funding.',
    },
    {
      q: 'Which states do you cover?',
      a: 'We work pan-India, and most of the work is handled online with calls and video meetings.',
    },
  ],
  financeFaqs: [
    {
      q: 'Do you lend money?',
      a: 'No. Banks and NBFCs lend; we facilitate. We prepare the proposal, help you choose the right product and coordinate with lenders.',
    },
    {
      q: 'Is collateral needed?',
      a: 'It depends on the product and the lender. Some products against government receivables or supported by bonds need less comfort than a plain working capital loan, but each lender decides on its own rules.',
    },
    {
      q: 'Can a new firm get work order finance?',
      a: 'Sometimes, especially where the work order is confirmed and the promoters bring relevant experience. A lender will still take its own credit decision.',
    },
    {
      q: 'Do you charge a fee?',
      a: 'Our fee, if any, is agreed in writing before we start.',
    },
  ],
};

export type Faq = { q: string; a: string };
