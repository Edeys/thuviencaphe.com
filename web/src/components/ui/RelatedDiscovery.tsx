import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ArticleMeta, RelatedArticleWithReason } from "@/lib/articles";
import { compactReadTime, getCleanTopicBadge } from "@/lib/editorial";
import ResponsiveImage from "@/components/ui/ResponsiveImage";

export interface SameTopicGroup {
  clusterId: string;
  clusterName: string;
  totalCount: number;
  items: ArticleMeta[];
}

export interface RelatedDiscoveryProps {
  pillar?: {
    slug: string;
    name: string;
  };
  relatedDetailed: RelatedArticleWithReason[];
  sameTopic: SameTopicGroup | null;
  prev: ArticleMeta | null;
  next: ArticleMeta | null;
}

export default function RelatedDiscovery({
  pillar,
  relatedDetailed,
  sameTopic,
  prev,
  next,
}: RelatedDiscoveryProps) {
  const relatedCards = relatedDetailed.slice(0, 6);
  const hasRelated = relatedCards.length > 0;
  const hasSameTopic = Boolean(sameTopic && sameTopic.items.length > 0);
  const hasAdjacent = Boolean(prev || next);

  if (!hasRelated && !hasSameTopic && !hasAdjacent) {
    return null;
  }

  const pillarHref = pillar ? `/chuyen-muc/${pillar.slug}/` : "/kien-thuc/";
  const clusterAnchorHref =
    pillar && sameTopic
      ? `/chuyen-muc/${pillar.slug}/#${sameTopic.clusterId}`
      : pillarHref;

  return (
    <section
      id="mach-doc-lien-quan"
      aria-labelledby="mach-doc-heading"
      className="tvcp-defer-section mt-14 scroll-mt-20 border-t pt-10"
      style={{ borderColor: "var(--line)" }}
    >
      {/* Tier 1 FIRST: "Có thể bạn quan tâm" — 3–6 visual cards with strictly unique covers */}
      {hasRelated && (
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="mach-doc-heading"
              className="font-display text-[20px] font-semibold leading-tight tracking-[-0.02em] text-[var(--fg)] md:text-[24px]"
            >
              Có thể bạn quan tâm
            </h2>
            <Link
              href="/kien-thuc/"
              className="text-[13.5px] font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] hover:underline"
            >
              Khám phá thêm →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCards.map(({ article: item }) => (
              <article key={item.slug} className="flex flex-col">
                <Link
                  href={`/bai-viet/${item.slug}/`}
                  className="group flex flex-1 flex-col"
                >
                  <div
                    className="tvcp-img-frame relative aspect-[16/10] overflow-hidden rounded-[10px]"
                    style={{ background: "var(--surface)" }}
                  >
                    <ResponsiveImage
                      src={item.coverImage}
                      alt={item.coverAlt}
                      sizes="(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3 flex items-center gap-1.5 text-[12px]">
                    <span
                      className="font-heading font-semibold uppercase tracking-[0.08em]"
                      style={{ color: "var(--forest-ink)" }}
                    >
                      {getCleanTopicBadge(item)}
                    </span>
                    <span aria-hidden="true" className="text-[var(--muted)]">
                      ·
                    </span>
                    <span className="tabular-nums text-[var(--muted)]">
                      {compactReadTime(item.readTime)}
                    </span>
                  </p>
                  <h3 className="mt-1.5 line-clamp-2 font-display text-[16.5px] font-semibold leading-[1.34] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-[1.58] text-[var(--muted)]">
                    {item.excerpt}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Tier 2: Compact, unnumbered "Cùng chủ đề" list (NO 01–06 lesson numbers, NO "Đang đọc" badge) */}
      {sameTopic && sameTopic.items.length > 0 && (
        <div
          className="mt-11 max-w-3xl border-t pt-8"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3
              className="font-heading text-[12px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: "var(--forest-ink)" }}
            >
              Cùng chủ đề · {sameTopic.clusterName}
            </h3>
            <Link
              href={clusterAnchorHref}
              className="text-[12.5px] font-medium text-[var(--accent)] hover:underline tabular-nums"
            >
              Xem tất cả {sameTopic.totalCount} bài →
            </Link>
          </div>

          <ul
            className="mt-3 divide-y border-y"
            style={{ borderColor: "var(--line)" }}
          >
            {sameTopic.items.map((item) => (
              <li
                key={item.slug}
                className="py-3"
                style={{ borderColor: "var(--line)" }}
              >
                <Link
                  href={`/bai-viet/${item.slug}/`}
                  className="group flex items-baseline justify-between gap-4"
                >
                  <span className="font-heading text-[14.5px] font-medium leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                    {item.title}
                  </span>
                  <span className="shrink-0 text-[12.5px] tabular-nums text-[var(--muted)]">
                    {compactReadTime(item.readTime)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Subtle Prev / Next hairline navigation underneath */}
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
