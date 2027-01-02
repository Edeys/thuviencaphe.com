import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { getClusterById, type SeoTopicCluster } from "@/data/clusters";
import {
  compactReadTime,
  getCleanTopicBadge,
  getSearchIntentLabel,
  getTopicNavLabel,
  pickUniquePillarCover,
  SEARCH_INTENT_LIST,
  SEARCH_INTENT_MAP,
  selectUniqueCoverArticles,
  stripStageKicker,
  TOPIC_NAV_LABELS,
  type CoverSelectable,
  type SearchIntent,
  type SearchIntentInfo,
  type UniqueCoverSelectOptions,
} from "@/lib/editorial";

export {
  compactReadTime,
  getCleanTopicBadge,
  getSearchIntentLabel,
  getTopicNavLabel,
  pickUniquePillarCover,
  SEARCH_INTENT_LIST,
  SEARCH_INTENT_MAP,
  selectUniqueCoverArticles,
  stripStageKicker,
  TOPIC_NAV_LABELS,
};
export type {
  CoverSelectable,
  SearchIntent,
  SearchIntentInfo,
  UniqueCoverSelectOptions,
};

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

export type ArticleRole = "hub" | "spoke" | "glossary-deep" | "tool";
export type ReadingLevel = "basic" | "intermediate" | "advanced";

export const READING_LEVEL_LABELS: Record<ReadingLevel, string> = {
  basic: "Nền tảng",
  intermediate: "Trung cấp",
  advanced: "Chuyên sâu",
};

export interface RelatedArticleWithReason {
  article: ArticleMeta;
  reason: string;
  score: number;
}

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
  coverCaption?: string;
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

