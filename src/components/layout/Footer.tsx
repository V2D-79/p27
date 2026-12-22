import { Link } from "react-router-dom";
import { ArrowRight, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { EVENTS } from "@/data/events";

/*
 * Site footer, "Footer 3" from the design: a dark panel with a headline and
 * actions, three link columns, a bottom bar and a large wordmark.
 * Colours and type come from the site theme (see index.css and components.css).
 */

const COLUMNS = [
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
    title: "Festival",
    links: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "Register", to: "/events" },
    ],
  },
];

const EVENT_LINKS = EVENTS.filter((e) => !e.title.startsWith("[")).map((e) => ({
  label: e.title,
  to: `/events/${e.id}`,
}));

/** Social profiles. No URLs have been supplied yet, so these are placeholders. */
const SOCIALS = [
  { label: "Instagram", Icon: Instagram },
  { label: "LinkedIn", Icon: Linkedin },
  { label: "X (Twitter)", Icon: Twitter },
  { label: "YouTube", Icon: Youtube },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="ft">
      <div className="ft-inner container">
        <div className="ft-top">
          <div className="ft-lead">
            <h2 className="ft-headline">Pioneer 2K27.</h2>
            <p className="ft-desc">
              The National Tech Festival · 7 March 2027 · KIT CoEK, Kolhapur
            </p>
            <div className="ft-actions">
              <Link to="/events" className="ft-btn ft-btn-primary">
                Register <ArrowRight size={16} aria-hidden />
              </Link>
              <Link to="/contact" className="ft-btn ft-btn-ghost">
                Contact us
              </Link>
            </div>
            <div className="ft-socials">
              {SOCIALS.map(({ label, Icon }) => (
                <a key={label} href="#" className="ft-social" aria-label={`${label} (link to be added)`}>
                  <Icon size={17} strokeWidth={1.8} aria-hidden />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} className="ft-col" aria-label={col.title}>
              <h3>{col.title}</h3>
              {col.links.map((l) => (
                <Link key={l.label} to={l.to} className="ft-link">
                  {l.label}
                </Link>
              ))}
            </nav>
          ))}

          <nav className="ft-col" aria-label="Events">
            <h3>Events</h3>
            {EVENT_LINKS.map((l) => (
              <Link key={l.to} to={l.to} className="ft-link">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="ft-bottom">
          <span>© {year} Pioneer 2K27 · National Tech Festival</span>
          <span>KIT CoEK, Kolhapur</span>
        </div>
      </div>

      <div className="ft-wordmark" aria-hidden="true">
        pioneer 2K27
      </div>
    </footer>
  );
}
