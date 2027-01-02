import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import matter from "gray-matter";

const WEB_ROOT = path.resolve(import.meta.dirname, "..");
const REPO_ROOT = path.resolve(WEB_ROOT, "..");
const ARTICLES_DIR = path.join(WEB_ROOT, "src", "content", "articles");
const GLOSSARY_FILE = path.join(WEB_ROOT, "src", "data", "glossary.ts");
const CLUSTERS_FILE = path.join(WEB_ROOT, "src", "data", "clusters.ts");
const PUBLIC_DIR = path.join(WEB_ROOT, "public");
const SEO_PYTHON = "F:\\Khóa Học Cà Phê\\.agents\\skills\\seo\\.venv\\Scripts\\python.exe";
const SEO_SCRIPTS = "F:\\Khóa Học Cà Phê\\.agents\\skills\\seo\\scripts";
const SCRATCH_META_FILE = path.join(REPO_ROOT, ".seo-meta-pairs.tmp.json");

const STRICT = process.argv.includes("--strict");
const RUN_PY_TOOLS = !process.argv.includes("--no-python");
const MIN_WORDS = STRICT ? 1000 : 450;

const errors = [];
const warnings = [];
const fail = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

function normalizeKw(str) {
  return String(str ?? "")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function stripMdx(md) {
  return String(md ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*_>#~|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseGlossaryIds() {
  const src = fs.readFileSync(GLOSSARY_FILE, "utf8");
  const body = src.slice(src.indexOf("export const GLOSSARY_TERMS"));
  return new Set([...body.matchAll(/^\s*id:\s*"([^"]+)"/gm)].map((m) => m[1]));
}

function parseClusters() {
  const src = fs.readFileSync(CLUSTERS_FILE, "utf8");
  const map = new Map();
  const re = /id:\s*"([^"]+)"[\s\S]*?pillarSlug:\s*"([^"]+)"[\s\S]*?stage:\s*"(\d{2})"\s*,\s*domains:\s*(\[[^\]]+\])/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    map.set(m[1], { pillarSlug: m[2], stage: m[3], domains: JSON.parse(m[4]) });
  }
  return map;
}

const glossaryIds = parseGlossaryIds();
const clusters = parseClusters();
const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".mdx")).sort();
const allSlugs = new Set(files.map((f) => f.slice(0, -4)));

const seenKeywords = new Map();
const seenSeoTitles = new Map();
const seenExcerpts = new Map();
const inbound = new Map();
const linkMatrix = [];
const metaPairs = [];
const wordStats = [];

const INVISIBLE_RE = /[\u200B-\u200D\u2060\uFEFF\u202A-\u202E\u2066-\u2069\u{E0000}-\u{E007F}]/u;

