import type { CollectionConfig } from "payload";

/**
 * Recenzije gostiju. Upisuješ PRAVE recenzije s Airbnb / Google / Booking
 * (ili direktne), a polje "Izvor" prikazuje badge odakle je — transparentno
 * i vjerodostojno. Polje "Sajt" određuje na kojoj se stranici prikazuje.
 */
export const Reviews: CollectionConfig = {
  slug: "reviews",
  labels: {
    singular: "Recenzija",
    plural: "Recenzije",
  },
  admin: {
    useAsTitle: "imeGosta",
    defaultColumns: ["imeGosta", "site", "ocjena", "izvor", "objavljeno"],
    group: "Sadržaj",
  },
  access: {
    read: () => true, // recenzije su javno vidljive na stranici
  },
  fields: [
    {
      name: "imeGosta",
      type: "text",
      label: "Ime gosta",
      required: true,
      admin: { description: 'Npr. "Marija" ili "Ana iz Zagreba".' },
    },
    {
      name: "tekst",
      type: "textarea",
      label: "Tekst recenzije",
      required: true,
    },
    {
      name: "ocjena",
      type: "number",
      label: "Ocjena (1–5)",
      required: true,
      min: 1,
      max: 5,
      defaultValue: 5,
      admin: { description: "Broj zvjezdica, od 1 do 5." },
    },
    {
      name: "izvor",
      type: "select",
      label: "Izvor",
      required: true,
      defaultValue: "google",
      admin: { description: "Odakle je recenzija (prikazuje se kao oznaka)." },
      options: [
        { label: "Google Maps", value: "google" },
        { label: "Airbnb", value: "airbnb" },
        { label: "Booking.com", value: "booking" },
        { label: "Direktno (gost)", value: "direktno" },
      ],
    },
    {
      name: "site",
      type: "select",
      label: "Sajt",
      required: true,
      admin: {
        position: "sidebar",
        description: "Kojem sajtu pripada ova recenzija.",
      },
      options: [
        { label: "Apartman Paramarin (Postira)", value: "postira" },
        { label: "Studio apartmani Baška H2O (Baška Voda)", value: "baska" },
      ],
    },
    {
      name: "datum",
      type: "date",
      label: "Datum (nije obavezno)",
      admin: {
        position: "sidebar",
        description: "Kad je recenzija napisana.",
      },
    },
    {
      name: "objavljeno",
      type: "checkbox",
      label: "Objavljeno",
      defaultValue: true,
      admin: {
        position: "sidebar",
        description: "Ako je isključeno, recenzija se ne prikazuje na stranici.",
      },
    },
  ],
};
