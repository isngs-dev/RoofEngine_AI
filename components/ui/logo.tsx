import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/** iSN and Roof Engine side by side. On navy they use the white versions, because their blues are too dark there. */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  const loading = onDark ? "lazy" : "eager";
  return (
    <Link href="/" aria-label={`iSN ${site.name} home`} className="inline-flex shrink-0 items-center gap-4 sm:gap-5">
      <Image {...(onDark ? site.parentLogoWhite : site.parentLogo)} alt="" className="h-7 w-auto sm:h-8" loading={loading} />
      <span aria-hidden className={`h-10 w-px ${onDark ? "bg-white/25" : "bg-navy/20"}`} />
      <Image {...(onDark ? site.logoWhite : site.logo)} alt="" className="h-14 w-auto" loading={loading} />
    </Link>
  );
}
