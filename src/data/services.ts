/**
 * Service catalog — all 16 services from the PDF (p.5, pp.15–20).
 * Prices are never stored here; they come from ./pricing.
 *
 * Fields marked `proposed` are rewritten / suggested copy that needs client
 * approval before publication (shown with a "Proposed" tag in preview mode).
 */
import {
  aiVisualItems,
  brandItems,
  designItems,
  fourteenDayManagement,
  oneTimeAdSetups,
  type FixedItem,
  type MonthlyKey,
} from "./pricing";

export const categories = [
  { id: "one-time-ads", label: "One-time ads setup" },
  { id: "14-day-ads", label: "14-Day Ads Management" },
  { id: "monthly", label: "Monthly advertising" },
  { id: "social-media", label: "Social media management" },
  { id: "graphic-design", label: "Graphic design" },
  { id: "brand-packaging", label: "Brand identity & packaging" },
  { id: "digital", label: "Digital services" },
  { id: "consultation", label: "Consultation & training" },
] as const;
export type CategoryId = (typeof categories)[number]["id"];

/** fixed = Order Now · monthly = Book a Strategy Call · custom = Request a Quote · pending = rates awaiting approval */
export type PricingType = "fixed" | "monthly" | "custom" | "pending";

export const pricingTypeLabels: Record<PricingType, string> = {
  fixed: "Fixed price",
  monthly: "Monthly",
  custom: "Custom quote",
  pending: "Custom quote",
};

export const goals = [
  { id: "sales", label: "Get more online sales" },
  { id: "enquiries", label: "Get more customer enquiries" },
  { id: "messages", label: "Get more messages" },
  { id: "social", label: "Improve my social media" },
  { id: "design", label: "Create better designs" },
  { id: "unsure", label: "I'm not sure where to start" },
] as const;
export type GoalId = (typeof goals)[number]["id"];

export type Visual =
  | "chart"
  | "cart"
  | "funnel"
  | "chat"
  | "dm"
  | "search"
  | "rocket"
  | "timer"
  | "posts"
  | "pixel"
  | "audit"
  | "palette"
  | "calendar"
  | "brand"
  | "ai"
  | "video"
  | "mentor";

export type Service = {
  slug: string;
  name: string;
  category: CategoryId;
  pricing: PricingType;
  visual: Visual;
  /** Home / card description (PDF p.5, approved). */
  summary: string;
  /** Catalog intro copy. */
  intro: string;
  suitableFor: string;
  goals: GoalId[];
  keywords: string[];
  deliverables: string[];
  exclusions: string[];
  materials: string[];
  /** true when materials are proposed and need approval */
  materialsProposed?: boolean;
  faqs: { q: string; a: string }[];
  items?: FixedItem[];
  plan?: MonthlyKey;
  notes?: string[];
  seo: { title: string; description: string };
};

const AD_EXCLUSIONS = [
  "Advertising budget",
  "Customer inquiry handling, sales follow-up and order processing",
];
const MONTHLY_EXCLUSIONS = [
  "Advertising budget",
  "Customer inquiry handling, inbox management, sales follow-up and order processing",
  "Guaranteed results — performance targets are not guaranteed",
];
const AD_MATERIALS = [
  "Facebook page / Instagram account and ad account access through a Business Manager partner request — never your password",
  "Product or service details, offers and prices",
  "Your target customers and locations",
  "Existing photos, videos or brand assets (if any)",
];
const DESIGN_MATERIALS = [
  "Your logo and brand colours (if available)",
  "Text, prices and contact details to include",
  "Product photos or reference examples",
  "Required sizes or platforms",
];
const MONTHLY_FAQ = [
  { q: "Is the advertising budget included?", a: "No. Advertising budgets are separate from CHAJEE service charges." },
  { q: "How do I start?", a: "Book a strategy meeting. We discuss your objectives and recommend a suitable package before confirming the service agreement." },
  { q: "Is there a minimum period?", a: "Monthly agreements start with an initial three-month period. Monthly service fees are paid in advance." },
  { q: "Can you guarantee results?", a: "No. Results depend on business and market factors and are not guaranteed." },
];

