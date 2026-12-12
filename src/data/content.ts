/**
 * Homepage & shared marketing content. Rewritten copy is PROPOSED and needs
 * client approval; factual answers follow the PDF.
 */
import type { GoalId } from "./services";

export const faqs = {
  /** Shown first on the homepage (prioritised). */
  primary: [
    {
      q: "How much does advertising cost?",
      a: "There are two parts. Our service fee: one-time ad setups start at LKR 1,500, 14-day management at LKR 6,000 and monthly management at LKR 35,000. Your advertising budget is separate and is set by you.",
    },
    {
      q: "Is the advertising budget included in your service fee?",
      a: "No. Advertising budgets are separate from CHAJEE service charges.",
    },
    {
      q: "Can you guarantee sales or 10X ROAS?",
      a: "No. Our 90-day growth framework aims to achieve 10X ROAS for eligible eCommerce businesses. Results depend on business and market factors and are not guaranteed.",
    },
    {
      q: "What is the difference between one-time ads and monthly ad management?",
      a: "One-time services focus on professional campaign setup. Monthly management includes ongoing strategy, creative testing, optimization and reporting according to the selected package.",
    },
    {
      q: "How do I pay?",
      a: "For fixed-price services, select your service from our service catalog, complete the order form, make the bank transfer and upload your payment receipt for verification. Monthly service fees are paid in advance under the service agreement.",
    },
    {
      q: "How do I get started?",
      a: "Book a strategy meeting through our website. We will discuss your business objectives and recommend a suitable package before confirming the service agreement.",
    },
  ],
  more: [
    {
      q: "What services does CHAJEE offer?",
      a: "We provide performance marketing, Meta and Google advertising, social media management, graphic design and creative marketing solutions.",
    },
    {
      q: "Does CHAJEE handle customer inquiries and sales?",
      a: "No. Customer inquiries, WhatsApp replies, sales follow-ups and order processing remain the client’s responsibility.",
    },
  ],
};

/** How we work — 3 customer-facing stages (proposed). */
export const stages = [
  { n: "01", title: "Understand", text: "We learn about your business, customers and goals.", tag: "Business research" },
  { n: "02", title: "Create", text: "We build your strategy, design your ads and launch your campaigns.", tag: "Creative development" },
  { n: "03", title: "Improve", text: "We track performance, test new ideas and improve your results.", tag: "Performance optimization" },
];

/** Original 5-step process (PDF p.9). */
export const fullProcess = [
  { title: "Discover & understand", text: "We analyze your business, products, audience, competitors and existing marketing performance." },
  { title: "Plan & strategize", text: "We develop a customized advertising strategy, define performance targets and allocate your budget effectively." },
  { title: "Create & launch", text: "We develop strategic creatives, build targeted campaigns and implement conversion tracking." },
  { title: "Test & optimize", text: "We continuously evaluate campaign performance, test creatives and improve advertising efficiency." },
  { title: "Scale & grow", text: "We scale high-performing campaigns while focusing on profitability and sustainable business growth." },
];

/** 90-day framework (PDF p.9). */
export const ninetyDays = [
  { label: "Month 01", title: "Build the foundation", text: "Account audit, tracking verification, audience research, creative testing and baseline performance measurement." },
  { label: "Month 02", title: "Improve advertising efficiency", text: "Identify winning creatives, optimize campaigns, refine targeting and improve conversion performance." },
  { label: "Month 03", title: "Optimize and scale", text: "Strengthen high-performing campaigns and work towards achieving the 10X ROAS objective." },
  { label: "Beyond 90 days", title: "Sustainable sales growth", text: "Strategically increase advertising investment while maintaining healthy returns and focusing on long-term profitability." },
];

export const roasTargetNote =
  "10X ROAS is a performance target for eligible eCommerce businesses, not a promise. It depends on business conditions, advertising budget, product demand, website conversion rates and market competition. Results are not guaranteed.";

