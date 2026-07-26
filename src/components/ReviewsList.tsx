"use client";

import { useState } from "react";

export interface Review {
  id: string | number;
  imeGosta?: string | null;
  tekst?: string | null;
  ocjena?: number | null;
  izvor?: string | null;
  datum?: string | null;
}

/** Oznaka izvora (badge) — što se prikaže gostu. */
const SOURCE_LABELS: Record<string, string> = {
  google: "Google Maps",
  airbnb: "Airbnb",
  booking: "Booking.com",
  direktno: "Gost",
};

/** Koliko recenzija prikazati prije gumba "prikaži više". */
const INITIAL = 6;

/** Zvjezdice — popunjene do ocjene, ostale prigušene. */
function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5 text-accent" aria-label={`Ocjena ${n} od 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < n ? "" : "opacity-25"}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function ReviewsList({ reviews }: { reviews: Review[] }) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? reviews : reviews.slice(0, INITIAL);

  return (
    <>
      <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((r) => (
          <li
            key={r.id}
            className="flex flex-col gap-4 rounded-[var(--radius-card)] bg-white p-6 shadow-sm ring-1 ring-black/5"
          >
            <Stars n={r.ocjena ?? 5} />
            <p className="flex-1 leading-relaxed text-brand">“{r.tekst}”</p>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-brand-dark">{r.imeGosta}</span>
              {r.izvor && (
                <span className="rounded-[var(--radius-btn)] bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand-dark">
                  {SOURCE_LABELS[r.izvor] ?? r.izvor}
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>

      {reviews.length > INITIAL && !showAll && (
        <div className="mt-8 text-center">
          <button
            onClick={() => setShowAll(true)}
            className="rounded-[var(--radius-btn)] border border-brand/30 px-6 py-2.5 text-sm font-semibold text-brand-dark transition hover:bg-brand-soft"
          >
            Prikaži više recenzija
          </button>
        </div>
      )}
    </>
  );
}
