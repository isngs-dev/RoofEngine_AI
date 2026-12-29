import Link from "next/link";
import { LegalPage } from "@/components/legal";

export default function NotFound() {
  return (
    <LegalPage title="We couldn't find that page.">
      <p>The address may have changed or been typed incorrectly.</p>
      <Link href="/" className="text-cta text-navy">
        Go to the home page
      </Link>
    </LegalPage>
  );
}
