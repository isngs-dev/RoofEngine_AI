import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/** Reserves a 160×36 slot. Shows the plain name until the supplied logo is set in lib/site.ts. */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  const logo = onDark ? site.logoOnDark : site.logo;
  return (
    <Link href="/" aria-label={`${site.name} home`} className="flex h-11 min-w-32 shrink-0 items-center sm:min-w-40">
      {logo ? (
        <Image {...logo} alt={site.name} className="h-9 w-auto" loading={onDark ? "lazy" : "eager"} />
      ) : (
        <span className="font-display text-lg font-extrabold tracking-tight whitespace-nowrap">{site.name}</span>
      )}
    </Link>
  );
}
