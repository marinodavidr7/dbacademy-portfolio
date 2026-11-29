'use client';

import { useState } from 'react';
import { LANDING_FAQS } from '@/lib/portfolio/landingData';

export function LandingFAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
      <div className="lg:col-span-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold-deep)]" aria-hidden="true" />
          FAQs
        </span>
        <h2 className="mt-5 font-display text-[clamp(1.9rem,3vw+0.8rem,3rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[var(--text)]">
          Preguntas <span className="text-[var(--gold-deep)]">frecuentes.</span>
        </h2>
        <p className="mt-4 text-base leading-[1.7] text-[var(--muted)] max-w-[42ch]">
          Lo esencial para entender cómo funciona el portafolio DB Academy.
        </p>
      </div>
      <div className="lg:col-span-8">
        <div className="rounded-[20px] border border-[var(--line)] bg-white overflow-hidden">
          {LANDING_FAQS.map((item, idx) => {
            const isOpen = open === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;
            return (
              <div key={item.q} className="border-b border-[var(--line)] last:border-b-0">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-inset"
                >
                  <span className="font-display text-base sm:text-lg font-bold text-[var(--text)]">{item.q}</span>
                  <span
                    className={`shrink-0 grid h-8 w-8 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
                    aria-hidden="true"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-6 pb-5 text-sm sm:text-base leading-[1.7] text-[var(--muted)] max-w-3xl"
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
