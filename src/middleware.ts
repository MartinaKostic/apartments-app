import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_SITE, siteFromHost } from "@/config/sites";

/**
 * Pokreće se prije svakog zahtjeva: pogleda domenu (Host header)
 * i interno preusmjeri na rutu pripadajuće stranice.
 *
 * Primjer: baska-h2o.hr/cjenik  →  interno /baska/cjenik
 * Posjetitelj u pregledniku i dalje vidi svoju domenu (rewrite, ne redirect).
 */
export function middleware(request: NextRequest) {
  // host može sadržavati port (localhost:3000) — port odbacujemo
  const host = request.headers.get("host")?.split(":")[0] ?? "";
  const site = siteFromHost(host)?.key ?? DEFAULT_SITE;

  const url = request.nextUrl.clone();
  url.pathname = `/${site}${url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Preskačemo: interne Next.js rute (_next), Payload admin (admin),
  // API rute (api) i datoteke s ekstenzijom (slike, fontovi...).
  // Te rute NE preusmjeravamo po domeni — Payload ih servira izravno.
  matcher: ["/((?!_next|admin|api|.*\\..*).*)"],
};
