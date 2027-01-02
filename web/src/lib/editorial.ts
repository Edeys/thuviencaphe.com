import { PILLAR_MAP } from "@/data/pillars";

export type SearchIntent =
  | "informational"
  | "definition"
  | "how-to"
  | "comparison"
  | "troubleshooting"
  | "commercial-investigation";

export interface SearchIntentInfo {
  value: SearchIntent;
  label: string;
  shortLabel: string;
}

/**
 * Reader-friendly Vietnamese blog labels mapped directly to actual `searchIntent`
 * values present across the MDX library.
 */
export const SEARCH_INTENT_LIST: readonly SearchIntentInfo[] = [
  {
    value: "informational",
    label: "Khoa học & Chuyện cà phê",
    shortLabel: "Khoa học",
  },
  {
    value: "how-to",
    label: "Hướng dẫn thực hành",
    shortLabel: "Hướng dẫn",
  },
  {
    value: "comparison",
    label: "So sánh & Phân biệt",
    shortLabel: "So sánh",
  },
  {
    value: "troubleshooting",
    label: "Chẩn đoán & Sửa lỗi",
    shortLabel: "Sửa lỗi",
  },
  {
    value: "definition",
    label: "Giải mã khái niệm",
    shortLabel: "Giải mã",
  },
  {
    value: "commercial-investigation",
    label: "Chọn mua & Thiết bị",
    shortLabel: "Chọn mua",
  },
] as const;

export const SEARCH_INTENT_MAP: Record<SearchIntent, SearchIntentInfo> =
  Object.fromEntries(
    SEARCH_INTENT_LIST.map((item) => [item.value, item])
  ) as Record<SearchIntent, SearchIntentInfo>;

export function getSearchIntentLabel(
  intent?: SearchIntent,
  short = false
): string | undefined {
  if (!intent || !Object.hasOwn(SEARCH_INTENT_MAP, intent)) return undefined;
  return short
    ? SEARCH_INTENT_MAP[intent].shortLabel
    : SEARCH_INTENT_MAP[intent].label;
}

/**
 * Unnumbered magazine topic navigation labels keyed by pillar slug.
 * Preserves all 6 frozen `/chuyen-muc/<slug>/` routes without syllabus numbers.
 */
export const TOPIC_NAV_LABELS: Record<string, string> = {
  "cay-va-vung-trong": "Vùng trồng",
  "so-che-va-len-men": "Sơ chế",
  "hat-va-fine-robusta": "Hạt & Robusta",
  "khoa-hoc-rang": "Rang",
  "pha-che-va-chiet-xuat": "Pha chế",
  "cam-quan-va-thi-truong": "Cảm quan",
};

export function getTopicNavLabel(pillarSlug: string, fallback?: string): string {
  if (Object.hasOwn(TOPIC_NAV_LABELS, pillarSlug)) {
    return TOPIC_NAV_LABELS[pillarSlug];
  }
  if (Object.hasOwn(PILLAR_MAP, pillarSlug)) {
    return PILLAR_MAP[pillarSlug].shortName;
  }
  return fallback ?? pillarSlug;
}

/**
 * Strips leading syllabus prefixes such as `CHẶNG 01 · `, `Chặng 02: `, or
 * `CHẶNG 05 - ` from MDX kickers at render time without modifying MDX files.
 */
export function stripStageKicker(kicker?: string): string {
  if (!kicker) return "";
  return kicker
    .replace(/^\s*chặng\s*\d+\s*[·•:\-–—]\s*/iu, "")
    .trim();
}

/**
 * Returns a clean, human-friendly Vietnamese topic label for magazine UI badges.
 * Prefers the canonical pillar short name when available, falling back to the
 * stage-stripped kicker.
 */
export function getCleanTopicBadge(opts: {
  pillarSlug?: string;
  kicker?: string;
  category?: string;
}): string {
  if (opts.pillarSlug && Object.hasOwn(TOPIC_NAV_LABELS, opts.pillarSlug)) {
    return TOPIC_NAV_LABELS[opts.pillarSlug];
  }
  if (opts.pillarSlug && Object.hasOwn(PILLAR_MAP, opts.pillarSlug)) {
    return PILLAR_MAP[opts.pillarSlug].shortName;
  }
  const stripped = stripStageKicker(opts.kicker);
  if (stripped) return stripped;
  return opts.category ?? "Tri thức cà phê";
}

export function compactReadTime(readTime: string): string {
  return readTime.replace(/\s*đọc$/i, "");
}

export interface CoverSelectable {
  slug: string;
  coverImage: string;
}

export interface UniqueCoverSelectOptions {
  limit: number;
  preferredSlugs?: readonly string[];
  usedCovers?: Set<string>;
  usedSlugs?: Set<string>;
  /**
   * When true (default), newly picked slugs and covers are recorded into
   * `usedCovers` and `usedSlugs` so sequential page bands never repeat images.
   */
  trackInSets?: boolean;
}

/**
 * Deterministically selects up to `limit` articles with 100% unique `coverImage`
 * values (and unique slugs), prioritizing `preferredSlugs` before falling back
 * to `candidates` in order. Never duplicates a cover image within a grid or
 * across sections sharing `usedCovers`.
 */
export function selectUniqueCoverArticles<T extends CoverSelectable>(
  candidates: readonly T[],
  options: UniqueCoverSelectOptions
): T[] {
  const { limit, preferredSlugs, trackInSets = true } = options;
  if (limit <= 0 || candidates.length === 0) return [];

  const covers = trackInSets
    ? (options.usedCovers ?? new Set<string>())
    : new Set<string>(options.usedCovers);
  const slugs = trackInSets
    ? (options.usedSlugs ?? new Set<string>())
    : new Set<string>(options.usedSlugs);

  const picked: T[] = [];
  const tryPick = (item: T | undefined) => {
    if (!item || picked.length >= limit) return;
    if (slugs.has(item.slug) || covers.has(item.coverImage)) return;
    slugs.add(item.slug);
    covers.add(item.coverImage);
    picked.push(item);
  };

  if (preferredSlugs?.length) {
    const bySlug = new Map(candidates.map((item) => [item.slug, item]));
    for (const slug of preferredSlugs) {
      tryPick(bySlug.get(slug));
      if (picked.length >= limit) break;
    }
  }

  for (const item of candidates) {
    if (picked.length >= limit) break;
    tryPick(item);
  }

  return picked;
}

/**
 * Picks an unused cover image for a topic block so the homepage's 6 topic cards
 * never repeat images already displayed in hero or feature strips above.
 */
export function pickUniquePillarCover<
  T extends {
    coverImage: string;
    coverAlt: string;
    articleRole?: string;
    featured?: boolean;
  },
>(
  pillar: { coverImage: string; coverAlt: string },
  pillarArticles: readonly T[],
  usedCovers: Set<string>
): { coverImage: string; coverAlt: string } {
  if (!usedCovers.has(pillar.coverImage)) {
    usedCovers.add(pillar.coverImage);
    return { coverImage: pillar.coverImage, coverAlt: pillar.coverAlt };
  }

  const ranked = [...pillarArticles].sort((a, b) => {
    const rank = (x: T) => (x.articleRole === "hub" ? 0 : x.featured ? 1 : 2);
    return rank(a) - rank(b);
  });

  for (const item of ranked) {
    if (!usedCovers.has(item.coverImage)) {
      usedCovers.add(item.coverImage);
      return { coverImage: item.coverImage, coverAlt: item.coverAlt };
    }
  }

  return { coverImage: pillar.coverImage, coverAlt: pillar.coverAlt };
}
