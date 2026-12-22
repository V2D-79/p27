import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, Sparkles } from "lucide-react";
import { LogoPlaceholder } from "@/components/common/LogoPlaceholder";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { cn } from "@/lib/utils";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/events", label: "Events" },
  { to: "/sponsors", label: "Sponsors" },
  { to: "/team", label: "Team" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // keyboard: Escape closes the mobile menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={cn("nav", scrolled && "nav-scrolled")}>
      <div className="container nav-inner">
        {/* Left: Logo */}
        <div className="nav-brand">
          <LogoPlaceholder />
        </div>

        {/* Center: Floating Capsule Navigation */}
        <nav className="nav-capsule" aria-label="Main navigation">
          <div className="nav-capsule-inner">
            {LINKS.map((l) => (
              <NavLink 
                key={l.to} 
                to={l.to} 
                end={l.to === "/"} 
                className={({ isActive }) => cn("nav-capsule-link", isActive && "active")}
              >
                {l.label}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Right: Register Button + Mobile Menu Toggle */}
        <div className="nav-actions">
          <PrimaryButton href="/events" size="sm" icon={<Sparkles size={15} />}>
            Register
          </PrimaryButton>
          <button
            className="nav-burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div ref={menuRef} className={cn("nav-mobile", open && "nav-mobile-open")} aria-hidden={!open}>
        {LINKS.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === "/"}
            className={({ isActive }) => cn("nav-mobile-link", isActive && "active")}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </NavLink>
        ))}
        <PrimaryButton href="/events" block className="nav-mobile-cta">
          Register Now
        </PrimaryButton>
      </div>
    </header>
  );
}
