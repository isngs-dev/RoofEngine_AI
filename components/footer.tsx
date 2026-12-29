import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Logo } from "./ui/logo";

const legal = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
];
const link = "inline-flex min-h-11 items-center text-[15px] text-white/75 underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="on-navy">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.3fr]">
        <div>
          <Logo onDark />
          <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-white/75">A roofing marketing and AI lead management system built for roofing contractors in the United States.</p>
        </div>
        <nav aria-label="Footer">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={link}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Legal">
          <ul>
            {legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <address className="flex flex-col items-start not-italic">
          {site.email && (
            <a href={`mailto:${site.email}`} className={link}>
              {site.email}
            </a>
          )}
          {site.phone && (
            <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className={link}>
              {site.phone}
            </a>
          )}
          {!site.email && !site.phone && <span className="inline-flex min-h-11 items-center text-[15px] text-white/75">Contact details coming soon</span>}
        </address>
      </div>
      <p className="shell pb-10 text-sm text-white/65">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
