import { FORM_HREF } from "@/lib/site";

/**
 * Every CTA leads to the growth plan form. Section links are native anchors because next/link
 * ignores a repeat click on the hash already in the URL.
 * `location` is reported with the cta_click event.
 */
export function Cta({
  children = "Get My Free Roofing Growth Plan",
  location,
  variant = "btn",
  arrow = true,
  className = "",
  onClick,
}: {
  children?: string;
  location: string;
  variant?: "btn" | "btn btn-sm" | "text-cta";
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a href={FORM_HREF} data-cta={location} className={`${variant} ${className}`} onClick={onClick}>
      {children}
      {arrow && (
        <span className="arrow" aria-hidden>
          →
        </span>
      )}
    </a>
  );
}
