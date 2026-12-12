/**
 * Site-wide configuration and publication flags.
 *
 * SITE_MODE
 *  - "preview": client review build. Placeholders, unverified figures and demo
 *    states are visible and clearly labelled.
 *  - "public": production. Anything that is a placeholder, unverified or not yet
 *    approved is hidden automatically.
 *
 * In Phase 02 these flags move to the CMS / admin dashboard.
 */
export type SiteMode = "preview" | "public";

export const SITE_MODE: SiteMode =
  process.env.NEXT_PUBLIC_SITE_MODE === "public" ? "public" : "preview";

export const isPreview = SITE_MODE === "preview";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.chajee.lk";

export const flags = {
  /** Insights nav item + home module. Stays off until approved articles exist. */
  insightsPublished: false,
  /** Approved coming-soon page for Insights (keeps /insights reachable). */
  insightsComingSoonPage: true,
  /** USD prices are defined but pending owner approval. */
  usdPricingApproved: false,
  /** Bank transfer details have not been supplied yet. */
  bankDetailsApproved: false,
  /** Calendar integration (Phase 05). Until then booking runs as a demo. */
  liveCalendar: false,
  /** Order backend (Phase 04). Until then checkout runs as a demo. */
  liveOrders: false,
} as const;

/** USD is selectable in preview builds, and in public builds only after approval. */
export const usdEnabled = isPreview || flags.usdPricingApproved;
