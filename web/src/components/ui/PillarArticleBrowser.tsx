"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import ResponsiveImage from "@/components/ui/ResponsiveImage";

export interface PillarArticleCard {
  slug: string;
  title: string;
  excerpt: string;
  quickAnswer: string;
  category: string;
  clusterId?: string;
  clusterName: string;
  level?: "basic" | "intermediate" | "advanced";
  articleRole?: "hub" | "spoke" | "glossary-deep" | "tool";
  readTime: string;
  updatedAt: string;
  coverImage: string;
  coverAlt: string;
}

export interface PillarClusterOption {
  id: string;
  name: string;
  description: string;
  hubSlug?: string;
  count: number;
}

const LEVEL_LABELS: Record<"basic" | "intermediate" | "advanced", string> = {
  basic: "Nền tảng",
  intermediate: "Trung cấp",
  advanced: "Chuyên sâu",
};

export default function PillarArticleBrowser({
  stage,
  pillarCoverImage,
  articles,
  clusters,
}: {
  stage: string;
  pillarCoverImage: string;
  articles: PillarArticleCard[];
  clusters: PillarClusterOption[];
}) {
  const [selectedClusterId, setSelectedClusterId] = useState<string>("all");

  const activeCluster = useMemo(
    () => clusters.find((c) => c.id === selectedClusterId) ?? null,
    [clusters, selectedClusterId]
  );

  const visibleArticles = useMemo(() => {
    if (selectedClusterId === "all") return articles;
    return articles
      .filter((a) => a.clusterId === selectedClusterId)
      .sort((a, b) => {
        const aHub = Number(
          a.slug === activeCluster?.hubSlug || a.articleRole === "hub"
        );
        const bHub = Number(
          b.slug === activeCluster?.hubSlug || b.articleRole === "hub"
        );
        return bHub - aHub;
      });
  }, [articles, selectedClusterId, activeCluster]);

  const leadArticle =
    selectedClusterId === "all"
      ? articles.find((a) => a.articleRole === "hub") ?? articles[0] ?? null
      : null;

  const gridArticles =
    selectedClusterId === "all" && leadArticle
      ? articles.filter((a) => a.slug !== leadArticle.slug)
      : visibleArticles;

  const leadSharesPillarCover =
    Boolean(leadArticle) && leadArticle?.coverImage === pillarCoverImage;

  return (
    <div>
      {/* Branch-First Selector (Variant B Hairline) */}
      {clusters.length > 0 && (
        <section
          aria-label="Chọn nhánh kiến thức"
          className="border-b pb-6"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="t-eyebrow">
              Chọn nhánh kiến thức · Chặng {stage}
            </p>
            {selectedClusterId !== "all" && (
              <button
                type="button"
                onClick={() => setSelectedClusterId("all")}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-[var(--accent)] hover:underline"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                <span>Xem tất cả ({articles.length})</span>
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Lọc bài viết theo nhánh chuyên đề"
            className="mt-3.5 flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              onClick={() => setSelectedClusterId("all")}
              aria-pressed={selectedClusterId === "all"}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13.5px] font-medium transition-colors hover:border-[var(--fg)]"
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
              <span>Tất cả bài trong chặng</span>
              <span
                className="text-[12px] font-semibold tabular-nums"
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

            {clusters.map((cluster) => {
              const isSelected = selectedClusterId === cluster.id;
              if (cluster.count === 0) {
                return (
                  <span
                    key={cluster.id}
                    title="Nhánh đã quy hoạch, chưa có bài xuất bản"
                    className="inline-flex items-center gap-1.5 rounded-full border border-dashed px-3.5 py-1.5 text-[13px] text-[var(--muted)]"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <span>{cluster.name}</span>
                    <span className="text-[11.5px]">· Dự kiến</span>
                  </span>
                );
              }
              return (
                <button
                  key={cluster.id}
                  type="button"
                  onClick={() =>
                    setSelectedClusterId(isSelected ? "all" : cluster.id)
                  }
                  aria-pressed={isSelected}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13.5px] font-medium transition-colors hover:border-[var(--fg)]"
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
                    className="text-[12px] font-semibold tabular-nums"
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

          {activeCluster && (
            <p className="mt-4 max-w-[68ch] border-l-2 pl-3.5 text-[14.5px] leading-relaxed text-[var(--muted)]" style={{ borderColor: "var(--forest-ink)" }}>
              <strong className="font-semibold text-[var(--fg)]">
                {activeCluster.name}:
              </strong>{" "}
              {activeCluster.description}
            </p>
          )}
        </section>
      )}

      {/* Featured Hub / Lead Monograph Spotlight (when viewing full stage) */}
      {leadArticle && (
        <section
          aria-labelledby="pillar-lead-heading"
          className="border-b py-10"
          style={{ borderColor: "var(--line)" }}
        >
          <div
            className={
              leadSharesPillarCover
                ? "grid gap-6 rounded-xl border p-6 lg:grid-cols-12 lg:items-center lg:gap-10 md:p-8"
                : "grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10"
            }
            style={
              leadSharesPillarCover
                ? { background: "var(--surface)", borderColor: "var(--line)" }
                : undefined
            }
          >
            {!leadSharesPillarCover && (
              <Link
                href={`/bai-viet/${leadArticle.slug}/`}
                className="group block lg:col-span-6"
              >
                <div
                  className="tvcp-img-frame relative aspect-[16/10] overflow-hidden rounded-xl"
                  style={{ background: "var(--surface)" }}
                >
                  <ResponsiveImage
                    src={leadArticle.coverImage}
                    alt={leadArticle.coverAlt}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </Link>
            )}

            <div className={leadSharesPillarCover ? "lg:col-span-8" : "lg:col-span-6"}>
              <p
                className="font-heading text-[12px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: "var(--forest-ink)" }}
              >
                {leadArticle.articleRole === "hub"
                  ? `Bài nền tảng · Chặng ${stage}`
                  : `Đọc mở đầu · Chặng ${stage}`}
              </p>
              <h2
                id="pillar-lead-heading"
                className="mt-2 font-display text-[22px] font-semibold leading-[1.28] tracking-[-0.015em] text-[var(--fg)] md:text-[26px]"
              >
                <Link
                  href={`/bai-viet/${leadArticle.slug}/`}
                  className="transition-colors hover:text-[var(--accent)]"
                >
                  {leadArticle.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-[60ch] text-[15.5px] leading-relaxed text-[var(--muted)]">
                {leadArticle.quickAnswer || leadArticle.excerpt}
              </p>
              <p className="t-meta mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
                <span className="font-medium text-[var(--fg)]">
                  {leadArticle.clusterName}
                </span>
                {leadArticle.level && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{LEVEL_LABELS[leadArticle.level]}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>{leadArticle.readTime}</span>
                <span aria-hidden="true">·</span>
                <span>Cập nhật {leadArticle.updatedAt}</span>
              </p>
              <Link
                href={`/bai-viet/${leadArticle.slug}/`}
                className="mt-5 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[var(--accent)] hover:underline"
              >
                {leadArticle.articleRole === "hub"
                  ? "Đọc bài nền tảng"
                  : "Đọc bài mở đầu"}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      {gridArticles.length > 0 && (
        <section className="mt-10" aria-labelledby="pillar-articles-heading">
          <div
            className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b pb-2.5"
            style={{ borderColor: "var(--line)" }}
          >
            <h2
              id="pillar-articles-heading"
              className="font-display text-[20px] font-semibold text-[var(--fg)] md:text-[24px]"
            >
              {activeCluster
                ? `${activeCluster.name} (${gridArticles.length} bài)`
                : `Bài viết tiếp theo trong chặng (${gridArticles.length})`}
            </h2>
            <Link
              href="/kien-thuc/"
              className="text-[14px] font-semibold text-[var(--accent)] hover:underline"
            >
              Toàn bộ mục lục →
            </Link>
          </div>

          <div
            className={`grid grid-cols-1 gap-x-8 gap-y-10 ${
              gridArticles.length <= 2
                ? "md:grid-cols-2"
                : "md:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {gridArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/bai-viet/${article.slug}/`}
                className="group block"
              >
                <div
                  className="tvcp-img-frame relative aspect-[16/10] overflow-hidden rounded-lg"
                  style={{ background: "var(--surface)" }}
                >
                  <ResponsiveImage
                    src={article.coverImage}
                    alt={article.coverAlt}
                    sizes={
                      gridArticles.length <= 2
                        ? "(min-width: 768px) 50vw, 100vw"
                        : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    }
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[var(--muted)]">
                  <span className="font-heading font-semibold text-[var(--fg)]">
                    {article.clusterName}
                  </span>
                  {article.level && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{LEVEL_LABELS[article.level]}</span>
                    </>
                  )}
                  {article.articleRole === "hub" && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span
                        className="font-heading font-semibold"
                        style={{ color: "var(--forest-ink)" }}
                      >
                        Trụ cột
                      </span>
                    </>
                  )}
                </div>
                <h3 className="mt-1.5 line-clamp-2 font-display text-[17px] font-semibold leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                  {article.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-[14.5px] leading-relaxed text-[var(--muted)]">
                  {article.excerpt}
                </p>
                <p className="t-meta mt-2 tabular-nums">
                  {article.readTime} · {article.updatedAt}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
