"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, RotateCcw, Search, X } from "lucide-react";
import ResponsiveImage from "@/components/ui/ResponsiveImage";
import {
  compactReadTime,
  getSearchIntentLabel,
  SEARCH_INTENT_LIST,
  selectUniqueCoverArticles,
  type SearchIntent,
} from "@/lib/editorial";

export interface DirectoryArticle {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  category: string;
  pillarSlug: string;
  topicLabel: string;
  clusterName: string;
  searchIntent?: SearchIntent;
  readTime: string;
  articleRole?: "hub" | "spoke" | "glossary-deep" | "tool";
  featured?: boolean;
  updatedAt: string;
}

export interface DirectoryPillar {
  slug: string;
  name: string;
  shortName: string;
}

function norm(s: string) {
  return s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

function rankForCurated(a: DirectoryArticle, b: DirectoryArticle): number {
  const featDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
  if (featDiff !== 0) return featDiff;
  const hubDiff =
    Number(b.articleRole === "hub") - Number(a.articleRole === "hub");
  if (hubDiff !== 0) return hubDiff;
  const dateCmp = b.updatedAt.localeCompare(a.updatedAt);
  if (dateCmp !== 0) return dateCmp;
  return a.slug.localeCompare(b.slug);
}

export default function KnowledgeDirectory({
  articles,
  pillars,
}: {
  articles: DirectoryArticle[];
  pillars: DirectoryPillar[];
}) {
  const [query, setQuery] = useState("");
  const [pillarFilter, setPillarFilter] = useState<string>("all");
  const [intentFilter, setIntentFilter] = useState<"all" | SearchIntent>("all");

  const hasActiveFilter =
    query.trim() !== "" || pillarFilter !== "all" || intentFilter !== "all";

  const intentOptions = useMemo(() => {
    const counts = new Map<SearchIntent, number>();
    for (const item of articles) {
      if (!item.searchIntent) continue;
      if (pillarFilter !== "all" && item.pillarSlug !== pillarFilter) continue;
      counts.set(item.searchIntent, (counts.get(item.searchIntent) ?? 0) + 1);
    }
    return SEARCH_INTENT_LIST.map((info) => ({
      ...info,
      count: counts.get(info.value) ?? 0,
    })).filter((opt) => opt.count > 0);
  }, [articles, pillarFilter]);

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    return articles.filter((item) => {
      if (pillarFilter !== "all" && item.pillarSlug !== pillarFilter) {
        return false;
      }
      if (intentFilter !== "all" && item.searchIntent !== intentFilter) {
        return false;
      }
      if (!q) return true;
      return norm(
        `${item.title} ${item.excerpt} ${item.clusterName} ${item.category} ${item.topicLabel}`
      ).includes(q);
    });
  }, [articles, query, pillarFilter, intentFilter]);

  // Tier 1 Curated Magazine Grid: 3 or 6 cards with 100% unique coverImage
  const curatedCards = useMemo(() => {
    if (query.trim() !== "") return [];
    const usedCovers = new Set<string>();
    const usedSlugs = new Set<string>();
    const picked: DirectoryArticle[] = [];

    if (pillarFilter === "all") {
      // Pick 1 standout unique-cover article per topic for broad magazine discovery
      for (const pillar of pillars) {
        const pool = filtered
          .filter((a) => a.pillarSlug === pillar.slug)
          .sort(rankForCurated);
        const [one] = selectUniqueCoverArticles(pool, {
          limit: 1,
          usedCovers,
          usedSlugs,
        });
        if (one) picked.push(one);
      }
    }

    if (picked.length < 6) {
      const rest = selectUniqueCoverArticles(
        [...filtered].sort(rankForCurated),
        {
          limit: 6 - picked.length,
          usedCovers,
          usedSlugs,
        }
      );
      picked.push(...rest);
    }

    if (picked.length >= 6) return picked.slice(0, 6);
    if (picked.length >= 3) return picked.slice(0, 3);
    return [];
  }, [filtered, pillars, pillarFilter, query]);

  const groupedByPillar = useMemo(() => {
    return pillars
      .map((pillar) => ({
        pillar,
        items: filtered.filter((a) => a.pillarSlug === pillar.slug),
      }))
      .filter((group) => group.items.length > 0);
  }, [pillars, filtered]);

  const resetFilters = () => {
    setQuery("");
    setPillarFilter("all");
    setIntentFilter("all");
  };

  return (
    <div>
      {/* Minimalist Filter Bar: Search + Unnumbered Topics + Reader-Intent Chips */}
      <div
        className="flex flex-col gap-3.5 border-b pb-5"
        style={{ borderColor: "var(--line)" }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex w-full items-center gap-2.5 rounded-full border px-4 py-2 transition-colors focus-within:border-[var(--fg)] sm:max-w-md"
            style={{ background: "var(--surface)", borderColor: "var(--line)" }}
          >
            <Search
              className="size-4 shrink-0 text-[var(--muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Lọc theo tiêu đề, chủ đề, từ khóa…"
              aria-label="Lọc kho bài viết"
              className="min-w-0 flex-1 bg-transparent text-[14px] text-[var(--fg)] outline-none placeholder:text-[var(--muted)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Xóa từ khóa tìm kiếm"
                className="cursor-pointer rounded p-0.5 text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="t-meta tabular-nums" aria-live="polite">
            {filtered.length} / {articles.length} bài
          </p>
        </div>

        {/* Unnumbered Topic Filter Pills */}
        <div
          role="group"
          aria-label="Lọc theo chủ đề"
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            onClick={() => setPillarFilter("all")}
            aria-pressed={pillarFilter === "all"}
            className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3 py-1 text-[12.5px] font-medium transition-colors hover:border-[var(--fg)]"
            style={
              pillarFilter === "all"
                ? {
                    background: "var(--forest)",
                    borderColor: "var(--forest)",
                    color: "#ffffff",
                  }
                : {
                    background: "var(--bg)",
                    borderColor: "var(--line)",
                    color: "var(--fg)",
                  }
            }
          >
            Tất cả chủ đề
          </button>
          {pillars.map((pillar) => {
            const active = pillarFilter === pillar.slug;
            return (
              <button
                key={pillar.slug}
                type="button"
                onClick={() => setPillarFilter(active ? "all" : pillar.slug)}
                aria-pressed={active}
                title={pillar.name}
                className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3 py-1 text-[12.5px] font-medium transition-colors hover:border-[var(--fg)]"
                style={
                  active
                    ? {
                        background: "var(--forest)",
                        borderColor: "var(--forest)",
                        color: "#ffffff",
                      }
                    : {
                        background: "var(--surface)",
                        borderColor: "var(--line)",
                        color: "var(--fg)",
                      }
                }
              >
                {pillar.shortName}
              </button>
            );
          })}
        </div>

        {/* Reader-Intent Filter Chips (backed by real MDX searchIntent metadata) */}
        <div
          role="group"
          aria-label="Lọc theo kiểu bài đọc"
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            onClick={() => setIntentFilter("all")}
            aria-pressed={intentFilter === "all"}
            className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3 py-1 text-[12px] font-medium transition-colors hover:border-[var(--fg)]"
            style={
              intentFilter === "all"
                ? {
                    background: "var(--accent-bg)",
                    borderColor: "var(--accent)",
                    color: "var(--accent)",
                  }
                : {
                    background: "var(--bg)",
                    borderColor: "var(--line)",
                    color: "var(--muted)",
                  }
            }
          >
            Mọi kiểu bài
          </button>
          {intentOptions.map((opt) => {
            const active = intentFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setIntentFilter(active ? "all" : opt.value)}
                aria-pressed={active}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-[12px] font-medium transition-colors hover:border-[var(--fg)]"
                style={
                  active
                    ? {
                        background: "var(--accent-bg)",
                        borderColor: "var(--accent)",
                        color: "var(--accent)",
                      }
                    : {
                        background: "var(--bg)",
                        borderColor: "var(--line)",
                        color: "var(--muted)",
                      }
                }
              >
                <span>{opt.label}</span>
                <span className="text-[11px] tabular-nums opacity-80">
                  {opt.count}
                </span>
              </button>
            );
          })}

          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-1 inline-flex cursor-pointer items-center gap-1 text-[12.5px] font-semibold text-[var(--accent)] hover:underline"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Đặt lại
            </button>
          )}
        </div>
      </div>

      {/* Tier 1: Curated Magazine Visual Grid (3–6 cards, strictly unique covers, NO priority) */}
      {curatedCards.length > 0 && (
        <section aria-labelledby="explore-curated-heading" className="mt-8">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2
              id="explore-curated-heading"
              className="font-heading text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]"
            >
              Gợi ý nổi bật
            </h2>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {curatedCards.map((article) => (
              <article key={article.slug} className="flex flex-col">
                <Link
                  href={`/bai-viet/${article.slug}/`}
                  className="group flex flex-1 flex-col"
                >
                  <div
                    className="tvcp-img-frame relative aspect-[16/10] overflow-hidden rounded-[10px]"
                    style={{ background: "var(--surface)" }}
                  >
                    <ResponsiveImage
                      src={article.coverImage}
                      alt={article.coverAlt}
                      sizes="(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3 flex items-center gap-1.5 text-[12px]">
                    <span
                      className="font-heading font-semibold uppercase tracking-[0.08em]"
                      style={{ color: "var(--forest-ink)" }}
                    >
                      {article.topicLabel}
                    </span>
                    <span aria-hidden="true" className="text-[var(--muted)]">
                      ·
                    </span>
                    <span className="tabular-nums text-[var(--muted)]">
                      {compactReadTime(article.readTime)}
                    </span>
                  </p>
                  <h3 className="mt-1.5 line-clamp-2 font-display text-[17px] font-semibold leading-[1.34] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                    {article.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-[1.58] text-[var(--muted)]">
                    {article.excerpt}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Tier 2: Full Editorial Archive List (2-line hairline rows, NO thumbnails, all 168 links in SSR HTML) */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-display text-[17px] font-semibold text-[var(--fg)]">
            Không có bài viết phù hợp với bộ lọc hiện tại
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-[13px] font-semibold transition-colors hover:bg-[var(--surface)]"
            style={{ borderColor: "var(--fg)", color: "var(--fg)" }}
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Xem đủ {articles.length} bài viết
          </button>
        </div>
      ) : (
        <div className="mt-11 space-y-12">
          {groupedByPillar.map(({ pillar, items }) => (
            <section
              key={pillar.slug}
              id={`chu-de-${pillar.slug}`}
              aria-labelledby={`heading-${pillar.slug}`}
              className="scroll-mt-24"
            >
              <div
                className="flex items-baseline justify-between gap-4 border-b pb-3"
                style={{ borderColor: "var(--fg)" }}
              >
                <div className="flex items-baseline gap-2.5">
                  <h2
                    id={`heading-${pillar.slug}`}
                    className="font-display text-[19px] font-semibold leading-snug text-[var(--fg)] md:text-[21px]"
                  >
                    {pillar.name}
                  </h2>
                  <span className="t-meta tabular-nums">{items.length} bài</span>
                </div>

                <Link
                  href={`/chuyen-muc/${pillar.slug}/`}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[13px] font-semibold text-[var(--accent)] hover:underline"
                >
                  <span>Xem chủ đề</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>

              <ul
                className="divide-y border-b"
                style={{ borderColor: "var(--line)" }}
              >
                {items.map((article) => {
                  const intentShort = getSearchIntentLabel(
                    article.searchIntent,
                    true
                  );
                  return (
                    <li
                      key={article.slug}
                      style={{ borderColor: "var(--line)" }}
                    >
                      <Link
                        href={`/bai-viet/${article.slug}/`}
                        className="group block py-4"
                      >
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                          <span className="min-w-0 font-heading text-[15.5px] font-semibold leading-[1.4] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                            {article.title}
                          </span>
                          <span className="shrink-0 text-[12.5px] tabular-nums text-[var(--muted)]">
                            <span>{article.clusterName}</span>
                            {intentShort ? (
                              <>
                                <span aria-hidden="true"> · </span>
                                <span
                                  className="font-medium"
                                  style={{ color: "var(--forest-ink)" }}
                                >
                                  {intentShort}
                                </span>
                              </>
                            ) : null}
                            <span aria-hidden="true"> · </span>
                            <span>{compactReadTime(article.readTime)}</span>
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-2 max-w-[74ch] text-[13.5px] leading-[1.58] text-[var(--muted)]">
                          {article.excerpt}
                        </p>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
