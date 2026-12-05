import { site } from './site';

export function footerDisclaimer(): string {
  if (site.suretyMode === 'licensed') {
    return 'Trustpeak Advisory provides advisory and facilitation services. Surety bonds are underwritten and issued by IRDAI-registered insurers. Trustpeak Advisory is an IRDAI-registered insurance broker, Registration No. ' +
      site.irdaiRegNo +
      '. Loans are sanctioned solely by banks and NBFCs at their discretion. Trustpeak Advisory is not affiliated with GeM, CPPP or any government department. Calculators and figures on this site are illustrative and are not offers or quotes.';
  }
  return 'Trustpeak Advisory provides advisory and facilitation services. Surety bonds are underwritten and issued only by IRDAI-registered insurers; Trustpeak Advisory is not an insurer and does not issue, sell or quote insurance. Loans are sanctioned solely by banks and NBFCs at their discretion. Trustpeak Advisory is not affiliated with GeM, CPPP or any government department. Calculators and figures on this site are illustrative and are not offers or quotes.';
}

export const calculatorDisclaimer =
  'Illustrative only, not a quote. Actual premium and acceptance are decided by the insurer and the tendering authority.';

export const eligibilityDisclaimer =
  'Indicative only. Final decisions rest with insurers, lenders and tendering authorities.';
