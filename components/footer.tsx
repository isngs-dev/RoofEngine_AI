import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Logo } from "./ui/logo";

const legal = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
];
const link = "inline-flex min-h-11 items-center text-[15px] text-ivory/80 underline-offset-4 hover:text-ivory hover:underline";

export function Footer() {
  return (
    <footer className="on-dark">
      <div className="shell">
        <div className="grid gap-x-10 gap-y-10 border-t border-ivory/25 py-12 lg:grid-cols-[minmax(0,1fr)_auto_auto_auto] lg:gap-x-20 lg:py-16">
          <div>
            <Logo onDark />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ivory/75">A roofing marketing and AI lead management system built for roofing contractors in the United States.</p>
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
            {!site.email && !site.phone && <span className="inline-flex min-h-11 items-center text-[15px] text-ivory/75">Contact details coming soon</span>}
          </address>
        </div>
        <p className="border-t border-ivory/25 py-6 text-[14px] text-ivory/70">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
