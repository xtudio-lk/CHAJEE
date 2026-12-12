import { flags } from "@/config/site";

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: "Pricing", href: "/#pricing" },
  ...(flags.insightsPublished ? [{ label: "Insights", href: "/insights/" }] : []),
];
