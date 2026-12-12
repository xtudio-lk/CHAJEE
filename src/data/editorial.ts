/**
 * CMS-ready editorial collections. All are EMPTY until real, approved content
 * is supplied. Sections that read from these hide themselves when empty.
 *
 * `layoutSamples` exist only so the client can review the page layouts in the
 * preview build. They are never rendered in public mode.
 */
import { isPreview } from "@/config/site";

export type Article = {
  slug: string;
  title: string;
  category: "Marketing strategies" | "Educational content" | "Case studies" | "Industry updates" | "Business growth";
  author: string;
  date: string; // ISO
  excerpt: string;
  readMinutes: number;
  body: { h?: string; p: string }[];
  seo?: { title: string; description: string };
  published: boolean;
  sample?: boolean;
};

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  period: string;
  challenge: string;
  strategy: string;
  metrics: { label: string; value: string }[];
  published: boolean;
  sample?: boolean;
};

export type PortfolioItem = {
  id: string;
  title: string;
  kind: "Product visual" | "Campaign artwork" | "Branding" | "Social ad" | "Video";
  shape: "tall" | "wide" | "square";
  published: boolean;
};

/** Real articles go here (Phase 06 moves this to the CMS). */
const articles: Article[] = [];
const caseStudies: CaseStudy[] = [];
const portfolio: PortfolioItem[] = [];

const SAMPLE_TEXT = "Layout preview text. This block shows where the article content will sit once an approved article is published.";

const layoutSampleArticles: Article[] = [
  {
    slug: "layout-preview",
    title: "Article title appears here across one or two lines",
    category: "Marketing strategies",
    author: "CHAJEE",
    date: "2026-12-12",
    excerpt: "A short excerpt summarising the article appears here.",
    readMinutes: 5,
    body: [
      { p: SAMPLE_TEXT },
      { h: "Section heading", p: SAMPLE_TEXT },
      { h: "Another section heading", p: SAMPLE_TEXT },
    ],
    published: false,
    sample: true,
  },
];

const layoutSampleCaseStudies: CaseStudy[] = [
  {
    slug: "layout-preview",
    client: "Client name",
    industry: "Industry",
    period: "Time period",
    challenge: "The business challenge will be described here.",
    strategy: "The strategy CHAJEE used will be described here.",
    metrics: [
      { label: "Verified ad spend", value: "Pending" },
      { label: "Verified revenue", value: "Pending" },
      { label: "ROAS", value: "Pending" },
      { label: "Cost per result", value: "Pending" },
    ],
    published: false,
    sample: true,
  },
];

const layoutSamplePortfolio: PortfolioItem[] = [
  { id: "p1", title: "Product visual", kind: "Product visual", shape: "tall", published: false },
  { id: "p2", title: "Campaign artwork", kind: "Campaign artwork", shape: "wide", published: false },
  { id: "p3", title: "Brand application", kind: "Branding", shape: "square", published: false },
  { id: "p4", title: "Short video", kind: "Video", shape: "tall", published: false },
  { id: "p5", title: "Social advertisement", kind: "Social ad", shape: "square", published: false },
];

export const publishedArticles = articles.filter((a) => a.published);
export const publishedCaseStudies = caseStudies.filter((c) => c.published);
export const publishedPortfolio = portfolio.filter((p) => p.published);

/** What the pages render: real content, or labelled layout samples in preview. */
export const articleList = publishedArticles.length ? publishedArticles : isPreview ? layoutSampleArticles : [];
export const caseStudyList = publishedCaseStudies.length ? publishedCaseStudies : isPreview ? layoutSampleCaseStudies : [];
export const portfolioList = publishedPortfolio.length ? publishedPortfolio : isPreview ? layoutSamplePortfolio : [];

export const insightCategories = ["All", "Marketing strategies", "Educational content", "Case studies", "Industry updates", "Business growth"] as const;
