"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, Calculator, FileText, Layers, Search, X } from "lucide-react";
import { GLOSSARY_TERMS } from "@/data/glossary";
import { PILLARS } from "@/data/pillars";

type ArticleItem = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  stage: string;
};

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function indexItems(items: ArticleItem[]) {
  return [
    ...PILLARS.map((pillar) => ({
      href: `/chuyen-muc/${pillar.slug}/`,
      title: `Chặng ${pillar.stage}: ${pillar.name}`,
      label: "Chuỗi giá trị",
      excerpt: pillar.description,
      keywords: pillar.focusKeywords.join(" "),
      icon: Layers,
    })),
    {
      href: "/cong-cu/tinh-ty-le-pha/",
      title: "Máy tính tỷ lệ pha cà phê & Quy đổi tươi – nhân",
      label: "Công cụ thực hành",
      excerpt: "Tính lượng bột/nước cho Phin, Cold Brew, V60, Espresso và quy đổi quả tươi sang nhân xanh.",
      keywords: "tỷ lệ pha phin cold brew espresso v60 quy đổi tươi nhân giàn phơi grainpro",
      icon: Calculator,
    },
    {
      href: "/cong-cu/tra-cuu-giong-ca-phe/",
      title: "Bảng tra cứu giống cà phê Việt Nam",
      label: "Công cụ tra cứu · Chặng 01",
      excerpt: "Lọc và so sánh TR4, TR9, TR11, TR14, TRS1, Xanh lùn, Catimor và THA1 theo loài, nhân giống và nguồn.",
      keywords: "tra cứu giống tr4 tr9 trs1 xanh lùn catimor tha1 bourbon typica dòng vô tính",
      icon: Calculator,
    },
    {
      href: "/cong-cu/chan-doan-loi-chiet-xuat/",
      title: "Công cụ chẩn đoán lỗi chiết xuất cà phê",
      label: "Công cụ thực hành · Chặng 05",
      excerpt: "Khoanh vùng lỗi chua gắt, đắng chát, chảy lệch dòng cho phin, Espresso, V60, Cold Brew và tính EY%.",
      keywords: "chẩn đoán chiết xuất chua gắt đắng chát channeling coffee compass ey tds cỡ xay",
      icon: Calculator,
    },
    ...items.map((item) => ({
      href: `/bai-viet/${item.slug}/`,
      title: item.title,
      label: `Chặng ${item.stage} · ${item.category}`,
      excerpt: item.excerpt,
      keywords: item.category,
      icon: FileText,
    })),
    ...GLOSSARY_TERMS.map((term) => ({
      href: `/tu-dien/#${term.id}`,
      title: term.term,
      label: `Từ điển · ${term.category}`,
      excerpt: `${term.en} · ${term.short}`,
      keywords: [term.formula ?? "", term.detail, term.id].join(" "),
      icon: BookOpen,
    })),
  ].map((item) => ({
    ...item,
    name: normalize(item.title),
    content: normalize(
      [item.title, item.label, item.excerpt, item.keywords].join(" ")
    ),
  }));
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

export default function CommandSearch({ articles }: { articles: ArticleItem[] }) {
  const listId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const all = useMemo(() => indexItems(articles), [articles]);
  const results = useMemo(() => {
    const terms = normalize(query).split(" ").filter(Boolean);
    if (!terms.length) return all.slice(0, 9);
    return all
      .filter((item) => terms.every((term) => item.content.includes(term)))
      .sort(
        (a, b) =>
          Number(b.name.includes(terms.join(" "))) -
          Number(a.name.includes(terms.join(" ")))
      )
      .slice(0, 12);
  }, [all, query]);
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
    function open() {
      const el = dialog.current;
      if (el && !el.open) {
        el.removeAttribute("data-closing");
        setQuery("");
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
      window.removeEventListener("tvcp-open-search", open);
      window.removeEventListener("keydown", onKeyDown);
      el?.removeEventListener("cancel", onCancel);
    };
  }, []);

  useEffect(() => {
    document
      .getElementById(`${listId}-${active}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active, listId]);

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
      className="tvcp-dialog fixed inset-x-4 top-[10dvh] bottom-auto mx-auto w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-2xl border bg-[var(--card)] p-0 text-[var(--fg)] shadow-[var(--shadow-lg)]"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="flex max-h-[76dvh] flex-col">
        <div
          className="flex items-center gap-3 border-b px-4 py-3 sm:px-5"
          style={{ borderColor: "var(--line)" }}
        >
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
            placeholder="Tìm Fine Robusta, cà phê mộc, Maillard, pha phin..."
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelected(0);
            }}
            onKeyDown={onInputKey}
            className="min-w-0 flex-1 bg-transparent py-1.5 text-[15px] text-[var(--fg)] outline-none placeholder:text-[var(--muted)]"
          />
          <button
            type="button"
            aria-label="Đóng tìm kiếm"
            onClick={() => void closeDialog()}
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-[var(--surface)]"
          >
            <X className="size-4" />
          </button>
        </div>

        <div
          id={listId}
          role="listbox"
          className="min-h-0 flex-1 divide-y overflow-y-auto overscroll-contain"
          style={{ borderColor: "var(--line)" }}
        >
          {results.length ? (
            results.map((item, i) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href + item.title}
                  id={`${listId}-${i}`}
                  href={item.href}
                  role="option"
                  aria-selected={i === active}
                  onMouseMove={() => setSelected(i)}
                  onClick={() => void closeDialog(true)}
                  className="flex items-start gap-3.5 px-4 py-3.5 aria-selected:bg-[var(--surface)] sm:px-5"
                  style={{ borderColor: "var(--line)" }}
                >
                  <Icon className="mt-1 size-4 shrink-0 text-[var(--accent)]" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-semibold uppercase tracking-wide text-[var(--muted)]">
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
              Không tìm thấy kết quả phù hợp cho “{query}”.
            </p>
          )}
        </div>

        <div
          className="flex items-center justify-between border-t bg-[var(--surface)] px-5 py-2.5 text-[13px] text-[var(--muted)]"
          style={{ borderColor: "var(--line)" }}
        >
          <span>↑↓ di chuyển · Enter mở · Esc đóng</span>
          <span>Hỗ trợ không dấu</span>
        </div>
      </div>
    </dialog>
  );
}
