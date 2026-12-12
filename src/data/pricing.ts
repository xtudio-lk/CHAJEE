/**
 * SINGLE pricing source for the homepage, service catalog, service pages,
 * checkout and booking. Source: PDF pages 15–20.
 *
 * USD amounts are independent commercial rates (never converted from LKR)
 * and are pending owner approval.
 */
export type Currency = "LKR" | "USD";
export type Price = { LKR: number; USD: number };

const p = (LKR: number, USD: number): Price => ({ LKR, USD });

/* ------------------------------------------------------------------ */
/* Fixed-price items (direct ordering allowed)                         */
/* ------------------------------------------------------------------ */

export type FixedItem = {
  id: string;
  name: string;
  /** null = custom quote, no checkout */
  price: Price | null;
  /** number of ads included (14-day management) */
  ads?: number;
  detail?: string;
};

export const oneTimeAdSetups: FixedItem[] = [
  { id: "setup-post-engagement", name: "Post engagement", price: p(1500, 5) },
  { id: "setup-page-likes", name: "Page likes", price: p(1500, 5) },
  { id: "setup-brand-awareness", name: "Brand awareness", price: p(1500, 5) },
  { id: "setup-traffic", name: "Traffic", price: p(1500, 5) },
  { id: "setup-whatsapp-message", name: "WhatsApp message", price: p(2000, 8) },
  { id: "setup-instagram-dm", name: "Instagram DM", price: p(2000, 8) },
  { id: "setup-lead-generation", name: "Lead generation", price: p(2500, 12) },
  { id: "setup-website-sales", name: "Website sales", price: p(3000, 20) },
  { id: "setup-catalogue-sales", name: "Catalogue sales", price: p(3000, 20) },
];

export const fourteenDayManagement: FixedItem[] = [
  { id: "14d-awareness", name: "Awareness", ads: 4, price: p(6000, 35) },
  { id: "14d-engagement", name: "Engagement", ads: 4, price: p(6000, 35) },
  { id: "14d-traffic", name: "Traffic", ads: 4, price: p(6000, 35) },
  { id: "14d-whatsapp", name: "WhatsApp", ads: 4, price: p(8000, 45) },
  { id: "14d-instagram-dm", name: "Instagram DM", ads: 4, price: p(8000, 45) },
  { id: "14d-lead-generation", name: "Lead generation", ads: 4, price: p(10000, 60) },
  { id: "14d-website-sales", name: "Website sales", ads: 5, price: p(15000, 85) },
];

export const designItems: FixedItem[] = [
  { id: "design-social-post", name: "Social media post", price: p(1500, 5) },
  { id: "design-paid-ad-artwork", name: "Paid ad artwork", price: p(1500, 5) },
  { id: "design-promotional-artwork", name: "Promotional artwork", price: p(1500, 5) },
  { id: "design-facebook-cover", name: "Facebook cover", price: p(2000, 8) },
  { id: "design-business-card", name: "Business card", price: p(2000, 8) },
  { id: "design-invitation", name: "Invitation", price: p(2000, 8) },
  { id: "design-flyer", name: "Flyer", price: p(2500, 12) },
  { id: "design-banner", name: "Banner", price: p(3000, 20) },
  { id: "design-menu", name: "Menu", price: p(3500, 22) },
  { id: "design-carousel", name: "Carousel", detail: "Up to 5 slides", price: p(4500, 28) },
  { id: "design-product-catalogue", name: "Product catalogue", detail: "Up to 10 pages", price: null },
  { id: "design-company-profile", name: "Company profile", detail: "Up to 20 pages", price: null },
];

export const aiVisualItems: FixedItem[] = [
  { id: "design-ai-product-visual", name: "AI product visual", price: p(2500, 12) },
];

export const brandItems: FixedItem[] = [
  { id: "design-logo", name: "Logo", price: p(5000, 30) },
  { id: "design-packaging", name: "Packaging", price: p(7500, 45) },
  {
    id: "design-brand-identity",
    name: "Brand identity",
    detail: "Logo, colours, fonts, basic guidelines",
    price: p(20000, 110),
  },
];

export const additionalArtwork: Price = p(1500, 5);

/* ------------------------------------------------------------------ */
/* Monthly advertising packages                                        */
/* ------------------------------------------------------------------ */

export type Level = "Basic" | "Advanced";
export type TierName = "Starter" | "Growth" | "Scale";

export type Tier = {
  name: TierName;
  price: Price;
  ads: number;
  artworks?: number;
  audienceResearch?: Level;
  competitorResearch?: Level;
  abTesting: Level;
  optimization: string;
  reports: "Weekly" | "Monthly";
  meetings: number;
};

export type MonthlyKey = "ecommerce" | "leads" | "whatsapp" | "instagram";

export type MonthlyPlan = {
  key: MonthlyKey;
  label: string;
  serviceSlug: string;
  objective: string;
  campaignNote: string;
  extraNote?: string;
  tiers: [Tier, Tier, Tier];
};

const OPT = ["3/week", "5/week", "Daily*"] as const;