export interface ClusterReadingPath {
  cluster: SeoTopicCluster;
  items: (ArticleMeta & { isCurrent: boolean; order: number })[];
  totalCount: number;
  isWindowed: boolean;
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

function stripMdxToPlainText(markdown: string): string {
  return markdown
    .replace(/<[^>]+>/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*_>#~|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function computeReadTime(markdown: string, fallback?: unknown): string {
  const words = stripMdxToPlainText(markdown)
    .split(/\s+/)
    .filter(Boolean).length;
  if (words > 0) {
    const minutes = Math.max(3, Math.ceil(words / 210));
    return `${minutes} phút đọc`;
  }
  return String(fallback ?? "5 phút đọc");
}

function mapFrontmatter(
  slug: string,
  data: Record<string, unknown>,
  content: string
): ArticleMeta {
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
    readTime: computeReadTime(content, data.readTime),
    coverImage: String(data.coverImage ?? "/images/harvest.webp"),
    coverAlt: String(data.coverAlt ?? ""),
    coverCaption: data.coverCaption ? String(data.coverCaption) : undefined,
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
    const { data, content } = matter(raw);
    return mapFrontmatter(slug, data, content);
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
    ...mapFrontmatter(slug, data, content),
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

const LEVEL_ORDER: Record<ReadingLevel, number> = {
  basic: 0,
  intermediate: 1,
  advanced: 2,
};

export function compareClusterArticles(
  a: Pick<ArticleMeta, "slug" | "articleRole" | "level" | "date">,
  b: Pick<ArticleMeta, "slug" | "articleRole" | "level" | "date">,
  hubSlug?: string
): number {
  const hubDiff =
    Number(b.slug === hubSlug || b.articleRole === "hub") -
    Number(a.slug === hubSlug || a.articleRole === "hub");
  if (hubDiff !== 0) return hubDiff;

  const levelA = a.level ? LEVEL_ORDER[a.level] : 3;
  const levelB = b.level ? LEVEL_ORDER[b.level] : 3;
  if (levelA !== levelB) return levelA - levelB;

  const dateCmp = a.date.localeCompare(b.date);
  if (dateCmp !== 0) return dateCmp;
  return a.slug.localeCompare(b.slug);
}

function getTopicDomain(primaryTopic?: string): string | undefined {
  if (!primaryTopic) return undefined;
  const prefix = primaryTopic.split(".")[0]?.trim();
  return prefix || undefined;
}

function countSharedTags(a: string[], b: string[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  const setA = new Set(a.map((item) => item.trim().toLowerCase()).filter(Boolean));
  let shared = 0;
  const counted = new Set<string>();
  for (const item of b) {
    const key = item.trim().toLowerCase();
    if (key && setA.has(key) && !counted.has(key)) {
      counted.add(key);
      shared += 1;
    }
  }
  return shared;
}

/**
 * Scores and explains related articles using topic clusters, research domains,
 * hub status, shared species/methods, pillars, and adjacent value-chain stages.
 * Optional `excludeSlugs` prevents duplicating items already shown in the cluster path.
 */
export function getRelatedArticlesDetailed(
  current: ArticleMeta,
  limit = 5,
  excludeSlugs?: Set<string>
): RelatedArticleWithReason[] {
  if (limit <= 0) return [];
  const all = getAllArticles().filter(
    (a) => a.slug !== current.slug && !excludeSlugs?.has(a.slug)
  );
  const explicitSet = new Set(current.relatedSlugs);
  const currentDomain = getTopicDomain(current.primaryTopic);
  const currentStage = Number.parseInt(current.stage, 10) || 0;
  const currentCluster = getClusterById(current.clusterId);

  const scored: RelatedArticleWithReason[] = all.map((candidate) => {
    let score = 0;
    const isExplicit = explicitSet.has(candidate.slug);
    const sameCluster = Boolean(
      current.clusterId && candidate.clusterId === current.clusterId
    );
    const candDomain = getTopicDomain(candidate.primaryTopic);
    const sameDomain = Boolean(
      currentDomain && candDomain && currentDomain === candDomain
    );
    const samePillar = candidate.pillarSlug === current.pillarSlug;
    const isHubInSamePillar = samePillar && candidate.articleRole === "hub";
    const sharedCount =
      countSharedTags(current.methods, candidate.methods) +
      countSharedTags(current.species, candidate.species);
    const candStage = Number.parseInt(candidate.stage, 10) || 0;
    const adjacentStage = Math.abs(currentStage - candStage) === 1;

    if (isExplicit) score += 100;
    if (sameCluster) score += 55;
    if (sameDomain) score += 30;
    if (isHubInSamePillar) score += 22;
    if (sharedCount > 0) score += sharedCount * 12;
    if (samePillar) score += 18;
    if (adjacentStage) score += 8;

    let reason: string;
    if (sameCluster && currentCluster) {
      reason = `Cùng chủ đề · ${currentCluster.name}`;
    } else if (isHubInSamePillar) {
      reason = "Bài tổng quan cùng chủ đề";
    } else if (sameDomain) {
      reason = "Cùng nhóm nghiên cứu";
    } else if (sharedCount > 0) {
      reason = "Cùng phương pháp";
    } else if (isExplicit) {
      reason = "Đọc tiếp gợi ý";
    } else if (samePillar) {
      reason = getTopicNavLabel(current.pillarSlug, current.category);
    } else {
      reason = getTopicNavLabel(candidate.pillarSlug, candidate.category);
    }

    return { article: candidate, reason, score };
  });

  return scored
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      const dateCmp = b.article.updatedAt.localeCompare(a.article.updatedAt);
      if (dateCmp !== 0) return dateCmp;
      return a.article.title.localeCompare(b.article.title, "vi");
    })
    .slice(0, limit);
}

/**
 * Selects magazine-style related cards blending same-topic depth with
 * curiosity-sparking cross-topic reads, strictly deduplicating `coverImage`
 * values (and avoiding repeating the current article's own hero photo).
 */
export function getMagazineRelatedArticles(
  current: ArticleMeta,
  limit = 6,
  excludeSlugs?: Set<string>
): RelatedArticleWithReason[] {
  if (limit <= 0) return [];
  const allScored = getRelatedArticlesDetailed(current, 168, excludeSlugs);
  const usedCovers = new Set<string>([current.coverImage]);
  const usedSlugs = new Set<string>([current.slug, ...(excludeSlugs ?? [])]);

  const sameTopicPool = allScored.filter(
    (item) => item.article.pillarSlug === current.pillarSlug
  );
  const crossTopicPool = allScored.filter(
    (item) => item.article.pillarSlug !== current.pillarSlug
  );

  // Rank cross-topic pool to prefer intriguing hubs/featured/different pillars
  const rankedCross = [...crossTopicPool].sort((a, b) => {
    const aBoost =
      (a.article.featured ? 40 : 0) +
      (a.article.articleRole === "hub" ? 20 : 0);
    const bBoost =
      (b.article.featured ? 40 : 0) +
      (b.article.articleRole === "hub" ? 20 : 0);
    const diff = b.score + bBoost - (a.score + aBoost);
    if (diff !== 0) return diff;
    return b.article.updatedAt.localeCompare(a.article.updatedAt);
  });

  const picked: RelatedArticleWithReason[] = [];
  const tryTake = (item: RelatedArticleWithReason) => {
    if (picked.length >= limit) return false;
    if (
      usedSlugs.has(item.article.slug) ||
      usedCovers.has(item.article.coverImage)
    ) {
      return false;
    }
    usedSlugs.add(item.article.slug);
    usedCovers.add(item.article.coverImage);
    picked.push(item);
    return true;
  };

  // Blend half same-topic reads and half intriguing cross-topic reads
  const targetSame = Math.ceil(limit / 2);
  for (const item of sameTopicPool) {
    if (picked.length >= targetSame) break;
    tryTake(item);
  }

  // Spread cross-topic reads across distinct pillars first
  const usedCrossPillars = new Set<string>();
  for (const item of rankedCross) {
    if (picked.length >= limit) break;
    if (usedCrossPillars.has(item.article.pillarSlug)) continue;
    if (tryTake(item)) {
      usedCrossPillars.add(item.article.pillarSlug);
    }
  }

  // Fill any remaining slots deterministically with strict cover uniqueness
  for (const item of [...sameTopicPool, ...rankedCross]) {
    if (picked.length >= limit) break;
    tryTake(item);
  }

  return picked;
}

/**
 * Selects semantically related articles ranked by `getRelatedArticlesDetailed`.
 */
export function getRelatedArticles(
  current: ArticleMeta,
  limit = 3
): ArticleMeta[] {
  return getRelatedArticlesDetailed(current, limit).map((item) => item.article);
}

/**
 * Returns the pedagogically ordered reading path for the article's cluster,
 * windowed to at most `maxItems` (hub + local neighborhood around current)
 * so large clusters (15–50+ articles) stay compact on every article page.
 */
export function getClusterReadingPath(
  current: ArticleMeta,
  maxItems = 6
): ClusterReadingPath | null {
  if (!current.clusterId) return null;
  const cluster = getClusterById(current.clusterId);
  if (!cluster) return null;

  const matches = getAllArticles().filter((a) => a.clusterId === cluster.id);
  if (matches.length < 2) return null;

  const ordered = matches.sort((a, b) =>
    compareClusterArticles(a, b, cluster.hubSlug)
  );
  const full = ordered.map((item, idx) => ({
    ...item,
    isCurrent: item.slug === current.slug,
    order: idx + 1,
  }));

  if (full.length <= maxItems) {
    return {
      cluster,
      items: full,
      totalCount: full.length,
      isWindowed: false,
    };
  }

  const currentIdx = Math.max(
    0,
    full.findIndex((item) => item.isCurrent)
  );
  const pickedIndices = new Set<number>([0, currentIdx]);
  for (let delta = 1; pickedIndices.size < maxItems && delta < full.length; delta++) {
    if (currentIdx + delta < full.length) pickedIndices.add(currentIdx + delta);
    if (pickedIndices.size < maxItems && currentIdx - delta >= 0) {
      pickedIndices.add(currentIdx - delta);
    }
  }

  const items = Array.from(pickedIndices)
    .sort((a, b) => a - b)
    .map((idx) => full[idx]);

  return {
    cluster,
    items,
    totalCount: full.length,
    isWindowed: true,
  };
}

export function getLatestUpdateDate(items: { updatedAt: string }[]): Date {
  if (items.length === 0) return new Date("2026-12-30");
  const latest = items.reduce(
    (max, item) => (item.updatedAt > max ? item.updatedAt : max),
    items[0].updatedAt
  );
  return new Date(`${latest}T00:00:00.000Z`);
}
