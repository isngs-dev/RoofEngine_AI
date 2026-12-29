import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/** iSN and Roof Engine side by side. On navy they sit on a white plate, because their blues are too dark there. */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  const loading = onDark ? "lazy" : "eager";
  return (
    <Link href="/" aria-label={`iSN ${site.name} home`} className={`inline-flex shrink-0 items-center gap-4 sm:gap-5 ${onDark ? "rounded-lg bg-white px-5 py-2.5" : ""}`}>
      <Image {...site.parentLogo} alt="" className="h-7 w-auto sm:h-8" loading={loading} />
      <span aria-hidden className="h-10 w-px bg-navy/20" />
      <Image {...site.logo} alt="" className="h-14 w-auto" loading={loading} />
    </Link>
  );
}
