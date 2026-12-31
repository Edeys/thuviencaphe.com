import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface ArticleHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface ArticleReference {
  title: string;
  source: string;
  url?: string;
}

export interface ArticleFaq {
  q: string;
  a: string;
}

export type SearchIntent =
  | "informational"
  | "definition"
  | "how-to"
  | "comparison"
  | "troubleshooting"
  | "commercial-investigation";

export type ArticleRole = "hub" | "spoke" | "glossary-deep" | "tool";
export type ReadingLevel = "basic" | "intermediate" | "advanced";

export interface ArticleMeta {
  slug: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  kicker: string;
  category: string;
  pillarSlug: string;
  stage: string;
  clusterId?: string;
  primaryTopic?: string;
  primaryKeyword?: string;
  searchIntent?: SearchIntent;
  articleRole?: ArticleRole;
  level?: ReadingLevel;
  species: string[];
  methods: string[];
  excerpt: string;
  quickAnswer: string;
  date: string;
  updatedAt: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  author: string;
  authorId?: string;
  reviewer?: string;
  featured?: boolean;
  relatedSlugs: string[];
  takeaways: string[];
  faq: ArticleFaq[];
  references: ArticleReference[];
}

export interface ArticleRecord extends ArticleMeta {
  content: string;
  headings: ArticleHeading[];
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

export function slugifyHeading(input: string): string {
  return input
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function extractHeadings(markdown: string): ArticleHeading[] {
  const lines = markdown.split(/\r?\n/);
  const result: ArticleHeading[] = [];
  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      const text = h2[1].trim();
      result.push({ id: slugifyHeading(text), text, level: 2 });
      continue;
    }
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      const text = h3[1].trim();
      result.push({ id: slugifyHeading(text), text, level: 3 });
    }
  }
  return result;
}

function mapFrontmatter(slug: string, data: Record<string, unknown>): ArticleMeta {
  const date = String(data.date ?? "2026-12-30");
  return {
    slug,
    title: String(data.title ?? slug),
    seoTitle: data.seoTitle ? String(data.seoTitle) : undefined,
    seoDescription: data.seoDescription ? String(data.seoDescription) : undefined,
    kicker: String(data.kicker ?? "CHUYÊN KHẢO"),
    category: String(data.category ?? "Tri thức cà phê"),
    pillarSlug: String(data.pillarSlug ?? "so-che-va-len-men"),
    stage: String(data.stage ?? "02"),
    clusterId: data.clusterId ? String(data.clusterId) : undefined,
    primaryTopic: data.primaryTopic ? String(data.primaryTopic) : undefined,
    primaryKeyword: data.primaryKeyword ? String(data.primaryKeyword) : undefined,
    searchIntent: data.searchIntent
      ? (String(data.searchIntent) as SearchIntent)
      : undefined,
    articleRole: data.articleRole
      ? (String(data.articleRole) as ArticleRole)
      : undefined,
    level: data.level ? (String(data.level) as ReadingLevel) : undefined,
    species: Array.isArray(data.species) ? data.species.map(String) : [],
    methods: Array.isArray(data.methods) ? data.methods.map(String) : [],
    excerpt: String(data.excerpt ?? ""),
    quickAnswer: String(data.quickAnswer ?? data.excerpt ?? ""),
    date,
    updatedAt: String(data.updatedAt ?? date),
    readTime: String(data.readTime ?? "6 phút đọc"),
    coverImage: String(data.coverImage ?? "/images/harvest.webp"),
    coverAlt: String(data.coverAlt ?? ""),
    author: String(data.author ?? "Ban biên tập Thư Viện Cà Phê"),
    authorId: data.authorId ? String(data.authorId) : undefined,
    reviewer: data.reviewer ? String(data.reviewer) : undefined,
    featured: Boolean(data.featured),
    relatedSlugs: Array.isArray(data.relatedSlugs)
      ? data.relatedSlugs.map(String)
      : [],
    takeaways: Array.isArray(data.takeaways) ? data.takeaways.map(String) : [],
    faq: Array.isArray(data.faq)
      ? (data.faq as { q?: unknown; a?: unknown }[])
          .filter((item) => item && item.q && item.a)
          .map((item) => ({ q: String(item.q), a: String(item.a) }))
      : [],
    references: Array.isArray(data.references)
      ? (data.references as ArticleReference[])
      : [],
  };
}

export function getAllArticles(): ArticleMeta[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".mdx"));
  const items = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
    const { data } = matter(raw);
    return mapFrontmatter(slug, data);
  });

  return items.sort((a, b) => {
    const stageCmp = a.stage.localeCompare(b.stage);
    if (stageCmp !== 0) return stageCmp;
    const featCmp = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    if (featCmp !== 0) return featCmp;
    return b.date.localeCompare(a.date);
  });
}

export function getArticleBySlug(slug: string): ArticleRecord | null {
  const fullPath = path.join(ARTICLES_DIR, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) return null;
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  return {
    ...mapFrontmatter(slug, data),
    content,
    headings: extractHeadings(content),
  };
}

export function getArticlesByPillar(pillarSlug: string): ArticleMeta[] {
  return getAllArticles().filter((a) => a.pillarSlug === pillarSlug);
}

export function getAdjacentArticles(slug: string): {
  prev: ArticleMeta | null;
  next: ArticleMeta | null;
} {
  const all = getAllArticles();
  const idx = all.findIndex((a) => a.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
  };
}

/**
 * Selects semantically related articles:
 * 1. Explicit frontmatter `relatedSlugs`
 * 2. Same pillar
 * 3. Closest value-chain stages (adjacent stages prioritized)
 */
export function getRelatedArticles(
  current: ArticleMeta,
  limit = 3
): ArticleMeta[] {
  const all = getAllArticles().filter((a) => a.slug !== current.slug);
  const bySlug = new Map(all.map((a) => [a.slug, a]));
  const picked: ArticleMeta[] = [];
  const seen = new Set<string>();

  const pushUnique = (item?: ArticleMeta) => {
    if (!item || seen.has(item.slug) || picked.length >= limit) return;
    seen.add(item.slug);
    picked.push(item);
  };

  for (const slug of current.relatedSlugs) {
    pushUnique(bySlug.get(slug));
  }

  const currentStage = Number.parseInt(current.stage, 10) || 0;
  const scored = all
    .filter((a) => !seen.has(a.slug))
    .sort((a, b) => {
      const samePillarDiff =
        Number(b.pillarSlug === current.pillarSlug) -
        Number(a.pillarSlug === current.pillarSlug);
      if (samePillarDiff !== 0) return samePillarDiff;

      const distA = Math.abs((Number.parseInt(a.stage, 10) || 0) - currentStage);
      const distB = Math.abs((Number.parseInt(b.stage, 10) || 0) - currentStage);
      if (distA !== distB) return distA - distB;

      return b.updatedAt.localeCompare(a.updatedAt);
    });

  for (const item of scored) {
    pushUnique(item);
  }

  return picked;
}

export function getLatestUpdateDate(items: { updatedAt: string }[]): Date {
  if (items.length === 0) return new Date("2026-12-30");
  const latest = items.reduce(
    (max, item) => (item.updatedAt > max ? item.updatedAt : max),
    items[0].updatedAt
  );
  return new Date(`${latest}T00:00:00.000Z`);
}
