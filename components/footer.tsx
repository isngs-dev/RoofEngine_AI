import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Logo } from "./ui/logo";

const legal = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
];
const link = "inline-flex min-h-11 items-center text-[13px] whitespace-nowrap text-white/80 sm:text-[15px] underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="on-dark bg-deep">
      <div className="shell">
        <div className="flex flex-col gap-x-10 gap-y-6 pt-12 lg:flex-row lg:items-center lg:justify-between lg:pt-14">
          <Logo onDark />
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-3.5 sm:gap-x-10">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={link}>
                    {item.label}
                  </a>
                </li>
              ))}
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
        <p className="mt-5 pb-10 text-[15px] leading-relaxed text-white/75 lg:pb-12">Marketing and AI lead management, built for roofing contractors in the United States.</p>
        <p className="border-t border-white/15 py-6 text-[14px] text-white/70">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
