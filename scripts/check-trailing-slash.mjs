#!/usr/bin/env node
/**
 * Fail the build if a directory page is emitted without a trailing slash.
 * File URLs (.pdf, .xml, .png and similar) are allowed without a slash.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = "https://robinandradish.co.uk";
const root = fileURLToPath(new URL("..", import.meta.url));

function pagePath(path) {
  const raw = path.trim();
  if (!raw) return "/";
  if (/^(#|mailto:|tel:|javascript:|data:)/i.test(raw)) return raw;
  if (/^https?:\/\//i.test(raw)) {
    const url = new URL(raw);
    if (url.origin !== SITE) return raw;
    const next = pagePath(`${url.pathname}${url.search}${url.hash}`);
    return `${SITE}${next}`;
  }
  const match = raw.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
  const pathname = match?.[1] ?? raw;
  const search = match?.[2] ?? "";
  const hash = match?.[3] ?? "";
  const prefixed = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (prefixed !== "/" && /\.[a-z0-9]+$/i.test(prefixed)) {
    return `${prefixed}${search}${hash}`;
  }
  const slashed = prefixed.endsWith("/") ? prefixed : `${prefixed}/`;
  return `${slashed}${search}${hash}`;
}

const cases = [
  ["", "/"],
  ["/", "/"],
  ["/birds", "/birds/"],
  ["/birds/", "/birds/"],
  ["/birds/blue-tit", "/birds/blue-tit/"],
  ["/robin-radish-sowing-chart-A3.pdf", "/robin-radish-sowing-chart-A3.pdf"],
  ["/sitemap.xml", "/sitemap.xml"],
  ["https://robinandradish.co.uk", "https://robinandradish.co.uk/"],
  ["https://robinandradish.co.uk/birds", "https://robinandradish.co.uk/birds/"],
  ["https://www.etsy.com/uk/listing/1", "https://www.etsy.com/uk/listing/1"],
  ["/birds?x=1", "/birds/?x=1"],
  ["#content", "#content"],
  ["mailto:hi@example.com", "mailto:hi@example.com"],
];

let failed = 0;
for (const [input, expected] of cases) {
  const got = pagePath(input);
  if (got !== expected) {
    console.error(`pagePath(${JSON.stringify(input)}) => ${JSON.stringify(got)}, expected ${JSON.stringify(expected)}`);
    failed += 1;
  }
}

const outDir = join(root, "out");
if (!existsSync(outDir)) {
  if (failed) process.exit(1);
  console.log("pagePath checks passed (no out/ directory to scan).");
  process.exit(0);
}

const issues = [];

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(path);
      continue;
    }
    if (entry.name === "sitemap.xml") {
      const xml = readFileSync(path, "utf8");
      for (const loc of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        const url = loc[1];
        const pathname = new URL(url).pathname;
        if (!/\.[a-z0-9]+$/i.test(pathname) && !pathname.endsWith("/")) {
          issues.push(`${path}: sitemap loc ${url}`);
        }
      }
      continue;
    }
    if (extname(entry.name) !== ".html") continue;
    const html = readFileSync(path, "utf8");
    const rel = path.slice(root.length + 1);
    for (const tag of html.matchAll(/<link[^>]+rel=["']canonical["'][^>]*>/gi)) {
      const href = tag[0].match(/href=["']([^"']+)["']/i)?.[1];
      if (href && pagePath(href) !== href) issues.push(`${rel}: canonical ${href}`);
    }
    for (const tag of html.matchAll(/<meta[^>]+property=["']og:url["'][^>]*>/gi)) {
      const content = tag[0].match(/content=["']([^"']+)["']/i)?.[1];
      if (content && pagePath(content) !== content) issues.push(`${rel}: og:url ${content}`);
    }
    for (const script of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
      for (const url of script[1].matchAll(/https:\/\/robinandradish\.co\.uk[^"\\<\s]*/g)) {
        const value = url[0];
        try {
          const parsed = new URL(value);
          if (!/\.[a-z0-9]+$/i.test(parsed.pathname) && !parsed.pathname.endsWith("/")) {
            issues.push(`${rel}: JSON-LD ${value}`);
          }
        } catch {
          issues.push(`${rel}: JSON-LD unparseable ${value}`);
        }
      }
    }
    for (const href of html.matchAll(/\b(?:href)=["']([^"']+)["']/gi)) {
      const value = href[1];
      if (/^(#|mailto:|tel:|javascript:|data:)/i.test(value)) continue;
      if (value.startsWith("http") && !value.startsWith(SITE)) continue;
      const abs = value.startsWith("http") ? value : new URL(value, SITE + "/").toString();
      let pathname;
      try {
        pathname = new URL(abs).pathname;
      } catch {
        continue;
      }
      if (/\.[a-z0-9]+$/i.test(pathname)) continue;
      if (!pathname.endsWith("/")) issues.push(`${rel}: href ${value}`);
    }
  }
}

walk(outDir);

if (failed || issues.length) {
  for (const issue of issues) console.error(issue);
  console.error(`trailing-slash check failed: ${failed} helper tests, ${issues.length} build issues`);
  process.exit(1);
}
console.log("trailing-slash check passed.");
