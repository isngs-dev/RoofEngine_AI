import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/** The iSN logo with the product name. On navy the logo sits on a white plate, because its blue is too dark there. */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.name} home`} className="flex h-11 shrink-0 items-center gap-3">
      <span className={onDark ? "rounded bg-white px-2.5 py-2" : ""}>
        <Image {...site.logo} alt="" className="h-6 w-auto" loading={onDark ? "lazy" : "eager"} />
      </span>
      <span className="font-display text-lg font-extrabold tracking-tight whitespace-nowrap">{site.name}</span>
    </Link>
  );
}
