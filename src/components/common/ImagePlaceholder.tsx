import { Image } from "lucide-react";

export interface ImagePlaceholderProps {
  /** aspect ratio expressed as "w/h", e.g. "16/9" */
  ratio?: string;
  /** fixed height (any CSS length); width follows the container */
  height?: string;
  label?: string;
  icon?: number;
  radius?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * The single placeholder used for every image area on the site.
 * Light neutral box, subtle border, centered image icon + label.
 */
export function ImagePlaceholder({
  ratio = "16/9",
  height,
  label = "Image Placeholder",
  icon = 28,
  radius = "var(--r-md)",
  className = "",
  style,
}: ImagePlaceholderProps) {
  return (
    <div
      className={`ph ${className}`}
      style={{ aspectRatio: height ? undefined : ratio, height, borderRadius: radius, ...style }}
      role="img"
      aria-label={label}
    >
      <Image size={icon} strokeWidth={1.5} aria-hidden />
      <span>{label}</span>
    </div>
  );
}
