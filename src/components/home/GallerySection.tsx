import { SectionHeading } from "@/components/common/SectionHeading";
import NoirDeck from "@/components/home/NoirDeck";
import { MOMENTS } from "@/data/moments";

/** "Moments": a scroll-thrown deck of pictures, built from src/data/moments.ts. */
export function GallerySection() {
  return (
    <section className="section gallery-section noir-section" aria-label="Gallery">
      <div className="container">
        <SectionHeading
          eyebrow="Gallery"
          title="Moments"
          description="[Gallery Section Description — placeholder copy about festival moments goes here.]"
        />
      </div>
      <NoirDeck items={MOMENTS} />
    </section>
  );
}
