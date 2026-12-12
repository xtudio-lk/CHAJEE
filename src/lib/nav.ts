/** Static review build: links point at real files and work under any path prefix. */
export const plainLinks = process.env.NEXT_PUBLIC_PLAIN_LINKS === "1";

declare global {
  interface Window {
    __CHJB?: string;
  }
}

export function toFileHref(h: string) {
  if (!plainLinks || !h.startsWith("/")) return h;
  const m = h.match(/^([^?#]*)(.*)$/)!;
  let p = m[1];
  if (p.endsWith("/")) p += "index.html";
  const base = typeof window === "undefined" ? "/__CHJBASE__" : (window.__CHJB ?? "");
  return base + p + m[2];
}

/** Navigate to an app path (router in production, full page load in the review build). */
export function go(router: { push: (h: string) => void }, path: string) {
  if (plainLinks) window.location.href = toFileHref(path);
  else router.push(path);
}
