import { getPayload } from "payload";
import config from "@payload-config";

import type { SiteKey } from "@/config/sites";
import { NEARBY_LABELS } from "@/config/nearby";

interface MediaLike {
  url?: string | null;
  alt?: string | null;
  sizes?: Record<string, { url?: string | null } | undefined>;
}
interface Recommendation {
  id: string | number;
  naziv?: string | null;
  kategorija?: string | null;
  opis?: string | null;
  udaljenost?: string | null;
  link?: string | null;
  slika?: MediaLike | null;
}

/** 'card' veličina slike ako postoji, inače original. */
function imageUrl(media?: MediaLike | null): string | null {
  if (!media) return null;
  return media.sizes?.card?.url ?? media.url ?? null;
}

/**
 * Sekcija "Okolica" na početnoj — preporuke u blizini (plaže, restorani...).
 * Ako još nema preporuka za ovaj sajt, sekcija se ne prikazuje.
 */
export default async function Nearby({ site }: { site: SiteKey }) {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: "recommendations",
    where: {
      site: { equals: site },
      objavljeno: { equals: true },
    },
    locale: "hr",
    depth: 1, // popuni sliku (media)
    limit: 60,
    sort: "redoslijed", // ručni redoslijed (manji broj = prije)
  });
  const items = result.docs as unknown as Recommendation[];
  if (items.length === 0) return null;

  return (
    <section id="okolica" className="mx-auto w-full max-w-6xl px-6 py-20">
      <h2 className="text-center text-3xl font-bold tracking-tight text-brand-dark">
        Okolica
      </h2>
      <p className="mt-2 text-center text-brand">
        Što posjetiti i probati u blizini
      </p>

      <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => {
          const cat = NEARBY_LABELS[it.kategorija ?? ""] ?? {
            label: it.kategorija ?? "",
            emoji: "📍",
          };
          const img = imageUrl(it.slika);

          const inner = (
            <>
              {img && (
                <div className="aspect-[4/3] w-full overflow-hidden bg-brand-soft">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={it.slika?.alt ?? it.naziv ?? ""}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col gap-2 p-5">
                <div className="flex items-center gap-2">
                  <span className="rounded-[var(--radius-btn)] bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand-dark">
                    {cat.emoji} {cat.label}
                  </span>
                  {it.udaljenost && (
                    <span className="text-xs text-foreground/60">
                      {it.udaljenost}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-brand-dark">
                  {it.naziv}
                </h3>
                {it.opis && <p className="text-sm text-brand">{it.opis}</p>}
              </div>
            </>
          );

          return (
            <li
              key={it.id}
              className="flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-sm ring-1 ring-black/5"
            >
              {it.link ? (
                <a
                  href={it.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 flex-col transition hover:shadow-md"
                >
                  {inner}
                </a>
              ) : (
                inner
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
