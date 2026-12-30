import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const WEB_ROOT = path.resolve(import.meta.dirname, "..");
const OUT_DIR = path.join(WEB_ROOT, "out");
const ARTICLES_DIR = path.join(WEB_ROOT, "src", "content", "articles");
const SITE_URL = "https://thuviencaphe.com";
const PROD_MODE = process.argv.includes("--production");

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}
function warn(msg) {
  warnings.push(msg);
}

function decodeHtml(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
}

function walkHtmlFiles(dir, base = dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "_next") continue;
      results.push(...walkHtmlFiles(full, base));
    } else if (entry.name.endsWith(".html")) {
      const rel = path.relative(base, full).replace(/\\/g, "/");
      results.push({ full, rel });
    }
  }
  return results;
}

function relHtmlToRoute(rel) {
  if (rel === "index.html") return "/";
  if (rel === "404.html" || rel === "404/index.html") return "/404/";
  if (rel.endsWith("/index.html")) return "/" + rel.slice(0, -"/index.html".length) + "/";
  return "/" + rel;
}

function extractMeta(html, attrName, attrValue) {
  const regex = new RegExp(
    `<meta\\s+[^>]*${attrName}=["']${attrValue}["'][^>]*>`,
    "i"
  );
  const tag = html.match(regex)?.[0];
  if (!tag) return null;
  const content = tag.match(/content=["']([^"']*)["']/i)?.[1];
  return content !== undefined ? decodeHtml(content) : null;
}

function extractLinkHref(html, relValue) {
  const regex = new RegExp(
    `<link\\s+[^>]*rel=["']${relValue}["'][^>]*>`,
    "i"
  );
  const tag = html.match(regex)?.[0];
  if (!tag) return null;
  return tag.match(/href=["']([^"']*)["']/i)?.[1] ?? null;
}

function validateJsonLdObject(obj, route, idx) {
  if (!obj || typeof obj !== "object") {
    fail(`[${route}] JSON-LD #${idx} is not an object`);
    return;
  }
  if (!obj["@context"]) {
    fail(`[${route}] JSON-LD #${idx} missing @context`);
  }
  if (!obj["@type"] && !Array.isArray(obj["@graph"])) {
    fail(`[${route}] JSON-LD #${idx} missing @type or @graph`);
  }

  const checkUrls = (node, keyPath = "") => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) {
      node.forEach((item, i) => checkUrls(item, `${keyPath}[${i}]`));
      return;
    }
    for (const [k, v] of Object.entries(node)) {
      if (
        (k === "url" || k === "item" || k === "contentUrl") &&
        typeof v === "string" &&
        !v.startsWith("https://") &&
        !v.startsWith("http://")
      ) {
        fail(`[${route}] JSON-LD #${idx} has non-absolute ${k}: ${v}`);
      }
      if (v && typeof v === "object") {
        checkUrls(v, `${keyPath}.${k}`);
      }
    }
  };
  checkUrls(obj);
}

function targetExistsInOut(hrefPath) {
  const clean = hrefPath.split("#")[0].split("?")[0];
  if (!clean || clean === "/") return fs.existsSync(path.join(OUT_DIR, "index.html"));
  const trimmed = clean.replace(/^\/+/, "");
  const candidates = [
    path.join(OUT_DIR, trimmed),
    path.join(OUT_DIR, trimmed, "index.html"),
    path.join(OUT_DIR, trimmed.replace(/\/$/, ""), "index.html"),
  ];
  return candidates.some((p) => fs.existsSync(p));
}

if (!fs.existsSync(OUT_DIR)) {
  console.error("ERROR: out/ directory not found. Run `npm run build` first.");
  process.exit(1);
}

console.log(
  `Running SEO Quality Gate on web/out (${PROD_MODE ? "PRODUCTION" : "STAGING"} mode)...\n`
);

// 1. Check required root technical files
for (const requiredFile of [
  "robots.txt",
  "sitemap.xml",
  "rss.xml",
  "llms.txt",
  "og-default.jpg",
  "logo.png",
  "apple-touch-icon.png",
  "404.html",
]) {
  if (!fs.existsSync(path.join(OUT_DIR, requiredFile))) {
    fail(`Missing required build asset: out/${requiredFile}`);
  }
}

