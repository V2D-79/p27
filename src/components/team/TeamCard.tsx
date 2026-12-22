import { Linkedin, Link2 } from "lucide-react";
import { motion } from "framer-motion";
import type { TeamMember } from "@/data/team";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";

export function TeamCard({ member, index = 0 }: { member: TeamMember; index?: number }) {
  return (
    <motion.div
      className="card card-hover team-card"
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.6, delay: (index % 8) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -10, scale: 1.02, rotate: -0.5 }}
    >
      <ImagePlaceholder ratio="3/4" label="Portrait Placeholder" radius="0" />
      <div className="team-card-body">
        <strong>{member.name}</strong>
        <span className="team-card-role">{member.designation}</span>
        <span className="team-card-dept">{member.department}</span>
        <div className="team-card-socials" aria-label="Social link placeholders">
          <a href="#" title="LinkedIn placeholder" aria-label="LinkedIn placeholder">
            <Linkedin size={16} />
          </a>
          <a href="#" title="Social link placeholder" aria-label="Social link placeholder">
            <Link2 size={16} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
