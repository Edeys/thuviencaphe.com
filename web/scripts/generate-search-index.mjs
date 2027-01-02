import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const WEB_ROOT = path.resolve(import.meta.dirname, "..");
const ARTICLES_DIR = path.join(WEB_ROOT, "src", "content", "articles");
const CLUSTERS_FILE = path.join(WEB_ROOT, "src", "data", "clusters.ts");
const OUT_FILE = path.join(WEB_ROOT, "public", "search-index.json");

function normalizeSearchText(value) {
  return String(value ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function stripMdxToPlainText(markdown) {
  return String(markdown ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*_>#~|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseClusterNames() {
  const map = new Map();
  if (!fs.existsSync(CLUSTERS_FILE)) return map;
  const src = fs.readFileSync(CLUSTERS_FILE, "utf8");
  const re = /id:\s*"([^"]+)"[\s\S]*?name:\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    map.set(m[1], m[2]);
  }
  return map;
}

function buildSearchIndex() {
  if (!fs.existsSync(ARTICLES_DIR)) {
    fs.writeFileSync(OUT_FILE, "[]\n", "utf8");
    return;
  }

  const clusterNames = parseClusterNames();
  const files = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .sort();

  const items = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
    const { data, content } = matter(raw);

    const stage = String(data.stage ?? "02");
    const featured = Boolean(data.featured);
    const date = String(data.date ?? "2026-12-30");
    const category = String(data.category ?? "Tri thức cà phê");
    const clusterName = data.clusterId ? clusterNames.get(String(data.clusterId)) ?? "" : "";
    const headings = content
      .split(/\r?\n/)
      .filter((line) => /^##+\s+/.test(line))
      .map((line) => line.replace(/^##+\s+/, "").trim())
      .join(" ");
    const faqText = Array.isArray(data.faq)
      ? data.faq.map((f) => `${f?.q ?? ""} ${f?.a ?? ""}`).join(" ")
      : "";
    const takeawaysText = Array.isArray(data.takeaways)
      ? data.takeaways.join(" ")
      : "";

    const combined = [
      category,
      clusterName,
      String(data.primaryKeyword ?? ""),
      headings,
      String(data.quickAnswer ?? ""),
      takeawaysText,
      faqText,
      stripMdxToPlainText(content),
    ].join(" ");

    const uniqueTokens = Array.from(
      new Set(normalizeSearchText(combined).split(" ").filter(Boolean))
    );

    return {
      slug,
      title: String(data.title ?? slug),
      category,
      excerpt: String(data.excerpt ?? ""),
      stage,
      featured,
      date,
      keywords: uniqueTokens.join(" "),
    };
  });

  items.sort((a, b) => {
    const stageCmp = a.stage.localeCompare(b.stage);
    if (stageCmp !== 0) return stageCmp;
    const featCmp = Number(b.featured) - Number(a.featured);
    if (featCmp !== 0) return featCmp;
    return b.date.localeCompare(a.date);
  });

  const payload = items.map(({ featured: _f, date: _d, ...rest }) => rest);
  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(payload), "utf8");
  const kb = (Buffer.byteLength(JSON.stringify(payload), "utf8") / 1024).toFixed(1);
  console.log(`Generated public/search-index.json (${payload.length} articles, ${kb} KB)`);
}

buildSearchIndex();
