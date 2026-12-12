// Serves the static export from ./out and adds security headers to every response.
import cspHashes from "./csp-manifest.json";

const SECURITY = {
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "Cross-Origin-Opener-Policy": "same-origin",
};

function csp(scriptHashes, https) {
  return [
    "default-src 'self'",
    `script-src 'self' ${scriptHashes}`.trim(),
    "style-src 'self'",
    // React renders a few layout values (widths, delays) as style attributes; no inline <style> blocks are allowed.
    "style-src-attr 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    https && "upgrade-insecure-requests",
  ].filter(Boolean).join("; ");
}

function hashesFor(pathname, status) {
  if (status === 404) return cspHashes["/404.html"] ?? "";
  const p = pathname.endsWith("/index.html") ? pathname.slice(0, -10) : pathname;
  return cspHashes[p] ?? cspHashes[p + "/"] ?? cspHashes[p + ".html"] ?? "";
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const res = await env.ASSETS.fetch(request);
    const headers = new Headers(res.headers);
    for (const [k, v] of Object.entries(SECURITY)) headers.set(k, v);

    if ((headers.get("content-type") || "").includes("text/html")) {
      headers.set("Content-Security-Policy", csp(hashesFor(url.pathname, res.status), url.protocol === "https:"));
      headers.set("Cache-Control", "public, max-age=0, must-revalidate");
    } else if (url.pathname.startsWith("/_next/static/")) {
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
    }
    // Preview hosts must never be indexed.
    if (url.hostname.endsWith(".workers.dev") || url.hostname.endsWith(".pages.dev")) {
      headers.set("X-Robots-Tag", "noindex, nofollow");
    }
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
  },
};
