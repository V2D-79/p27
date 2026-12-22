import { Info } from "lucide-react";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading, MissionSection } from "@/components/about/MissionSection";
import { StatisticsSection } from "@/components/about/StatisticsSection";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { Instagram, Linkedin, Twitter, Youtube } from "lucide-react";

export function About() {
  return (
    <>
      <PageHeader
        icon={Info}
        eyebrow="Our Story"
        title="About"
        description="[About Page Description — placeholder copy introducing the festival goes here.]"
      />
      <section className="section">
        <div className="container poster-grid">
          <motion.div
            className="poster-copy"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionHeading
              eyebrow="Introduction"
              title="The Festival"
              align="left"
              description="[Festival Introduction — placeholder copy about the festival's history, scale and community goes here.]"
            />
            <p className="poster-desc">
              [Second paragraph — more placeholder copy about the festival's journey goes here.]
            </p>
            <div className="about-socials" aria-label="Social media placeholder links">
              {[Instagram, Linkedin, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="footer-social" aria-label="Social media placeholder"><Icon size={17} /></a>
              ))}
            </div>
          </motion.div>
          <motion.div
            className="poster-visual"
            initial={{ opacity: 0, x: 30, rotate: -1.5 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <ImagePlaceholder ratio="4/3" label="Main Visual Placeholder" icon={42} radius="var(--r-xl)" />
          </motion.div>
        </div>

        <div className="container">
          <MissionSection />
        </div>
      </section>
      <StatisticsSection />
    </>
  );
}
