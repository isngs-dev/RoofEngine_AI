import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/** iSN and Roof Engine side by side. Dark backgrounds use the white versions. */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  const loading = onDark ? "lazy" : "eager";
  return (
    <Link href="/" aria-label={`iSN ${site.name} home`} className="inline-flex shrink-0 items-center gap-4">
      <Image {...(onDark ? site.parentLogoWhite : site.parentLogo)} alt="" className="h-7 w-auto" loading={loading} />
      <span aria-hidden className={`h-9 w-px ${onDark ? "bg-ivory/25" : "bg-forest/20"}`} />
      <Image {...(onDark ? site.logoWhite : site.logo)} alt="" className="h-13 w-auto" loading={loading} />
    </Link>
  );
}
