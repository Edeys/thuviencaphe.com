import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  READING_LEVEL_LABELS,
  type ArticleMeta,
  type RelatedArticleWithReason,
} from "@/lib/articles";
import type { SeoTopicCluster } from "@/data/clusters";
import ResponsiveImage from "@/components/ui/ResponsiveImage";

export interface RelatedDiscoveryProps {
  clusterPath: {
    cluster: SeoTopicCluster;
    items: (ArticleMeta & { isCurrent: boolean })[];
  } | null;
  relatedDetailed: RelatedArticleWithReason[];
  prev: ArticleMeta | null;
  next: ArticleMeta | null;
}

export default function RelatedDiscovery({
  clusterPath,
  relatedDetailed,
  prev,
  next,
}: RelatedDiscoveryProps) {
  const hasClusterPath = Boolean(clusterPath && clusterPath.items.length >= 2);
  const featuredNext = relatedDetailed[0];
  const complementaryReads = relatedDetailed.slice(1, 4);
  const hasRelated = relatedDetailed.length > 0;
  const hasAdjacent = Boolean(prev || next);

  if (!hasClusterPath && !hasRelated && !hasAdjacent) {
    return null;
  }

  const currentIdx = clusterPath
    ? clusterPath.items.findIndex((item) => item.isCurrent)
    : -1;

  return (
    <section
      id="mach-doc-lien-quan"
      aria-labelledby="mach-doc-heading"
      className="tvcp-defer-section mt-14 scroll-mt-20 border-t pt-12"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="t-eyebrow">Mạch đọc liên quan</p>
          <h2
            id="mach-doc-heading"
            className="mt-1.5 font-display text-[22px] font-semibold leading-tight tracking-[-0.02em] text-[var(--fg)] md:text-[26px]"
          >
            Tiếp nối kiến thức cà phê
          </h2>
        </div>
        <Link
          href="/kien-thuc/"
          className="text-[14px] font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] hover:underline"
        >
          Tất cả bài viết →
        </Link>
      </div>

      {/* Tier 1 — Lộ trình chuyên đề */}
      {clusterPath && clusterPath.items.length >= 2 && (
        <div
          className="mt-7 rounded-xl border p-5 md:p-6"
          style={{
            background: "var(--surface)",
            borderColor: "var(--line)",
          }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <p
                className="font-heading text-[11px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: "var(--forest-ink)" }}
              >
                Lộ trình chuyên đề · Chặng {clusterPath.cluster.stage}
              </p>
              <h3 className="mt-1.5 font-display text-[18px] font-semibold leading-snug text-[var(--fg)] md:text-[20px]">
                {clusterPath.cluster.name}
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--muted)]">
                {clusterPath.cluster.description}
              </p>
            </div>
            {currentIdx >= 0 && (
              <span
                className="shrink-0 rounded-full border px-3 py-1 text-[12px] font-semibold tabular-nums"
                style={{
                  borderColor: "var(--forest-ink)",
                  color: "var(--forest-ink)",
                }}
              >
                Bài {currentIdx + 1} / {clusterPath.items.length}
              </span>
            )}
          </div>

          <ol
            className="mt-5 divide-y border-t"
            style={{ borderColor: "var(--line)" }}
          >
            {clusterPath.items.map((item, idx) => {
              const order = String(idx + 1).padStart(2, "0");
              const levelLabel = item.level
                ? READING_LEVEL_LABELS[item.level]
                : undefined;

              return (
                <li
                  key={item.slug}
                  aria-current={item.isCurrent ? "page" : undefined}
                  className="py-3 first:pt-3.5 last:pb-0.5"
                >
                  {item.isCurrent ? (
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
                      <div className="flex min-w-0 items-baseline gap-3">
                        <span
                          className="shrink-0 font-heading text-[12.5px] font-semibold tabular-nums"
                          style={{ color: "var(--forest-ink)" }}
                        >
                          {order}
                        </span>
                        <span className="font-heading text-[14.5px] font-semibold leading-snug text-[var(--fg)]">
                          {item.title}
                        </span>
                        <span
                          className="inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[11px] font-semibold leading-none"
                          style={{
                            background: "var(--forest)",
                            color: "#ffffff",
                          }}
                        >
                          Đang đọc
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2 pl-7 text-[12.5px] text-[var(--muted)] sm:pl-0">
                        {levelLabel && <span>{levelLabel}</span>}
                        {levelLabel && <span aria-hidden="true">·</span>}
                        <span>{item.readTime}</span>
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={`/bai-viet/${item.slug}/`}
                      className="group flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5"
                    >
                      <div className="flex min-w-0 items-baseline gap-3">
                        <span className="shrink-0 font-heading text-[12.5px] font-medium tabular-nums text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]">
                          {order}
                        </span>
                        <span className="font-heading text-[14.5px] font-medium leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                          {item.title}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2 pl-7 text-[12.5px] text-[var(--muted)] sm:pl-0">
                        {levelLabel && <span>{levelLabel}</span>}
                        {levelLabel && <span aria-hidden="true">·</span>}
                        <span>{item.readTime}</span>
                      </div>
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      )}

      {/* Tier 2 — Đọc tiếp đề xuất */}
      {featuredNext && (
        <div className="mt-10">
          <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            Đọc tiếp đề xuất
          </p>

          <Link
            href={`/bai-viet/${featuredNext.article.slug}/`}
            className="group mt-3 grid grid-cols-1 items-center gap-6 border-y py-7 md:grid-cols-12"
            style={{ borderColor: "var(--line)" }}
          >
            <div
              className="tvcp-img-frame relative aspect-[16/10] overflow-hidden rounded-[10px] md:col-span-5"
              style={{ background: "var(--surface)" }}
            >
              <ResponsiveImage
                src={featuredNext.article.coverImage}
                alt={featuredNext.article.coverAlt}
                sizes="(min-width: 768px) 440px, 100vw"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="min-w-0 md:col-span-7">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span
                  className="text-[12px] font-semibold"
                  style={{ color: "var(--forest-ink)" }}
                >
                  {featuredNext.reason}
                </span>
                <span className="text-[12px] text-[var(--muted)]" aria-hidden="true">
                  ·
                </span>
                <span className="t-meta">
                  Chặng {featuredNext.article.stage} · {featuredNext.article.category}
                </span>
              </div>

              <h3 className="mt-2 font-display text-[20px] font-semibold leading-snug tracking-[-0.015em] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)] md:text-[23px]">
                {featuredNext.article.title}
              </h3>

              <p className="mt-2.5 line-clamp-3 text-[15px] leading-relaxed text-[var(--muted)]">
                {featuredNext.article.quickAnswer}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-[13.5px]">
                <span className="text-[var(--muted)]">
                  {featuredNext.article.readTime}
                </span>
                <span className="font-semibold text-[var(--accent)] group-hover:text-[var(--accent-hover)] group-hover:underline">
                  Đọc bài tiếp theo →
                </span>
              </div>
            </div>
          </Link>

          {complementaryReads.length > 0 && (
            <div className="mt-9 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {complementaryReads.map(({ article: item, reason }) => (
                <Link
                  key={item.slug}
                  href={`/bai-viet/${item.slug}/`}
                  className="group flex h-full flex-col"
                >
                  <div
                    className="tvcp-img-frame relative aspect-[16/9] overflow-hidden rounded-[10px]"
                    style={{ background: "var(--surface)" }}
                  >
                    <ResponsiveImage
                      src={item.coverImage}
                      alt={item.coverAlt}
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p
                    className="mt-3.5 text-[11.5px] font-semibold leading-snug"
                    style={{ color: "var(--forest-ink)" }}
                  >
                    {reason}
                  </p>
                  <p className="t-meta mt-0.5">
                    Chặng {item.stage} · {item.category}
                  </p>
                  <h3 className="mt-1.5 line-clamp-2 font-heading text-[16px] font-semibold leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-[var(--muted)]">
                    {item.excerpt}
                  </p>
                  <p className="t-meta mt-auto pt-2.5">
                    {item.updatedAt} · {item.readTime}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Prev / Next hairline links across the value chain */}
      {hasAdjacent && (
        <nav
          aria-label="Bài trước và sau"
          className="mt-10 grid gap-6 border-t pt-8 sm:grid-cols-2"
          style={{ borderColor: "var(--line)" }}
        >
          {prev ? (
            <Link href={`/bai-viet/${prev.slug}/`} className="group block">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide text-[var(--muted)]">
                <ArrowLeft className="size-3.5" />
                Chặng {prev.stage} · Bài trước
              </span>
              <span className="mt-1.5 block font-heading text-[15px] font-semibold leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                {prev.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={`/bai-viet/${next.slug}/`}
              className="group block sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide text-[var(--muted)]">
                Chặng {next.stage} · Bài tiếp
                <ArrowRight className="size-3.5" />
              </span>
              <span className="mt-1.5 block font-heading text-[15px] font-semibold leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                {next.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      )}
    </section>
  );
}