for (const file of files) {
  const slug = file.slice(0, -4);
  const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
  const { data, content } = matter(raw);

  if (INVISIBLE_RE.test(raw)) {
    fail(`[${slug}] Contains invisible Unicode watermark/control characters.`);
  }

  // Title length (layout appends " | Thư Viện Cà Phê" = 18 chars)
  const seoTitle = String(data.seoTitle ?? data.title ?? "").trim();
  const fullTitle = `${seoTitle} | Thư Viện Cà Phê`;
  if (fullTitle.length > 60) {
    fail(`[${slug}] Full <title> too long (${fullTitle.length} > 60): "${fullTitle}"`);
  }
  if (seoTitle.length < 18) {
    fail(`[${slug}] seoTitle too short (${seoTitle.length} < 18): "${seoTitle}"`);
  }
  if (seenSeoTitles.has(seoTitle.toLowerCase())) {
    fail(`[${slug}] Duplicate seoTitle with ${seenSeoTitles.get(seoTitle.toLowerCase())}`);
  } else {
    seenSeoTitles.set(seoTitle.toLowerCase(), slug);
  }

  // Excerpt / Meta description
  const excerpt = String(data.seoDescription ?? data.excerpt ?? "").trim();
  if (excerpt.length < 115 || excerpt.length > 165) {
    fail(`[${slug}] excerpt length out of 115-165 chars (${excerpt.length})`);
  } else if (STRICT && (excerpt.length < 120 || excerpt.length > 160)) {
    warn(`[${slug}] excerpt outside ideal 120-160 chars (${excerpt.length})`);
  }
  if (seenExcerpts.has(excerpt.toLowerCase())) {
    fail(`[${slug}] Duplicate excerpt with ${seenExcerpts.get(excerpt.toLowerCase())}`);
  } else {
    seenExcerpts.set(excerpt.toLowerCase(), slug);
  }
  metaPairs.push({ url: `https://thuviencaphe.com/bai-viet/${slug}/`, title: fullTitle, description: excerpt });

  // quickAnswer 45-60 words
  const qaWords = String(data.quickAnswer ?? "").trim().split(/\s+/).filter(Boolean).length;
  if (qaWords < 45 || qaWords > 60) {
    fail(`[${slug}] quickAnswer must be 45-60 words (got ${qaWords})`);
  }

  // Keyword uniqueness
  const kw = normalizeKw(data.primaryKeyword);
  if (!kw || kw.length < 3) {
    fail(`[${slug}] Missing primaryKeyword`);
  } else if (seenKeywords.has(kw)) {
    fail(`[${slug}] Duplicate normalized primaryKeyword "${data.primaryKeyword}" with ${seenKeywords.get(kw)}`);
  } else {
    seenKeywords.set(kw, slug);
  }

  // Taxonomy validation
  const cl = clusters.get(String(data.clusterId));
  if (!cl) {
    fail(`[${slug}] Unknown clusterId "${data.clusterId}"`);
  } else {
    const dom = String(data.primaryTopic ?? "").split(".")[0];
    if (cl.pillarSlug !== String(data.pillarSlug) || cl.stage !== String(data.stage) || !cl.domains.includes(dom)) {
      fail(`[${slug}] Taxonomy mismatch: pillar=${data.pillarSlug}, stage=${data.stage}, cluster=${data.clusterId}, topic=${data.primaryTopic}`);
    }
  }

  // No SEO metric leaks
  if (/lượt (?:tìm|tra cứu)|lượt\s*\/\s*tháng|\bKD\s*\d+/iu.test([data.title, excerpt, data.quickAnswer, content].join("\n"))) {
    fail(`[${slug}] Leaked internal SEO metric phrase in article text.`);
  }

  // Body depth & structure
  const words = stripMdx(content).split(/\s+/).filter(Boolean).length;
  wordStats.push({ slug, words, role: data.articleRole });
  if (words < MIN_WORDS) {
    fail(`[${slug}] Body word count ${words} < minimum ${MIN_WORDS}`);
  }
  if (/^#\s+/m.test(content)) {
    fail(`[${slug}] Contains H1 (# ) inside MDX body.`);
  }
  const h2Count = (content.match(/^##\s+/gm) ?? []).length;
  if (STRICT && h2Count < 4) {
    fail(`[${slug}] Expected >= 4 H2 headings (got ${h2Count}).`);
  }
  if (/\|\s*:?-{3,}/.test(content)) {
    fail(`[${slug}] Contains raw Markdown pipe table.`);
  }
  const hasHtmlTable = /<div\s+className=["']table-wrap["']>\s*<table>/s.test(content);
  if (STRICT && !hasHtmlTable) {
    fail(`[${slug}] Missing required <div className="table-wrap"><table> comparison table.`);
  }

  // Cover image check
  const coverRel = String(data.coverImage ?? "").replace(/^\//, "");
  if (!coverRel || !fs.existsSync(path.join(PUBLIC_DIR, coverRel))) {
    fail(`[${slug}] Missing coverImage file: ${data.coverImage}`);
  }

  // Terms check
  const termIds = [...content.matchAll(/<Term\s+[^>]*id=["']([^"']+)["']/g)].map((m) => m[1]);
  for (const tid of termIds) {
    if (!glossaryIds.has(tid)) fail(`[${slug}] Unknown <Term id="${tid}">`);
  }
  if (STRICT && termIds.length < 2) {
    fail(`[${slug}] Expected >= 2 <Term> tags (got ${termIds.length}).`);
  }

  // Takeaways / FAQ / References
  const tCount = Array.isArray(data.takeaways) ? data.takeaways.length : 0;
  const fCount = Array.isArray(data.faq) ? data.faq.length : 0;
  const rCount = Array.isArray(data.references) ? data.references.length : 0;
  if (STRICT && tCount < 3) fail(`[${slug}] Expected >= 3 takeaways (got ${tCount}).`);
  if (STRICT && fCount < 3) fail(`[${slug}] Expected >= 3 faq pairs (got ${fCount}).`);
  if (STRICT && rCount < 2) fail(`[${slug}] Expected >= 2 references (got ${rCount}).`);

  // Internal link graph & dedup
  const rawLinks = [...content.matchAll(/\[[^\]]+\]\((\/bai-viet\/([^/)?#]+)\/?[^)]*)\)/g)].map((m) => m[2]);
  const seenTargets = new Set();
  const dupTargets = new Set();
  for (const target of rawLinks) {
    if (target === slug) fail(`[${slug}] Self-link in body.`);
    if (!allSlugs.has(target)) fail(`[${slug}] Broken internal article link -> ${target}`);
    if (seenTargets.has(target)) dupTargets.add(target);
    seenTargets.add(target);
  }
  if (dupTargets.size > 0) {
    const msg = `[${slug}] Duplicate body link target(s): ${[...dupTargets].join(", ")}`;
    if (STRICT) fail(msg);
    else warn(msg);
  }
  const minLinks = STRICT ? 3 : 2;
  if (seenTargets.size < minLinks) {
    fail(`[${slug}] Needs >= ${minLinks} distinct internal article links (got ${seenTargets.size}).`);
  }
  for (const t of seenTargets) {
    inbound.set(t, (inbound.get(t) ?? 0) + 1);
  }
  linkMatrix.push({ slug, pillarSlug: data.pillarSlug, clusterId: data.clusterId, role: data.articleRole, out: [...seenTargets] });
}

// Inbound check
const minInbound = STRICT ? 2 : 1;
for (const slug of allSlugs) {
  const count = inbound.get(slug) ?? 0;
  if (count < minInbound) {
    const msg = `[${slug}] Only ${count} inbound contextual article link(s) (target >= ${minInbound}).`;
    if (STRICT) fail(msg);
    else warn(msg);
  }
}

// Optional Python claude-seo checks
if (RUN_PY_TOOLS && fs.existsSync(SEO_PYTHON)) {
  try {
    fs.writeFileSync(SCRATCH_META_FILE, JSON.stringify(metaPairs, null, 2), "utf8");
    const out = execFileSync(
      SEO_PYTHON,
      [path.join(SEO_SCRIPTS, "metadata_template.py"), "--pairs-file", SCRATCH_META_FILE, "--json", "--fail-on", "none"],
      { encoding: "utf8" }
    );
    const parsed = JSON.parse(out);
    const flagged = (parsed.results ?? []).filter((r) => r.templated);
    console.log(`metadata_template.py: ${flagged.length}/${metaPairs.length} flagged as templated.`);
    for (const f of flagged) {
      warn(`[metadata_template] ${f.url}: ${JSON.stringify(f.reasons ?? f.flags ?? f)}`);
    }
  } catch (err) {
    warn(`Could not run metadata_template.py: ${err.message}`);
  } finally {
    if (fs.existsSync(SCRATCH_META_FILE)) fs.unlinkSync(SCRATCH_META_FILE);
  }
}

// Write link matrix snapshot for Wave 6+ inspection
const matrixPath = path.join(REPO_ROOT, "docs", "seo", "cluster-link-matrix.json");
const matrixData = {
  generatedAt: new Date().toISOString().slice(0, 10),
  totalArticles: files.length,
  edges: linkMatrix.reduce((s, r) => s + r.out.length, 0),
  minInbound: Math.min(...[...allSlugs].map((s) => inbound.get(s) ?? 0)),
  nodes: linkMatrix.map((r) => ({ ...r, inCount: inbound.get(r.slug) ?? 0 })),
};
fs.writeFileSync(matrixPath, JSON.stringify(matrixData, null, 2) + "\n", "utf8");

wordStats.sort((a, b) => a.words - b.words);
const avgWords = Math.round(wordStats.reduce((s, x) => s + x.words, 0) / Math.max(1, wordStats.length));
console.log(`\nclaude-seo-audit (${STRICT ? "STRICT" : "STANDARD"} mode):`);
console.log(`  Articles: ${files.length} | Avg words: ${avgWords} | Min: ${wordStats[0]?.words} (${wordStats[0]?.slug}) | Max: ${wordStats[wordStats.length - 1]?.words} (${wordStats[wordStats.length - 1]?.slug})`);
console.log(`  Glossary terms: ${glossaryIds.size} | Clusters: ${clusters.size} | Link edges: ${matrixData.edges} | Min inbound: ${matrixData.minInbound}`);
console.log(`  Warnings: ${warnings.length} | Errors: ${errors.length}`);

if (warnings.length > 0 && warnings.length <= 40) {
  for (const w of warnings) console.warn(`  [WARN] ${w}`);
} else if (warnings.length > 40) {
  console.warn(`  (Showing first 20 of ${warnings.length} warnings)`);
  for (const w of warnings.slice(0, 20)) console.warn(`  [WARN] ${w}`);
}
if (errors.length > 0) {
  const show = errors.slice(0, 60);
  for (const e of show) console.error(`  [FAIL] ${e}`);
  if (errors.length > 60) console.error(`  ... and ${errors.length - 60} more errors.`);
  process.exit(1);
}
console.log("claude-seo-audit PASSED!");
