import type { CollectionConfig } from "payload";

import { NEARBY_CATEGORIES } from "../config/nearby";

/**
 * Preporuke u okolici — plaže, restorani, izleti, znamenitosti...
 * Prikazuju se u sekciji "Okolica" na pripadajućem sajtu.
 * Naziv i opis su lokalizirani (HR/EN/DE) za kasniji višejezični sajt.
 */
export const Recommendations: CollectionConfig = {
  slug: "recommendations",
  labels: {
    singular: "Preporuka",
    plural: "Preporuke (okolica)",
  },
  admin: {
    useAsTitle: "naziv",
    defaultColumns: ["naziv", "kategorija", "site", "objavljeno"],
    group: "Sadržaj",
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "naziv",
      type: "text",
      label: "Naziv",
      localized: true,
      required: true,
    },
    {
      name: "kategorija",
      type: "select",
      label: "Kategorija",
      required: true,
      defaultValue: "plaza",
      options: NEARBY_CATEGORIES.map((c) => ({
        label: `${c.emoji} ${c.label}`,
        value: c.value,
      })),
    },
    {
      name: "opis",
      type: "textarea",
      label: "Kratki opis",
      localized: true,
      admin: { description: "Jedna-dvije rečenice." },
    },
    {
      name: "udaljenost",
      type: "text",
      label: "Udaljenost",
      admin: { description: 'Npr. "200 m" ili "5 km od apartmana".' },
    },
    {
      name: "link",
      type: "text",
      label: "Poveznica (nije obavezno)",
      admin: {
        description: "Npr. Google Maps lokacija ili web stranica.",
      },
    },
    {
      name: "slika",
      type: "upload",
      relationTo: "media",
      label: "Slika (nije obavezno)",
    },
    {
      name: "site",
      type: "select",
      label: "Sajt",
      required: true,
      admin: {
        position: "sidebar",
        description: "Kojem sajtu pripada ova preporuka.",
      },
      options: [
        { label: "Apartman Paramarin (Postira)", value: "postira" },
        { label: "Studio apartmani Baška H2O (Baška Voda)", value: "baska" },
      ],
    },
    {
      name: "redoslijed",
      type: "number",
      label: "Redoslijed",
      defaultValue: 0,
      admin: {
        position: "sidebar",
        description: "Manji broj = prikazuje se prije. Za ručno slaganje.",
      },
    },
    {
      name: "objavljeno",
      type: "checkbox",
      label: "Objavljeno",
      defaultValue: true,
      admin: {
        position: "sidebar",
        description: "Ako je isključeno, ne prikazuje se na stranici.",
      },
    },
  ],
};
