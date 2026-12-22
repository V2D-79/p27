import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { cn } from "@/lib/utils";

const SLIDES = [
  { ratio: "16/10", label: "Gallery Image" },
  { ratio: "16/10", label: "Gallery Image" },
  { ratio: "16/10", label: "Gallery Image" },
  { ratio: "16/10", label: "Gallery Image" },
];

/** Automatic gallery carousel with prev/next controls and pagination dots. */
export function GallerySection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | null>(null);

  const next = useCallback(() => setIndex((i) => (i + 1) % SLIDES.length), []);
  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    if (paused) return;
    timer.current = window.setInterval(next, 3800);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [paused, next]);

  return (
    <section className="section gallery-section" aria-label="Gallery">
      <div className="container">
        <SectionHeading
          eyebrow="Gallery"
          title="Moments"
          description="[Gallery Section Description — placeholder copy about festival moments goes here.]"
        />
        <div
          className="gallery"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="gallery-stage">
            {SLIDES.map((s, i) => (
              <div
                key={i}
                className={cn("gallery-slide", i === index && "gallery-slide-active")}
                aria-hidden={i !== index}
              >
                <ImagePlaceholder ratio={s.ratio} label={s.label} icon={44} radius="var(--r-xl)" />
              </div>
            ))}
          </div>
          <div className="gallery-controls">
            <button className="gallery-arrow" onClick={prev} aria-label="Previous image">
              <ChevronLeft size={22} />
            </button>
            <div className="gallery-dots" role="tablist" aria-label="Pagination indicators">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Go to image ${i + 1}`}
                  className={cn("gallery-dot", i === index && "gallery-dot-active")}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <button className="gallery-arrow" onClick={next} aria-label="Next image">
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
