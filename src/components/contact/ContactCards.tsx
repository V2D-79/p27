import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { motion } from "framer-motion";

const CARDS = [
  { icon: Mail, title: "Email", value: "[Contact Email]" },
  { icon: Phone, title: "Phone", value: "[Contact Number]" },
  { icon: MapPin, title: "Location", value: "[Location Address]" },
];

const SOCIALS = [Instagram, Linkedin, Twitter, Youtube];

export function ContactCards() {
  return (
    <>
      <div className="contact-grid">
        {CARDS.map((c, i) => (
          <motion.a
            key={c.title}
            href="#"
            className="card card-hover contact-card"
            title="Placeholder contact link"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="contact-icon"><c.icon size={22} strokeWidth={1.7} /></span>
            <span className="contact-label">{c.title}</span>
            <strong className="contact-value">{c.value}</strong>
          </motion.a>
        ))}
      </div>
      <div className="contact-socials" aria-label="Social media placeholder links">
        {SOCIALS.map((Icon, i) => (
          <a key={i} href="#" className="footer-social" aria-label="Social media placeholder"><Icon size={18} /></a>
        ))}
      </div>
    </>
  );
}
