import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";

// PLACEHOLDER: replace with the approved terms, then remove `robots` and add the page to app/sitemap.ts.
export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and conditions for the Roof Engine AI website.",
  alternates: { canonical: "/terms-and-conditions" },
  robots: { index: false, follow: true },
};

export default function Terms() {
  return (
    <LegalPage title="Terms and Conditions">
      <p>The Roof Engine AI terms and conditions are being finalized and will be published on this page.</p>
    </LegalPage>
  );
}
