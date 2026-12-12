import type { MetadataRoute } from "next";
import { SITE_URL, isPreview } from "@/config/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (isPreview) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/checkout/", "/book-a-meeting/confirmation/"] },
    sitemap: new URL("/sitemap.xml", SITE_URL).toString(),
  };
}
