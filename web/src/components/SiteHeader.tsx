"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

const NAV_ITEMS = [
  { href: "/kien-thuc/", label: "Bài viết", key: "articles" },
  { href: "/#chuoi-gia-tri", label: "Chuỗi 01–06", key: "chain" },
  {
    href: "/chuyen-muc/hat-va-fine-robusta/",
    label: "Fine Robusta",
    key: "robusta",
  },
  { href: "/tu-dien/", label: "Từ điển", key: "glossary" },
  { href: "/tac-gia/", label: "Biên tập", key: "editorial" },
] as const;

function isNavExact(pathname: string, href: string) {
  if (href.includes("#")) return false;
  const norm = (s: string) => (s.endsWith("/") ? s : `${s}/`);
  return norm(pathname) === norm(href);
}

function isNavActive(pathname: string, key: (typeof NAV_ITEMS)[number]["key"]) {
  switch (key) {
    case "articles":
      return (
        pathname.startsWith("/kien-thuc") || pathname.startsWith("/bai-viet/")
      );
    case "chain":
      return (
        pathname.startsWith("/chuyen-muc/") &&
        !pathname.startsWith("/chuyen-muc/hat-va-fine-robusta")
      );
    case "robusta":
      return pathname.startsWith("/chuyen-muc/hat-va-fine-robusta");
    case "glossary":
      return pathname.startsWith("/tu-dien");
    case "editorial":
      return pathname.startsWith("/tac-gia");
  }
}

type ThemeChoice = "light" | "dark";

function getSystemScheme(): ThemeChoice {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function readStoredTheme(): ThemeChoice | null {
  try {
    const stored = localStorage.getItem("tvcp-theme");
    return stored === "dark" || stored === "light" ? stored : null;
  } catch {
    return null;
  }
}

function applyColorScheme(stored: ThemeChoice | null): ThemeChoice {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  if (stored) {
    document.documentElement.dataset.theme = stored;
    if (meta) meta.content = stored;
    return stored;
  }
  delete document.documentElement.dataset.theme;
  if (meta) meta.content = "light dark";
  return getSystemScheme();
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const sync = () => {
      const resolved = applyColorScheme(readStoredTheme());
      setDark(resolved === "dark");
    };

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onStorage = (event: StorageEvent) => {
      if (event.key === "tvcp-theme" || event.key === null) sync();
    };

    sync();
    media.addEventListener("change", sync);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const toggleTheme = () => {
    const target: ThemeChoice = dark ? "light" : "dark";
    const system = getSystemScheme();
    if (target === system) {
      try {
        localStorage.removeItem("tvcp-theme");
      } catch {}
      const resolved = applyColorScheme(null);
      setDark(resolved === "dark");
    } else {
      try {
        localStorage.setItem("tvcp-theme", target);
      } catch {}
      const resolved = applyColorScheme(target);
      setDark(resolved === "dark");
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const openSearch = () => {
    setOpen(false);
    window.dispatchEvent(new Event("tvcp-open-search"));
  };

  return (
    <header className="tvcp-site-header sticky top-0 z-40 w-full border-b">
      <div className="mx-auto flex h-[60px] max-w-7xl items-center justify-between gap-3 px-4">
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          <BrandLogo className="size-8 shrink-0" />
          <span
            className="truncate font-display text-[15px] font-bold tracking-[-0.01em] sm:text-[16px]"
            style={{ color: "var(--fg)" }}
          >
            Thư Viện Cà Phê
          </span>
        </Link>

        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const exact = isNavExact(pathname, item.href);
            const active = isNavActive(pathname, item.key);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={exact ? "page" : undefined}
                data-active={active ? "true" : undefined}
                className="site-nav-link inline-flex h-[60px] items-center whitespace-nowrap px-2.5 text-[14.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-[var(--accent)] xl:px-3.5"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={openSearch}
            className="hidden h-9 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border bg-[var(--surface)] px-3 text-[13.5px] text-[var(--muted)] transition-colors hover:border-[var(--fg)] hover:text-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:inline-flex"
            style={{ borderColor: "var(--line)" }}
            aria-label="Tìm kiếm bài viết và thuật ngữ"
          >
            <Search className="size-3.5 shrink-0" />
            <span>Tìm nhanh…</span>
            <kbd
              className="ml-0.5 inline-flex items-center rounded border bg-[var(--card)] px-1.5 py-0.5 font-sans text-[11px] font-medium leading-none text-[var(--muted)]"
              style={{ borderColor: "var(--line)" }}
            >
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={openSearch}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border bg-[var(--surface)] transition-colors hover:border-[var(--fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:hidden"
            style={{ borderColor: "var(--line)", color: "var(--fg)" }}
            aria-label="Tìm kiếm bài viết và thuật ngữ"
          >
            <Search className="size-4" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"}
            title={dark ? "Giao diện sáng" : "Giao diện tối"}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--fg)] hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            style={{ borderColor: "var(--line)", color: "var(--fg)" }}
          >
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--fg)] hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] lg:hidden"
            style={{ borderColor: "var(--line)", color: "var(--fg)" }}
            aria-label={open ? "Đóng menu" : "Mở menu"}
            aria-expanded={open}
            aria-controls="tvcp-mobile-nav"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="tvcp-mobile-nav"
          className="border-t px-4 pb-5 pt-2 lg:hidden"
          style={{ background: "var(--bg)", borderColor: "var(--line)" }}
        >
          <nav
            className="flex flex-col divide-y"
            style={{ borderColor: "var(--line)" }}
            aria-label="Menu di động"
          >
            {NAV_ITEMS.map((item) => {
              const exact = isNavExact(pathname, item.href);
              const active = isNavActive(pathname, item.key);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={exact ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={
                    active
                      ? "border-l-2 py-3 pl-3 text-[15px] font-semibold"
                      : "py-3 text-[15px] font-medium"
                  }
                  style={{
                    color: active ? "var(--fg)" : "var(--muted)",
                    borderTopColor: "var(--line)",
                    borderBottomColor: "var(--line)",
                    borderLeftColor: active ? "var(--accent)" : undefined,
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={openSearch}
              className="flex items-center justify-between py-3 text-left text-[15px] font-medium"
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
