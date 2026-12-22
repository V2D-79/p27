export const FONTS = {
  archivo: { name: "Archivo Black", css: "var(--font-head)", track: "-0.035em" },
  anton: { name: "Anton", css: "var(--font-anton)", track: "0.01em" },
  bricolage: { name: "Bricolage", css: "var(--font-bricolage)", track: "-0.02em" },
  unbounded: { name: "Unbounded", css: "var(--font-unbounded)", track: "-0.015em" },
  syne: { name: "Syne", css: "var(--font-syne)", track: "-0.01em" },
  serif: { name: "DM Serif", css: "var(--font-serif)", track: "0em" },
} as const;

export type FontKey = keyof typeof FONTS;
