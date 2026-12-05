import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Info } from 'lucide-react';
import {
  eligibilityOptions,
  evaluateAll,
  outcomeLabel,
  type EligibilityAnswers,
  type Need,
} from '@/lib/eligibilityRules';
import { eligibilityDisclaimer } from '@/content/disclaimers';
import { site, waLink } from '@/content/site';

const steps = ['What do you need?', 'About your business', 'Your requirement'];

const needParamMap: Record<string, Need> = {
  'surety%20bond': 'surety',
  surety: 'surety',
  'tender%20advisory': 'tender',
  tender: 'tender',
  finance: 'finance',
};

function needsFromParam(param: string | null): Need[] {
  if (!param) return [];
  return param
    .split(',')
    .map((s) => needParamMap[decodeURIComponent(s.trim()).toLowerCase()] ?? needParamMap[s.trim().toLowerCase()])
    .filter((n): n is Need => Boolean(n));
}

function defaultAnswers(needs: Need[]): EligibilityAnswers {
  return {
    needs,
    constitution: 'Private Ltd',
    years: '3–5',
    turnover: '₹10–50 Cr',
    netWorth: 'Yes',
    rating: 'None',
    sector: 'Roads & highways',
    amountLakh: 100,
    workOrder: 'No',
  };
}

function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (v: T) => void;
}) {
  const id = label.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:border-brand-600 focus:outline-none"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function EligibilityChecker() {
  const [params] = useSearchParams();
  const initialNeeds = useMemo(() => needsFromParam(params.get('need')), [params]);
  const initialYears = params.get('years');
  const initialTurnover = params.get('turnover');

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<EligibilityAnswers>(() => {
    const a = defaultAnswers(initialNeeds);
    if (
      initialYears &&
      (eligibilityOptions.years as string[]).includes(initialYears)
    ) {
      a.years = initialYears as EligibilityAnswers['years'];
    }
    if (
      initialTurnover &&
      (eligibilityOptions.turnover as string[]).includes(initialTurnover)
    ) {
      a.turnover = initialTurnover as EligibilityAnswers['turnover'];
    }
    return a;
  });
  const [done, setDone] = useState(false);

  const results = useMemo(() => (done ? evaluateAll(answers) : []), [done, answers]);

  const toggleNeed = (need: Need) => {
    setAnswers((prev) => ({
      ...prev,
      needs: prev.needs.includes(need)
        ? prev.needs.filter((n) => n !== need)
        : [...prev.needs, need],
    }));
  };

  const canNext = step === 0 ? answers.needs.length > 0 : true;

  const summary = results.length
    ? `Needs: ${results
        .map((r) => `${r.label} – ${r.headline}`)
        .join('; ')}. Business: ${answers.constitution}, ${answers.years} years, turnover ${answers.turnover}, net worth ${answers.netWorth}, rating ${answers.rating}, sector ${answers.sector}. Requirement: ₹${answers.amountLakh} lakh, work order in hand: ${answers.workOrder}.`
    : '';

  const restart = () => {
    setDone(false);
    setStep(0);
    setAnswers(defaultAnswers([]));
  };

  if (done) {
    return (
      <div aria-live="polite" className="space-y-6">
        {results.map((r) => (
          <div key={r.need} className="card p-6">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-bold text-brand-900">{r.label}</h3>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  r.outcome === 'likely'
                    ? 'bg-green-50 text-brand-800'
                    : r.outcome === 'possible'
                      ? 'bg-violet-50 text-violet-700'
                      : 'bg-slate-100 text-slate-700'
                }`}
              >
                {r.headline}
              </span>
            </div>
            <ul className="mt-4 space-y-2">
              {r.reasons.map((reason) => (
                <li key={reason} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="text-xs text-slate-500">{eligibilityDisclaimer}</p>

        <div className="card border-brand-600 bg-brand-50 p-6">
          <h3 className="text-lg font-bold text-brand-900">Discuss your result</h3>
          <p className="mt-1 text-sm text-slate-700">
            Send us your answers and we will take it from there.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {site.phones.map((p) => (
              <a
                key={p.whatsapp}
                href={waLink(p, `Hi Trustpeak, here is my eligibility check result: ${summary}`)}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                WhatsApp {p.display}
              </a>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            {site.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="btn-secondary">
                Call {p.display}
              </a>
            ))}
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(
                'Eligibility check result'
              )}&body=${encodeURIComponent(summary)}`}
              className="btn-secondary"
            >
              Email your result
            </a>
          </div>
        </div>

        <button type="button" onClick={restart} className="btn-secondary">
          Start over
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Progress bar */}
      <div className="mb-8" aria-hidden="true">
        <div className="flex items-center justify-between">
          {steps.map((s, i) => (
            <div key={s} className="flex flex-1 items-center last:flex-none">
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                  i <= step ? 'bg-brand-700 text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {i < step ? <Check className="h-4 w-4" aria-hidden="true" /> : i + 1}
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`mx-2 h-0.5 flex-1 ${i < step ? 'bg-brand-600' : 'bg-slate-200'}`}
                />
              )}
            </div>
          ))}
        </div>
        <p className="mt-2 text-sm font-semibold text-brand-900">
          Step {step + 1} of {steps.length}: {steps[step]}
        </p>
      </div>

      {step === 0 && (
        <fieldset>
          <legend className="text-base font-semibold text-brand-900">
            What do you need? (select all that apply)
          </legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {eligibilityOptions.needs.map((n) => {
              const checked = answers.needs.includes(n.value);
              return (
                <label
                  key={n.value}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition ${
                    checked
                      ? 'border-brand-600 bg-brand-50 text-brand-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-brand-200'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleNeed(n.value)}
                    className="h-4 w-4 accent-brand-700"
                  />
                  {n.label}
                </label>
              );
            })}
          </div>
          {!canNext && (
            <p className="mt-3 text-sm text-red-600">Select at least one option to continue.</p>
          )}
        </fieldset>
      )}

      {step === 1 && (
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            label="Constitution"
            value={answers.constitution}
            options={eligibilityOptions.constitution}
            onChange={(v) => setAnswers((p) => ({ ...p, constitution: v }))}
          />
          <SelectField
            label="Years in business"
            value={answers.years}
            options={eligibilityOptions.years}
            onChange={(v) => setAnswers((p) => ({ ...p, years: v }))}
          />
          <SelectField
            label="Annual turnover"
            value={answers.turnover}
            options={eligibilityOptions.turnover}
            onChange={(v) => setAnswers((p) => ({ ...p, turnover: v }))}
          />
          <SelectField
            label="Positive net worth?"
            value={answers.netWorth}
            options={eligibilityOptions.netWorth}
            onChange={(v) => setAnswers((p) => ({ ...p, netWorth: v }))}
          />
          <SelectField
            label="Credit rating"
            value={answers.rating}
            options={eligibilityOptions.rating}
            onChange={(v) => setAnswers((p) => ({ ...p, rating: v }))}
          />
          <SelectField
            label="Sector"
            value={answers.sector}
            options={eligibilityOptions.sector}
            onChange={(v) => setAnswers((p) => ({ ...p, sector: v }))}
          />
        </div>
      )}

      {step === 2 && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="amount-lakh"
              className="block text-sm font-medium text-slate-700"
            >
              Amount needed (₹ lakh)
            </label>
            <input
              id="amount-lakh"
              type="number"
              min={1}
              value={answers.amountLakh}
              onChange={(e) =>
                setAnswers((p) => ({ ...p, amountLakh: Math.max(1, Number(e.target.value) || 1) }))
              }
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-700 focus:border-brand-600 focus:outline-none"
            />
          </div>
          <SelectField
            label="Work order / LoA in hand?"
            value={answers.workOrder}
            options={['Yes', 'No'] as const}
            onChange={(v) => setAnswers((p) => ({ ...p, workOrder: v }))}
          />
        </div>
      )}

      <div className="mt-8 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="btn-secondary disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </button>
        {step < 2 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s + 1)}
            disabled={!canNext}
            className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setDone(true)}
            className="btn-primary"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            See my result
          </button>
        )}
      </div>
      <p className="mt-6 text-xs text-slate-500">
        {eligibilityDisclaimer} Nothing you enter here is sent anywhere or stored.
      </p>
    </div>
  );
}
