// Pure, easy-to-edit eligibility rules. Dropdown options are ordered buckets;
// "at least 3–5" means the 3–5 bucket or any bucket after it.

export type Need = 'surety' | 'tender' | 'finance';
export type Constitution =
  | 'Proprietorship'
  | 'Partnership'
  | 'LLP'
  | 'Private Ltd'
  | 'Public Ltd';
export type NetWorth = 'Yes' | 'No' | 'Not sure';
export type Rating = 'None' | 'BB or below' | 'BBB' | 'A or above';

export type EligibilityAnswers = {
  needs: Need[];
  constitution: Constitution;
  years: '<1' | '1–3' | '3–5' | '5+';
  turnover: '<₹1 Cr' | '₹1–10 Cr' | '₹10–50 Cr' | '₹50–250 Cr' | '₹250 Cr+';
  netWorth: NetWorth;
  rating: Rating;
  sector: string;
  amountLakh: number;
  workOrder: 'Yes' | 'No';
};

export const eligibilityOptions = {
  constitution: ['Proprietorship', 'Partnership', 'LLP', 'Private Ltd', 'Public Ltd'] as Constitution[],
  years: ['<1', '1–3', '3–5', '5+'] as EligibilityAnswers['years'][],
  turnover: ['<₹1 Cr', '₹1–10 Cr', '₹10–50 Cr', '₹50–250 Cr', '₹250 Cr+'] as EligibilityAnswers['turnover'][],
  netWorth: ['Yes', 'No', 'Not sure'] as NetWorth[],
  rating: ['None', 'BB or below', 'BBB', 'A or above'] as Rating[],
  sector: [
    'Roads & highways',
    'Buildings & civil',
    'Water & irrigation',
    'Power & electrical',
    'Railways',
    'Supply on GeM',
    'Services',
    'Other',
  ],
  needs: [
    { value: 'surety' as Need, label: 'Surety bond' },
    { value: 'tender' as Need, label: 'Tender advisory' },
    { value: 'finance' as Need, label: 'Finance' },
  ],
};

export type Outcome = 'likely' | 'possible' | 'talk' | 'help';

export type NeedResult = {
  need: Need;
  label: string;
  outcome: Outcome;
  headline: string;
  reasons: string[];
};

const outcomeLabel: Record<Outcome, string> = {
  likely: 'Likely eligible',
  possible: 'Possible with conditions',
  talk: 'Let’s talk',
  help: 'We can help',
};

export { outcomeLabel };

function atLeast<T>(buckets: T[], order: T[], selected: T, threshold: T): boolean {
  const from = order.indexOf(threshold);
  const at = order.indexOf(selected);
  return at >= from;
}

export function evaluateSurety(a: EligibilityAnswers): NeedResult {
  const reasons: string[] = [];
  const yearsOk = atLeast(eligibilityOptions.years, eligibilityOptions.years, a.years, '3–5');
  const turnoverOk = atLeast(
    eligibilityOptions.turnover,
    eligibilityOptions.turnover,
    a.turnover,
    '₹10–50 Cr'
  );
  const yearsSoft = atLeast(eligibilityOptions.years, eligibilityOptions.years, a.years, '1–3');
  const turnoverSoft = atLeast(
    eligibilityOptions.turnover,
    eligibilityOptions.turnover,
    a.turnover,
    '₹1–10 Cr'
  );

  if (yearsOk && turnoverOk && a.netWorth === 'Yes' && a.rating !== 'BB or below') {
    return {
      need: 'surety',
      label: 'Surety bond',
      outcome: 'likely',
      headline: outcomeLabel.likely,
      reasons: [
        `Business vintage of ${a.years} years with turnover of ${a.turnover} matches what insurers usually look for.`,
        a.netWorth === 'Yes' ? 'Positive net worth is a key underwriting input in your favour.' : '',
        a.rating === 'None'
          ? 'No credit rating reported – insurers may still consider the case based on financials.'
          : `A credit rating of ${a.rating} supports the underwriting file.`,
      ].filter(Boolean),
    };
  }

  if (yearsSoft && turnoverSoft && a.netWorth !== 'No') {
    reasons.push(
      `Business vintage of ${a.years} years and turnover of ${a.turnover} are in a range insurers sometimes consider.`,
      a.netWorth === 'Not sure'
        ? 'Net worth is not confirmed – establishing this from your financials will be the first step.'
        : 'Net worth is not positive, which insurers weigh heavily.',
      'A complete underwriting file will decide whether the case is workable.'
    );
    return {
      need: 'surety',
      label: 'Surety bond',
      outcome: 'possible',
      headline: outcomeLabel.possible,
      reasons,
    };
  }

  reasons.push(
    `Insurers generally prefer a vintage of at least 3–5 years and turnover of ₹10 Cr or more; you reported ${a.years} and ${a.turnover}.`,
    a.netWorth === 'No'
      ? 'Negative net worth is a significant hurdle for underwriting.'
      : 'We would start by reviewing your financials before approaching an insurer.'
  );
  return {
    need: 'surety',
    label: 'Surety bond',
    outcome: 'talk',
    headline: outcomeLabel.talk,
    reasons,
  };
}

