"use client";

import { Search } from "lucide-react";

export default function HomeSearchTrigger() {
  const trigger = () => {
    window.dispatchEvent(new Event("tvcp-open-search"));
  };

  return (
    <button
      type="button"
      onClick={trigger}
      className="flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-full border bg-[var(--surface)] px-4 py-2.5 text-left text-[14px] text-[var(--muted)] transition-colors hover:border-[var(--fg)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:w-[320px]"
      style={{ borderColor: "var(--line)" }}
      aria-label="Mở khung tìm kiếm bài viết và thuật ngữ"
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <Search className="size-4 shrink-0" />
        <span className="truncate">Tìm cà phê mộc, phin, Fine Robusta…</span>
      </span>
      <kbd
        className="hidden shrink-0 rounded border bg-[var(--card)] px-1.5 py-0.5 font-sans text-[11px] font-medium leading-none text-[var(--muted)] sm:inline-flex"
        style={{ borderColor: "var(--line)" }}
      >
        ⌘K
      </kbd>
    </button>
  );
}
