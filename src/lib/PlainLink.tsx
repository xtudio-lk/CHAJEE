"use client";

/**
 * Used ONLY by the static review build (PLAIN_LINKS=1), selected by src/lib/AppLink.tsx.
 * Renders ordinary <a> tags pointing at real files (…/index.html), so the preview works
 * under any hosting path prefix. The production site uses next/link as normal.
 */
import { forwardRef } from "react";
import { toFileHref } from "./nav";

type Props = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string | { pathname?: string; query?: Record<string, string>; hash?: string };
  prefetch?: unknown;
  replace?: unknown;
  scroll?: unknown;
  shallow?: unknown;
  passHref?: unknown;
  legacyBehavior?: unknown;
};

const PlainLink = forwardRef<HTMLAnchorElement, Props>(function PlainLink(
  { href, prefetch: _p, replace: _r, scroll: _s, shallow: _sh, passHref: _ph, legacyBehavior: _l, ...rest },
  ref,
) {
  const h =
    typeof href === "string"
      ? href
      : `${href.pathname ?? ""}${href.query ? `?${new URLSearchParams(href.query)}` : ""}${href.hash ?? ""}`;
  return <a ref={ref} href={toFileHref(h)} {...rest} />;
});

export default PlainLink;
