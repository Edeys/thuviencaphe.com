import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(WEB_ROOT, "out");
const SRC_DIR = path.join(WEB_ROOT, "src");
const ARTICLES_DIR = path.join(SRC_DIR, "content", "articles");
const PUBLIC_DIR = path.join(WEB_ROOT, "public");

const args = process.argv.slice(2);
const skipBrowser = args.includes("--skip-browser");
const strictBrowser = args.includes("--strict-browser");
const shotsIdx = args.indexOf("--shots");
const shotsDir = shotsIdx !== -1 && args[shotsIdx + 1] ? path.resolve(args[shotsIdx + 1]) : null;

const errors = [];
const warnings = [];
const passed = [];

function ok(msg) {
  passed.push(msg);
}

function fail(msg) {
  errors.push(msg);
  console.error(`  [FAIL] ${msg}`);
}

function warn(msg) {
  warnings.push(msg);
  console.warn(`  [WARN] ${msg}`);
}

function check(cond, msg) {
  if (cond) ok(msg);
  else fail(msg);
}

function readText(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function parsePillars() {
  const src = readText(path.join(SRC_DIR, "data", "pillars.ts"));
  const pillars = [];
  const blockRe = /stage:\s*"(\d{2})"[\s\S]*?slug:\s*"([^"]+)"/g;
  let m;
  while ((m = blockRe.exec(src)) !== null) {
    pillars.push({ stage: m[1], slug: m[2] });
  }
  return pillars;
}

function parseGlossaryIds() {
  const src = readText(path.join(SRC_DIR, "data", "glossary.ts"));
  const bodyIdx = src.indexOf("export const GLOSSARY_TERMS");
  const body = bodyIdx !== -1 ? src.slice(bodyIdx) : src;
  const ids = new Set();
  const re = /^\s*id:\s*"([^"]+)"/gm;
  let m;
  while ((m = re.exec(body)) !== null) {
    ids.add(m[1]);
  }
  return ids;
}

function parseSiteConfig() {
  const src = readText(path.join(SRC_DIR, "lib", "site.ts"));
  const noComments = src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
  const urlMatch = noComments.match(/export\s+const\s+SITE_URL\s*=\s*"([^"]+)"/);
  const envMatch = noComments.match(
    /export\s+const\s+SITE_INDEXABLE\s*=\s*process\.env\.NEXT_PUBLIC_SITE_INDEXABLE\s*===\s*"true"/
  );
  const literalMatch = noComments.match(/export\s+const\s+SITE_INDEXABLE\s*=\s*(true|false)/);
  let indexable = false;
  if (envMatch) {
    indexable = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";
  } else if (literalMatch) {
    indexable = literalMatch[1] === "true";
  }
  return {
    siteUrl: urlMatch ? urlMatch[1].replace(/\/$/, "") : "https://thuviencaphe.com",
    indexable,
  };
}

