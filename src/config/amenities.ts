/**
 * Zajednički popis sadržaja/opreme apartmana.
 * Koristi ga i admin (opcije u kolekciji) i frontend (prikaz naziva),
 * da se oznake nikad ne raziđu.
 */
export const AMENITIES = [
  { value: "wifi", label: "WiFi" },
  { value: "klima", label: "Klima uređaj" },
  { value: "parking", label: "Parking" },
  { value: "tv", label: "TV" },
  { value: "kuhinja", label: "Kuhinja" },
  { value: "perilica", label: "Perilica rublja" },
  { value: "terasa", label: "Terasa / balkon" },
  { value: "pogled-more", label: "Pogled na more" },
  { value: "rostilj", label: "Roštilj" },
  { value: "ljubimci", label: "Kućni ljubimci dozvoljeni" },
] as const;

export type AmenityValue = (typeof AMENITIES)[number]["value"];

/** Brzo mapiranje value -> label (npr. "pogled-more" -> "Pogled na more"). */
export const AMENITY_LABELS: Record<string, string> = Object.fromEntries(
  AMENITIES.map((a) => [a.value, a.label]),
);
