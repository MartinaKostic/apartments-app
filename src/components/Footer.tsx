import { headers } from "next/headers";

import {
  SITES,
  otherSites,
  siteHref,
  townOf,
  type SiteKey,
} from "@/config/sites";

/**
 * Podnožje sajta — vidljivo na dnu svake stranice.
 * Ima id="kontakt" pa meni "Kontakt" zasad skrola ovdje;
 * u koraku 4 iznad njega dolazi prava kontakt forma.
 *
 * Kontakt podatke (telefon/mail) lako promijenimo — samo mi javi prave.
 */
export default async function Footer({ site }: { site: SiteKey }) {
  const config = SITES[site];
  const host = (await headers()).get("host") ?? "";
  const others = otherSites(site);
  const year = new Date().getFullYear();

  return (
    <footer id="kontakt" className="mt-auto bg-brand-dark text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-14 sm:grid-cols-3">
        {/* Objekt */}
        <div>
          <h3 className="text-lg font-bold">{config.name}</h3>
          <p className="mt-2 text-sm text-white/70">{config.tagline}</p>
          <p className="mt-1 text-sm text-white/70">{config.location}</p>
        </div>

        {/* Kontakt (zasad placeholder — zamijenimo pravim podacima) */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-white/60">
            Kontakt
          </h4>
          <ul className="mt-3 space-y-1 text-sm text-white/85">
            <li>Telefon: +385 —</li>
            <li>Email: —</li>
          </ul>
        </div>

        {/* Drugi objekt */}
        {others.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white/60">
              Naši ostali apartmani
            </h4>
            <ul className="mt-3 space-y-1 text-sm">
              {others.map((other) => (
                <li key={other.key}>
                  <a
                    href={siteHref(other, host)}
                    className="text-accent transition hover:opacity-90"
                  >
                    {other.name} — {townOf(other)} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="border-t border-white/10 px-6 py-5 text-center text-xs text-white/50">
        © {year} {config.name}
      </div>
    </footer>
  );
}
