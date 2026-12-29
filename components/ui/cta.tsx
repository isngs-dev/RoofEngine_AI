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
      {children}
      <ArrowRight className="size-[1.125rem] shrink-0" strokeWidth={2.25} aria-hidden />
    </a>
  );
}
