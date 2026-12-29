const host = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "http://localhost:3000";

export const site = {
  name: "Roof Engine AI",
  url: new URL(host.includes("://") ? host : `https://${host}`).origin,
  title: "Roof Engine AI | Roofing Marketing & AI Lead Management System",
  description:
    "Turn more roofing inquiries into sales opportunities with Roof Engine AI. Combine roofing marketing, AI sales assistance, automated follow-ups and inspection scheduling.",
  logo: { src: "/roof-engine-logo.png", width: 274, height: 209 },
  parentLogo: { src: "/isn-logo.png", width: 242, height: 87 },
  logoWhite: { src: "/roof-engine-logo-white.png", width: 263, height: 200 },
  parentLogoWhite: { src: "/isn-logo-white.webp", width: 246, height: 95 },
  // Contact placeholders. The footer shows a line only once its variable is set.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE,
};

export const nav = [
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Why Roof Engine", href: "/#why-roof-engine" },
  { label: "FAQs", href: "/#faqs" },
];

export const FORM_HREF = "/#growth-plan";
