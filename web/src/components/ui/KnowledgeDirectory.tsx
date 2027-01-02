"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, RotateCcw, Search, X } from "lucide-react";

export interface DirectoryArticle {
  slug: string;
  title: string;
  category: string;
  pillarSlug: string;
  stage: string;
  clusterName: string;
  level?: "basic" | "intermediate" | "advanced";
  readTime: string;
  articleRole?: "hub" | "spoke" | "glossary-deep" | "tool";
}

export interface DirectoryPillar {
  stage: string;
  slug: string;
  name: string;
  shortName: string;
}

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

function compactReadTime(readTime: string): string {
  return readTime.replace(/\s*đọc$/i, "");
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

  const hasActiveFilter =
    query.trim() !== "" || stageFilter !== "all" || levelFilter !== "all";

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    return articles.filter((item) => {
      if (stageFilter !== "all" && item.stage !== stageFilter) return false;
      if (levelFilter !== "all" && item.level !== levelFilter) return false;
      if (!q) return true;
      return norm(
        `${item.title} ${item.clusterName} ${item.category} chang ${item.stage}`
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
        className="flex flex-col gap-3.5 border-b pb-5"
        style={{ borderColor: "var(--line)" }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex w-full items-center gap-2.5 rounded-lg border px-3.5 py-2 transition-colors focus-within:border-[var(--fg)] sm:max-w-md"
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
              placeholder="Lọc theo tiêu đề, chủ đề, nhánh…"
              aria-label="Lọc danh mục bài viết"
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
        /* Ultra-Clean 1-Line Magazine Index grouped by 01 → 06 */
        <div className="mt-8 space-y-11">
          {groupedByPillar.map(({ pillar, items }) => (
            <section
              key={pillar.slug}
              id={`chang-${pillar.stage}`}
              aria-labelledby={`heading-chang-${pillar.stage}`}
              className="scroll-mt-24"
            >
              <div
                className="flex items-baseline justify-between gap-4 border-b pb-3"
                style={{ borderColor: "var(--fg)" }}
              >
                <div className="flex items-baseline gap-3">
                  <span
                    className="font-display text-[15px] font-semibold tabular-nums"
                    style={{ color: "var(--forest-ink)" }}
                  >
                    {pillar.stage}
                  </span>
                  <h2
                    id={`heading-chang-${pillar.stage}`}
                    className="font-display text-[18px] font-semibold leading-snug text-[var(--fg)] md:text-[20px]"
                  >
                    {pillar.name}
                  </h2>
                </div>

                <Link
                  href={`/chuyen-muc/${pillar.slug}/`}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[13px] font-semibold text-[var(--accent)] hover:underline"
                >
                  <span>Chặng {pillar.stage}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>

              <ul
                className="divide-y border-b"
                style={{ borderColor: "var(--line)" }}
              >
                {items.map((article) => (
                  <li key={article.slug} style={{ borderColor: "var(--line)" }}>
                    <Link
                      href={`/bai-viet/${article.slug}/`}
                      className="group flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <span className="min-w-0 font-heading text-[15px] font-medium leading-[1.42] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)] md:text-[15.5px]">
                        {article.title}
                      </span>
                      <span className="shrink-0 text-[12.5px] tabular-nums text-[var(--muted)]">
                        {article.clusterName} · {compactReadTime(article.readTime)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
