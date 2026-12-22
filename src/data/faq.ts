export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = Array.from({ length: 6 }, (_, i) => ({
  id: `faq-${i + 1}`,
  question: "[FAQ Question — placeholder question goes here?]",
  answer:
    "[FAQ Answer — placeholder answer copy explaining the question goes here. Replace with your real answer later.]",
}));
