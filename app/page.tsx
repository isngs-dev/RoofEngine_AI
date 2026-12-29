import type { Metadata } from "next";
import { Difference } from "@/components/sections/difference";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { GrowthPlan } from "@/components/sections/growth-plan";
import { Hero } from "@/components/sections/hero";
import { Problem } from "@/components/sections/problem";
import { Product } from "@/components/sections/product";
import { Transformation } from "@/components/sections/transformation";
import { Workflow } from "@/components/sections/workflow";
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
      <Product />
      <Workflow />
      <Difference />
      <Transformation />
      <GrowthPlan />
      <Faq />
      <FinalCta />
    </>
  );
}
