import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type {
  ArticleMeta,
  ClusterReadingPath,
  RelatedArticleWithReason,
} from "@/lib/articles";
import ResponsiveImage from "@/components/ui/ResponsiveImage";

export interface RelatedDiscoveryProps {
  pillar?: {
    slug: string;
    stage: string;
    name: string;
  };
  clusterPath: ClusterReadingPath | null;
  relatedDetailed: RelatedArticleWithReason[];
  prev: ArticleMeta | null;
  next: ArticleMeta | null;
}

function compactReadTime(readTime: string): string {
  return readTime.replace(/\s*đọc$/i, "");
}

export default function RelatedDiscovery({
  pillar,
  clusterPath,
  relatedDetailed,
  prev,
  next,
}: RelatedDiscoveryProps) {
  const hasClusterPath = Boolean(clusterPath && clusterPath.items.length >= 2);
  const relatedCards = relatedDetailed.slice(0, 3);
  const hasRelated = relatedCards.length > 0;
  const hasAdjacent = Boolean(prev || next);

  if (!hasClusterPath && !hasRelated && !hasAdjacent) {
    return null;
  }

  const pillarHref = pillar ? `/chuyen-muc/${pillar.slug}/` : "/kien-thuc/";
  const pillarLabel = pillar
    ? `Chặng ${pillar.stage}: ${pillar.name} →`
    : "Tất cả bài viết →";
  const clusterAnchorHref =
    pillar && clusterPath
      ? `/chuyen-muc/${pillar.slug}/#${clusterPath.cluster.id}`
      : pillarHref;

  return (
    <section
      id="mach-doc-lien-quan"
      aria-labelledby="mach-doc-heading"
      className="tvcp-defer-section mt-14 scroll-mt-20 border-t pt-10"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2
          id="mach-doc-heading"
          className="font-display text-[20px] font-semibold leading-tight tracking-[-0.02em] text-[var(--fg)] md:text-[24px]"
        >
          Mạch đọc tiếp
        </h2>
        <Link
          href={pillarHref}
          className="text-[13.5px] font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] hover:underline"
        >
          {pillarLabel}
        </Link>
      </div>

      {/* Tier 1 — Windowed Hairline Numbered Cluster Reading Path */}
      {clusterPath && clusterPath.items.length >= 2 && (
        <div className="mt-6 max-w-3xl">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <Link
              href={clusterAnchorHref}
              className="font-heading text-[11.5px] font-semibold uppercase tracking-[0.14em] transition-colors hover:text-[var(--accent)] hover:underline"
              style={{ color: "var(--forest-ink)" }}
            >
              Chuyên đề · {clusterPath.cluster.name}
            </Link>
            {clusterPath.isWindowed && (
              <Link
                href={clusterAnchorHref}
                className="text-[12.5px] font-medium text-[var(--accent)] hover:underline tabular-nums"
              >
                Xem đủ {clusterPath.totalCount} bài →
              </Link>
            )}
          </div>

          <ol
            className="mt-3 divide-y border-y"
            style={{ borderColor: "var(--line)" }}
          >
            {clusterPath.items.map((item) => {
              const order = String(item.order).padStart(2, "0");

              return (
                <li
                  key={item.slug}
                  aria-current={item.isCurrent ? "page" : undefined}
                  className="py-3"
                  style={{ borderColor: "var(--line)" }}
                >
                  {item.isCurrent ? (
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex min-w-0 items-baseline gap-3">
                        <span
                          className="shrink-0 font-heading text-[12.5px] font-semibold tabular-nums"
                          style={{ color: "var(--forest-ink)" }}
                        >
                          {order}
                        </span>
                        <span className="min-w-0 flex-1 font-heading text-[14.5px] font-semibold leading-snug text-[var(--fg)]">
                          <span>{item.title}</span>
                          <span
                            className="ml-2 inline-flex items-center rounded-full px-2 py-0.5 align-middle text-[11px] font-semibold leading-none"
                            style={{
                              background: "var(--forest)",
                              color: "#ffffff",
                            }}
                          >
                            Đang đọc
                          </span>
                        </span>
                      </div>
                      <span className="shrink-0 text-[12.5px] tabular-nums text-[var(--muted)]">
                        {compactReadTime(item.readTime)}
                      </span>
                    </div>
                  ) : (
                    <Link
                      href={`/bai-viet/${item.slug}/`}
                      className="group flex items-baseline justify-between gap-4"
                    >
                      <div className="flex min-w-0 items-baseline gap-3">
                        <span className="shrink-0 font-heading text-[12.5px] font-medium tabular-nums text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]">
                          {order}
                        </span>
                        <span className="font-heading text-[14.5px] font-medium leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                          {item.title}
                        </span>
                      </div>
                      <span className="shrink-0 text-[12.5px] tabular-nums text-[var(--muted)]">
                        {compactReadTime(item.readTime)}
                      </span>
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      )}

      {/* Tier 2 — Option A: 3 Deduplicated Photo Cards (Photo + Title + Read Time ONLY) */}
      {hasRelated && (
        <div className="mt-9 grid grid-cols-1 gap-7 sm:grid-cols-3">
          {relatedCards.map(({ article: item }) => (
            <Link
              key={item.slug}
              href={`/bai-viet/${item.slug}/`}
              className="group flex flex-col"
            >
              <div
                className="tvcp-img-frame relative aspect-[16/10] overflow-hidden rounded-[10px]"
                style={{ background: "var(--surface)" }}
              >
                <ResponsiveImage
                  src={item.coverImage}
                  alt={item.coverAlt}
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-3 line-clamp-2 font-heading text-[15.5px] font-semibold leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                {item.title}
              </h3>
              <p className="t-meta mt-1 tabular-nums">{item.readTime}</p>
            </Link>
          ))}
        </div>
      )}

      {/* Prev / Next hairline links across the value chain */}
      {hasAdjacent && (
        <nav
          aria-label="Bài trước và sau"
          className="mt-10 grid gap-6 border-t pt-7 sm:grid-cols-2"
          style={{ borderColor: "var(--line)" }}
        >
          {prev ? (
            <Link href={`/bai-viet/${prev.slug}/`} className="group block">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--muted)]">
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                Bài trước
              </span>
              <span className="mt-1 block font-heading text-[15px] font-semibold leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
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
              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--muted)]">
                Bài tiếp
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
              <span className="mt-1 block font-heading text-[15px] font-semibold leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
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
