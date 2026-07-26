import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";

import { isSiteKey } from "@/config/sites";
import { AMENITY_LABELS } from "@/config/amenities";

interface PageProps {
  params: Promise<{ site: string; slug: string }>;
}

interface MediaLike {
  url?: string | null;
  alt?: string | null;
  sizes?: Record<string, { url?: string | null } | undefined>;
}
interface Apartment {
  id: string | number;
  naziv?: string | null;
  kratkiOpis?: string | null;
  opis?: string | null;
  cijenaPoNoci?: number | null;
  kapacitet?: number | null;
  spavaceSobe?: number | null;
  kupaonice?: number | null;
  povrsina?: number | null;
  sadrzaji?: string[] | null;
  naslovnaSlika?: MediaLike | null;
  galerija?: MediaLike[] | null;
}

/** Dohvati jedan objavljeni apartman po sajtu + slugu. */
async function fetchApartment(site: string, slug: string): Promise<Apartment | null> {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: "apartments",
    where: {
      site: { equals: site },
      slug: { equals: slug },
      objavljeno: { equals: true },
    },
    locale: "hr",
    depth: 1,
    limit: 1,
  });
  return (result.docs[0] as unknown as Apartment) ?? null;
}

function pickSize(media: MediaLike | null | undefined, size: string): string | null {
  if (!media) return null;
  return media.sizes?.[size]?.url ?? media.url ?? null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { site, slug } = await params;
  if (!isSiteKey(site)) return {};
  const apt = await fetchApartment(site, slug);
  if (!apt) return {};
  return {
    title: apt.naziv ?? "Apartman",
    description: apt.kratkiOpis ?? undefined,
  };
}

export default async function ApartmentPage({ params }: PageProps) {
  const { site, slug } = await params;
  if (!isSiteKey(site)) notFound();

  const apt = await fetchApartment(site, slug);
  if (!apt) notFound();

  // Sve slike: naslovna prva, pa galerija.
  const images: MediaLike[] = [
    ...(apt.naslovnaSlika ? [apt.naslovnaSlika] : []),
    ...(apt.galerija ?? []),
  ];
  const mainImage = pickSize(images[0], "hero");

  const details: { label: string; value: number | null | undefined }[] = [
    { label: "Osoba", value: apt.kapacitet },
    { label: "Spavaće sobe", value: apt.spavaceSobe },
    { label: "Kupaonice", value: apt.kupaonice },
    { label: "m²", value: apt.povrsina },
  ].filter((d) => typeof d.value === "number");

  return (
    <main className="flex flex-1 flex-col bg-brand-soft">
      <div className="mx-auto w-full max-w-5xl px-6 pb-10 pt-28">
        <Link href="/" className="text-sm text-brand hover:text-brand-dark">
          ← Svi apartmani
        </Link>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
          {apt.naziv ?? "Apartman"}
        </h1>
        {apt.kratkiOpis && <p className="mt-2 text-lg text-brand">{apt.kratkiOpis}</p>}

        {/* Glavna slika */}
        <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-card)] bg-white ring-1 ring-black/5">
          {mainImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={mainImage}
              alt={images[0]?.alt ?? apt.naziv ?? "Apartman"}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-foreground/30">
              Fotografije uskoro
            </div>
          )}
        </div>

        {/* Ostale slike (galerija) */}
        {images.length > 1 && (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {images.slice(1).map((img, i) => {
              const url = pickSize(img, "card");
              if (!url) return null;
              return (
                <div
                  key={i}
                  className="aspect-square overflow-hidden rounded-[var(--radius-card)] bg-white ring-1 ring-black/5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt={img.alt ?? `${apt.naziv ?? "Apartman"} — fotografija ${i + 2}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              );
            })}
          </div>
        )}

        {/* Detalji + cijena */}
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-black/5 py-5">
          {details.map((d) => (
            <div key={d.label} className="flex items-baseline gap-1.5">
              <span className="text-xl font-semibold text-brand-dark">{d.value}</span>
              <span className="text-sm text-foreground/60">{d.label}</span>
            </div>
          ))}
          {typeof apt.cijenaPoNoci === "number" && (
            <div className="ml-auto text-lg font-semibold text-brand-dark">
              od {apt.cijenaPoNoci} € / noć
            </div>
          )}
        </div>

        {/* Detaljan opis */}
        {apt.opis && (
          <section className="mt-8">
            <h2 className="text-xl font-semibold text-brand-dark">Opis</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-brand">{apt.opis}</p>
          </section>
        )}

        {/* Sadržaji */}
        {apt.sadrzaji && apt.sadrzaji.length > 0 && (
          <section className="mt-8">
            <h2 className="text-xl font-semibold text-brand-dark">Sadržaji</h2>
            <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {apt.sadrzaji.map((s) => (
                <li key={s} className="flex items-center gap-2 text-brand">
                  <span className="text-accent">✓</span>
                  {AMENITY_LABELS[s] ?? s}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
