import { Link } from "react-router-dom";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "white";

export interface PrimaryButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: "sm" | "md";
  block?: boolean;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

/** A placeholder-aware action button. `href: "#"` marks a not-yet-supplied destination. */
export function PrimaryButton({
  children,
  variant = "primary",
  size = "md",
  block,
  href,
  onClick,
  type = "button",
  disabled,
  className = "",
  icon,
}: PrimaryButtonProps) {
  const cls = [
    "btn",
    `btn-${variant}`,
    size === "sm" ? "btn-sm" : "",
    block ? "btn-block" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <>
      {children}
      {icon}
    </>
  );

  if (href && href !== "#") {
    return (
      <Link to={href} className={cls}>
        {inner}
      </Link>
    );
  }
  // placeholder link: clearly marked, no navigation until a real URL is supplied
  return (
    <button
      type={type}
      onClick={href === "#" ? () => (window.alert("Placeholder link — supply a real URL."), undefined) : onClick}
      disabled={disabled}
      className={cls}
      title={href === "#" ? "Placeholder link" : undefined}
    >
      {inner}
    </button>
  );
}
