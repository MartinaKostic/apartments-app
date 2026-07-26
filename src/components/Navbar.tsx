import Link from "next/link";
import { headers } from "next/headers";

import {
  SITES,
  otherSites,
  siteHref,
  townOf,
  type SiteKey,
} from "@/config/sites";

/**
 * Stavke gornjeg menija. Vode na sekcije početne stranice (# = usidreno mjesto),
 * pa klik "Kontakt" skrola stranicu dolje do te sekcije.
 * Recenzije i Okolica dodajemo u sljedećim koracima kad te sekcije naprave.
 */
const NAV_ITEMS = [
  { label: "Apartmani", href: "/#apartmani" },
  { label: "Kontakt", href: "/#kontakt" },
];

/**
 * Gornja traka (navbar) — vidljiva na svakoj stranici sajta.
 * Lijevo naziv objekta (vodi na početnu), desno meni + link na drugi sajt.
 * Async je jer čita domenu (host) da bi link na drugi sajt vodio na pravu adresu.
 */
export default async function Navbar({ site }: { site: SiteKey }) {
  const config = SITES[site];
  const host = (await headers()).get("host") ?? "";
  const others = otherSites(site);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
        {/* Naziv objekta — klik vodi na početnu stranicu */}
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-brand-dark"
        >
          {config.name}
        </Link>

        <div className="flex items-center gap-6">
          {/* Glavni meni (sakriven na malim ekranima da ne bude natrpano) */}
          <ul className="hidden items-center gap-6 sm:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-brand transition hover:text-brand-dark"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Link na drugi sajt (npr. Baška → Postira) */}
          {others.map((other) => (
            <a
              key={other.key}
              href={siteHref(other, host)}
              className="rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-brand-dark transition hover:opacity-90"
            >
              {townOf(other)} ↗
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
