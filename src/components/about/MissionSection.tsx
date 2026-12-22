import { motion } from "framer-motion";
import { Target, Eye, BookOpen, Lightbulb, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

const PANELS = [
  { icon: Target, title: "Mission", text: "[Mission placeholder — what the festival exists to do goes here.]" },
  { icon: Eye, title: "Vision", text: "[Vision placeholder — where the festival is headed goes here.]" },
  { icon: BookOpen, title: "Learning", text: "[Learning placeholder — what participants take away goes here.]" },
  { icon: Lightbulb, title: "Creativity", text: "[Creativity placeholder — how the festival sparks ideas goes here.]" },
  { icon: TrendingUp, title: "Growth", text: "[Growth placeholder — how the festival helps people grow goes here.]" },
];

/** Mission / Vision / Learning / Creativity / Growth panels. */
export function MissionSection() {
  return (
    <div className="about-panels">
      {PANELS.map((p, i) => (
        <motion.article
          key={p.title}
          className="card card-hover about-panel"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="about-panel-icon"><p.icon size={24} strokeWidth={1.7} /></span>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </motion.article>
      ))}
    </div>
  );
}

export { SectionHeading };
