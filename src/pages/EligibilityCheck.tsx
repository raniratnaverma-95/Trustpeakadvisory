import Seo from '@/components/Seo';
import EligibilityChecker from '@/components/tools/EligibilityChecker';

export default function EligibilityCheck() {
  return (
    <>
      <Seo
        title="Eligibility Check"
        description="A free, indicative eligibility check for surety bonds, tender advisory and contractor finance. Nothing you enter is sent anywhere."
        path="/eligibility-check"
      />
      <section className="bg-white py-14">
        <div className="container-page">
          <p className="eyebrow">Free assessment</p>
          <h1 className="mt-3 text-4xl font-extrabold text-brand-900 sm:text-5xl">
            Check your eligibility
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-700">
            Three quick steps. The result is indicative and stays on your device – nothing is sent
            or stored.
          </p>
        </div>
      </section>
      <section className="bg-brand-50 py-14">
        <div className="container-page max-w-3xl">
          <div className="card p-6 sm:p-10">
            <EligibilityChecker />
          </div>
        </div>
      </section>
    </>
  );
}
