import { ArrowRight } from "lucide-react";
import { FORM_HREF } from "@/lib/site";

/**
 * Every CTA leads to the growth plan form. Section links are native anchors because next/link
 * ignores a repeat click on the hash already in the URL.
 * `location` is reported with the cta_click event.
 */
export function Cta({ children = "Get My Free Roofing Growth Plan", location, className = "", onClick }: { children?: string; location: string; className?: string; onClick?: () => void }) {
  return (
    <a href={FORM_HREF} data-cta={location} className={`btn ${className}`} onClick={onClick}>
      <span className="label">{children}</span>
      <span className="end" aria-hidden>
        <ArrowRight className="size-5" strokeWidth={1.75} />
      </span>
    </a>
  );
}
