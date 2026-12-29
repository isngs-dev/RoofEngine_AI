import type { Metadata } from "next";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { GrowthPlan } from "@/components/sections/growth-plan";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Problem } from "@/components/sections/problem";
import { System } from "@/components/sections/system";
import { Value } from "@/components/sections/value";
import { Why } from "@/components/sections/why";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, locale: "en_US", url: "/", title: site.title, description: site.description },
};

// FAQPage markup is left out on purpose: Google limits FAQ rich results to government and health sites.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: `${site.url}/`,
      description: site.description,
      ...(site.logo && { logo: `${site.url}${site.logo.src}` }),
      ...(site.email && { email: site.email }),
      ...(site.phone && { telephone: site.phone }),
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: `${site.url}/`, inLanguage: "en-US", publisher: { "@id": `${site.url}/#organization` } },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero />
      {/* No Suspense here: React streams large boundaries as hidden HTML, which breaks /#section links and no-JS reading. */}
      <Problem />
      <System />
      <HowItWorks />
      <Value />
      <Why />
      <GrowthPlan />
      <Faq />
      <FinalCta />
    </>
  );
}