function layer1SourceChecks(pillars, glossaryIds) {
  console.log("\n=== Layer 1: Source & Architecture Guardrails ===");

  const pkg = JSON.parse(readText(path.join(WEB_ROOT, "package.json")));
  const allDeps = { ...pkg.dependencies, ...pkg.devDependencies };
  const forbiddenDeps = ["three", "@types/three", "@react-three/fiber", "@react-three/drei"];
  for (const dep of forbiddenDeps) {
    check(!(dep in allDeps), `No forbidden 3D dependency: ${dep}`);
  }

  for (const rel of ["src/components/labs", "src/app/lab-3d", "src/app/mau-2"]) {
    check(!fs.existsSync(path.join(WEB_ROOT, rel)), `Forbidden path absent: ${rel}`);
  }

  const nextConfig = readText(path.join(WEB_ROOT, "next.config.ts"));
  check(/output:\s*["']export["']/.test(nextConfig), 'next.config.ts keeps output: "export"');
  check(/trailingSlash:\s*true/.test(nextConfig), "next.config.ts keeps trailingSlash: true");

  const globals = readText(path.join(SRC_DIR, "app", "globals.css"));
  for (const token of ["--forest:", "--forest-ink:", "--accent:", "--cta:", "--surface:", "--fg:"]) {
    check(globals.includes(token), `globals.css defines ${token}`);
  }
  for (const forbidden of ["#005ce6", "#0d4599", "Newsreader"]) {
    check(!globals.toLowerCase().includes(forbidden.toLowerCase()), `globals.css excludes forbidden token: ${forbidden}`);
  }

  const layout = readText(path.join(SRC_DIR, "app", "layout.tsx"));
  check(layout.includes("Lexend") && layout.includes("Roboto"), "layout.tsx loads Lexend + Roboto");

  const pillarBySlug = new Map(pillars.map((p) => [p.slug, p.stage]));
  check(pillars.length === 6, `PILLARS contains exactly 6 stages (found ${pillars.length})`);

  const mdxFiles = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".mdx")).sort();
  check(mdxFiles.length >= 1, `Found ${mdxFiles.length} MDX articles`);

  const articles = [];
  for (const file of mdxFiles) {
    const slug = file.replace(/\.mdx$/, "");
    const raw = readText(path.join(ARTICLES_DIR, file));
    const { data, content } = matter(raw);

    const required = [
      "title",
      "pillarSlug",
      "stage",
      "excerpt",
      "quickAnswer",
      "date",
      "updatedAt",
      "readTime",
      "coverImage",
      "coverAlt",
      "author",
    ];
    for (const field of required) {
      check(Boolean(data[field] && String(data[field]).trim()), `${slug}: frontmatter has "${field}"`);
    }

    check(pillarBySlug.has(String(data.pillarSlug)), `${slug}: valid pillarSlug "${data.pillarSlug}"`);
    check(
      pillarBySlug.get(String(data.pillarSlug)) === String(data.stage),
      `${slug}: stage "${data.stage}" matches pillar "${data.pillarSlug}"`
    );
    check(String(data.quickAnswer ?? "").trim().length >= 20, `${slug}: quickAnswer >= 20 chars`);

    const coverRel = String(data.coverImage ?? "").replace(/^\//, "");
    check(coverRel && fs.existsSync(path.join(PUBLIC_DIR, coverRel)), `${slug}: coverImage exists (${data.coverImage})`);

    check(Array.isArray(data.takeaways) && data.takeaways.length >= 2, `${slug}: takeaways >= 2`);
    check(Array.isArray(data.faq) && data.faq.length >= 2, `${slug}: faq >= 2`);
    check(Array.isArray(data.references) && data.references.length >= 1, `${slug}: references >= 1`);

    check(!/\|\s*:?-{3,}/.test(content), `${slug}: no raw Markdown pipe table`);

    const termRe = /<Term\s+[^>]*id=["']([^"']+)["']/g;
    let tm;
    while ((tm = termRe.exec(content)) !== null) {
      check(glossaryIds.has(tm[1]), `${slug}: <Term id="${tm[1]}"> exists in glossary.ts`);
    }

    articles.push({ slug, stage: String(data.stage), pillarSlug: String(data.pillarSlug) });
  }

  const llms = readText(path.join(PUBLIC_DIR, "llms.txt"));
  for (const p of pillars) {
    check(llms.includes(`/chuyen-muc/${p.slug}/`), `llms.txt lists pillar /chuyen-muc/${p.slug}/`);
  }
  for (const a of articles) {
    check(llms.includes(`/bai-viet/${a.slug}/`), `llms.txt lists article /bai-viet/${a.slug}/`);
  }

  return articles;
}

function layer2ExportChecks(pillars, articles, siteConfig) {
  console.log("\n=== Layer 2: Static Export (out/) Guardrails ===");

  check(fs.existsSync(OUT_DIR), "out/ directory exists");
  if (!fs.existsSync(OUT_DIR)) return [];

  check(!fs.existsSync(path.join(OUT_DIR, "mau-2")), "out/mau-2 does NOT exist");

  const coreFiles = [
    "index.html",
    "sitemap.xml",
    "robots.txt",
    "llms.txt",
    "icon.svg",
    "favicon.ico",
    "search-index.json",
    "kien-thuc/index.html",
    "tu-dien/index.html",
    "tac-gia/index.html",
    "chinh-sach/index.html",
  ];
  for (const rel of coreFiles) {
    check(fs.existsSync(path.join(OUT_DIR, rel)), `out/${rel} exists`);
  }

  const routes = ["/", "/kien-thuc/", "/tu-dien/", "/tac-gia/", "/chinh-sach/"];
  for (const p of pillars) {
    const r = `/chuyen-muc/${p.slug}/`;
    routes.push(r);
    check(fs.existsSync(path.join(OUT_DIR, "chuyen-muc", p.slug, "index.html")), `out${r}index.html exists`);
  }
  for (const a of articles) {
    const r = `/bai-viet/${a.slug}/`;
    routes.push(r);
    check(fs.existsSync(path.join(OUT_DIR, "bai-viet", a.slug, "index.html")), `out${r}index.html exists`);
  }

  const sitemap = readText(path.join(OUT_DIR, "sitemap.xml"));
  for (const r of routes) {
    check(sitemap.includes(`${siteConfig.siteUrl}${r}`), `sitemap.xml includes ${r}`);
  }

  const robots = readText(path.join(OUT_DIR, "robots.txt"));
  if (siteConfig.indexable) {
    check(robots.includes("Sitemap:"), "robots.txt (indexable) includes Sitemap");
    check(!/^Disallow:\s*\/\s*$/m.test(robots), "robots.txt (indexable) does not block root");
  } else {
    check(/^Disallow:\s*\/\s*$/m.test(robots), "robots.txt (staging) blocks root with Disallow: /");
  }

  return routes;
}

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || "/").split("?")[0];
      let filePath = path.join(OUT_DIR, decodeURIComponent(reqPath));
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, "index.html");
      } else if (!path.extname(filePath) && fs.existsSync(path.join(filePath, "index.html"))) {
        filePath = path.join(filePath, "index.html");
      }
      if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
        res.statusCode = 404;
        res.end("Not Found");
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.setHeader("Content-Type", MIME_TYPES[ext] || "application/octet-stream");
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function resolvePlaywright() {
  const candidates = [
    path.join(WEB_ROOT, "package.json"),
    "F:\\Khóa Học Cà Phê\\web\\package.json",
  ];
  for (const pkgPath of candidates) {
    if (!fs.existsSync(pkgPath)) continue;
    try {
      const req = createRequire(pkgPath);
      return req("playwright-core");
    } catch {
      // try next
    }
  }
  return null;
}

