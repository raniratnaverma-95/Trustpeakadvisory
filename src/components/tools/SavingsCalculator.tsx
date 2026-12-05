import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { computeSavings, defaultSavingsInputs, type SavingsInputs } from '@/lib/calculator';
import { formatINR, formatLakhCrore } from '@/lib/format';
import { calculatorDisclaimer } from '@/content/disclaimers';

type SliderFieldProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix?: string;
  onChange: (v: number) => void;
};

function SliderField({ label, value, min, max, step, suffix, onChange }: SliderFieldProps) {
  const id = label.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
  return (
    <div>
      <label htmlFor={`${id}-range`} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="mt-2 flex items-center gap-3">
        <input
          id={`${id}-range`}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-2 w-full flex-1 cursor-pointer appearance-none rounded-full bg-green-50 accent-brand-600"
        />
        <div className="flex items-center rounded-lg border border-slate-200 bg-white px-2 py-1.5">
          <input
            id={`${id}-number`}
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            aria-label={label}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (!Number.isNaN(v)) onChange(Math.min(max, Math.max(min, v)));
            }}
            className="w-20 bg-transparent text-right text-sm font-semibold text-brand-900 focus:outline-none"
          />
          {suffix && <span className="pl-1 text-sm text-slate-500">{suffix}</span>}
        </div>
      </div>
    </div>
  );
}

export default function SavingsCalculator() {
  const [inputs, setInputs] = useState<SavingsInputs>(defaultSavingsInputs);
  const out = computeSavings(inputs);

  const set = (key: keyof SavingsInputs) => (v: number) =>
    setInputs((prev) => ({ ...prev, [key]: v }));

  return (
    <div className="card overflow-hidden">
      <div className="border-b border-slate-200 bg-sky-50 px-6 py-5">
        <h3 className="text-xl font-bold text-brand-900 sm:text-2xl">
          What a bank guarantee really costs you
        </h3>
        <p className="mt-1 text-sm text-slate-700">
          Defaults are assumptions – change them to match your bank.
        </p>
      </div>
      <div className="grid gap-8 p-6 lg:grid-cols-2">
        <div className="space-y-5">
          <SliderField
            label="Bond value ₹"
            value={inputs.bondValue}
            min={100000}
            max={100000000}
            step={100000}
            onChange={set('bondValue')}
          />
          <p className="-mt-3 text-xs text-slate-500">{formatLakhCrore(inputs.bondValue)}</p>
          <SliderField
            label="Bank cash margin / FD lien %"
            value={inputs.marginPct}
            min={0}
            max={100}
            step={1}
            suffix="%"
            onChange={set('marginPct')}
          />
          <SliderField
            label="Bank guarantee commission % per year"
            value={inputs.bgCommissionPct}
            min={0}
            max={5}
            step={0.1}
            suffix="%"
            onChange={set('bgCommissionPct')}
          />
          <SliderField
            label="Surety premium % per year"
            value={inputs.suretyPremiumPct}
            min={0}
            max={5}
            step={0.1}
            suffix="%"
            onChange={set('suretyPremiumPct')}
          />
          <SliderField
            label="Tenure in years"
            value={inputs.tenureYears}
            min={1}
            max={10}
            step={1}
            onChange={set('tenureYears')}
          />
          <button
            type="button"
            onClick={() => setInputs(defaultSavingsInputs)}
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:text-brand-800"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Reset to defaults
          </button>
        </div>

        <div className="grid content-start gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Cash locked under a bank guarantee
            </p>
            <p className="mt-2 text-2xl font-bold text-brand-900">{formatINR(out.cashLocked)}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              BG charges over tenure
            </p>
            <p className="mt-2 text-2xl font-bold text-brand-900">{formatINR(out.bgCharges)}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Surety premium over tenure
            </p>
            <p className="mt-2 text-2xl font-bold text-brand-900">{formatINR(out.suretyPremium)}</p>
          </div>
          <div className="rounded-xl border border-brand-600 bg-green-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
              Working capital you could free
            </p>
            <p className="mt-2 text-2xl font-bold text-brand-800">
              {formatINR(out.workingCapitalFreed)}
            </p>
          </div>
          <p className="text-xs leading-relaxed text-slate-500 sm:col-span-2">
            {calculatorDisclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
