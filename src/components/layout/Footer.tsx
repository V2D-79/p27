import { CalendarDays, MapPin, Clock3, Instagram, Linkedin, Twitter, Youtube, Mail } from "lucide-react";
import { LogoPlaceholder } from "@/components/common/LogoPlaceholder";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";

const COLS = [
  {
    title: "Explore",
    links: [
      { label: "Home", to: "/" },
      { label: "Events", to: "/events" },
      { label: "Sponsors", to: "/sponsors" },
      { label: "Team", to: "/team" },
    ],
  },
  {
    title: "About Us",
    links: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "Register", to: "/events" },
    ],
  },
];

const SOCIALS = [Instagram, Linkedin, Twitter, Youtube, Mail];

export function Footer() {
  return (
    <footer className="footer">
      <div className="bg-texture" aria-hidden />
      <div className="container footer-inner">
        <div className="footer-brand">
          <LogoPlaceholder light />
          <p className="footer-desc">
            [Footer Description — a couple of placeholder sentences about the festival, its mission and its
            organising body go here.]
          </p>
          <div className="footer-socials" aria-label="Social media placeholder links">
            {SOCIALS.map((Icon, i) => (
              <a key={i} href="#" className="footer-social" title="Social media placeholder link" aria-label="Social media placeholder">
                <Icon size={17} strokeWidth={1.8} />
              </a>
            ))}
          </div>
        </div>

        {COLS.map((col) => (
          <nav key={col.title} className="footer-col" aria-label={col.title}>
            <h4>{col.title}</h4>
            {col.links.map((l) => (
              <a key={l.label} href={l.to} className="footer-link">
                {l.label}
              </a>
            ))}
          </nav>
        ))}

        <div className="footer-info">
          <h4>Get in Touch</h4>
          <p className="footer-meta"><CalendarDays size={15} /> [Event Date]</p>
          <p className="footer-meta"><MapPin size={15} /> [Location]</p>
          <p className="footer-meta"><Mail size={15} /> [Contact Email]</p>
          <ImagePlaceholder ratio="3/1" label="College Logo Placeholder" icon={20} />
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© [Year] [Festival Name]. All rights reserved.</span>
        <span className="footer-made">Crafted with care · [Made by Team Name]</span>
      </div>
    </footer>
  );
}
