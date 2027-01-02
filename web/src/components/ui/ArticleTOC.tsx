"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface RelatedRailItem {
  slug: string;
  title: string;
}

export function ReadingProgressBar() {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const nativeTimeline =
      !prefersReduced && window.CSS?.supports?.("animation-timeline", "scroll()");
    if (nativeTimeline) return;

    let frame = 0;
    function update() {
      frame = 0;
      const el = fillRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const total = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / total));
      el.style.transform = `scaleX(${ratio})`;
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-[60px] z-30 h-[2px] bg-transparent"
    >
      <div ref={fillRef} className="tvcp-progress-fill h-full w-full" />
    </div>
  );
}

export function EditorialSidebarTOC({
  headings,
  relatedItems,
  glossaryCount,
}: {
  headings: TocHeading[];
  relatedItems?: RelatedRailItem[];
  glossaryCount?: number;
}) {
  const h2s = headings.filter((h) => h.level === 2);
  const [active, setActive] = useState(h2s[0]?.id ?? "");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sections = h2s.map(({ id }) => document.getElementById(id));
    const article = document.querySelector("article");
    const nativeScrollspy = Boolean(
      window.CSS?.supports?.("scroll-target-group", "auto")
    );
    let frame = 0;

    function measure() {
      frame = 0;
      const end = article
        ? article.getBoundingClientRect().bottom + window.scrollY
        : document.documentElement.scrollHeight;
      const distance = Math.max(1, end - window.innerHeight);
      setProgress(
        Math.round(100 * Math.min(1, Math.max(0, window.scrollY / distance)))
      );

      if (nativeScrollspy) {
        const targetCurrent = document.querySelector<HTMLAnchorElement>(
          ".tvcp-toc-nav a:target-current"
        );
        const targetId = targetCurrent?.getAttribute("href")?.slice(1);
        if (targetId) {
          setActive(targetId);
          return;
        }
      }

      let current = h2s[0]?.id ?? "";
      for (const el of sections) {
        if (el && el.getBoundingClientRect().top <= 130) current = el.id;
      }
      setActive(current);
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    document.addEventListener("scrollend", measure, { passive: true });
    measure();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("scrollend", measure);
    };
  }, [headings]);

  const topRelated = relatedItems?.slice(0, 3) ?? [];

  return (
    <aside
      aria-label="Mục lục & mạch bài liên quan"
      className="tvcp-quiet-rail sticky top-20 max-h-[calc(100dvh-6rem)] space-y-6 overflow-y-auto border-l pl-5 pr-1"
      style={{ borderColor: "var(--line)" }}
    >
      {/* Block 1: Live section TOC */}
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            Trong bài này
          </p>
          <span className="text-[11.5px] font-medium tabular-nums text-[var(--muted)]">
            {progress}%
          </span>
        </div>

        <nav className="tvcp-toc-nav mt-2.5 space-y-1.5" aria-label="Các mục chính">
          {h2s.map((item) => {
            const isCurrent = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isCurrent ? "location" : undefined}
                className="tvcp-toc-link block py-0.5 pl-3 text-[13px] leading-[1.42] transition-colors hover:text-[var(--fg)]"
              >
                {item.text}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Block 2: Clean title-only next reads */}
      {topRelated.length > 0 && (
        <div className="border-t pt-4" style={{ borderColor: "var(--line)" }}>
          <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            Đọc tiếp cùng mạch
          </p>

          <ul className="mt-2.5 space-y-2.5">
            {topRelated.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/bai-viet/${item.slug}/`}
                  className="line-clamp-2 block text-[13px] leading-[1.4] text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Block 3: Quiet glossary link */}
      <div className="border-t pt-4" style={{ borderColor: "var(--line)" }}>
        <Link
          href="/tu-dien/"
          className="inline-block text-[12.5px] font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)] hover:underline"
        >
          Từ điển ({glossaryCount ?? 27} mục) →
        </Link>
      </div>
    </aside>
  );
}

export function CompactMobileTOC({ headings }: { headings: TocHeading[] }) {
  const h2s = headings.filter((h) => h.level === 2);
  if (!h2s.length) return null;

  return (
    <details
      className="tvcp-disclosure border-b py-3 xl:hidden"
      style={{ borderColor: "var(--line)" }}
    >
      <summary className="tvcp-disclosure-trigger font-heading text-[13.5px] font-semibold text-[var(--fg)]">
        <span>Mục lục bài viết ({h2s.length} mục)</span>
      </summary>
      <nav aria-label="Mục lục di động" className="space-y-2 pb-1 pl-6 pt-3">
        {h2s.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="block text-[14px] leading-snug text-[var(--accent)] hover:underline"
          >
            {item.text}
          </a>
        ))}
      </nav>
    </details>
  );
}
