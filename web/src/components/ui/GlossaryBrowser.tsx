"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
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

  return (
    <div>
      {/* Clean Hairline Filter Strip */}
      <div
        className="flex flex-col gap-4 border-b pb-6"
        style={{ borderColor: "var(--line)" }}
      >
        <div
          className="flex max-w-xl items-center gap-3 rounded-full border px-4 py-2.5"
          style={{ background: "var(--surface)", borderColor: "var(--line)" }}
        >
          <Search className="size-4 shrink-0 text-[var(--muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Lọc thuật ngữ (ví dụ: Maillard, Fine Robusta, pH, Brix)…"
            aria-label="Lọc thuật ngữ trong từ điển"
            className="min-w-0 flex-1 bg-transparent text-[15px] text-[var(--fg)] outline-none placeholder:text-[var(--muted)]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => {
              const active = cat === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className="cursor-pointer rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors"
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
          <p className="t-meta tabular-nums">
            Hiển thị {filtered.length} / {GLOSSARY_TERMS.length} mục
          </p>
        </div>
      </div>

      {/* Hairline Editorial Term Rows */}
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
                <span className="t-eyebrow">{item.category}</span>
                <h2 className="mt-1 font-display text-[18px] font-semibold text-[var(--fg)] md:text-[20px]">
                  {item.term}
                </h2>
                <p className="t-meta mt-0.5">{item.en}</p>
                {item.formula && (
                  <p className="mt-2 inline-block rounded bg-[var(--surface)] px-2 py-0.5 font-mono text-[13px] text-[var(--fg)]">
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
                    Bài gốc
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}

        {filtered.length === 0 && (
          <p className="py-14 text-center text-[15px] text-[var(--muted)]">
            Không tìm thấy thuật ngữ phù hợp với “{query}”.
          </p>
        )}
      </div>
    </div>
  );
}
