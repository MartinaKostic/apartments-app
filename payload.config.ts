import path from "path";
import { fileURLToPath } from "url";

import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";

// Jezici admin sučelja (tata bira HR ili EN u svom profilu)
import { en } from "@payloadcms/translations/languages/en";
import { hr } from "@payloadcms/translations/languages/hr";
import { de } from "@payloadcms/translations/languages/de";

import { Users } from "./src/collections/Users";
import { Media } from "./src/collections/Media";
import { Apartments } from "./src/collections/Apartments";
import { Reviews } from "./src/collections/Reviews";
import { Recommendations } from "./src/collections/Recommendations";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  // Koja kolekcija predstavlja korisnike admina
  admin: {
    user: Users.slug,
  },

  // Sve naše tablice — korisnici, slike, apartmani, recenzije, preporuke
  collections: [Users, Media, Apartments, Reviews, Recommendations],

  // Rich-text editor za duže opise (sadržaj apartmana, lokacija...)
  editor: lexicalEditor(),

  // Tajni ključ za potpisivanje sesija/tokena (iz .env, nikad u kodu)
  secret: process.env.PAYLOAD_SECRET || "",

  // Baza: Supabase Postgres (connection string iz .env)
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || "",
    },
  }),

  sharp, // obrada slika (smanjivanje pri uploadu)

  // Jezik admin SUČELJA
  i18n: {
    supportedLanguages: { hr, en, de },
  },

  // Jezici SADRŽAJA — svako tekstualno polje može imati HR/EN/DE verziju
  localization: {
    locales: [
      { label: "Hrvatski", code: "hr" },
      { label: "English", code: "en" },
      { label: "Deutsch", code: "de" },
    ],
    defaultLocale: "hr",
  },

  // Auto-generirani TypeScript tipovi naših kolekcija (zgodno za frontend)
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
});
