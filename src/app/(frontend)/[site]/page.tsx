import Link from "next/link";
import { notFound } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";

import { isSiteKey, SITES } from "@/config/sites";

interface HomePageProps {
  params: Promise<{ site: string }>;
}

/** Minimalni oblik onoga što koristimo na kartici (tipovi nisu auto-generirani). */
interface MediaLike {
  url?: string | null;
  alt?: string | null;
  sizes?: Record<string, { url?: string | null } | undefined>;
}
interface ApartmentCard {
  id: string | number;
  naziv?: string | null;
  slug?: string | null;
  kratkiOpis?: string | null;
  cijenaPoNoci?: number | null;
  kapacitet?: number | null;
  naslovnaSlika?: MediaLike | null;
}

/** Odaberi 'card' veličinu slike ako postoji, inače original. */
function imageUrl(media?: MediaLike | null): string | null {
  if (!media) return null;
  return media.sizes?.card?.url ?? media.url ?? null;
}

export default async function HomePage({ params }: HomePageProps) {
  const { site } = await params;
  if (!isSiteKey(site)) notFound();
  const siteConfig = SITES[site];

  // Dohvati objavljene apartmane baš ovog sajta (hrvatski sadržaj zasad).
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: "apartments",
    where: {
      site: { equals: site },
      objavljeno: { equals: true },
    },
    locale: "hr",
    depth: 1, // popuni naslovnu sliku (media) da dobijemo URL-ove
    limit: 50,
    sort: "naziv",
  });
  const apartments = result.docs as unknown as ApartmentCard[];

  return (
    <main className="flex flex-1 flex-col bg-brand-soft">
      {/* Hero — veliki uvodni dio umjesto običnog naslova */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand to-brand-dark px-6 py-24 text-center text-white sm:py-32">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-5">
          <span className="rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium backdrop-blur">
            {siteConfig.location}
          </span>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {siteConfig.name}
          </h1>
          <p className="max-w-xl text-lg text-white/90">{siteConfig.tagline}</p>
          <a
            href="#kontakt"
            className="mt-2 rounded-full bg-accent px-6 py-3 font-semibold text-brand-dark shadow-sm transition hover:opacity-90"
          >
            Pošalji upit
          </a>
        </div>
      </section>

      {/* Popis apartmana */}
      <section id="apartmani" className="mx-auto w-full max-w-6xl px-6 py-20">
        {apartments.length === 0 ? (
          <p className="py-16 text-center text-foreground/50">
            Još nema objavljenih apartmana. Dodaj ih u admin panelu. 🏠
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {apartments.map((apt) => {
              const img = imageUrl(apt.naslovnaSlika);
              return (
                <li key={apt.id}>
                  <Link
                    href={`/apartman/${apt.slug}`}
                    className="block h-full overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition hover:shadow-md"
                  >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-brand-soft">
                    {img ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={img}
                        alt={apt.naslovnaSlika?.alt ?? apt.naziv ?? "Apartman"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-foreground/30">
                        bez slike
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-2 p-5">
                    <h2 className="text-lg font-semibold text-brand-dark">
                      {apt.naziv ?? "Apartman"}
                    </h2>
                    {apt.kratkiOpis && (
                      <p className="line-clamp-2 text-sm text-brand">{apt.kratkiOpis}</p>
                    )}
                    <div className="mt-2 flex items-center justify-between">
                      {typeof apt.kapacitet === "number" && (
                        <span className="text-sm text-foreground/60">
                          {apt.kapacitet} osoba
                        </span>
                      )}
                      {typeof apt.cijenaPoNoci === "number" && (
                        <span className="text-sm font-semibold text-brand-dark">
                          od {apt.cijenaPoNoci} € / noć
                        </span>
                      )}
                    </div>
                  </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}
