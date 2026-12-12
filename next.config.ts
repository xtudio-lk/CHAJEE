import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds a static preview (used for the Phase 01 review link).
const isStaticExport = process.env.STATIC_EXPORT === "1";

// The artifact viewer serves files under a path prefix, so the preview build sets a basePath.
const basePath = process.env.PREVIEW_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  basePath,
  // Review build: swap next/link for plain <a> tags pointing at real files.
  reactStrictMode: true,
  trailingSlash: true,
  poweredByHeader: false,
  ...(isStaticExport ? { output: "export" as const, images: { unoptimized: true } } : {}),
};

export default nextConfig;
