/**
 * Kategorije preporuka u okolici (plaže, restorani, izleti...).
 * Koristi ih i admin (opcije u kolekciji) i frontend (oznaka + emoji),
 * da se nikad ne raziđu.
 */
export const NEARBY_CATEGORIES = [
  { value: "plaza", label: "Plaža", emoji: "🏖️" },
  { value: "restoran", label: "Restoran / kafić", emoji: "🍽️" },
  { value: "izlet", label: "Izlet / aktivnost", emoji: "⛰️" },
  { value: "znamenitost", label: "Znamenitost", emoji: "📸" },
  { value: "trgovina", label: "Trgovina / usluge", emoji: "🛒" },
  { value: "ostalo", label: "Ostalo", emoji: "📍" },
] as const;

export type NearbyCategory = (typeof NEARBY_CATEGORIES)[number]["value"];

/** Brzo mapiranje value -> { label, emoji }. */
export const NEARBY_LABELS: Record<string, { label: string; emoji: string }> =
  Object.fromEntries(
    NEARBY_CATEGORIES.map((c) => [c.value, { label: c.label, emoji: c.emoji }]),
  );
