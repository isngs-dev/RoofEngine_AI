import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";

// PLACEHOLDER: replace with the approved policy, then remove `robots` and add the page to app/sitemap.ts.
export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Roof Engine AI handles information submitted through this website.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>The full Roof Engine AI privacy policy is being finalized and will be published on this page.</p>
      <h2>What the growth plan form asks for</h2>
      <p>The form asks for your name, roofing company name, business email, phone number, website, service area, how you currently get leads, your approximate monthly lead volume and, if you choose to share it, your biggest challenge converting leads.</p>
    </LegalPage>
  );
}