export const services: Service[] = [
  /* ------------------------------ Monthly ------------------------------ */
  {
    slug: "ecommerce-sales-ads",
    name: "eCommerce sales ads",
    category: "monthly",
    pricing: "monthly",
    plan: "ecommerce",
    visual: "cart",
    summary: "Drive online sales and scale your eCommerce business.",
    intro: "Monthly website sales campaigns with fresh ads, artwork, testing and weekly reports.",
    suitableFor: "Online stores and brands selling through a website.",
    goals: ["sales"],
    keywords: ["online store", "website sales", "facebook ads", "meta", "roas", "ecommerce", "shop"],
    deliverables: ["20–60 new ad setups per month", "20–60 artworks per month", "Competitor research", "Creative A/B testing", "Ongoing optimization", "Weekly reports", "Strategy meetings"],
    exclusions: MONTHLY_EXCLUSIONS,
    materials: [...AD_MATERIALS, "Website with Meta Pixel installed, or a request for tracking setup"],
    materialsProposed: true,
    faqs: [
      { q: "What is the 10X ROAS target?", a: "Our 90-day framework works towards 10X return on ad spend for eligible eCommerce businesses. Results depend on business and market factors and are not guaranteed." },
      ...MONTHLY_FAQ,
    ],
    seo: { title: "eCommerce Advertising Sri Lanka | Monthly Sales Ads | CHAJEE", description: "Monthly eCommerce sales ad management in Sri Lanka from LKR 60,000. New ads, artwork, A/B testing and weekly reports. Ad budget separate." },
  },
  {
    slug: "lead-generation-ads",
    name: "Lead generation ads",
    category: "monthly",
    pricing: "monthly",
    plan: "leads",
    visual: "funnel",
    summary: "Reach potential customers and generate qualified leads.",
    intro: "Monthly lead generation campaigns that collect enquiries from people interested in your service.",
    suitableFor: "Service providers, education, real estate and B2B businesses.",
    goals: ["enquiries"],
    keywords: ["leads", "enquiries", "inquiries", "lead form", "customers", "b2b"],
    deliverables: ["12–30 new ad setups per month", "4–12 artworks per month", "Creative A/B testing", "Ongoing optimization", "Monthly or weekly reports", "Strategy meetings"],
    exclusions: MONTHLY_EXCLUSIONS,
    materials: AD_MATERIALS,
    materialsProposed: true,
    faqs: MONTHLY_FAQ,
    seo: { title: "Lead Generation Services Sri Lanka | CHAJEE", description: "Monthly lead generation ad management from LKR 35,000. Reach potential customers and generate qualified leads. Ad budget separate." },
  },
  {
    slug: "whatsapp-message-ads",
    name: "WhatsApp message ads",
    category: "monthly",
    pricing: "monthly",
    plan: "whatsapp",
    visual: "chat",
    summary: "Generate relevant enquiries and sales opportunities.",
    intro: "Monthly click-to-WhatsApp campaigns that start conversations with interested customers.",
    suitableFor: "Businesses that sell or take bookings through WhatsApp.",
    goals: ["messages"],
    keywords: ["whatsapp", "messages", "chat", "conversations", "click to whatsapp"],
    deliverables: ["20–40 new ad setups per month", "Audience research", "Competitor research", "Creative A/B testing", "Ongoing optimization", "Monthly or weekly reports", "Strategy meetings"],
    exclusions: [...MONTHLY_EXCLUSIONS, "Artwork (available at LKR 1,500 | USD 5 each)"],
    materials: AD_MATERIALS,
    materialsProposed: true,
    faqs: [{ q: "Do you reply to WhatsApp messages for us?", a: "No. Customer inquiries, WhatsApp replies, sales follow-ups and order processing remain the client’s responsibility." }, ...MONTHLY_FAQ],
    seo: { title: "WhatsApp Advertising Sri Lanka | CHAJEE", description: "Monthly WhatsApp message ad management from LKR 35,000. Generate relevant enquiries and sales opportunities. Ad budget separate." },
  },
  {
    slug: "instagram-dm-ads",
    name: "Instagram DM ads",
    category: "monthly",
    pricing: "monthly",
    plan: "instagram",
    visual: "dm",
    summary: "Turn Instagram engagement into business conversations.",
    intro: "Monthly Instagram Direct message campaigns that turn engagement into enquiries.",
    suitableFor: "Fashion, beauty and lifestyle brands that sell through Instagram.",
    goals: ["messages"],
    keywords: ["instagram", "dm", "direct message", "messages", "instagram advertising"],
    deliverables: ["20–40 new ad setups per month", "Audience research", "Competitor research", "Creative A/B testing", "Ongoing optimization", "Monthly or weekly reports", "Strategy meetings"],
    exclusions: [...MONTHLY_EXCLUSIONS, "Artwork (available at LKR 1,500 | USD 5 each)"],
    materials: AD_MATERIALS,
    materialsProposed: true,
    faqs: [{ q: "Do you reply to DMs for us?", a: "No. Customer inquiries, inbox management, sales follow-ups and order processing remain the client’s responsibility." }, ...MONTHLY_FAQ],
    seo: { title: "Instagram Advertising Sri Lanka | DM Ads | CHAJEE", description: "Monthly Instagram DM ad management from LKR 35,000. Turn Instagram engagement into business conversations. Ad budget separate." },
  },
  {
    slug: "google-ads-management",
    name: "Google Ads management",
    category: "monthly",
    pricing: "custom",
    visual: "search",
    summary: "Reach customers actively searching for your products and services.",
    intro: "Google advertising planned around your products, services and budget. Scope agreed in consultation.",
    suitableFor: "Businesses whose customers search Google before they buy.",
    goals: ["enquiries", "sales"],
    keywords: ["google ads", "search ads", "google advertising", "ppc", "search"],
    deliverables: ["Scope agreed during your consultation"],
    exclusions: AD_EXCLUSIONS,
    materials: ["Google Ads account access through a manager account invitation — never your password", "Products or services to promote", "Target locations"],
    materialsProposed: true,
    faqs: [{ q: "How much does Google Ads management cost?", a: "Google Ads is quoted after a consultation. Request a custom plan to get started." }],
    seo: { title: "Google Ads Management Sri Lanka | CHAJEE", description: "Reach customers actively searching for your products and services with Google Ads management by CHAJEE. Request a custom plan." },
  },
  /* ---------------------------- Fixed ads ----------------------------- */
  {
    slug: "one-time-ads-setup",
    name: "One-time ads setup",
    category: "one-time-ads",
    pricing: "fixed",
    items: oneTimeAdSetups,
    visual: "rocket",
    summary: "Professional campaign setup aligned with your advertising objectives.",
    intro: "Professional objective-based campaign setup, audience targeting and ad copy.",
    suitableFor: "Businesses that want a professionally built campaign and will manage it themselves.",
    goals: ["sales", "enquiries", "messages"],
    keywords: ["boost", "ad setup", "campaign setup", "facebook ads", "one time", "page likes", "engagement", "traffic"],
    deliverables: ["Objective-based campaign setup", "Audience targeting", "Ad copy"],
    exclusions: ["Advertising budget", "Ongoing management", "Post-launch revisions"],
    materials: AD_MATERIALS,
    materialsProposed: true,
    notes: ["Exact setup scope to be confirmed before launch."],
    faqs: [
      { q: "What is the difference between one-time ads and monthly ad management?", a: "One-time services focus on professional campaign setup. Monthly management includes ongoing strategy, creative testing, optimization and reporting according to the selected package." },
      { q: "Is the advertising budget included?", a: "No. Advertising budgets are separate from CHAJEE service charges." },
    ],
    seo: { title: "Facebook Ad Setup Sri Lanka | One-Time Ads | CHAJEE", description: "One-time Facebook and Instagram ad setup from LKR 1,500. Objective-based campaign setup, audience targeting and ad copy." },
  },
  {
    slug: "14-day-ads-management",
    name: "14-Day Ads Management",
    category: "14-day-ads",
    pricing: "fixed",
    items: fourteenDayManagement,
    visual: "timer",
    summary: "Short-term campaign management, monitoring and optimization.",
    intro: "Short-term campaign management, monitoring and optimization for your selected advertising objective.",
    suitableFor: "Launches, promotions and seasonal sales that need two weeks of focused management.",
    goals: ["sales", "enquiries", "messages"],
    keywords: ["14 day", "short term", "promotion", "campaign management", "launch", "sale"],
    deliverables: ["4–5 ads depending on objective", "Campaign management for 14 days", "Monitoring", "Optimization"],
    exclusions: AD_EXCLUSIONS,
    materials: AD_MATERIALS,
    materialsProposed: true,
    faqs: [{ q: "Is the advertising budget included?", a: "No. Advertising budget is separate." }],
    seo: { title: "14-Day Facebook Ads Management Sri Lanka | CHAJEE", description: "Short-term campaign management, monitoring and optimization from LKR 6,000 for 14 days. Advertising budget separate." },
  },
  /* -------------------------- Social media ---------------------------- */
  {
    slug: "social-media-management",
    name: "Social media management",
    category: "social-media",
    pricing: "custom",
    visual: "posts",
    summary: "Strategic content planning and consistent brand presence.",
    intro: "Build a consistent brand presence with strategy, content planning, creative development, publishing, monitoring and reporting.",
    suitableFor: "Brands that want a consistent, professional presence on social media.",
    goals: ["social"],
    keywords: ["social media", "smm", "content", "posting", "facebook page", "instagram page", "management"],
    deliverables: ["Strategy", "Content planning", "Creative development", "Publishing", "Monitoring", "Reporting", "Final scope to be agreed"],
    exclusions: ["Advertising budget", "Customer inquiry handling and sales follow-up"],
    materials: ["Brand assets and guidelines", "Product or service information", "Page access through Business Manager — never your password"],
    materialsProposed: true,
    faqs: [{ q: "How much does social media management cost?", a: "Social media management is custom-priced based on the agreed scope. Request a custom plan." }],
    seo: { title: "Social Media Management Sri Lanka | CHAJEE", description: "Social media management in Sri Lanka: strategy, content planning, creative development, publishing, monitoring and reporting. Custom plans." },
  },
  /* ------------------------------ Digital ----------------------------- */
  {
    slug: "meta-pixel-conversion-tracking",
    name: "Meta Pixel & conversion tracking",
    category: "digital",
    pricing: "custom",
    visual: "pixel",
    summary: "Track customer actions and measure advertising performance.",
    intro: "Know which ads bring sales and enquiries by tracking customer actions on your website.",
    suitableFor: "Businesses with a website that run, or plan to run, Meta ads.",
    goals: ["sales"],
    keywords: ["pixel", "tracking", "conversion api", "capi", "analytics", "measure"],
    deliverables: ["Scope agreed during your consultation"],
    exclusions: ["Advertising budget", "Website development"],
    materials: ["Website platform details", "Partner access to Business Manager and website — never your password"],
    materialsProposed: true,
    faqs: [],
    seo: { title: "Meta Pixel & Conversion Tracking Setup Sri Lanka | CHAJEE", description: "Track customer actions and measure advertising performance with Meta Pixel and conversion tracking. Request a custom plan." },
  },
  {
    slug: "digital-marketing-audits",
    name: "Digital marketing audits",
    category: "digital",
    pricing: "custom",
    visual: "audit",
    summary: "Identify performance gaps and new growth opportunities.",
    intro: "A review of your current marketing to find what is holding results back and where to grow next.",
    suitableFor: "Businesses with ads that are not performing as expected.",
    goals: ["unsure", "sales", "enquiries"],
    keywords: ["audit", "review", "poor results", "not working", "analysis", "check"],
    deliverables: ["Scope agreed during your consultation"],
    exclusions: ["Implementation of recommendations (quoted separately)"],
    materials: ["Read-only access to ad accounts and analytics — never your password"],
    materialsProposed: true,
    faqs: [],
    seo: { title: "Digital Marketing Audit Sri Lanka | CHAJEE", description: "Identify performance gaps and new growth opportunities with a digital marketing audit from CHAJEE. Request a custom plan." },
  },
  {
    slug: "video-editing-reels",
    name: "Video editing & reel creation",
    category: "digital",
    pricing: "custom",
    visual: "video",
    summary: "Engaging video content designed for digital audiences.",
    intro: "Short-form videos and reels edited for social media and advertising.",
    suitableFor: "Brands that want scroll-stopping video for reels, TikTok and ads.",
    goals: ["social", "design"],
    keywords: ["video", "reels", "tiktok", "editing", "short video"],
    deliverables: ["Scope agreed during your consultation"],
    exclusions: ["Advertising budget", "Filming (unless agreed)"],
    materials: ["Raw video clips", "Logo, music preferences and references"],
    materialsProposed: true,
    faqs: [],
    seo: { title: "Video Editing & Reel Creation Sri Lanka | CHAJEE", description: "Engaging video content and reels designed for digital audiences. Request a custom plan from CHAJEE." },
  },
  /* ------------------------------ Design ------------------------------ */
  {
    slug: "graphic-design",
    name: "Graphic design",
    category: "graphic-design",
    pricing: "fixed",
    items: designItems,
    visual: "palette",
    summary: "Professional marketing visuals for digital and print platforms.",
    intro: "Social posts, ad artwork, flyers, banners, menus and more — priced per design.",
    suitableFor: "Any business that needs professional artwork, one design at a time.",
    goals: ["design", "social"],
    keywords: ["design", "artwork", "post", "flyer", "banner", "menu", "business card", "invitation", "carousel", "catalogue", "company profile"],
    deliverables: ["Design for the selected format"],
    exclusions: ["Ad setup and management", "Advertising budget"],
    materials: DESIGN_MATERIALS,
    materialsProposed: true,
    notes: ["Exact revision limits, delivery timelines and source-file terms require approval."],
    faqs: [],
    seo: { title: "Graphic Design Services Sri Lanka | CHAJEE", description: "Professional graphic design in Sri Lanka from LKR 1,500: social media posts, ad artwork, flyers, banners, menus and carousels." },
  },
  {
    slug: "monthly-graphic-design-packages",
    name: "Monthly graphic design packages",
    category: "graphic-design",
    pricing: "pending",
    visual: "calendar",
    summary: "Consistent, brand-aligned creative designs every month.",
    intro: "A steady flow of brand-aligned designs each month. Current pricing is being confirmed.",
    suitableFor: "Brands posting regularly that need consistent monthly artwork.",
    goals: ["social", "design"],
    keywords: ["monthly design", "design package", "posts every month", "retainer"],
    deliverables: ["Scope agreed during your consultation"],
    exclusions: ["Ad setup and management", "Advertising budget"],
    materials: DESIGN_MATERIALS,
    materialsProposed: true,
    faqs: [],
    seo: { title: "Monthly Graphic Design Packages Sri Lanka | CHAJEE", description: "Consistent, brand-aligned creative designs every month. Request a quote from CHAJEE." },
  },
  {
    slug: "brand-identity-packaging",
    name: "Brand identity & packaging",
    category: "brand-packaging",
    pricing: "fixed",
    items: brandItems,
    visual: "brand",
    summary: "Create a distinctive and memorable visual identity.",
    intro: "Logos, packaging and complete brand identity kits.",
    suitableFor: "New businesses and brands ready for a professional identity.",
    goals: ["design"],
    keywords: ["logo", "branding", "brand identity", "packaging", "label", "colours", "fonts"],
    deliverables: ["Logo, packaging or brand identity (logo, colours, fonts, basic guidelines)"],
    exclusions: ["Ad setup and management", "Printing"],
    materials: ["Business name and story", "Products and target customers", "Styles you like (references)", "Packaging dimensions (for packaging)"],
    materialsProposed: true,
    notes: ["Exact revision limits, delivery timelines and source-file terms require approval."],
    faqs: [],
    seo: { title: "Logo & Brand Identity Design Sri Lanka | CHAJEE", description: "Logo design from LKR 5,000, packaging from LKR 7,500 and complete brand identity from LKR 20,000 in Sri Lanka." },
  },
  {
    slug: "ai-product-visuals",
    name: "AI product visuals",
    category: "graphic-design",
    pricing: "fixed",
    items: aiVisualItems,
    visual: "ai",
    summary: "Creative product and lifestyle visuals for modern brands.",
    intro: "Turn simple product photos into creative product and lifestyle visuals.",
    suitableFor: "Online stores that need better product images without a photoshoot.",
    goals: ["design", "sales"],
    keywords: ["ai", "product photo", "product visual", "lifestyle", "photoshoot", "images"],
    deliverables: ["Creative product visual"],
    exclusions: ["Ad setup and management"],
    materials: ["Clear product photo on a plain background", "Style or scene references"],
    materialsProposed: true,
    notes: ["Exact revision limits, delivery timelines and source-file terms require approval."],
    faqs: [],
    seo: { title: "AI Product Visuals Sri Lanka | CHAJEE", description: "Creative AI product and lifestyle visuals for modern brands, from LKR 2,500 per visual." },
  },
  /* --------------------------- Consultation --------------------------- */
  {
    slug: "marketing-consultation-training",
    name: "Marketing consultation & training",
    category: "consultation",
    pricing: "pending",
    visual: "mentor",
    summary: "Practical strategies and professional marketing guidance.",
    intro: "One-to-one guidance and training for business owners and teams. Current pricing is being confirmed.",
    suitableFor: "Owners and teams who want to understand and run their own marketing.",
    goals: ["unsure"],
    keywords: ["consultation", "training", "learn", "advice", "strategy", "coaching"],
    deliverables: ["Scope agreed during your consultation"],
    exclusions: ["Campaign management"],
    materials: ["Your current marketing challenges and goals"],
    materialsProposed: true,
    faqs: [],
    seo: { title: "Digital Marketing Consultation & Training Sri Lanka | CHAJEE", description: "Practical marketing strategies and professional guidance for business owners. Request a quote from CHAJEE." },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug) ?? null;
}

export function categoryLabel(id: CategoryId) {
  return categories.find((c) => c.id === id)?.label ?? id;
}

export function servicesForGoal(goal: GoalId) {
  return services.filter((s) => s.goals.includes(goal));
}
