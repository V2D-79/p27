import type { PendulumOptions } from "@/lib/pendulum/engine";
import type { FontKey } from "@/data/fonts";

export type Site = PendulumOptions & {
  title: string;
  description: string;
  brand: string;
  brandSub: string;
  cta: { label: string; href: string };
  tagline: string;
  link: { label: string; href: string };
  font: FontKey;
};

export const SITE: Site = {
  title: "Pioneer 2027 — National Tech Festival",
  description: "The annual national technology festival. Placeholder skeleton website.",

  brand: "pioneer",
  brandSub: "2027",
  cta: { label: "Register Now", href: "/events" },

  questions: [
    { text: "Ready to compete?", link: "/events" },
    { text: "Ready to build?", link: "/events" },
    { text: "Ready to win?", link: "/events" },
    { text: "Ready to explore?", link: "/about" },
    { text: "Ready to meet us?", link: "/contact" },
  ],
  answer: "Pioneer 2027.",
  answerLink: "/about",

  tagline: "Design · Development · Growth",
  link: { label: "pioneer2027.example", href: "#" },

  colors: { bg: "#ff6a2b", ink: "#3a1306", paper: "#fff8f1", tile: "#2a0c03", bg2: "#241008" },
  wipe: false,
  font: "archivo",
  uppercase: true,
  letters: "",
  logo: "",
  speed: 1,
  tileScale: 1,
};
