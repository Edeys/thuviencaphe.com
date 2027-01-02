"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";

export interface PillarArticleRow {
  slug: string;
  title: string;
  clusterId?: string;
  clusterName: string;
  articleRole?: "hub" | "spoke" | "glossary-deep" | "tool";
  level?: "basic" | "intermediate" | "advanced";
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

const LEVEL_ORDER: Record<"basic" | "intermediate" | "advanced", number> = {
  basic: 0,
  intermediate: 1,
  advanced: 2,
};

const CLUSTER_PAGE_SIZE = 15;

function compactReadTime(readTime: string): string {
  return readTime.replace(/\s*đọc$/i, "");
}

function sortClusterItems(
  items: PillarArticleRow[],
  hubSlug?: string
): PillarArticleRow[] {
  return [...items].sort((a, b) => {
    const aHub = Number(a.slug === hubSlug || a.articleRole === "hub");
    const bHub = Number(b.slug === hubSlug || b.articleRole === "hub");
    if (bHub !== aHub) return bHub - aHub;

    const levelA = a.level ? LEVEL_ORDER[a.level] : 3;
    const levelB = b.level ? LEVEL_ORDER[b.level] : 3;
    if (levelA !== levelB) return levelA - levelB;

    const dateCmp = a.date.localeCompare(b.date);
    if (dateCmp !== 0) return dateCmp;
    return a.slug.localeCompare(b.slug);
  });
}

export default function PillarArticleBrowser({
  articles,
  clusters,
}: {
  articles: PillarArticleRow[];
  clusters: PillarClusterOption[];
}) {
  const [selectedClusterId, setSelectedClusterId] = useState<string>("all");
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  const validClusterIds = useMemo(
    () => new Set(clusters.filter((c) => c.count > 0).map((c) => c.id)),
    [clusters]
  );

  // Static-export safe sync with ?nhanh=<id> (preserving #hash anchor scrolling for all-view)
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

  const activeCluster = useMemo(
    () => clusters.find((c) => c.id === selectedClusterId) ?? null,
    [clusters, selectedClusterId]
  );

  const grouped = useMemo(() => {
    if (selectedClusterId !== "all") {
      const items = sortClusterItems(
        articles.filter((a) => a.clusterId === selectedClusterId),
        activeCluster?.hubSlug
      );
      return [
        {
          id: selectedClusterId,
          name: activeCluster?.name ?? "",
          description: activeCluster?.description ?? "",
          hubSlug: activeCluster?.hubSlug,
          items,
        },
      ];
    }

    const groups: Array<{
      id: string;
      name: string;
      description: string;
      hubSlug?: string;
      items: PillarArticleRow[];
    }> = [];
    const seen = new Set<string>();

    for (const cluster of clusters) {
      const items = sortClusterItems(
        articles.filter((a) => a.clusterId === cluster.id),
        cluster.hubSlug
      );
      if (items.length > 0) {
        items.forEach((a) => seen.add(a.slug));
        groups.push({
          id: cluster.id,
          name: cluster.name,
          description: cluster.description,
          hubSlug: cluster.hubSlug,
          items,
        });
      }
    }

    const rest = articles.filter((a) => !seen.has(a.slug));
    if (rest.length > 0) {
      groups.push({
        id: "other",
        name: "Bài viết khác",
        description: "",
        items: rest,
      });
    }

    return groups;
  }, [articles, clusters, selectedClusterId, activeCluster]);

  const activeClusters = clusters.filter((c) => c.count > 0);

  return (
    <div>
      {/* Quiet Branch Filter Pills */}
      {activeClusters.length > 1 && (
        <div
          role="group"
          aria-label="Lọc bài viết theo nhánh chuyên đề"
          className="flex flex-wrap items-center gap-2 border-b pb-5"
          style={{ borderColor: "var(--line)" }}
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
            <span>Tất cả</span>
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
                onClick={() => selectCluster(isSelected ? "all" : cluster.id)}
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

          {selectedClusterId !== "all" && (
            <button
              type="button"
              onClick={() => selectCluster("all")}
              className="ml-1 inline-flex cursor-pointer items-center gap-1 text-[12.5px] font-semibold text-[var(--accent)] hover:underline"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Đặt lại
            </button>
          )}
        </div>
      )}

      {/* 1-Line Pure Text Magazine Index grouped by branch with SSR descriptions & jump anchors */}
      <div className="mt-8 space-y-10">
        {grouped.map((group) => {
          const isExpanded =
            Boolean(expandedGroups[group.id]) ||
            selectedClusterId !== "all" ||
            group.items.length <= CLUSTER_PAGE_SIZE;
          const visibleItems = isExpanded
            ? group.items
            : group.items.slice(0, CLUSTER_PAGE_SIZE);
          const hiddenCount = group.items.length - visibleItems.length;

          return (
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
                    <h2 className="font-display text-[17px] font-semibold text-[var(--fg)] md:text-[18px]">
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
                {visibleItems.map((article) => {
                  const isHub =
                    article.slug === group.hubSlug ||
                    article.articleRole === "hub";
                  return (
                    <li key={article.slug} style={{ borderColor: "var(--line)" }}>
                      <Link
                        href={`/bai-viet/${article.slug}/`}
                        className="group flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                      >
                        <span className="min-w-0 font-heading text-[15.5px] font-medium leading-[1.42] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                          {article.title}
                        </span>
                        <span className="shrink-0 text-[12.5px] tabular-nums text-[var(--muted)]">
                          {isHub ? (
                            <>
                              <span
                                className="font-medium"
                                style={{ color: "var(--forest-ink)" }}
                              >
                                Bài nền tảng
                              </span>
                              <span aria-hidden="true"> · </span>
                            </>
                          ) : null}
                          {compactReadTime(article.readTime)}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {hiddenCount > 0 && (
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedGroups((prev) => ({
                        ...prev,
                        [group.id]: true,
                      }))
                    }
                    className="cursor-pointer text-[13px] font-semibold text-[var(--accent)] hover:underline"
                  >
                    Xem thêm {hiddenCount} bài trong nhánh này →
                  </button>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
