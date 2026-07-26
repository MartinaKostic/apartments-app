import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { isSiteKey, SITES, otherSites, siteHref, townOf } from "@/config/sites";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface SiteLayoutProps {
  children: React.ReactNode;
  /** U Next.js 15+ params je Promise pa ga treba await-ati */
  params: Promise<{ site: string }>;
}

/** <title> i opis po brendu — npr. "Cjenik | Apartman Paramarin" */
export async function generateMetadata({
  params,
}: Pick<SiteLayoutProps, "params">): Promise<Metadata> {
  const { site } = await params;
  if (!isSiteKey(site)) return {};

  const config = SITES[site];
  return {
    title: { default: config.name, template: `%s | ${config.name}` },
    description: `${config.tagline} — ${config.location}`,
  };
}

export default async function SiteLayout({
  children,
  params,
}: SiteLayoutProps) {
  const { site } = await params;
  // Ako netko ručno upiše /nepostojeci-site → 404
  if (!isSiteKey(site)) notFound();

  // Adresu drugog sajta računamo ovdje (server ima pristup domeni)
  // pa je proslijedimo Navbaru, koji je klijentska komponenta.
  const host = (await headers()).get("host") ?? "";
  const others = otherSites(site).map((o) => ({
    key: o.key,
    town: townOf(o),
    href: siteHref(o, host),
  }));

  return (
    // data-site aktivira temu tog brenda (vidi globals.css)
    <div data-site={site} className="flex min-h-screen flex-col">
      <Navbar siteName={SITES[site].name} others={others} />
      {children}
      <Footer site={site} />
    </div>
  );
}
