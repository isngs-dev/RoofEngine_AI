const host = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "http://localhost:3000";

export const site = {
  name: "Roof Engine AI",
  url: new URL(host.includes("://") ? host : `https://${host}`).origin,
  title: "Roof Engine AI | Roofing Marketing & AI Lead Management System",
  description:
    "Turn more roofing inquiries into sales opportunities with Roof Engine AI. Combine roofing marketing, AI sales assistance, automated follow-ups and inspection scheduling.",
  /**
   * Drop the supplied logo in /public and describe it here, for example:
   * { src: "/logo.svg", width: 160, height: 36 }
   * `logoOnDark` is the version used on the navy footer.
   */
  logo: null as Logo | null,
  logoOnDark: null as Logo | null,
  // Contact placeholders. The footer shows a line only once its variable is set.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE,
};

export type Logo = { src: string; width: number; height: number };

export const nav = [
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Why Roof Engine", href: "/#why-roof-engine" },
  { label: "FAQs", href: "/#faqs" },
];

export const FORM_HREF = "/#growth-plan";
