import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Logo } from "./ui/logo";

const legal = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
];
const link = "inline-flex min-h-11 items-center text-[15px] text-white/80 underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="on-dark bg-deep">
      <div className="shell">
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 py-12 lg:gap-x-10 lg:grid-cols-[minmax(0,1fr)_auto_auto_auto] lg:gap-x-20 lg:py-14">
          <div className="max-lg:col-span-2">
            <Logo onDark />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/75">Marketing and AI lead management, built for roofing contractors in the United States.</p>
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
        <p className="border-t border-white/15 py-6 text-[14px] text-white/70">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
