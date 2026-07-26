import type { CollectionConfig } from "payload";

/**
 * Korisnici admin panela (ti i tata).
 * `auth: true` automatski dodaje email + lozinku, login, reset lozinke itd.
 */
export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "name",
  },
  fields: [
    {
      name: "name",
      type: "text",
      label: "Ime",
      required: true,
    },
    {
      name: "role",
      type: "select",
      label: "Uloga",
      defaultValue: "editor",
      options: [
        { label: "Administrator", value: "admin" },
        { label: "Urednik", value: "editor" },
      ],
      required: true,
    },
    // email i lozinku dodaje `auth: true` automatski
  ],
};
