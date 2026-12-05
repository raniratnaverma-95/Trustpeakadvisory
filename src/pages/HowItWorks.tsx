import { Link } from 'react-router-dom';
import { CheckCircle2, ClipboardList, FileText, Handshake, Search, ShieldCheck } from 'lucide-react';
import Seo from '@/components/Seo';
import ContactCta from '@/components/ContactCta';

const steps = [
  {
    n: 1,
    title: 'Find the tender',
    youDo: 'Share your business profile and the kind of work you want.',
    weDo: 'We monitor central, state, PSU and GeM portals and send you matched tender alerts, with a quick PQ (pre-qualification) check on each.',
    service: 'Tender Advisory & Bid Management',
    icon: Search,
    docs: ['Company profile and registration details', 'List of past similar works'],
  },
  {
    n: 2,
    title: 'Prepare the bid',
    youDo: 'Confirm which tenders you want to pursue.',
    weDo: 'We build the compliance matrix, assemble experience and financial documents, and support your technical and financial pricing.',
    service: 'Tender Advisory & Bid Management',
    icon: FileText,
    docs: ['Past work orders and completion certificates', 'Audited financials and CA certificates', 'DSC (valid)'],
  },
  {
    n: 3,
    title: 'Submit with bond',
    youDo: 'Approve the bid and the bond value.',
    weDo: 'We prepare your surety underwriting file and take it to IRDAI-registered insurers so the bid bond can stand in for the EMD where the tender allows it.',
    service: 'Surety Bond Advisory & Placement',
    icon: ShieldCheck,
    docs: ['Tender copy with the security clause', 'Financials, GST returns and net worth details'],
  },
  {
    n: 4,
    title: 'Win the award',
    youDo: 'Respond to clarifications and, if there is one, the reverse auction.',
    weDo: 'We support post-bid clarifications and help you hold your pricing discipline through the auction.',
    service: 'Tender Advisory & Bid Management',
    icon: Handshake,
    docs: ['Clarification responses', 'Your approved pricing floor'],
  },
  {
    n: 5,
    title: 'Sign the contract',
    youDo: 'Review the contract terms.',
    weDo: 'We arrange the performance bond required at signing, subject to insurer approval.',
    service: 'Surety Bond Advisory & Placement',
    icon: CheckCircle2,
    docs: ['Signed LoA / contract', 'Updated order book statement'],
  },
  {
    n: 6,
    title: 'Take the advance',
    youDo: 'Decide how much mobilisation advance to draw.',
    weDo: 'We arrange the advance payment (mobilisation) bond that secures the advance, subject to insurer approval.',
    service: 'Surety Bond Advisory & Placement',
    icon: ShieldCheck,
    docs: ['Advance payment terms from the contract', 'Financials as updated'],
  },
  {
    n: 7,
    title: 'Fund the work',
    youDo: 'Share the execution plan and billing schedule.',
    weDo: 'We structure work order finance, working capital or bill discounting with banks and NBFCs and prepare the credit proposal.',
    service: 'Contractor & Tender Finance',
    icon: ClipboardList,
    docs: ['Work orders in hand', '12 months bank statements', 'Receivables ageing'],
  },
  {
    n: 8,
    title: 'Release retention',
    youDo: 'Complete the defect liability period.',
    weDo: 'We arrange a retention money bond so the retention held back is released to you, and we track all bond expiries and renewals.',
    service: 'Surety Bond Advisory & Placement',
    icon: ShieldCheck,
    docs: ['Contract completion status', 'Existing bond schedule'],
  },
];

const serviceColor: Record<string, string> = {
  'Tender Advisory & Bid Management': 'bg-navy-700',
  'Surety Bond Advisory & Placement': 'bg-brand-600',
  'Contractor & Tender Finance': 'bg-violet-500',
};

export default function HowItWorks() {
  return (
    <>
      <Seo
        title="How it works"
        description="Step by step: how Trustpeak Advisory supports contractors from finding the tender to releasing retention, across tender advisory, surety bonds and finance."
        path="/how-it-works"
      />
      <section className="bg-white py-14">
        <div className="container-page">
          <p className="eyebrow">How it works</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-extrabold text-brand-900 sm:text-5xl">
            One partner, eight steps, from tender to retention release
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-700">
            Here is what happens at each stage of a government contract, what you do, and what we do.
          </p>
        </div>
      </section>

      <section className="bg-brand-50 py-14">
        <div className="container-page space-y-6">
          {steps.map((s) => (
            <div key={s.n} className="card p-6">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white ${serviceColor[s.service]}`}
                >
                  {s.n}
                </span>
                <h2 className="text-xl font-bold text-brand-900">{s.title}</h2>
                <span className="ml-auto rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                  {s.service}
                </span>
              </div>
              <div className="mt-5 grid gap-6 md:grid-cols-3">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    What you do
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{s.youDo}</p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    What Trustpeak does
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{s.weDo}</p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Documents needed
                  </h3>
                  <ul className="mt-2 space-y-1.5">
                    {s.docs.map((d) => (
                      <li key={d} className="text-sm text-slate-700">
                        · {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
