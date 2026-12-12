// Runs after `next build` (static export): defers the legacy nomodule polyfill and
// records the SHA-256 of every inline <script> per page, so the Worker can send a CSP
// that allows exactly those scripts and nothing else.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
const manifest = {};

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith(".html")) handle(p);
  }
}

function route(file) {
  const rel = "/" + relative(OUT, file).split(sep).join("/");
  return rel.endsWith("/index.html") ? rel.slice(0, -"index.html".length) : rel;
}

function handle(file) {
  let html = readFileSync(file, "utf8");
  html = html.replace(/<script src="([^"]+)" noModule="">/g, '<script src="$1" noModule="" defer="">');
  writeFileSync(file, html);
  const hashes = new Set();
  for (const m of html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
    hashes.add(`'sha256-${createHash("sha256").update(m[1], "utf8").digest("base64")}'`);
  }
  manifest[route(file)] = [...hashes].join(" ");
}

walk(OUT);
mkdirSync("worker", { recursive: true });
writeFileSync("worker/csp-manifest.json", JSON.stringify(manifest));
console.log(`CSP hashes recorded for ${Object.keys(manifest).length} pages`);