export const monthlyPlans: Record<MonthlyKey, MonthlyPlan> = {
  ecommerce: {
    key: "ecommerce",
    label: "eCommerce",
    serviceSlug: "ecommerce-sales-ads",
    objective: "Drive online sales and improve advertising efficiency.",
    campaignNote: "Website sales campaigns.",
    extraNote: "Additional artwork LKR 1,500 | USD 5 each.",
    tiers: [
      { name: "Starter", price: p(60000, 250), ads: 20, artworks: 20, competitorResearch: "Basic", abTesting: "Basic", optimization: OPT[0], reports: "Weekly", meetings: 1 },
      { name: "Growth", price: p(120000, 500), ads: 40, artworks: 40, competitorResearch: "Advanced", abTesting: "Advanced", optimization: OPT[1], reports: "Weekly", meetings: 2 },
      { name: "Scale", price: p(180000, 750), ads: 60, artworks: 60, competitorResearch: "Advanced", abTesting: "Advanced", optimization: OPT[2], reports: "Weekly", meetings: 4 },
    ],
  },
  leads: {
    key: "leads",
    label: "Leads",
    serviceSlug: "lead-generation-ads",
    objective: "Generate qualified leads for your business.",
    campaignNote: "Lead generation campaigns.",
    tiers: [
      { name: "Starter", price: p(35000, 150), ads: 12, artworks: 4, abTesting: "Basic", optimization: OPT[0], reports: "Monthly", meetings: 1 },
      { name: "Growth", price: p(85000, 350), ads: 20, artworks: 8, abTesting: "Advanced", optimization: OPT[1], reports: "Weekly", meetings: 2 },
      { name: "Scale", price: p(150000, 650), ads: 30, artworks: 12, abTesting: "Advanced", optimization: OPT[2], reports: "Weekly", meetings: 4 },
    ],
  },
  whatsapp: {
    key: "whatsapp",
    label: "WhatsApp",
    serviceSlug: "whatsapp-message-ads",
    objective: "Generate relevant business conversations.",
    campaignNote: "WhatsApp message campaigns.",
    extraNote: "Additional artwork LKR 1,500 | USD 5 each.",
    tiers: [
      { name: "Starter", price: p(35000, 150), ads: 20, audienceResearch: "Basic", competitorResearch: "Basic", abTesting: "Basic", optimization: OPT[0], reports: "Monthly", meetings: 1 },
      { name: "Growth", price: p(52500, 230), ads: 30, audienceResearch: "Advanced", competitorResearch: "Advanced", abTesting: "Advanced", optimization: OPT[1], reports: "Weekly", meetings: 2 },
      { name: "Scale", price: p(70000, 300), ads: 40, audienceResearch: "Advanced", competitorResearch: "Advanced", abTesting: "Advanced", optimization: OPT[2], reports: "Weekly", meetings: 4 },
    ],
  },
  instagram: {
    key: "instagram",
    label: "Instagram",
    serviceSlug: "instagram-dm-ads",
    objective: "Turn Instagram engagement into enquiries.",
    campaignNote: "Instagram DM campaigns.",
    extraNote: "Additional artwork LKR 1,500 | USD 5 each.",
    tiers: [
      { name: "Starter", price: p(35000, 150), ads: 20, audienceResearch: "Basic", competitorResearch: "Basic", abTesting: "Basic", optimization: OPT[0], reports: "Monthly", meetings: 1 },
      { name: "Growth", price: p(50000, 220), ads: 30, audienceResearch: "Advanced", competitorResearch: "Advanced", abTesting: "Advanced", optimization: OPT[1], reports: "Weekly", meetings: 2 },
      { name: "Scale", price: p(65000, 280), ads: 40, audienceResearch: "Advanced", competitorResearch: "Advanced", abTesting: "Advanced", optimization: OPT[2], reports: "Weekly", meetings: 4 },
    ],
  },
};

export const monthlyOrder: MonthlyKey[] = ["ecommerce", "leads", "whatsapp", "instagram"];

/** Exact monthly package footer (PDF p.16). */
export const monthlyTerms = [
  "Advertising budget is not included.",
  "Monthly services require an initial consultation and service agreement.",
  "Customer inquiries, sales follow-ups and order processing are not included.",
  "Performance targets are not guaranteed.",
] as const;

export const monthlyAgreementNote =
  "Monthly agreement: initial three-month period; monthly service fees in advance; the applicable ad-budget billing arrangement is confirmed during onboarding.";

export const dailyFootnote = "*Daily on business days.";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export const allFixedItems: FixedItem[] = [
  ...oneTimeAdSetups,
  ...fourteenDayManagement,
  ...designItems,
  ...aiVisualItems,
  ...brandItems,
];

export function findFixedItem(id: string | null | undefined) {
  return allFixedItems.find((i) => i.id === id) ?? null;
}

export function minPrice(items: FixedItem[]): Price | null {
  const priced = items.filter((i): i is FixedItem & { price: Price } => i.price !== null);
  if (!priced.length) return null;
  return priced.reduce((min, i) => (i.price.LKR < min.LKR ? i.price : min), priced[0].price);
}
