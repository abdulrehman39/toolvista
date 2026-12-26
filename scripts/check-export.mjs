// Run with node scripts/check-export.mjs after npm run build.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";

const origin = "https://toolvista.app";
const read = (path) => readFileSync("out/" + path, "utf8");
const urls = [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (m) => m[1],
);
const pages = readdirSync("out", { recursive: true })
  .filter((f) => f.endsWith(".html") && f !== "404.html")
  .map((f) =>
    f === "index.html"
      ? origin
      : origin + "/" + f.replaceAll("\\", "/").slice(0, -5),
  );
assert.ok(pages.length > 0);
assert.deepEqual(
  [...urls].sort(),
  pages.sort(),
  "Sitemap and exported routes differ",
);
assert.ok(read("robots.txt").includes("Sitemap: " + origin + "/sitemap.xml"));
assert.doesNotMatch(read("robots.txt"), /^Disallow:\s*\/\s*$/im);
for (const icon of JSON.parse(read("manifest.json")).icons) {
  assert.ok(existsSync("out" + icon.src), icon.src);
}
const titles = new Set();
const descriptions = new Set();
let links = 0;
for (const url of urls) {
  const html = read(
    url === origin ? "index.html" : url.slice(origin.length + 1) + ".html",
  );
  const one = (pattern) => {
    const matches = [...html.matchAll(pattern)];
    assert.equal(matches.length, 1, url + " " + pattern);
    return matches[0][1];
  };
  one(/<h1\b/g);
  const title = one(/<title>([^<]+)<\/title>/g);
  const description = one(/<meta name="description" content="([^"]+)"/g);
  assert.ok(!titles.has(title) && !descriptions.has(description), url);
  titles.add(title);
  descriptions.add(description);
  assert.equal(one(/<link rel="canonical" href="([^"]+)"/g), url);
  assert.equal(one(/<meta property="og:url" content="([^"]+)"/g), url);
  assert.doesNotMatch(html, /<meta name="robots"[^>]*noindex/i);
  for (const [, data] of html.matchAll(
    /<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs,
  )) {
    JSON.parse(data);
  }
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const target = new URL(href, url);
    if (target.origin !== origin) continue;
    const path = target.pathname;
    assert.ok(
      path === "/" || urls.includes(origin + path) || existsSync("out" + path),
      url + " -> " + href,
    );
    links++;
  }
}
const publisher = read("index.html").match(
  /<meta name="google-adsense-account" content="ca-(pub-\d{16})"/,
)?.[1];
assert.equal(existsSync("out/ads.txt"), Boolean(publisher));
if (publisher) {
  assert.notEqual(publisher, "pub-0000000000000000");
  assert.ok(read("ads.txt").includes("google.com, " + publisher + ", DIRECT,"));
}
console.log("Verified", urls.length, "pages and", links, "internal links.");
