import { Hexagon } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export interface LogoPlaceholderProps {
  size?: number;
  light?: boolean;
  withText?: boolean;
}

/** The festival logo placeholder used in the navbar, footer and hero. */
export function LogoPlaceholder({ size = 40, light = false, withText = true }: LogoPlaceholderProps) {
  return (
    <Link to="/" className={cn("logo-ph", light && "logo-ph-light")} aria-label="Home">
      <span className="logo-ph-mark" style={{ width: size, height: size }}>
        <Hexagon size={size * 0.55} strokeWidth={1.6} aria-hidden />
      </span>
      {withText && (
        <span className="logo-ph-text">
          <strong>[Festival Name]</strong>
          <em>[2026]</em>
        </span>
      )}
    </Link>
  );
}
