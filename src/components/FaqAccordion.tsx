import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

type FaqAccordionProps = {
  items: { q: string; a: string }[];
};

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span className="text-sm font-semibold text-brand-900 sm:text-base">{item.q}</span>
              {isOpen ? (
                <ChevronUp className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
              )}
            </button>
            {isOpen && (
              <div className="px-5 pb-5">
                <p className="text-sm leading-relaxed text-slate-700 sm:text-base">{item.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
