"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, RotateCcw, Search, X } from "lucide-react";
import { GLOSSARY_TERMS, type GlossaryTerm } from "@/data/glossary";

const CATEGORIES = [
  "Tất cả",
  "Giải phẫu",
  "Sơ chế",
  "Hóa học & Rang",
  "Chiết xuất",
  "Tiêu chuẩn",
] as const;

function norm(s: string) {
  return s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

export default function GlossaryBrowser() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>("Tất cả");

  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("q");
    if (initial) setQuery(initial);
  }, []);

  const hasFilter = query.trim() !== "" || cat !== "Tất cả";

  const filtered = useMemo<GlossaryTerm[]>(() => {
    const q = norm(query.trim());
    return GLOSSARY_TERMS.filter((item) => {
      if (cat !== "Tất cả" && item.category !== cat) return false;
      if (!q) return true;
      return norm(
        `${item.term} ${item.en} ${item.short} ${item.detail} ${item.formula ?? ""}`
      ).includes(q);
    });
  }, [query, cat]);

  const resetFilters = () => {
    setQuery("");
    setCat("Tất cả");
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
            className="flex w-full items-center gap-2.5 rounded-lg border px-3.5 py-2.5 transition-colors focus-within:border-[var(--fg)] md:max-w-lg"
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
              placeholder="Lọc thuật ngữ (ví dụ: Maillard, Fine Robusta, pH, Brix)…"
              aria-label="Lọc thuật ngữ trong từ điển"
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

          <p className="t-meta tabular-nums" aria-live="polite">
            Hiển thị {filtered.length} / {GLOSSARY_TERMS.length} mục
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((c) => {
              const active = cat === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  aria-pressed={active}
                  className="cursor-pointer rounded-full border px-3.5 py-1 text-[13px] font-medium transition-colors hover:border-[var(--fg)]"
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
                  {c}
                </button>
              );
            })}
          </div>

          {hasFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex cursor-pointer items-center gap-1 text-[12.5px] font-semibold text-[var(--accent)] hover:underline"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Đặt lại bộ lọc
            </button>
          )}
        </div>
      </div>

      {/* Hairline Editorial Term Rows (12-col: 4 / 6 / 2) */}
      <div className="divide-y" style={{ borderColor: "var(--line)" }}>
        {filtered.map((item) => (
          <article
            key={item.id}
            id={item.id}
            className="scroll-mt-24 py-6"
            style={{ borderColor: "var(--line)" }}
          >
            <div className="grid gap-4 md:grid-cols-12 md:items-start">
              <div className="md:col-span-4">
                <span
                  className="font-heading text-[11.5px] font-semibold uppercase tracking-[0.14em]"
                  style={{ color: "var(--forest-ink)" }}
                >
                  {item.category}
                </span>
                <h2 className="mt-1 font-display text-[18px] font-semibold leading-snug text-[var(--fg)] md:text-[20px]">
                  {item.term}
                </h2>
                <p className="t-meta mt-0.5">{item.en}</p>
                {item.formula && (
                  <p
                    className="mt-2 inline-block rounded border px-2 py-0.5 font-mono text-[12.5px] text-[var(--fg)] tabular-nums"
                    style={{
                      background: "var(--surface)",
                      borderColor: "var(--line)",
                    }}
                  >
                    {item.formula}
                  </p>
                )}
              </div>

              <div className="md:col-span-6">
                <p className="text-[15.5px] font-medium leading-relaxed text-[var(--fg)]">
                  {item.short}
                </p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--muted)]">
                  {item.detail}
                </p>
              </div>

              <div className="flex items-start md:col-span-2 md:justify-end">
                {item.articleSlug && (
                  <Link
                    href={`/bai-viet/${item.articleSlug}/`}
                    className="inline-flex items-center gap-1 whitespace-nowrap text-[13.5px] font-semibold text-[var(--accent)] hover:underline"
                  >
                    Chuyên khảo gốc
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}

        {filtered.length === 0 && (
          <div className="py-14 text-center">
            <p className="text-[15px] text-[var(--muted)]">
              Không tìm thấy thuật ngữ phù hợp với “{query}”.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-[13px] font-semibold transition-colors hover:bg-[var(--surface)]"
              style={{ borderColor: "var(--fg)", color: "var(--fg)" }}
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Hiện toàn bộ {GLOSSARY_TERMS.length} thuật ngữ
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
