import type { CollectionConfig } from "payload";

import { AMENITIES } from "../config/amenities";

/**
 * Pretvara bilo kakav tekst u ispravan slug za web adresu:
 * mala slova, bez dijakritike (č→c), a sve ostalo (razmaci, točke...)
 * postaje crtica. Npr. "Studio Pogled #1" -> "studio-pogled-1".
 * Bitno: uklanja točke jer bi inače lomile usmjeravanje po domeni.
 */
function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Apartmani — srce sajta. Svaki unos je JEDAN apartman (smještajna jedinica).
 * Polje "Sajt" određuje kojoj stranici pripada (Postira ili Baška Voda),
 * pa tako Baška može imati više studio jedinica, a Postira jednu.
 *
 * Tekstualna polja označena `localized: true` mogu imati HR/EN/DE verziju
 * (jezik se bira gore desno u admin panelu).
 */
export const Apartments: CollectionConfig = {
  slug: "apartments",
  labels: {
    singular: "Apartman",
    plural: "Apartmani",
  },
  admin: {
    useAsTitle: "naziv",
    defaultColumns: ["naziv", "site", "cijenaPoNoci", "objavljeno"],
    // Grupiranje u lijevom izborniku admina
    group: "Sadržaj",
  },
  access: {
    read: () => true, // apartmani su javno vidljivi na stranici
  },
  fields: [
    {
      name: "naziv",
      type: "text",
      label: "Naziv apartmana",
      localized: true,
      required: true,
    },
    {
      name: "site",
      type: "select",
      label: "Sajt",
      required: true,
      admin: {
        position: "sidebar",
        description: "Kojoj stranici pripada ovaj apartman.",
      },
      options: [
        { label: "Apartman Paramarin (Postira)", value: "postira" },
        { label: "Studio apartmani Baška H2O (Baška Voda)", value: "baska" },
      ],
    },
    {
      name: "slug",
      type: "text",
      label: "Web adresa (slug)",
      required: true,
      unique: true,
      admin: {
        position: "sidebar",
        description:
          "Dio web adrese (npr. studio-pogled-more). Automatski se čisti u ispravan oblik pri spremanju.",
      },
      hooks: {
        // Očisti u ispravan slug pri svakom spremanju (bez točaka/razmaka/velikih slova)
        beforeValidate: [
          ({ value }) => (typeof value === "string" ? slugify(value) : value),
        ],
      },
    },
    {
      name: "objavljeno",
      type: "checkbox",
      label: "Objavljeno",
      defaultValue: true,
      admin: {
        position: "sidebar",
        description: "Ako je isključeno, apartman se ne prikazuje na stranici.",
      },
    },
    {
      name: "kratkiOpis",
      type: "textarea",
      label: "Kratki opis",
      localized: true,
      admin: {
        description: "Jedna-dvije rečenice, prikazuje se na kartici i u pregledu.",
      },
    },
    {
      name: "opis",
      type: "textarea",
      label: "Detaljan opis",
      localized: true,
      admin: {
        description: "Duži opis apartmana. (Napredno formatiranje dodajemo kasnije.)",
      },
    },
    {
      name: "naslovnaSlika",
      type: "upload",
      relationTo: "media",
      label: "Naslovna slika",
      required: true,
      admin: {
        description: "Glavna fotografija apartmana (prikazuje se prva).",
      },
    },
    {
      name: "galerija",
      type: "upload",
      relationTo: "media",
      hasMany: true,
      label: "Galerija fotografija",
    },
    {
      // Detalji u jednom redu radi preglednijeg unosa
      type: "row",
      fields: [
        {
          name: "kapacitet",
          type: "number",
          label: "Broj osoba",
          required: true,
          min: 1,
          admin: { width: "25%" },
        },
        {
          name: "spavaceSobe",
          type: "number",
          label: "Spavaće sobe",
          min: 0,
          admin: { width: "25%" },
        },
        {
          name: "kupaonice",
          type: "number",
          label: "Kupaonice",
          min: 0,
          admin: { width: "25%" },
        },
        {
          name: "povrsina",
          type: "number",
          label: "Površina (m²)",
          min: 0,
          admin: { width: "25%" },
        },
      ],
    },
    {
      name: "cijenaPoNoci",
      type: "number",
      label: "Cijena po noći (EUR)",
      min: 0,
      admin: {
        description: "Osnovna cijena po noćenju u eurima.",
      },
    },
    {
      name: "sadrzaji",
      type: "select",
      hasMany: true,
      label: "Sadržaji i oprema",
      admin: {
        description: "Odaberi sve što apartman nudi.",
      },
      // Opcije dolaze iz zajedničkog popisa (src/config/amenities.ts)
      options: AMENITIES.map((a) => ({ label: a.label, value: a.value })),
    },
  ],
};
