import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// The legal pages join the sitemap once their placeholder text is replaced and noindex is removed.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${site.url}/`, changeFrequency: "monthly", priority: 1 }];
}
