import { HeroSection, InfoCards } from "@/components/home/HeroSection";
import { PrizePoolSection } from "@/components/home/PrizePoolSection";
import { PosterSection } from "@/components/home/PosterSection";
import { SponsorsMarquee } from "@/components/home/SponsorsMarquee";
import { GallerySection } from "@/components/home/GallerySection";

export function Home() {
  return (
    <>
      <HeroSection />
      <InfoCards />
      <PrizePoolSection />
      <PosterSection />
      <SponsorsMarquee />
      <GallerySection />
    </>
  );
}
