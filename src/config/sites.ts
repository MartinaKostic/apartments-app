/**
 * Središnja konfiguracija svih stranica (siteova).
 * Jedna Next.js aplikacija servira više zasebnih stranica —
 * koja se prikazuje odlučuje domena s koje posjetitelj dolazi (vidi src/proxy.ts).
 */

export type SiteKey = "postira" | "baska";

export interface SiteConfig {
  key: SiteKey;
  /** Ime objekta — prikazuje se u headeru, <title>, itd. */
  name: string;
  tagline: string;
  location: string;
  /**
   * Domene (hostnames) koje serviraju ovu stranicu.
   * `*.localhost` domene služe za lokalni razvoj — preglednici ih
   * automatski usmjeravaju na vlastito računalo, bez ikakve postavke.
   */
  domains: string[];
}

export const SITES: Record<SiteKey, SiteConfig> = {
  postira: {
    key: "postira",
    name: "Apartman Paramarin",
    tagline: "Vaš dom na otoku Braču",
    location: "Postira, otok Brač",
    // TODO: zamijeniti pravom domenom kad bude kupljena
    domains: ["postira.localhost", "apartman-paramarin.hr", "www.apartman-paramarin.hr"],
  },
  baska: {
    key: "baska",
    name: "Studio apartmani Baška H2O",
    tagline: "200 metara od plaže na Makarskoj rivijeri",
    location: "Baška Voda",
    // TODO: zamijeniti pravom domenom kad bude kupljena
    domains: ["baska.localhost", "baska-h2o.hr", "www.baska-h2o.hr"],
  },
};

/** Stranica koja se prikazuje kad domenu ne prepoznamo (npr. običan localhost). */
export const DEFAULT_SITE: SiteKey = "postira";

export function siteFromHost(host: string): SiteConfig | undefined {
  return Object.values(SITES).find((site) => site.domains.includes(host));
}

export function isSiteKey(value: string): value is SiteKey {
  return value in SITES;
}
