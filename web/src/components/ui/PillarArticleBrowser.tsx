"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { RotateCcw, Search, X } from "lucide-react";
import ResponsiveImage from "@/components/ui/ResponsiveImage";
import {
  compactReadTime,
  getSearchIntentLabel,
  SEARCH_INTENT_LIST,
  selectUniqueCoverArticles,
  type SearchIntent,
} from "@/lib/editorial";

export interface PillarArticleRow {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  clusterId?: string;
  clusterName: string;
  articleRole?: "hub" | "spoke" | "glossary-deep" | "tool";
  featured?: boolean;
  searchIntent?: SearchIntent;
  date: string;
  readTime: string;
}

export interface PillarClusterOption {
  id: string;
  name: string;
  description: string;
  hubSlug?: string;
  count: number;
}

function norm(s: string) {
  return s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

function sortClusterItems(
  items: PillarArticleRow[],
  hubSlug?: string
): PillarArticleRow[] {
  return [...items].sort((a, b) => {
    const aFeatured = Number(Boolean(a.featured));
    const bFeatured = Number(Boolean(b.featured));
    if (bFeatured !== aFeatured) return bFeatured - aFeatured;

    const aHub = Number(a.slug === hubSlug || a.articleRole === "hub");
    const bHub = Number(b.slug === hubSlug || b.articleRole === "hub");
    if (bHub !== aHub) return bHub - aHub;

    const dateCmp = b.date.localeCompare(a.date);
    if (dateCmp !== 0) return dateCmp;
    return a.slug.localeCompare(b.slug);
  });
}

export default function PillarArticleBrowser({
  articles,
  clusters,
  mastheadCoverImage,
}: {
  articles: PillarArticleRow[];
  clusters: PillarClusterOption[];
  mastheadCoverImage?: string;
}) {
  const [selectedClusterId, setSelectedClusterId] = useState<string>("all");
  const [selectedIntent, setSelectedIntent] = useState<"all" | SearchIntent>(
    "all"
  );
  const [query, setQuery] = useState("");

  const validClusterIds = useMemo(
    () => new Set(clusters.filter((c) => c.count > 0).map((c) => c.id)),
    [clusters]
  );

  // Static-export safe sync with ?nhanh=<id>
  useEffect(() => {
    const syncFromUrl = () => {
      const param = new URLSearchParams(window.location.search).get("nhanh");
      if (param && validClusterIds.has(param)) {
        setSelectedClusterId(param);
      } else {
        setSelectedClusterId("all");
      }
    };
    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, [validClusterIds]);

  const selectCluster = (nextId: string) => {
    setSelectedClusterId(nextId);
    try {
      const url = new URL(window.location.href);
      if (nextId === "all") url.searchParams.delete("nhanh");
      else url.searchParams.set("nhanh", nextId);
      url.hash = "";
      window.history.replaceState(null, "", url.toString());
    } catch {
      // ignore restricted history environments
    }
  };

  const intentOptions = useMemo(() => {
    const counts = new Map<SearchIntent, number>();
    for (const item of articles) {
      if (!item.searchIntent) continue;
      if (selectedClusterId !== "all" && item.clusterId !== selectedClusterId) {
        continue;
      }
      counts.set(item.searchIntent, (counts.get(item.searchIntent) ?? 0) + 1);
    }
    return SEARCH_INTENT_LIST.map((info) => ({
      ...info,
      count: counts.get(info.value) ?? 0,
    })).filter((opt) => opt.count > 0);
  }, [articles, selectedClusterId]);

  const hasActiveFilter =
    selectedClusterId !== "all" ||
    selectedIntent !== "all" ||
    query.trim() !== "";

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    return articles.filter((item) => {
      if (selectedClusterId !== "all" && item.clusterId !== selectedClusterId) {
        return false;
      }
      if (selectedIntent !== "all" && item.searchIntent !== selectedIntent) {
        return false;
      }
      if (!q) return true;
      return norm(
        `${item.title} ${item.excerpt} ${item.clusterName}`
      ).includes(q);
    });
  }, [articles, selectedClusterId, selectedIntent, query]);

  // Curated top-tier visual strip (3 cards, strictly unique coverImage, never duplicating masthead cover)
  const curatedCards = useMemo(() => {
    if (query.trim() !== "") return [];
    const ranked = sortClusterItems(filtered);
    const excludeCovers = new Set<string>(
      mastheadCoverImage ? [mastheadCoverImage] : []
    );
    const picked = selectUniqueCoverArticles(ranked, {
      limit: 3,
      usedCovers: excludeCovers,
      trackInSets: false,
    });
    return picked.length >= 3 ? picked : [];
  }, [filtered, query, mastheadCoverImage]);

  const activeCluster = useMemo(
    () => clusters.find((c) => c.id === selectedClusterId) ?? null,
    [clusters, selectedClusterId]
  );

  const grouped = useMemo(() => {
    if (selectedClusterId !== "all") {
      const items = sortClusterItems(filtered, activeCluster?.hubSlug);
      return items.length > 0
        ? [
            {
              id: selectedClusterId,
              name: activeCluster?.name ?? "",
              description: activeCluster?.description ?? "",
              items,
            },
          ]
        : [];
    }

    const groups: Array<{
      id: string;
      name: string;
      description: string;
      items: PillarArticleRow[];
    }> = [];
    const seen = new Set<string>();

    for (const cluster of clusters) {
      const items = sortClusterItems(
        filtered.filter((a) => a.clusterId === cluster.id),
        cluster.hubSlug
      );
      if (items.length > 0) {
        items.forEach((a) => seen.add(a.slug));
        groups.push({
          id: cluster.id,
          name: cluster.name,
          description: cluster.description,
          items,
        });
      }
    }

    const rest = filtered.filter((a) => !seen.has(a.slug));
    if (rest.length > 0) {
      groups.push({
        id: "other",
        name: "Bài viết khác",
        description: "",
        items: rest,
      });
    }

    return groups;
  }, [filtered, clusters, selectedClusterId, activeCluster]);

  const activeClusters = clusters.filter((c) => c.count > 0);

  const resetAll = () => {
    selectCluster("all");
    setSelectedIntent("all");
    setQuery("");
  };

  return (
    <div>
      {/* Filter Bar: Search + Topic Branch Chips + Reader-Intent Chips */}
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
              placeholder="Lọc bài trong chủ đề này…"
              aria-label="Lọc bài viết trong chủ đề"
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

        {/* Branch Filter Pills */}
        {activeClusters.length > 1 && (
          <div
            role="group"
            aria-label="Lọc bài viết theo nhánh chủ đề"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              onClick={() => selectCluster("all")}
              aria-pressed={selectedClusterId === "all"}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[13px] font-medium transition-colors hover:border-[var(--fg)]"
              style={
                selectedClusterId === "all"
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
              <span>Tất cả nhánh</span>
              <span
                className="text-[11.5px] tabular-nums"
                style={{
                  color:
                    selectedClusterId === "all"
                      ? "var(--on-forest-muted)"
                      : "var(--muted)",
                }}
              >
                {articles.length}
              </span>
            </button>

            {activeClusters.map((cluster) => {
              const isSelected = selectedClusterId === cluster.id;
              return (
                <button
                  key={cluster.id}
                  type="button"
                  onClick={() =>
                    selectCluster(isSelected ? "all" : cluster.id)
                  }
                  aria-pressed={isSelected}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[13px] font-medium transition-colors hover:border-[var(--fg)]"
                  style={
                    isSelected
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
                  <span>{cluster.name}</span>
                  <span
                    className="text-[11.5px] tabular-nums"
                    style={{
                      color: isSelected
                        ? "var(--on-forest-muted)"
                        : "var(--forest-ink)",
                    }}
                  >
                    {cluster.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Practical Reader-Intent Chips */}
        {intentOptions.length > 1 && (
          <div
            role="group"
            aria-label="Lọc theo kiểu bài đọc"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => setSelectedIntent("all")}
              aria-pressed={selectedIntent === "all"}
              className="cursor-pointer whitespace-nowrap rounded-full border px-3 py-1 text-[12px] font-medium transition-colors hover:border-[var(--fg)]"
              style={
                selectedIntent === "all"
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
              const active = selectedIntent === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    setSelectedIntent(active ? "all" : opt.value)
                  }
                  aria-pressed={active}
                  className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-[12px] font-medium transition-colors hover:border-[var(--fg)]"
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
                onClick={resetAll}
                className="ml-1 inline-flex cursor-pointer items-center gap-1 text-[12.5px] font-semibold text-[var(--accent)] hover:underline"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Đặt lại
              </button>
            )}
          </div>
        )}
      </div>

      {/* Tier 1: Curated Magazine Grid (3 visual cards, strictly unique coverImage, NO priority) */}
      {curatedCards.length > 0 && (
        <section aria-labelledby="pillar-featured-heading" className="mt-8">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2
              id="pillar-featured-heading"
              className="font-heading text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]"
            >
              Nổi bật trong chủ đề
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
                      className="truncate font-heading font-semibold"
                      style={{ color: "var(--forest-ink)" }}
                    >
                      {article.clusterName}
                    </span>
                    <span aria-hidden="true" className="text-[var(--muted)]">
                      ·
                    </span>
                    <span className="shrink-0 tabular-nums text-[var(--muted)]">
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

      {/* Tier 2: Full Editorial Archive List (2-line hairline rows, NO thumbnails, 100% SSR rendered) */}
      {grouped.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-display text-[17px] font-semibold text-[var(--fg)]">
            Không có bài viết phù hợp với bộ lọc hiện tại
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-[13px] font-semibold transition-colors hover:bg-[var(--surface)]"
            style={{ borderColor: "var(--fg)", color: "var(--fg)" }}
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Xem đủ {articles.length} bài viết
          </button>
        </div>
      ) : (
        <div className="mt-11 space-y-11">
          {grouped.map((group) => (
            <section
              key={group.id}
              id={group.id}
              aria-label={group.name || "Danh sách bài viết"}
              className="scroll-mt-24"
            >
              {group.name && (
                <div
                  className="border-b pb-3"
                  style={{ borderColor: "var(--fg)" }}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="font-display text-[18px] font-semibold text-[var(--fg)] md:text-[20px]">
                      {group.name}
                    </h2>
                    <span className="t-meta shrink-0 tabular-nums">
                      {group.items.length} bài
                    </span>
                  </div>
                  {group.description && (
                    <p className="mt-1 max-w-[66ch] text-[13.5px] leading-relaxed text-[var(--muted)]">
                      {group.description}
                    </p>
                  )}
                </div>
              )}

              <ul
                className="divide-y border-b"
                style={{ borderColor: "var(--line)" }}
              >
                {group.items.map((article) => {
                  const intentLabel = getSearchIntentLabel(
                    article.searchIntent,
                    true
                  );
                  return (
                    <li key={article.slug} style={{ borderColor: "var(--line)" }}>
                      <Link
                        href={`/bai-viet/${article.slug}/`}
                        className="group block py-4"
                      >
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                          <span className="min-w-0 font-heading text-[15.5px] font-semibold leading-[1.4] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                            {article.title}
                          </span>
                          <span className="shrink-0 text-[12.5px] tabular-nums text-[var(--muted)]">
                            {intentLabel ? (
                              <>
                                <span
                                  className="font-medium"
                                  style={{ color: "var(--forest-ink)" }}
                                >
                                  {intentLabel}
                                </span>
                                <span aria-hidden="true"> · </span>
                              </>
                            ) : null}
                            {compactReadTime(article.readTime)}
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
