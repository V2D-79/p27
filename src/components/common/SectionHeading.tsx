import { motion } from "framer-motion";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  icon?: React.ReactNode;
  className?: string;
}

/** Consistent animated section heading used across all pages. */
export function SectionHeading({ eyebrow, title, description, align = "center", icon, className = "" }: SectionHeadingProps) {
  const alignCls = align === "center" ? "sh-center" : "";
  return (
    <div className={`sh ${alignCls} ${className}`}>
      {eyebrow && (
        <motion.span 
          className="eyebrow"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2 
        className="sh-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        {icon}{title}
      </motion.h2>
      {description && (
        <motion.p 
          className="sh-desc"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
