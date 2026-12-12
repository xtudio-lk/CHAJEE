/**
 * Core business information. Source: CHAJEE Final Content & Visual Design Guide
 * (Dec 2026). Single source for header, footer, structured data and forms.
 */
export const business = {
  name: "CHAJEE",
  legalName: "CHAJEE",
  domain: "www.chajee.lk",
  founded: 2022,
  country: "Sri Lanka",
  tagline: "Fueling brands with smart strategy.",
  description:
    "Performance-driven advertising, creative solutions and strategic marketing for ambitious brands in Sri Lanka and beyond.",
  contact: {
    // Verify before publication (PDF p.13).
    email: "hello.chajee@gmail.com",
    phone: { display: "+94 71 775 1587", href: "tel:+94717751587" },
    whatsapp: { display: "+94 70 336 6369", href: "https://wa.me/94703366369" },
    verified: false,
  },
  /** Only active, approved profiles. None supplied yet. */
  social: [] as { label: string; href: string }[],
  timezone: "Asia/Colombo",
} as const;

export const founder = {
  name: "C. J. Hapuarachchige",
  role: "Founder & CEO",
  credentials: [
    "B.Sc. Marketing Management (Special), USJP",
    "CPD UK certified",
    "Paid media strategist",
  ],
  /** Approved portrait not supplied yet. */
  portrait: null as null | { src: string; alt: string },
  statementHeading: "Growth begins with the right strategy.",
  // Approved founder statement (PDF p.10) — reproduced exactly.
  statement: [
    "I founded CHAJEE with a clear vision - to help businesses grow through smarter marketing, meaningful creativity and measurable performance.",
    "I believe every business, regardless of its size, deserves access to professional marketing strategies that create real value. At CHAJEE, our commitment is to understand your business, challenge conventional approaches and continuously work towards better results.",
    "Our success is built on the growth of the brands that trust us.",
  ],
  excerpt:
    "I believe every business, regardless of its size, deserves access to professional marketing strategies that create real value.",
  vision:
    "To become a trusted global marketing partner, empowering businesses to achieve sustainable growth through innovation, creativity and performance-driven strategies.",
  mission:
    "To deliver strategic, transparent and results-focused marketing solutions that help businesses maximize their potential and build lasting success.",
} as const;

/** About copy (PDF p.3, approved). */
export const about = {
  heading: "Your strategic partner in business growth.",
  paragraphs: [
    "Founded in 2022, CHAJEE is a Sri Lanka-based performance marketing and creative agency helping ambitious businesses grow through strategic advertising, creative solutions and data-driven marketing.",
    "We work with startups, growing businesses and established brands across diverse industries, delivering tailored marketing solutions aligned with their business objectives.",
    "Our approach goes beyond running advertisements. We focus on understanding businesses, improving advertising efficiency and building sustainable growth through strategy, creativity and continuous optimization.",
  ],
} as const;

/**
 * Business statistics (PDF p.3). Must be verified before public display.
 * `verified: false` hides each figure in public mode.
 */
export const stats = [
  {
    id: "brands",
    value: 100,
    prefix: "",
    suffix: "+",
    label: "Brands worked with",
    note: "Since 2022",
    verified: false,
  },
  {
    id: "spend",
    value: 100,
    prefix: "LKR ",
    suffix: "M+",
    label: "Advertising spend managed",
    note: "Across client ad accounts",
    verified: false,
  },
  {
    id: "roas",
    value: 10,
    prefix: "",
    suffix: "X+",
    label: "Selected eCommerce return achieved",
    note: "A selected result, not an average or a guarantee.",
    verified: false,
  },
] as const;

/**
 * Client logos (PDF p.5). Names only — official logo files and permission
 * have not been supplied, so the section is hidden in public mode.
 */
export const clientBrands = [
  "Sketch Co.",
  "Peachez",
  "Outfit.lk",
  "Luzzio",
  "White Rose Organics",
  "Rome Beauty",
  "Surya ProShield",
  "Genevibes",
  "Brisbane Training & Consulting – Qatar",
  "Knitty Gritty",
  "Meraki",
  "Signet",
].map((name) => ({ name, logo: null as null | string, approved: false }));

/** Why CHAJEE (PDF p.8). */
export const advantages = [
  { title: "Performance comes first", text: "We focus on the metrics that matter - sales, qualified leads, conversions and return on advertising investment." },
  { title: "Strategy before execution", text: "Every campaign starts with understanding your business, audience, market and growth objectives." },
  { title: "Data-driven decisions", text: "We use real performance data to identify opportunities, optimize campaigns and improve advertising efficiency." },
  { title: "Creative that converts", text: "Our creative approach combines compelling messaging, strategic design and continuous testing." },
  { title: "Transparent & flexible pricing", text: "Clear service packages, defined deliverables and flexible solutions aligned with your business needs." },
  { title: "Continuous optimization", text: "We go beyond campaign setup with ongoing monitoring, testing and performance improvements through our management packages." },
  { title: "Clear communication & reporting", text: "Stay informed through structured performance reports, progress updates and strategy discussions." },
  { title: "Built for long-term growth", text: "We focus on building sustainable marketing strategies that evolve alongside your business." },
] as const;
