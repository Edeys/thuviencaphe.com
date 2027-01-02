"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, FileText, Layers, Search, X } from "lucide-react";
import { GLOSSARY_TERMS } from "@/data/glossary";
import { PILLARS } from "@/data/pillars";

type SearchKind = "all" | "article" | "glossary" | "pillar";

const FILTER_OPTIONS: { key: SearchKind; label: string }[] = [
  { key: "all", label: "Tất cả" },
  { key: "article", label: "Bài viết" },
  { key: "glossary", label: "Từ điển" },
  { key: "pillar", label: "Chặng" },
];

type ArticleItem = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  stage: string;
  keywords?: string;
};

let cachedArticles: ArticleItem[] | null = null;
let inflightPromise: Promise<ArticleItem[]> | null = null;

function loadSearchIndex(): Promise<ArticleItem[]> {
  if (cachedArticles) return Promise.resolve(cachedArticles);
  if (!inflightPromise) {
    inflightPromise = fetch("/search-index.json")
      .then((res) => (res.ok ? (res.json() as Promise<ArticleItem[]>) : []))
      .then((data) => {
        cachedArticles = Array.isArray(data) ? data : [];
        return cachedArticles;
      })
      .catch(() => {
        inflightPromise = null;
        return [];
      });
  }
  return inflightPromise;
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function hasWordMatch(paddedText: string, term: string, isLast: boolean) {
  if (paddedText.includes(` ${term} `)) return true;
  return isLast && term.length >= 2 && paddedText.includes(` ${term}`);
}

function indexItems(items: ArticleItem[]) {
  return [
    ...PILLARS.map((pillar) => ({
      kind: "pillar" as const,
      stage: pillar.stage,
      href: `/chuyen-muc/${pillar.slug}/`,
      title: `Chặng ${pillar.stage}: ${pillar.name}`,
      label: "Chuỗi giá trị",
      excerpt: pillar.description,
      keywords: pillar.focusKeywords.join(" "),
      icon: Layers,
    })),
    ...items.map((item) => ({
      kind: "article" as const,
      stage: item.stage,
      href: `/bai-viet/${item.slug}/`,
      title: item.title,
      label: `Chặng ${item.stage} · ${item.category}`,
      excerpt: item.excerpt,
      keywords: item.keywords ?? item.category,
      icon: FileText,
    })),
    ...GLOSSARY_TERMS.map((term) => ({
      kind: "glossary" as const,
      stage: "",
      href: `/tu-dien/#${term.id}`,
      title: term.term,
      label: `Từ điển · ${term.category}`,
      excerpt: `${term.en} · ${term.short}`,
      keywords: [term.formula ?? "", term.detail, term.id].join(" "),
      icon: BookOpen,
    })),
  ].map((item) => {
    const name = normalize(item.title);
    const summary = normalize(`${item.title} ${item.label} ${item.excerpt}`);
    const content = normalize(
      [item.title, item.label, item.excerpt, item.keywords].join(" ")
    );
    return {
      ...item,
      name: ` ${name} `,
      summary: ` ${summary} `,
      content: ` ${content} `,
    };
  });
}

let cachedDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (cachedDisplayTransition !== undefined) return cachedDisplayTransition;
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

export default function CommandSearch() {
  const listId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [hasOpened, setHasOpened] = useState(false);
  const [articles, setArticles] = useState<ArticleItem[]>(() => cachedArticles ?? []);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<SearchKind>("all");
  const [selected, setSelected] = useState(0);

  const all = useMemo(
    () => (hasOpened ? indexItems(articles) : []),
    [hasOpened, articles]
  );

  const queryTerms = useMemo(
    () => normalize(query).split(" ").filter(Boolean),
    [query]
  );

  const matched = useMemo(() => {
    if (!hasOpened) return [];
    if (!queryTerms.length) return all;
    const phrase = ` ${queryTerms.join(" ")}`;
    const score = (item: (typeof all)[number]) => {
      let s = 0;
      if (item.name.includes(phrase)) s += 120;
      if (item.summary.includes(phrase)) s += 50;
      if (
        queryTerms.every((term, idx) =>
          hasWordMatch(item.name, term, idx === queryTerms.length - 1)
        )
      ) {
        s += 35;
      }
      if (
        queryTerms.every((term, idx) =>
          hasWordMatch(item.summary, term, idx === queryTerms.length - 1)
        )
      ) {
        s += 20;
      }
      for (const term of queryTerms) {
        if (item.name.includes(` ${term} `)) s += 12;
        else if (item.summary.includes(` ${term} `)) s += 6;
      }
      if (item.kind === "article") s += 5;
      return s;
    };
    return all
      .filter((item) =>
        queryTerms.every((term, idx) =>
          hasWordMatch(item.content, term, idx === queryTerms.length - 1)
        )
      )
      .sort((a, b) => score(b) - score(a));
  }, [all, hasOpened, queryTerms]);

  const counts = useMemo(() => {
    const next: Record<SearchKind, number> = {
      all: matched.length,
      article: 0,
      glossary: 0,
      pillar: 0,
    };
    for (const item of matched) next[item.kind] += 1;
    return next;
  }, [matched]);

  const results = useMemo(() => {
    if (!hasOpened) return [];
    if (filter === "all") {
      if (!queryTerms.length) {
        const seenStages = new Set<string>();
        const sampleArticles: (typeof all)[number][] = [];
        for (const item of all) {
          if (item.kind !== "article") continue;
          if (!seenStages.has(item.stage)) {
            seenStages.add(item.stage);
            sampleArticles.push(item);
          }
          if (sampleArticles.length >= 6) break;
        }
        return [
          ...sampleArticles,
          ...all.filter((i) => i.kind === "pillar"),
          ...all.filter((i) => i.kind === "glossary").slice(0, 3),
        ];
      }
      return matched.slice(0, 14);
    }
    return matched.filter((item) => item.kind === filter).slice(0, 24);
  }, [all, filter, hasOpened, matched, queryTerms.length]);

  const totalForFilter = counts[filter];
  const active = Math.min(selected, Math.max(0, results.length - 1));

  async function closeDialog(immediate = false) {
    const el = dialog.current;
    if (!el || !el.open) return;
    if (immediate || supportsTopLayerExit()) {
      el.removeAttribute("data-closing");
      el.close();
      return;
    }
    if (el.hasAttribute("data-closing")) return;
    el.setAttribute("data-closing", "");
    const animations = el.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 400)),
      ]);
    }
    if (!el.hasAttribute("data-closing")) return;
    el.removeAttribute("data-closing");
    if (el.open) el.close();
  }

  useEffect(() => {
    let alive = true;

    function ensureLoaded() {
      if (cachedArticles) {
        setArticles(cachedArticles);
        return;
      }
      setLoading(true);
      void loadSearchIndex().then((items) => {
        if (!alive) return;
        setArticles(items);
        setLoading(false);
      });
    }

    function open() {
      const el = dialog.current;
      if (el && !el.open) {
        setHasOpened(true);
        ensureLoaded();
        el.removeAttribute("data-closing");
        setQuery("");
        setFilter("all");
        setSelected(0);
        el.showModal();
        input.current?.focus();
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) void closeDialog();
        else open();
      }
      if (
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !(
          event.target instanceof Element &&
          event.target.closest("input, textarea, select, [contenteditable]")
        )
      ) {
        event.preventDefault();
        open();
      }
    }

    const el = dialog.current;
    function onCancel(event: Event) {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        void closeDialog();
      }
    }

    window.addEventListener("tvcp-open-search", open);
    window.addEventListener("keydown", onKeyDown);
    el?.addEventListener("cancel", onCancel);
    return () => {
      alive = false;
      window.removeEventListener("tvcp-open-search", open);
      window.removeEventListener("keydown", onKeyDown);
      el?.removeEventListener("cancel", onCancel);
    };
  }, []);

  useEffect(() => {
    if (!hasOpened) return;
    document
      .getElementById(`${listId}-${active}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active, hasOpened, listId]);

  function onInputKey(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!results.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setSelected((active + step + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (event.nativeEvent.isComposing || event.keyCode === 229) return;
      document.getElementById(`${listId}-${active}`)?.click();
    }
  }

  function onBackdropClick(event: React.MouseEvent<HTMLDialogElement>) {
    if (
      typeof HTMLDialogElement !== "undefined" &&
      "closedBy" in HTMLDialogElement.prototype
    ) {
      return;
    }
    const el = dialog.current;
    if (!el || event.target !== el) return;
    const rect = el.getBoundingClientRect();
    const isDialogContent =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!isDialogContent) void closeDialog();
  }

  return (
    <dialog
      ref={dialog}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-label="Tìm kiếm trong Thư Viện Cà Phê"
      onClick={onBackdropClick}
      className="tvcp-dialog fixed inset-x-4 top-[9dvh] bottom-auto mx-auto w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-xl border bg-[var(--card)] p-0 text-[var(--fg)] shadow-[var(--shadow-lg)]"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="flex max-h-[78dvh] flex-col">
        <div
          className="border-b transition-colors focus-within:border-[var(--fg)]"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="flex items-center gap-3 px-4 py-3 sm:px-5">
            <Search className="size-4 shrink-0 text-[var(--muted)]" />
            <input
              ref={input}
              type="search"
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-activedescendant={
                results.length ? `${listId}-${active}` : undefined
              }
              aria-label="Tìm kiếm bài viết, chặng chuỗi giá trị và thuật ngữ"
              placeholder="Tìm Fine Robusta, cà phê mộc, Maillard, pha phin…"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setSelected(0);
              }}
              onKeyDown={onInputKey}
              className="min-w-0 flex-1 bg-transparent py-1 text-[15px] text-[var(--fg)] outline-none placeholder:text-[var(--muted)]"
            />
            <button
              type="button"
              aria-label="Đóng tìm kiếm"
              onClick={() => void closeDialog()}
              className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-md text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <X className="size-4" />
            </button>
          </div>

          <div
            role="group"
            aria-label="Lọc theo loại nội dung"
            className="flex flex-wrap items-center gap-1.5 px-4 pb-3 sm:px-5"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = filter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setFilter(opt.key);
                    setSelected(0);
                  }}
                  className={
                    isSelected
                      ? "inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 text-[12.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                      : "inline-flex cursor-pointer items-center gap-1.5 rounded-md border bg-[var(--surface)] px-2.5 py-1 text-[12.5px] font-medium text-[var(--muted)] transition-colors hover:border-[var(--fg)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  }
                  style={
                    isSelected
                      ? {
                          background: "var(--forest)",
                          borderColor: "var(--forest)",
                          color: "#ffffff",
                        }
                      : { borderColor: "var(--line)" }
                  }
                >
                  <span>{opt.label}</span>
                  <span
                    className="text-[11px] font-semibold tabular-nums"
                    style={{
                      color: isSelected
                        ? "var(--on-forest-muted)"
                        : "var(--muted)",
                    }}
                  >
                    {counts[opt.key]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={listId}
          role="listbox"
          className="min-h-0 flex-1 divide-y overflow-y-auto overscroll-contain"
          style={{ borderColor: "var(--line)" }}
        >
          {loading && articles.length === 0 ? (
            <p className="px-5 py-10 text-center text-[14.5px] text-[var(--muted)]">
              Đang nạp chỉ mục tìm kiếm…
            </p>
          ) : results.length ? (
            results.map((item, i) => {
              const Icon = item.icon;
              const isActive = i === active;
              return (
                <Link
                  key={item.href + item.title}
                  id={`${listId}-${i}`}
                  href={item.href}
                  role="option"
                  aria-selected={isActive}
                  onMouseMove={() => setSelected(i)}
                  onClick={() => void closeDialog(true)}
                  className="flex items-start gap-3.5 px-4 py-3.5 transition-colors aria-selected:bg-[var(--surface)] sm:px-5"
                  style={{ borderColor: "var(--line)" }}
                >
                  <Icon
                    className="mt-0.5 size-4 shrink-0"
                    style={{
                      color: isActive ? "var(--accent)" : "var(--forest-ink)",
                    }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11.5px] font-semibold uppercase tracking-wide text-[var(--muted)]">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block font-heading text-[15px] font-semibold text-[var(--fg)]">
                      {item.title}
                    </span>
                    <span className="mt-0.5 line-clamp-1 block text-[13px] text-[var(--muted)]">
                      {item.excerpt}
                    </span>
                  </span>
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-[var(--muted)]" />
                </Link>
              );
            })
          ) : (
            <p className="px-5 py-12 text-center text-[15px] text-[var(--muted)]">
              Không tìm thấy kết quả phù hợp
              {query ? ` cho “${query}”` : ""} trong mục này.
            </p>
          )}
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-2 border-t bg-[var(--surface)] px-4 py-2.5 text-[12.5px] text-[var(--muted)] sm:px-5"
          style={{ borderColor: "var(--line)" }}
        >
          <span>
            <span className="font-medium tabular-nums text-[var(--fg)]">
              {results.length}
            </span>
            {totalForFilter > results.length ? (
              <span className="tabular-nums"> / {totalForFilter}</span>
            ) : null}{" "}
            kết quả · ↑↓ di chuyển · Enter mở · Esc đóng
          </span>
          <span>Hỗ trợ không dấu</span>
        </div>
      </div>
    </dialog>
  );
}
