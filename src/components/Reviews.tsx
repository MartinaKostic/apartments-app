import { getPayload } from "payload";
import config from "@payload-config";

import type { SiteKey } from "@/config/sites";
import ReviewsList, { type Review } from "./ReviewsList";

/**
 * Sekcija "Recenzije" na početnoj. Dohvati objavljene recenzije ovog sajta
 * i prepusti prikaz klijentskoj listi (koja ima gumb "prikaži više").
 * Ako još nema recenzija, sekcija se ne prikazuje.
 */
export default async function Reviews({ site }: { site: SiteKey }) {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: "reviews",
    where: {
      site: { equals: site },
      objavljeno: { equals: true },
    },
    sort: "-createdAt", // najnovije upisane prve
    limit: 50,
  });
  const reviews = result.docs as unknown as Review[];
  if (reviews.length === 0) return null;

  return (
    <section id="recenzije" className="bg-white">
      <div className="mx-auto w-full max-w-6xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold tracking-tight text-brand-dark">
          Što kažu gosti
        </h2>
        <ReviewsList reviews={reviews} />
      </div>
    </section>
  );
}
