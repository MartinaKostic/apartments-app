import Link from "next/link";

/** Drugi sajt (Postira↔Baška), već izračunata adresa dolazi iz layouta. */
export interface OtherSiteLink {
  key: string;
  town: string;
  href: string;
}

/**
 * Stavke gornjeg menija. Vode na sekcije početne stranice (# = usidreno mjesto).
 * Recenzije i Okolica dodajemo u sljedećim koracima.
 */
const NAV_ITEMS = [
  { label: "Apartmani", href: "/#apartmani" },
  { label: "Recenzije", href: "/#recenzije" },
  { label: "Okolica", href: "/#okolica" },
  { label: "Kontakt", href: "/#kontakt" },
];

/**
 * Gornja traka — UVIJEK isti izgled: prozirno-zamućena bijela podloga koja
 * pluta (fixed) preko sadržaja. Zato se na vrhu hero vidi kroz nju
 * (nema bijelog bloka), a na svijetlim stranicama tamni tekst ostaje čitljiv.
 */
export default function Navbar({
  siteName,
  others,
}: {
  siteName: string;
  others: OtherSiteLink[];
}) {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-black/5 bg-white/75 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4">
        {/* Naziv objekta — klik vodi na početnu */}
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-brand-dark"
        >
          {siteName}
        </Link>

        <div className="flex items-center gap-6">
          {/* Glavni meni (sakriven na malim ekranima da ne bude natrpano) */}
          <ul className="hidden items-center gap-6 sm:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-brand transition-colors hover:text-brand-dark"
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
              href={other.href}
              className="rounded-[var(--radius-btn)] bg-accent px-4 py-1.5 text-sm font-semibold text-brand-dark transition hover:opacity-90"
            >
              {other.town} ↗
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