/** Goal selector recommendations. Each entry points at a service slug (+ optional fixed item). */
export type GoalRec = { slug: string; label: string; itemId?: string; plan?: boolean };
export const goalRecommendations: Record<GoalId, { headline: string; recs: GoalRec[] }> = {
  sales: {
    headline: "Bring buyers to your online store.",
    recs: [
      { slug: "ecommerce-sales-ads", label: "eCommerce advertising" },
      { slug: "one-time-ads-setup", label: "Website sales campaign setup", itemId: "setup-website-sales" },
      { slug: "meta-pixel-conversion-tracking", label: "Conversion tracking" },
    ],
  },
  enquiries: {
    headline: "Get more people asking about your service.",
    recs: [
      { slug: "lead-generation-ads", label: "Lead generation advertising" },
      { slug: "google-ads-management", label: "Google advertising" },
    ],
  },
  messages: {
    headline: "Start more conversations with buyers.",
    recs: [
      { slug: "whatsapp-message-ads", label: "WhatsApp advertising" },
      { slug: "instagram-dm-ads", label: "Instagram DM advertising" },
    ],
  },
  social: {
    headline: "Show up consistently, every week.",
    recs: [
      { slug: "social-media-management", label: "Social media management" },
      { slug: "monthly-graphic-design-packages", label: "Monthly graphic design" },
      { slug: "video-editing-reels", label: "Video and reel creation" },
    ],
  },
  design: {
    headline: "Look as good as your product.",
    recs: [
      { slug: "graphic-design", label: "Graphic design" },
      { slug: "brand-identity-packaging", label: "Brand identity", itemId: "design-brand-identity" },
      { slug: "ai-product-visuals", label: "AI product visuals" },
      { slug: "brand-identity-packaging", label: "Packaging design", itemId: "design-packaging" },
    ],
  },
  unsure: {
    headline: "Let’s work it out together.",
    recs: [],
  },
};

/** Illustrative hero examples. NOT client results. All maths must hold. */
export const heroScenarios = {
  sales: {
    tab: "Online sales",
    spend: 50000,
    weeks: [9, 11, 12, 15, 16, 17, 19, 21], // orders per week → 120
    unitValue: 2500, // average order value (LKR)
    metrics: [
      { key: "spend", label: "Ad spend", value: "LKR 50,000" },
      { key: "visitors", label: "Website visitors", value: "6,000" },
      { key: "orders", label: "Online orders", value: "120" },
      { key: "revenue", label: "Sales revenue", value: "LKR 300,000" },
    ],
    headline: { label: "ROAS", value: "6x", tip: "6x ROAS means generating LKR 6 in sales revenue for every LKR 1 spent on advertising (300,000 ÷ 50,000)." },
    series: "Sales revenue",
    toast: { title: "New order", text: "LKR 2,500 · website" },
    caption: "LKR 50,000 in ads → 120 orders → LKR 300,000 in sales revenue.",
    footnote: "Sales revenue is not profit. Profit depends on product costs, delivery and other expenses.",
  },
  leads: {
    tab: "Leads",
    spend: 35000,
    weeks: [12, 14, 16, 17, 19, 20, 21, 21], // → 140
    unitValue: 1,
    metrics: [
      { key: "spend", label: "Ad spend", value: "LKR 35,000" },
      { key: "visitors", label: "Form views", value: "3,500" },
      { key: "orders", label: "Customer enquiries", value: "140" },
      { key: "revenue", label: "Cost per enquiry", value: "LKR 250" },
    ],
    headline: { label: "Cost per enquiry", value: "LKR 250", tip: "Cost per enquiry is your ad spend divided by enquiries received: 35,000 ÷ 140 = LKR 250." },
    series: "Enquiries",
    toast: { title: "New enquiry", text: "Lead form · Colombo" },
    caption: "LKR 35,000 in ads → 140 customer enquiries.",
    footnote: "An enquiry is not a sale. How many become customers depends on your follow-up.",
  },
  messages: {
    tab: "Messages",
    spend: 35000,
    weeks: [26, 30, 33, 35, 37, 38, 40, 41], // → 280
    unitValue: 1,
    metrics: [
      { key: "spend", label: "Ad spend", value: "LKR 35,000" },
      { key: "visitors", label: "People reached", value: "38,000" },
      { key: "orders", label: "Conversations started", value: "280" },
      { key: "revenue", label: "Cost per conversation", value: "LKR 125" },
    ],
    headline: { label: "Cost per message", value: "LKR 125", tip: "Cost per conversation is ad spend divided by conversations started: 35,000 ÷ 280 = LKR 125." },
    series: "Conversations",
    toast: { title: "New WhatsApp message", text: "“Is this available in black?”" },
    caption: "LKR 35,000 in ads → 280 WhatsApp conversations.",
    footnote: "Replying to messages and closing sales stays with your team.",
  },
} as const;
export type HeroKey = keyof typeof heroScenarios;
