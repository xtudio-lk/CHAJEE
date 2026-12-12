import type { MetadataRoute } from "next";
import { SITE_URL, isPreview } from "@/config/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Review build: keep search engines out, but let link-preview bots (WhatsApp, Facebook, X, LinkedIn, Slack…)
  // read pages and the share image, otherwise shared links show no preview card.
  if (isPreview)
    return {
      rules: [
        { userAgent: ["facebookexternalhit", "Facebot", "WhatsApp", "Twitterbot", "LinkedInBot", "Slackbot", "TelegramBot", "Discordbot"], allow: "/" },
        { userAgent: "*", disallow: "/" },
      ],
      sitemap: new URL("/sitemap.xml", SITE_URL).toString(),
    };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/checkout/", "/book-a-meeting/confirmation/"] },
    sitemap: new URL("/sitemap.xml", SITE_URL).toString(),
  };
}
