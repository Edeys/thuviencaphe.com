"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "/#chuoi-gia-tri", label: "Chuỗi giá trị", match: "" },
  { href: "/kien-thuc/", label: "Chuyên mục", match: "/kien-thuc" },
  {
    href: "/chuyen-muc/hat-va-fine-robusta/",
    label: "Fine Robusta",
    match: "/chuyen-muc/hat-va-fine-robusta",
  },
  { href: "/tu-dien/", label: "Từ điển", match: "/tu-dien" },
  { href: "/tac-gia/", label: "Biên tập", match: "/tac-gia" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    if (next) {
      document.documentElement.dataset.theme = "dark";
      try {
        localStorage.setItem("tvcp-theme", "dark");
      } catch {}
    } else {
      delete document.documentElement.dataset.theme;
      try {
        localStorage.setItem("tvcp-theme", "light");
      } catch {}
    }
  };

  const openSearch = () => {
    setOpen(false);
    window.dispatchEvent(new Event("tvcp-open-search"));
  };

  return (
    <header
      className="sticky top-0 z-40 w-full border-b"
      style={{ background: "var(--bg)", borderColor: "var(--line)" }}
    >
      <div className="mx-auto flex h-[60px] max-w-7xl items-center justify-between gap-4 px-4">
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-center gap-2.5"
        >
          <span
            className="flex size-8 shrink-0 items-center justify-center rounded-lg"
            style={{ background: "var(--cta)" }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none">
              <ellipse
                cx="12"
                cy="12"
                rx="5.5"
                ry="7.5"
                transform="rotate(-18 12 12)"
                stroke="#fff"
                strokeWidth="1.9"
              />
              <path
                d="M10.1 5.2C11.9 8.5 12.2 10.6 12 12C11.8 13.4 12.1 15.5 13.9 18.8"
                stroke="#fff"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span
            className="truncate font-display text-[15px] font-bold sm:text-[16px]"
            style={{ color: "var(--fg)" }}
          >
            Thư Viện Cà Phê
          </span>
        </Link>

        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              Boolean(item.match) &&
              (pathname.startsWith(item.match) ||
                (item.match === "/kien-thuc" &&
                  pathname.startsWith("/bai-viet/")));
            return (
              <Link
                key={item.href}
                href={item.href}
                data-active={active ? "true" : undefined}
                className="site-nav-link flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors hover:bg-[var(--surface)]"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"}
            title={dark ? "Giao diện sáng" : "Giao diện tối"}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-[var(--surface)]"
            style={{ borderColor: "var(--line)", color: "var(--fg)" }}
          >
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>

          <button
            type="button"
            onClick={openSearch}
            className="hidden cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-semibold text-white transition-colors sm:inline-flex"
            style={{ background: "var(--cta)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--cta-hover)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--cta)";
            }}
            aria-label="Tìm kiếm bài viết và thuật ngữ"
          >
            <Search className="size-4" />
            <span>Tìm kiếm</span>
          </button>

          <button
            type="button"
            onClick={openSearch}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border sm:hidden"
            style={{ borderColor: "var(--line)", color: "var(--fg)" }}
            aria-label="Tìm kiếm bài viết và thuật ngữ"
          >
            <Search className="size-4" />
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border lg:hidden"
            style={{ borderColor: "var(--line)", color: "var(--fg)" }}
            aria-label={open ? "Đóng menu" : "Mở menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          className="border-t px-4 pb-5 pt-2 lg:hidden"
          style={{ background: "var(--bg)", borderColor: "var(--line)" }}
        >
          <nav
            className="flex flex-col divide-y"
            style={{ borderColor: "var(--line)" }}
            aria-label="Menu di động"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-[15px] font-semibold"
                style={{ color: "var(--fg)", borderColor: "var(--line)" }}
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={openSearch}
              className="flex items-center justify-between py-3 text-left text-[15px] font-semibold"
              style={{ color: "var(--accent)", borderColor: "var(--line)" }}
            >
              <span>Tìm kiếm bài viết &amp; từ điển</span>
              <Search className="size-4" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
