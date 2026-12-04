export interface Promo {
  compareAtUsd: number;
  label: string;
  /** Optional extra perk shown as a banner on the PDP (e.g. a golden ticket). */
  perk?: { title: string; text: string };
}

// Add entries as
//   "<product uuid>": { compareAtUsd: <number>, label: "Special Promotion" }
// The uuid MUST exist in `products`. The compare-at price + label render
// as a strikethrough and badge on both the product card and the PDP.
const PROMOS: Record<string, Promo> = {
  // (Kiehl's Best Sellers Hydrate & Help Protect set $80 offer ended 2026-12-04 — back to $140.)
};

export function getPromo(id: string | undefined): Promo | null {
  return (id && PROMOS[id]) || null;
}
