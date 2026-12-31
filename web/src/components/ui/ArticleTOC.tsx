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
}: {
  headings: TocHeading[];
  currentStage: string;
  stages: StageStep[];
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

  return (
    <aside
      aria-label="Mục lục & vị trí chuỗi giá trị"
      className="sticky top-24 space-y-7 border-l pl-6"
      style={{ borderColor: "var(--line)" }}
    >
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

        <nav className="tvcp-toc-nav mt-3.5 space-y-2" aria-label="Các mục chính">
          {h2s.map((item) => {
            const isCurrent = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isCurrent ? "location" : undefined}
                className="tvcp-toc-link block py-0.5 pl-3 text-[13.5px] leading-[1.48] transition-colors hover:text-[var(--fg)]"
              >
                {item.text}
              </a>
            );
          })}
        </nav>
      </div>

      <div className="border-t pt-5" style={{ borderColor: "var(--line)" }}>
        <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
          Vị trí trong chuỗi giá trị
        </p>
        <ol className="mt-3 space-y-1.5">
          {stages.map((s) => {
            const isHere = s.stage === currentStage;
            return (
              <li key={s.slug}>
                <Link
                  href={`/chuyen-muc/${s.slug}/`}
                  className="flex items-center gap-2.5 py-0.5 text-[13px] transition-colors hover:text-[var(--accent)]"
                  style={{
                    color: isHere ? "var(--fg)" : "var(--muted)",
                    fontWeight: isHere ? 600 : 400,
                  }}
                >
                  <span
                    className="inline-flex size-5 shrink-0 items-center justify-center rounded-full text-[10.5px] font-semibold tabular-nums"
                    style={
                      isHere
                        ? { background: "var(--forest)", color: "#fff" }
                        : { background: "var(--surface)", color: "var(--muted)" }
                    }
                  >
                    {s.stage}
                  </span>
                  <span className="truncate">{s.shortName}</span>
                </Link>
              </li>
            );
          })}
        </ol>
        <Link
          href="/tu-dien/"
          className="mt-4 inline-block text-[13px] font-semibold text-[var(--accent)] hover:underline"
        >
          Tra cứu từ điển (16 mục) →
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
