/**
 * Cards for the home page "Our Sponsors" card marquee.
 *
 * To add a picture later, set `src` on an entry. Put the file in the `public/`
 * folder and use its path, e.g. "/sponsors/acme.webp", or use a full https URL.
 * Leave `src` out to show a placeholder card. `title` is the caption shown on
 * the card. Add or remove entries freely: the marquee adapts to the list length.
 */
export interface SponsorCard {
  src?: string;
  title: string;
}

export const SPONSOR_CARDS: SponsorCard[] = [
  { title: "[Sponsor Name]" },
  { title: "[Sponsor Name]" },
  { title: "[Sponsor Name]" },
  { title: "[Sponsor Name]" },
  { title: "[Sponsor Name]" },
  { title: "[Sponsor Name]" },
  { title: "[Sponsor Name]" },
  { title: "[Sponsor Name]" },
  { title: "[Sponsor Name]" },
  { title: "[Sponsor Name]" },
  { title: "[Sponsor Name]" },
  { title: "[Sponsor Name]" },
  { title: "[Sponsor Name]" },
  { title: "[Sponsor Name]" },
  { title: "[Sponsor Name]" },
  { title: "[Sponsor Name]" },
];
