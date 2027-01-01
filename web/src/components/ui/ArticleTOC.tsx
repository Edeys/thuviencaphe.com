"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface StageStep {
  stage: string;
  slug: string;
  shortName: string;
}

export interface RelatedRailItem {
  slug: string;
  title: string;
  readTime: string;
  reason: string;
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
  currentStage,
  stages,
  relatedItems,
  clusterName,
  glossaryCount,
}: {
  headings: TocHeading[];
  currentStage: string;
  stages: StageStep[];
  relatedItems?: RelatedRailItem[];
  clusterName?: string;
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
      className="sticky top-20 max-h-[calc(100dvh-6rem)] space-y-5 overflow-y-auto border-l pl-6 pr-1"
      style={{ borderColor: "var(--line)" }}
    >
      {/* Block 1: Live section TOC */}
      <div>
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            Trong bài này
          </p>
          <span
            className="text-[12px] font-semibold tabular-nums"
            style={{ color: "var(--accent)" }}
          >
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

      {/* Block 2: Live next reads */}
      {topRelated.length > 0 && (
        <div className="border-t pt-4" style={{ borderColor: "var(--line)" }}>
          <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            Đọc tiếp cùng mạch
          </p>
          {clusterName && (
            <p className="mt-1 line-clamp-1 text-[11.5px] text-[var(--muted)]">
              {clusterName}
            </p>
          )}

          <ul className="mt-2.5 space-y-3">
            {topRelated.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/bai-viet/${item.slug}/`}
                  className="group block"
                >
                  <span
                    className="block truncate text-[11px] font-medium leading-tight"
                    style={{ color: "var(--forest-ink)" }}
                  >
                    {item.reason}
                  </span>
                  <span className="mt-0.5 line-clamp-2 block text-[13px] font-medium leading-[1.36] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                    {item.title}
                  </span>
                  <span className="mt-0.5 block text-[11.5px] text-[var(--muted)]">
                    {item.readTime}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Block 3: Compact 01–06 stage pills + glossary link */}
      <div className="border-t pt-4" style={{ borderColor: "var(--line)" }}>
        <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
          Chuỗi giá trị 01–06
        </p>
        <ol
          className="mt-2.5 flex flex-wrap items-center gap-1.5"
          aria-label="Chuyển nhanh 6 chặng"
        >
          {stages.map((s) => {
            const isHere = s.stage === currentStage;
            return (
              <li key={s.slug}>
                <Link
                  href={`/chuyen-muc/${s.slug}/`}
                  title={`Chặng ${s.stage}: ${s.shortName}`}
                  aria-label={`Chặng ${s.stage}: ${s.shortName}`}
                  aria-current={isHere ? "page" : undefined}
                  className="inline-flex size-7 items-center justify-center rounded-full border text-[11px] font-semibold tabular-nums transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={
                    isHere
                      ? {
                          background: "var(--forest)",
                          borderColor: "var(--forest)",
                          color: "#ffffff",
                        }
                      : {
                          background: "var(--surface)",
                          borderColor: "var(--line)",
                          color: "var(--muted)",
                        }
                  }
                >
                  {s.stage}
                </Link>
              </li>
            );
          })}
        </ol>
        <Link
          href="/tu-dien/"
          className="mt-3 inline-block text-[12.5px] font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] hover:underline"
        >
          Tra cứu từ điển ({glossaryCount ?? 27} mục) →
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
      className="tvcp-disclosure group my-6 border-y xl:hidden"
      style={{ borderColor: "var(--line)" }}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-heading text-[13px] font-semibold text-[var(--fg)]">
        <span>Mục lục bài viết ({h2s.length} mục)</span>
        <ChevronDown className="size-4 text-[var(--muted)] transition-transform group-open:rotate-180" />
      </summary>
      <nav aria-label="Mục lục di động" className="space-y-2 pb-4 pt-1">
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
