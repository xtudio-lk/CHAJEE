import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { services } from "@/data/services";
import { publishedArticles, publishedCaseStudies } from "@/data/editorial";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => new URL(p, SITE_URL).toString();
  const now = new Date();
  return [
    { url: u("/"), lastModified: now, priority: 1 },
    { url: u("/services/"), lastModified: now, priority: 0.9 },
    { url: u("/pricing/"), lastModified: now, priority: 0.8 },
    { url: u("/book-a-meeting/"), lastModified: now, priority: 0.8 },
    { url: u("/request-a-quote/"), lastModified: now, priority: 0.5 },
    ...services.map((s) => ({ url: u(`/services/${s.slug}/`), lastModified: now, priority: 0.7 })),
    ...(publishedArticles.length ? [{ url: u("/insights/"), lastModified: now, priority: 0.6 }] : []),
    ...publishedArticles.map((a) => ({ url: u(`/insights/${a.slug}/`), lastModified: new Date(a.date) })),
    ...publishedCaseStudies.map((c) => ({ url: u(`/case-studies/${c.slug}/`), lastModified: now })),
    { url: u("/privacy-policy/"), priority: 0.2 },
    { url: u("/terms-and-conditions/"), priority: 0.2 },
    { url: u("/refund-policy/"), priority: 0.2 },
  ];
}
