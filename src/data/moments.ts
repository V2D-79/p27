/**
 * Pictures for the home page "Moments" deck.
 *
 * To add a picture, add one entry to the array. The deck rebuilds itself and
 * every card, old and new, plays the same throw animation.
 *
 *   { src: "/moments/festival-01.jpg", alt: "Students on stage" }
 *
 * - `src`: a path to an image in the `public/` folder (e.g. put the file in
 *   `public/moments/` and use "/moments/your-file.jpg"), or a full https URL.
 *   Leave `src` out to show a placeholder card.
 * - `alt`: a short description of the picture for screen readers.
 */
export interface MomentItem {
  src?: string;
  alt: string;
}

export const MOMENTS: MomentItem[] = [
  { alt: "[Moment 1 — describe the picture]" },
  { alt: "[Moment 2 — describe the picture]" },
  { alt: "[Moment 3 — describe the picture]" },
  { alt: "[Moment 4 — describe the picture]" },
  { alt: "[Moment 5 — describe the picture]" },
];
