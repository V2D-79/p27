import { Download } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { PrimaryButton } from "@/components/common/PrimaryButton";

/** Festival introduction with a large poster placeholder and download button. */
export function PosterSection() {
  return (
    <section className="section poster-section" aria-label="About the festival">
      <div className="container poster-grid">
        <motion.div
          className="poster-copy"
          initial={{ opacity: 0, x: -34 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            eyebrow="Introduction"
            title="The Festival"
            align="left"
            description="[Festival Introduction — a paragraph of placeholder copy introducing the festival, its scale and its spirit goes here. Replace with your real introduction later.]"
          />
          <p className="poster-desc">
            [Second paragraph — additional placeholder copy about what visitors can expect, the kind of events
            and the community goes here.]
          </p>
          <div className="poster-actions">
            <PrimaryButton href="#" icon={<Download size={16} />}>
              Download Poster
            </PrimaryButton>
            <PrimaryButton href="/about" variant="ghost">
              Learn More
            </PrimaryButton>
          </div>
        </motion.div>
        <motion.div
          className="poster-visual"
          initial={{ opacity: 0, x: 34, rotate: 1.5 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <ImagePlaceholder ratio="3/4" label="Poster Placeholder" icon={40} radius="var(--r-xl)" />
        </motion.div>
      </div>
    </section>
  );
}