// 2. Validate robots.txt
const robotsPath = path.join(OUT_DIR, "robots.txt");
if (fs.existsSync(robotsPath)) {
  const robotsTxt = fs.readFileSync(robotsPath, "utf8");
  const isBlockedAll = /Disallow:\s*\/\s*$/m.test(robotsTxt);
  if (PROD_MODE && isBlockedAll) {
    fail("PRODUCTION CHECK FAILED: out/robots.txt still has `Disallow: /`!");
  }
  if (PROD_MODE && !robotsTxt.includes("Sitemap:")) {
    fail("PRODUCTION CHECK FAILED: out/robots.txt missing Sitemap directive.");
  }
  if (!PROD_MODE && !isBlockedAll) {
    warn("Staging mode notice: out/robots.txt allows crawling (SITE_INDEXABLE=true).");
  }
}

// 3. Validate sitemap.xml
const sitemapPath = path.join(OUT_DIR, "sitemap.xml");
const sitemapUrls = new Set();
if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, "utf8");
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (locs.length === 0) fail("out/sitemap.xml contains 0 URLs.");
  for (const loc of locs) {
    sitemapUrls.add(loc);
    if (!loc.startsWith(SITE_URL)) {
      fail(`Sitemap URL does not start with ${SITE_URL}: ${loc}`);
    }
    if (!loc.endsWith("/")) {
      fail(`Sitemap URL missing trailing slash: ${loc}`);
    }
    if (loc.includes("/mau-2/")) {
      fail(`Prototype route leaked into sitemap.xml: ${loc}`);
    }
    const routePath = loc.slice(SITE_URL.length) || "/";
    if (!targetExistsInOut(routePath)) {
      fail(`Sitemap URL does not exist in out/: ${loc}`);
    }
  }
}

// 4. Validate rss.xml
const rssPath = path.join(OUT_DIR, "rss.xml");
if (fs.existsSync(rssPath)) {
  const rss = fs.readFileSync(rssPath, "utf8");
  const itemCount = (rss.match(/<item>/g) ?? []).length;
  if (itemCount === 0) fail("out/rss.xml contains 0 <item> entries.");
}

// 5. Audit every HTML page in out/
const htmlFiles = walkHtmlFiles(OUT_DIR);
const seenTitles = new Map();
const seenDescs = new Map();

