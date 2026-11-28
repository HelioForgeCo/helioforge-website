import type { MetadataRoute } from "next";
import { policies } from "@/content/legal";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1 },
    { path: "/features", priority: 0.9 },
    { path: "/pricing", priority: 0.9 },
    { path: "/how-it-works", priority: 0.8 },
    { path: "/faq", priority: 0.7 },
    { path: "/about", priority: 0.6 },
    { path: "/contact", priority: 0.6 },
    { path: "/legal", priority: 0.4 },
  ];
  return [
    ...pages.map((page) => ({
      url: absoluteUrl(page.path),
      changeFrequency: "monthly" as const,
      priority: page.priority,
    })),
    ...policies.map((policy) => ({
      url: absoluteUrl(`/legal/${policy.slug}`),
      lastModified: policy.effectiveDate,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