function findChromeExecutable() {
  const known = path.join(
    process.env.LOCALAPPDATA || "C:\\Users\\xuanl\\AppData\\Local",
    "ms-playwright",
    "chromium_headless_shell-1248",
    "chrome-headless-shell-win64",
    "chrome-headless-shell.exe"
  );
  if (fs.existsSync(known)) return known;

  const msPwDir = path.join(process.env.LOCALAPPDATA || "", "ms-playwright");
  if (fs.existsSync(msPwDir)) {
    for (const entry of fs.readdirSync(msPwDir)) {
      if (!entry.startsWith("chromium_headless_shell-")) continue;
      const cand = path.join(msPwDir, entry, "chrome-headless-shell-win64", "chrome-headless-shell.exe");
      if (fs.existsSync(cand)) return cand;
    }
  }
  return undefined;
}

async function layer3BrowserChecks(routes, siteConfig) {
  console.log("\n=== Layer 3: Headless Chromium Rendered Audit ===");
  if (skipBrowser) {
    warn("Skipped browser audit (--skip-browser).");
    return;
  }

  const pw = resolvePlaywright();
  const executablePath = findChromeExecutable();
  if (!pw || !executablePath) {
    const msg = "Playwright or chromium_headless_shell not found on this machine.";
    if (strictBrowser) fail(msg);
    else warn(`${msg} Run with local Playwright to verify rendered layout.`);
    return;
  }

  if (shotsDir) fs.mkdirSync(shotsDir, { recursive: true });

  const { server, baseUrl } = await startStaticServer();
  const browser = await pw.chromium.launch({ executablePath, headless: true });

  try {
    const foundSchemas = new Set();

    // Desktop 1440x900 pass over ALL canonical routes
    const deskCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await deskCtx.newPage();
    const consoleErrors = [];
    const pageErrors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    for (const route of routes) {
      consoleErrors.length = 0;
      pageErrors.length = 0;

      const resp = await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
      check(resp && resp.status() === 200, `Desktop 200: ${route}`);

      await page.evaluate(() => document.fonts.ready);

      const audit = await page.evaluate((expectedSiteUrl) => {
        const h1s = Array.from(document.querySelectorAll("h1"));
        const title = document.title;
        const metaDesc = document.querySelector('meta[name="description"]')?.getAttribute("content") || "";
        const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute("href") || "";
        const canvases = document.querySelectorAll("canvas").length;
        const rawPipe = document.body.innerText.includes("| :--- |");
        const overflow = document.documentElement.scrollWidth > window.innerWidth;

        const banners = Array.from(document.querySelectorAll(".brand-banner")).map((el) => {
          const rect = el.getBoundingClientRect();
          return rect.top + window.scrollY;
        });
        const topBanner = banners.some((top) => top <= 400);
        const firstSectionBanner = Boolean(
          document.querySelector("main > * > section.brand-banner:first-child")
        );

        const schemas = [];
        for (const s of document.querySelectorAll('script[type="application/ld+json"]')) {
          try {
            const parsed = JSON.parse(s.textContent || "{}");
            if (Array.isArray(parsed["@graph"])) {
              for (const node of parsed["@graph"]) {
                if (node && node["@type"]) schemas.push(node["@type"]);
              }
            } else if (parsed["@type"]) {
              schemas.push(parsed["@type"]);
            }
          } catch {
            schemas.push("INVALID_JSON");
          }
        }

        const loadedFonts = Array.from(document.fonts)
          .filter((f) => f.status === "loaded")
          .map((f) => f.family.replace(/['"]/g, ""));

        const bodyStyle = getComputedStyle(document.body);
        const header = document.querySelector("header");
        const headerH = header ? Math.round(header.getBoundingClientRect().height) : 0;
        const h1Style = h1s[0] ? getComputedStyle(h1s[0]) : null;
        const prose = document.querySelector(".prose-body");
        const proseH2 = prose ? prose.querySelector("h2") : null;
        const proseH2Size = proseH2 ? getComputedStyle(proseH2).fontSize : null;
        const proseWidth = prose ? Math.round(prose.getBoundingClientRect().width) : 0;
        const sidebarAside = document.querySelector('aside[aria-label*="Mục lục"]');
        const sidebarVisible = sidebarAside
          ? getComputedStyle(sidebarAside).display !== "none" &&
            sidebarAside.getBoundingClientRect().width > 0
          : false;

        return {
          h1Count: h1s.length,
          titleLen: title.trim().length,
          metaDescLen: metaDesc.trim().length,
          canonicalOk: canonical.startsWith(`${expectedSiteUrl}/`),
          canonical,
          canvases,
          rawPipe,
          overflow,
          topBanner,
          firstSectionBanner,
          schemas,
          loadedFonts,
          bodySize: bodyStyle.fontSize,
          headerH,
          h1Size: h1Style ? h1Style.fontSize : null,
          proseH2Size,
          proseWidth,
          sidebarVisible,
        };
      }, siteConfig.siteUrl);

      check(consoleErrors.length === 0, `${route}: 0 console errors (${consoleErrors.join("; ")})`);
      check(pageErrors.length === 0, `${route}: 0 page errors (${pageErrors.join("; ")})`);
      check(audit.h1Count === 1, `${route}: exactly 1 <h1> (got ${audit.h1Count})`);
      check(audit.titleLen > 0, `${route}: non-empty <title>`);
      check(audit.metaDescLen > 0, `${route}: non-empty meta description`);
      check(audit.canonicalOk, `${route}: canonical valid (${audit.canonical})`);
      check(audit.canvases === 0, `${route}: 0 <canvas> elements`);
      check(!audit.rawPipe, `${route}: 0 raw pipe tables`);
      check(!audit.overflow, `${route}: 0 horizontal overflow (1440px)`);
      check(!audit.topBanner && !audit.firstSectionBanner, `${route}: no .brand-banner at top`);
      check(audit.bodySize === "15.5px", `${route}: body font-size 15.5px (got ${audit.bodySize})`);
      check(audit.headerH >= 60 && audit.headerH <= 61, `${route}: header height 60-61px (got ${audit.headerH})`);

      for (const st of audit.schemas) {
        check(st !== "INVALID_JSON", `${route}: valid JSON-LD`);
        if (st !== "INVALID_JSON") foundSchemas.add(st);
      }

      if (route === "/") {
        const hasLexend = audit.loadedFonts.some((f) => f.toLowerCase().includes("lexend"));
        const hasRoboto = audit.loadedFonts.some((f) => f.toLowerCase().includes("roboto"));
        check(hasLexend, "Lexend webfont loaded");
        check(hasRoboto, "Roboto webfont loaded");
        if (shotsDir) {
          await page.screenshot({ path: path.join(shotsDir, "final-desk-home.png"), fullPage: false });
          await page.screenshot({ path: path.join(shotsDir, "final-desk-home-full.png"), fullPage: true });
        }
      }

      if (route === "/bai-viet/giai-phau-qua-ca-phe-va-co-che-so-che/") {
        check(audit.h1Size === "36px", `Desktop article H1 === 36px (got ${audit.h1Size})`);
        check(audit.proseH2Size === "26px", `Desktop article H2 === 26px (got ${audit.proseH2Size})`);
        check(audit.proseWidth <= 750, `Desktop article prose width <= 750px (got ${audit.proseWidth})`);
        check(audit.sidebarVisible, "Desktop article sticky EditorialSidebarTOC visible");
        if (shotsDir) {
          await page.screenshot({ path: path.join(shotsDir, "final-desk-article.png"), fullPage: false });
        }
        await page.evaluate(() => {
          const h2 = document.querySelector(".prose-body h2");
          if (h2) h2.scrollIntoView({ behavior: "instant", block: "start" });
          window.scrollBy(0, -84);
        });
        await page.waitForTimeout(150);
        const stickyTop = await page.evaluate(() => {
          const aside = document.querySelector('aside[aria-label*="Mục lục"]');
          return aside ? Math.round(aside.getBoundingClientRect().top) : -999;
        });
        check(
          stickyTop >= 60 && stickyTop <= 130,
          `Desktop article EditorialSidebarTOC remains sticky on scroll (top=${stickyTop}px)`
        );
        if (shotsDir) {
          await page.screenshot({ path: path.join(shotsDir, "final-desk-article-body.png"), fullPage: false });
        }
      }

      if (shotsDir && route === "/chuyen-muc/so-che-va-len-men/") {
        await page.screenshot({ path: path.join(shotsDir, "final-desk-pillar.png"), fullPage: false });
      }
      if (shotsDir && route === "/kien-thuc/") {
        await page.screenshot({ path: path.join(shotsDir, "final-desk-kien-thuc.png"), fullPage: false });
      }
      if (shotsDir && route === "/tu-dien/") {
        await page.screenshot({ path: path.join(shotsDir, "final-desk-glossary.png"), fullPage: false });
      }
      if (shotsDir && route === "/tac-gia/") {
        await page.screenshot({ path: path.join(shotsDir, "final-desk-editorial.png"), fullPage: false });
      }
    }

    for (const needed of [
      "Organization",
      "WebSite",
      "CollectionPage",
      "BreadcrumbList",
      "Article",
      "FAQPage",
      "DefinedTermSet",
    ]) {
      check(foundSchemas.has(needed), `JSON-LD schema present site-wide: ${needed}`);
    }

    // Glossary ?q=Maillard filter test
    await page.goto(`${baseUrl}/tu-dien/?q=Maillard`, { waitUntil: "networkidle" });
    await page.waitForTimeout(150);
    const maillardResult = await page.evaluate(() => ({
      countText: document.body.innerText,
      articles: document.querySelectorAll("article").length,
    }));
    check(
      maillardResult.articles >= 1 &&
        maillardResult.articles <= 3 &&
        maillardResult.countText.includes("Maillard"),
      `/tu-dien/?q=Maillard filters accurately (${maillardResult.articles} matching row(s))`
    );

    // Dark Mode test
    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
    await page.evaluate(() => {
      localStorage.setItem("tvcp-theme", "dark");
    });
    await page.reload({ waitUntil: "networkidle" });
    const darkBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    check(darkBg === "rgb(18, 17, 16)", `Dark Mode body bg === rgb(18, 17, 16) (got ${darkBg})`);
    if (shotsDir) {
      await page.screenshot({ path: path.join(shotsDir, "final-desk-home-dark.png"), fullPage: false });
    }
    await deskCtx.close();

    // Mobile 390x844 checks
    const mobCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mobPage = await mobCtx.newPage();

    await mobPage.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
    await mobPage.evaluate(() => document.fonts.ready);
    const mobHomeOverflow = await mobPage.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    check(!mobHomeOverflow, "Mobile /: 0 horizontal overflow (390px)");
    if (shotsDir) {
      await mobPage.screenshot({ path: path.join(shotsDir, "final-mob-home.png"), fullPage: false });
    }

    await mobPage.goto(`${baseUrl}/bai-viet/giai-phau-qua-ca-phe-va-co-che-so-che/`, {
      waitUntil: "networkidle",
    });
    await mobPage.evaluate(() => document.fonts.ready);
    const mobArticle = await mobPage.evaluate(() => {
      const h1 = document.querySelector("h1");
      const h2 = document.querySelector(".prose-body h2");
      const tocSummary = Array.from(document.querySelectorAll("details summary")).find((el) =>
        (el.textContent || "").includes("Mục lục bài viết")
      );
      const tocVisible = tocSummary
        ? tocSummary.getBoundingClientRect().width > 0 && tocSummary.getBoundingClientRect().height > 0
        : false;
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        h1Size: h1 ? getComputedStyle(h1).fontSize : null,
        h2Size: h2 ? getComputedStyle(h2).fontSize : null,
        tocVisible,
      };
    });
    check(!mobArticle.overflow, "Mobile article: 0 horizontal overflow (390px)");
    check(mobArticle.h1Size === "26px", `Mobile article H1 === 26px (got ${mobArticle.h1Size})`);
    check(mobArticle.h2Size === "18px", `Mobile article H2 === 18px (got ${mobArticle.h2Size})`);
    check(mobArticle.tocVisible, "Mobile article CompactMobileTOC visible");
    if (shotsDir) {
      await mobPage.screenshot({ path: path.join(shotsDir, "final-mob-article.png"), fullPage: false });
    }

    await mobCtx.close();
  } finally {
    await browser.close();
    server.close();
  }
}

async function main() {
  const pillars = parsePillars();
  const glossaryIds = parseGlossaryIds();
  const siteConfig = parseSiteConfig();

  const articles = layer1SourceChecks(pillars, glossaryIds);
  const routes = layer2ExportChecks(pillars, articles, siteConfig);
  await layer3BrowserChecks(routes, siteConfig);

  console.log(
    `\nSummary: ${passed.length} passed, ${warnings.length} warning(s), ${errors.length} failed.`
  );
  if (errors.length > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