for (const { full, rel } of htmlFiles) {
  const route = relHtmlToRoute(rel);
  const isNotFound = route === "/404/";
  const isPrototype = route.startsWith("/mau-2/");

  if (isPrototype) {
    if (PROD_MODE) {
      fail(`PRODUCTION CHECK FAILED: Prototype route still exists in build: ${route}`);
    } else {
      warn(`Prototype route present in staging build (remove before Go-Live): ${route}`);
    }
    continue;
  }

  const html = fs.readFileSync(full, "utf8");

  // Title check
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const title = titleMatch ? decodeHtml(titleMatch[1]).trim() : "";
  if (!title) {
    fail(`[${route}] Missing <title> tag.`);
  } else if (!isNotFound) {
    if (title.length < 25) warn(`[${route}] Title quite short (${title.length} chars): "${title}"`);
    if (title.length > 60) {
      fail(`[${route}] Title too long (${title.length} > 60 chars): "${title}"`);
    }
    if (seenTitles.has(title)) {
      fail(`[${route}] Duplicate <title> with ${seenTitles.get(title)}: "${title}"`);
    } else {
      seenTitles.set(title, route);
    }
  }

  // Meta description check
  const desc = extractMeta(html, "name", "description");
  if (!desc) {
    fail(`[${route}] Missing meta description.`);
  } else if (!isNotFound) {
    if (desc.length < 115 || desc.length > 165) {
      fail(`[${route}] Meta description length out of 115-165 range (${desc.length} chars).`);
    }
    if (desc.toLowerCase().startsWith(title.toLowerCase())) {
      warn(`[${route}] Meta description opens by repeating the title verbatim.`);
    }
    if (seenDescs.has(desc)) {
      fail(`[${route}] Duplicate meta description with ${seenDescs.get(desc)}.`);
    } else {
      seenDescs.set(desc, route);
    }
  }

  // Robots check in production mode
  const metaRobots = extractMeta(html, "name", "robots") ?? "";
  if (PROD_MODE && !isNotFound && /noindex/i.test(metaRobots)) {
    fail(`[${route}] PRODUCTION CHECK FAILED: public page has noindex (${metaRobots}).`);
  }

  // Canonical check
  if (!isNotFound) {
    const canonical = extractLinkHref(html, "canonical");
    const expectedCanonical = `${SITE_URL}${route}`;
    if (!canonical) {
      fail(`[${route}] Missing canonical link.`);
    } else if (canonical !== expectedCanonical) {
      fail(`[${route}] Canonical mismatch: got "${canonical}", expected "${expectedCanonical}".`);
    }

    // OpenGraph & Twitter checks
    for (const prop of ["og:title", "og:description", "og:image", "og:url"]) {
      if (!extractMeta(html, "property", prop)) {
        fail(`[${route}] Missing ${prop} meta tag.`);
      }
    }
    for (const name of ["twitter:card", "twitter:image"]) {
      if (!extractMeta(html, "name", name)) {
        fail(`[${route}] Missing ${name} meta tag.`);
      }
    }

    // Sitemap coverage check
    if (!sitemapUrls.has(expectedCanonical)) {
      fail(`[${route}] Public route missing from sitemap.xml: ${expectedCanonical}`);
    }
  }

  // Single H1 check
  const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
  if (h1Count !== 1) {
    fail(`[${route}] Expected exactly 1 <h1>, found ${h1Count}.`);
  }

  // Preload spam check (<= 2 image preloads per page)
  const imagePreloads = html.match(/<link\s+[^>]*rel=["']preload["'][^>]*as=["']image["'][^>]*>/gi) ?? [];
  if (imagePreloads.length > 2) {
    fail(
      `[${route}] Too many preloaded images (${imagePreloads.length}) — below-fold <img> tags should use loading="lazy".`
    );
  }

  // Image tags audit (alt, width, height)
  const imgTags = html.match(/<img\s+[^>]*>/gi) ?? [];
  for (const tag of imgTags) {
    const src = tag.match(/src=["']([^"']+)["']/i)?.[1] ?? "(unknown)";
    const alt = tag.match(/alt=["']([^"']*)["']/i)?.[1];
    if (!alt || alt.trim().length < 5) {
      fail(`[${route}] <img> missing descriptive alt (${src}).`);
    }
    if (!/\bwidth=/i.test(tag) || !/\bheight=/i.test(tag)) {
      fail(`[${route}] <img> missing width/height attributes (${src}).`);
    }
  }

  // JSON-LD validation
  const ldMatches = [
    ...html.matchAll(
      /<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
    ),
  ];
  if (!isNotFound && ldMatches.length === 0) {
    fail(`[${route}] No JSON-LD structured data found.`);
  }
  ldMatches.forEach((m, idx) => {
    try {
      const parsed = JSON.parse(m[1]);
      validateJsonLdObject(parsed, route, idx + 1);
    } catch (err) {
      fail(`[${route}] Invalid JSON-LD #${idx + 1}: ${err.message}`);
    }
  });

  // Internal link integrity check
  const hrefs = [...html.matchAll(/href=["'](\/[^"']*)["']/gi)].map((m) => m[1]);
  for (const href of hrefs) {
    if (href.startsWith("//") || href.startsWith("/_next/")) continue;
    if (!targetExistsInOut(href)) {
      fail(`[${route}] Broken internal link: ${href}`);
    }
  }
}

// 6. Audit MDX source quality (internal links, word count, coverAlt)
if (fs.existsSync(ARTICLES_DIR)) {
  const mdxFiles = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".mdx"));
  for (const file of mdxFiles) {
    const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const words = content
      .replace(/<[^>]+>/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
    const internalMdLinks = [
      ...content.matchAll(/\[[^\]]+\]\((\/[^)]+)\)/g),
    ].map((m) => m[1]);

    if (!data.coverAlt || String(data.coverAlt).trim().length < 10) {
      fail(`[MDX ${file}] coverAlt missing or too short.`);
    }
    if (internalMdLinks.length < 2) {
      fail(
        `[MDX ${file}] Needs at least 2 contextual internal links in body (found ${internalMdLinks.length}).`
      );
    }
    if (words < 1500) {
      warn(
        `[MDX ${file}] Pilot depth (${words} words < 1,500 target for pillar articles before Go-Live).`
      );
    }
  }
}

// Print report
console.log(`Checked ${htmlFiles.length} built HTML pages & ${sitemapUrls.size} sitemap URLs.`);
if (warnings.length > 0) {
  console.log(`\nWARNINGS (${warnings.length}):`);
  for (const w of warnings) console.log(`  [WARN] ${w}`);
}
if (errors.length > 0) {
  console.error(`\nERRORS (${errors.length}):`);
  for (const e of errors) console.error(`  [FAIL] ${e}`);
  process.exit(1);
}

console.log("\nSEO Quality Gate PASSED (0 errors)!");
