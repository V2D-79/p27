import { motion } from "framer-motion";
import type { Sponsor } from "@/data/sponsors";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";

/** Large featured sponsor cards. */
export function FeaturedSponsors({ sponsors }: { sponsors: Sponsor[] }) {
  return (
    <div className="grid-cards grid-featured">
      {sponsors.map((s, i) => (
        <motion.div
          key={s.id}
          className="card card-hover sponsor-featured"
          initial={{ opacity: 0, y: 35, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -8, scale: 1.02 }}
        >
          <ImagePlaceholder ratio="4/3" label="Sponsor Logo Placeholder" icon={36} />
          <div className="sponsor-featured-body">
            <span className="chip">{s.category}</span>
            <h3>{s.name}</h3>
            <p>[Sponsor Description — placeholder copy about this sponsor goes here.]</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/** Responsive grid of smaller partner sponsor cards. */
export function SponsorGrid({ sponsors }: { sponsors: Sponsor[] }) {
  return (
    <div className="grid-cards grid-partners">
      {sponsors.map((s, i) => (
        <motion.div
          key={s.id}
          className="card card-hover sponsor-partner"
          initial={{ opacity: 0, y: 28, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.5, delay: (i % 8) * 0.08, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -8, scale: 1.03 }}
        >
          <ImagePlaceholder ratio="16/10" label="Sponsor Logo Placeholder" icon={30} />
          <div className="sponsor-partner-body">
            <strong>{s.name}</strong>
            <span className="chip chip-teal">{s.category}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
