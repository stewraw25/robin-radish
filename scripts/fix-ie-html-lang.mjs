#!/usr/bin/env node
/**
 * Static export uses one root layout, so every HTML file is emitted with
 * <html lang="en-GB">. Ireland pages already have the right hreflang, Open Graph
 * locale and article inLanguage; this pass sets the document language to en-IE
 * so crawlers that read the html lang attribute match those signals.
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ROOT = new URL("../out/ie", import.meta.url);
const FROM = /(<html\b[^>]*\slang=")en-GB(")/;
const TO = "$1en-IE$2";

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(path)));
    else if (entry.name.endsWith(".html")) out.push(path);
  }
  return out;
}

const files = await htmlFiles(ROOT.pathname);
if (files.length === 0) {
  console.error("fix-ie-html-lang: no HTML files under out/ie");
  process.exit(1);
}
let changed = 0;
for (const file of files) {
  const before = await readFile(file, "utf8");
  if (!FROM.test(before)) {
    if (!/\slang="en-IE"/.test(before)) {
      console.error(`fix-ie-html-lang: ${file} has no en-GB or en-IE html lang`);
      process.exit(1);
    }
    continue;
  }
  const after = before.replace(FROM, TO);
  if (after !== before) {
    await writeFile(file, after);
    changed += 1;
  }
}
console.log(`fix-ie-html-lang: set en-IE on ${changed} of ${files.length} Ireland HTML files`);
if (changed === 0 && files.every) {
  // already patched is fine on a re-run after a previous pass in the same out/
}
