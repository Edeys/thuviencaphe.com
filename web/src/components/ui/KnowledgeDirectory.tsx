"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import ResponsiveImage from "@/components/ui/ResponsiveImage";

export interface DirectoryArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  pillarSlug: string;
  stage: string;
  clusterName: string;
  level?: "basic" | "intermediate" | "advanced";
  readTime: string;
  updatedAt: string;
  coverImage: string;
  coverAlt: string;
  articleRole?: "hub" | "spoke" | "glossary-deep" | "tool";
}

export interface DirectoryPillar {
  stage: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
}

const LEVEL_LABELS: Record<"basic" | "intermediate" | "advanced", string> = {
  basic: "Nền tảng",
  intermediate: "Trung cấp",
  advanced: "Chuyên sâu",
};

const LEVEL_OPTIONS: Array<{
  value: "all" | "basic" | "intermediate" | "advanced";
  label: string;
}> = [
  { value: "all", label: "Mọi cấp độ" },
  { value: "basic", label: "Nền tảng" },
  { value: "intermediate", label: "Trung cấp" },
  { value: "advanced", label: "Chuyên sâu" },
];

function norm(s: string) {
  return s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

export default function KnowledgeDirectory({
  articles,
  pillars,
}: {
  articles: DirectoryArticle[];
  pillars: DirectoryPillar[];
}) {
  const [query, setQuery] = useState("");
  const [stageFilter, setStageFilter] = useState<string>("all");
  const [levelFilter, setLevelFilter] = useState<
    "all" | "basic" | "intermediate" | "advanced"
  >("all");
  const [view, setView] = useState<"index" | "grid">("index");

  const hasActiveFilter =
    query.trim() !== "" || stageFilter !== "all" || levelFilter !== "all";

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    return articles.filter((item) => {
      if (stageFilter !== "all" && item.stage !== stageFilter) return false;
      if (levelFilter !== "all" && item.level !== levelFilter) return false;
      if (!q) return true;
      return norm(
        `${item.title} ${item.excerpt} ${item.clusterName} ${item.category} chang ${item.stage}`
      ).includes(q);
    });
  }, [articles, query, stageFilter, levelFilter]);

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
    setStageFilter("all");
    setLevelFilter("all");
  };

  return (
    <div>
      {/* Minimalist Hairline Filter Strip */}
      <div
        className="flex flex-col gap-4 border-b pb-5"
        style={{ borderColor: "var(--line)" }}
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div
            className="flex w-full items-center gap-2.5 rounded-lg border px-3.5 py-2.5 transition-colors focus-within:border-[var(--fg)] md:max-w-md"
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
              placeholder="Lọc theo tiêu đề, chủ đề, nhánh kiến thức…"
              aria-label="Lọc danh mục bài viết"
              className="min-w-0 flex-1 bg-transparent text-[14.5px] text-[var(--fg)] outline-none placeholder:text-[var(--muted)]"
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

          <div className="flex flex-wrap items-center justify-between gap-3 md:justify-end">
            <p className="t-meta tabular-nums" aria-live="polite">
              Hiển thị {filtered.length} / {articles.length} bài
            </p>

            <div
              role="group"
              aria-label="Chế độ hiển thị"
              className="inline-flex rounded-lg border p-0.5"
              style={{
                borderColor: "var(--line)",
                background: "var(--surface)",
              }}
            >
              <button
                type="button"
                onClick={() => setView("index")}
                aria-pressed={view === "index"}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors"
                style={
                  view === "index"
                    ? { background: "var(--forest)", color: "#ffffff" }
                    : { color: "var(--muted)" }
                }
              >
                <List className="size-3.5" aria-hidden="true" />
                <span>Mục lục theo chặng</span>
              </button>
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-pressed={view === "grid"}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors"
                style={
                  view === "grid"
                    ? { background: "var(--forest)", color: "#ffffff" }
                    : { color: "var(--muted)" }
                }
              >
                <LayoutGrid className="size-3.5" aria-hidden="true" />
                <span>Lưới tạp chí</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stage & Reading Level Pills */}
        <div className="flex flex-col gap-2.5 xl:flex-row xl:items-center xl:justify-between xl:gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setStageFilter("all")}
              aria-pressed={stageFilter === "all"}
              className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-1 text-[12px] font-medium transition-colors"
              style={
                stageFilter === "all"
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
              Tất cả
            </button>
            {pillars.map((pillar) => {
              const active = stageFilter === pillar.stage;
              return (
                <button
                  key={pillar.slug}
                  type="button"
                  onClick={() =>
                    setStageFilter(active ? "all" : pillar.stage)
                  }
                  aria-pressed={active}
                  title={`Chặng ${pillar.stage}: ${pillar.name}`}
                  className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-1 text-[12px] font-medium tabular-nums transition-colors hover:border-[var(--fg)]"
                  style={
                    active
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
                  {pillar.stage}
                  <span className="hidden sm:inline"> · {pillar.shortName}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 xl:shrink-0">
            {LEVEL_OPTIONS.map((opt) => {
              const active = levelFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setLevelFilter(opt.value)}
                  aria-pressed={active}
                  className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-1 text-[12px] font-medium transition-colors hover:border-[var(--fg)]"
                  style={
                    active
                      ? {
                          background: "var(--forest)",
                          borderColor: "var(--forest)",
                          color: "#ffffff",
                        }
                      : {
                          background: "var(--bg)",
                          borderColor: "var(--line)",
                          color: "var(--muted)",
                        }
                  }
                >
                  {opt.label}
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
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-display text-[18px] font-semibold text-[var(--fg)]">
            Không có bài viết phù hợp với bộ lọc hiện tại
          </p>
          <p className="mt-2 text-[14.5px] text-[var(--muted)]">
            Thử nới lỏng từ khóa, bỏ chọn chặng hoặc đặt lại cấp độ đọc.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-[13.5px] font-semibold transition-colors hover:bg-[var(--surface)]"
            style={{ borderColor: "var(--fg)", color: "var(--fg)" }}
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Xem đủ {articles.length} bài viết
          </button>
        </div>
      ) : view === "index" ? (
        /* Architectural Index View (Default SSR HTML renders all 40 essays) */
        <div className="mt-8 space-y-12">
          {groupedByPillar.map(({ pillar, items }) => (
            <section
              key={pillar.slug}
              id={`chang-${pillar.stage}`}
              aria-labelledby={`heading-chang-${pillar.stage}`}
              className="scroll-mt-24 border-t pt-6"
              style={{ borderColor: "var(--fg)" }}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-start gap-4">
                  <span
                    className="font-display text-[28px] font-medium leading-none tabular-nums md:text-[34px]"
                    style={{ color: "var(--forest-ink)" }}
                  >
                    {pillar.stage}
                  </span>
                  <div className="max-w-2xl">
                    <h2
                      id={`heading-chang-${pillar.stage}`}
                      className="font-display text-[21px] font-semibold leading-tight text-[var(--fg)] md:text-[24px]"
                    >
                      {pillar.name}
                    </h2>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--muted)]">
                      {pillar.description}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-4 sm:flex-col sm:items-end sm:gap-1">
                  <span className="t-meta tabular-nums">
                    {items.length} bài viết
                  </span>
                  <Link
                    href={`/chuyen-muc/${pillar.slug}/`}
                    className="inline-flex items-center gap-1 whitespace-nowrap text-[13.5px] font-semibold text-[var(--accent)] hover:underline"
                  >
                    Trang chặng {pillar.stage}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div
                className="mt-5 divide-y border-t"
                style={{ borderColor: "var(--line)" }}
              >
                {items.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/bai-viet/${article.slug}/`}
                    className="group grid gap-4 py-5 sm:grid-cols-[minmax(0,1fr)_148px] sm:items-start"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-[var(--muted)]">
                        <span className="font-heading font-medium text-[var(--fg)]">
                          {article.clusterName}
                        </span>
                        {article.articleRole === "hub" && (
                          <span
                            className="rounded border px-1.5 py-0.5 font-heading text-[11px] font-semibold leading-none tracking-[0.04em]"
                            style={{
                              borderColor: "var(--forest-ink)",
                              color: "var(--forest-ink)",
                            }}
                          >
                            Bài trụ cột
                          </span>
                        )}
                        {article.level && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{LEVEL_LABELS[article.level]}</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{article.readTime}</span>
                      </div>

                      <h3 className="mt-1.5 font-display text-[17px] font-semibold leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)] md:text-[18px]">
                        {article.title}
                      </h3>

                      <p className="mt-1.5 line-clamp-2 max-w-[66ch] text-[14.5px] leading-relaxed text-[var(--muted)]">
                        {article.excerpt}
                      </p>
                    </div>

                    <div
                      className="tvcp-img-frame relative aspect-[16/10] w-full overflow-hidden rounded-lg"
                      style={{ background: "var(--surface)" }}
                    >
                      <ResponsiveImage
                        src={article.coverImage}
                        alt={article.coverAlt}
                        sizes="(min-width: 640px) 148px, 100vw"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        /* Frameless 3-Column Editorial Grid View */
        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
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
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[var(--muted)]">
                <span
                  className="font-heading font-semibold uppercase tracking-[0.08em] tabular-nums"
                  style={{ color: "var(--forest-ink)" }}
                >
                  Chặng {article.stage}
                </span>
                <span aria-hidden="true">·</span>
                <span>{article.clusterName}</span>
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

              <h2 className="mt-1.5 line-clamp-2 font-display text-[17px] font-semibold leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                {article.title}
              </h2>

              <p className="mt-1.5 line-clamp-2 text-[14.5px] leading-relaxed text-[var(--muted)]">
                {article.excerpt}
              </p>

              <p className="t-meta mt-2 tabular-nums">
                {article.level ? `${LEVEL_LABELS[article.level]} · ` : ""}
                {article.readTime} · {article.updatedAt}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
