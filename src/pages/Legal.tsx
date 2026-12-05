import Seo from '@/components/Seo';
import { site } from '@/content/site';

type LegalPageProps = {
  title: string;
  description: string;
  path: string;
  updated: string;
  children: React.ReactNode;
};

export function LegalPage({ title, description, path, updated, children }: LegalPageProps) {
  return (
    <>
      <Seo title={title} description={description} path={path} />
      <section className="bg-white py-14">
        <div className="container-page mx-auto max-w-3xl">
          <h1 className="text-4xl font-extrabold text-brand-900">{title}</h1>
          <p className="mt-2 text-sm text-slate-500">Last updated: {updated}</p>
          <div className="prose-guide mt-8">{children}</div>
        </div>
      </section>
    </>
  );
}

export const LAST_UPDATED = '1 December 2025';

export function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="How Trustpeak Advisory handles the information you share by phone, WhatsApp or email."
      path="/legal/privacy"
      updated={LAST_UPDATED}
    >
      <p>
        This website does not use forms and does not collect data through the site itself. The
        eligibility checker and calculator on this site run entirely in your browser – nothing you
        enter there is sent to us or stored.
      </p>
      <h2>What we receive</h2>
      <p>
        We receive only what you choose to send us by phone, WhatsApp or email: your contact
        details, information about your business, and documents relating to your tender, bond or
        financing requirement.
      </p>
      <h2>How we use it</h2>
      <p>
        We use what you send us only to respond to your enquiry and to arrange the surety bond,
        finance or tender support you have asked for.
      </p>
      <h2>Who we share it with</h2>
      <p>
        We share your information with insurers or lenders only for the purpose of your request and
        with your consent. We do not sell your information.
      </p>
      <h2>Data protection law</h2>
      <p>
        We handle personal data in line with India&apos;s Digital Personal Data Protection Act,
        2023.
      </p>
      <h2>Your rights</h2>
      <p>
        You can ask us for access to your data, correction of it, erasure of it, or withdraw your
        consent to our using it, by writing to {site.email}.
      </p>
      <h2>Grievances</h2>
      <p>
        For any privacy concern or grievance, contact {site.email} and we will respond within a
        reasonable period.
      </p>
    </LegalPage>
  );
}

export function Terms() {
  return (
    <LegalPage
      title="Terms of Use"
      description="Terms governing the use of the Trustpeak Advisory website."
      path="/legal/terms"
      updated={LAST_UPDATED}
    >
      <h2>Use of this website</h2>
      <p>
        This website provides information about the services of {site.name}. You may use it for
        your own information and decision-making. You may not copy or reuse its content for
        commercial purposes without our written permission.
      </p>
      <h2>No guarantee of outcomes</h2>
      <p>
        Nothing on this website is a promise of a tender award, bond issuance, sanction or any
        other outcome. Insurers and lenders take their own decisions, and tenders are awarded by
        the buyer. Calculators and eligibility indicators are illustrative only.
      </p>
      <h2>Fees</h2>
      <p>Any fee for our services is agreed with you in writing before we start work.</p>
      <h2>Limitation of liability</h2>
      <p>
        To the extent permitted by law, {site.name} is not liable for losses arising from the use
        of, or reliance on, this website or its content.
      </p>
      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of India, and the courts at Bengaluru have exclusive
        jurisdiction over any dispute arising from them.
      </p>
    </LegalPage>
  );
}

export function Disclaimer() {
  return (
    <LegalPage
      title="Disclaimer"
      description="Important disclaimers regarding surety bonds, loans, calculators and eligibility indicators on this website."
      path="/legal/disclaimer"
      updated={LAST_UPDATED}
    >
      <h2>Services disclaimer</h2>
      <p>
        Trustpeak Advisory provides advisory and facilitation services. Surety bonds are
        underwritten and issued only by IRDAI-registered insurers; Trustpeak Advisory is not an
        insurer and does not issue, sell or quote insurance. Loans are sanctioned solely by banks
        and NBFCs at their discretion. Trustpeak Advisory is not affiliated with GeM, CPPP or any
        government department.
      </p>
      <h2>Calculator disclaimer</h2>
      <p>
        The savings calculator is illustrative only and is not a quote. Actual premium and
        acceptance are decided by the insurer and the tendering authority. Figures depend on the
        assumptions you enter and may not reflect your bank&apos;s or insurer&apos;s actual terms.
      </p>
      <h2>Eligibility check disclaimer</h2>
      <p>
        The eligibility check is indicative only. Final decisions rest with insurers, lenders and
        tendering authorities. Nothing you enter is sent anywhere or stored by us.
      </p>
      <h2>No offer or advice</h2>
      <p>
        Nothing on this website constitutes an offer, quotation or commitment. Do not act on
        general website content alone; discuss your specific case with us and read the documents of
        the insurer or lender concerned.
      </p>
    </LegalPage>
  );
}