export function evaluateFinance(a: EligibilityAnswers): NeedResult {
  const reasons: string[] = [];
  const yearsSoft = atLeast(eligibilityOptions.years, eligibilityOptions.years, a.years, '1–3');
  const yearsOk = atLeast(eligibilityOptions.years, eligibilityOptions.years, a.years, '3–5');
  const turnoverSoft = atLeast(
    eligibilityOptions.turnover,
    eligibilityOptions.turnover,
    a.turnover,
    '₹1–10 Cr'
  );

  if (a.workOrder === 'Yes' && yearsSoft && a.netWorth === 'Yes') {
    return {
      need: 'finance',
      label: 'Finance',
      outcome: 'likely',
      headline: outcomeLabel.likely,
      reasons: [
        'A confirmed work order in hand is the strongest starting point for contract-linked finance.',
        `Business vintage of ${a.years} years and positive net worth support a credit proposal.`,
      ],
    };
  }

  if (a.workOrder === 'Yes' || (yearsOk && turnoverSoft)) {
    reasons.push(
      a.workOrder === 'Yes'
        ? 'You have a work order in hand, which lenders anchor contract finance on.'
        : `With ${a.years} years in business and turnover of ${a.turnover}, working capital products may be discussable.`,
      'The right product depends on the stage of the contract and the lender’s rules.'
    );
    return {
      need: 'finance',
      label: 'Finance',
      outcome: 'possible',
      headline: outcomeLabel.possible,
      reasons,
    };
  }

  reasons.push(
    'Contract-linked finance usually needs a confirmed work order or an established track record.',
    'We can look at what is realistic for your profile today.'
  );
  return {
    need: 'finance',
    label: 'Finance',
    outcome: 'talk',
    headline: outcomeLabel.talk,
    reasons,
  };
}

export function evaluateTender(a: EligibilityAnswers): NeedResult {
  const reasons: string[] = [];
  const early = a.years === '<1' || a.years === '1–3';
  if (early) {
    reasons.push(
      'With a younger business, starting with GeM and smaller tenders builds the track record larger PQ criteria demand.',
      'Portal registration and a compliant first bid matter more than chasing big contracts early.'
    );
  } else {
    reasons.push(
      'With an established business, targeting larger PQ-matched tenders gets the most from your track record.',
      'A structured go/no-go review keeps bid effort focused on tenders you can actually win.'
    );
  }
  return {
    need: 'tender',
    label: 'Tender advisory',
    outcome: 'help',
    headline: outcomeLabel.help,
    reasons,
  };
}

export function evaluateAll(a: EligibilityAnswers): NeedResult[] {
  const results: NeedResult[] = [];
  if (a.needs.includes('surety')) results.push(evaluateSurety(a));
  if (a.needs.includes('tender')) results.push(evaluateTender(a));
  if (a.needs.includes('finance')) results.push(evaluateFinance(a));
  return results;
}
