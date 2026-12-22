export interface Sponsor {
  id: string;
  name: string;
  tier: "featured" | "partner";
  category: string;
}

export const SPONSORS: Sponsor[] = [
  ...Array.from({ length: 3 }, (_, i) => ({
    id: `featured-${i + 1}`,
    name: "[Sponsor Name]",
    tier: "featured" as const,
    category: "[Sponsor Category]",
  })),
  ...Array.from({ length: 9 }, (_, i) => ({
    id: `partner-${i + 1}`,
    name: "[Sponsor Name]",
    tier: "partner" as const,
    category: "[Sponsor Category]",
  })),
];

export const MARQUEE_SPONSORS = Array.from({ length: 12 }, (_, i) => `#${i + 1}`);
