import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PILLARS, getPillarBySlug } from "@/data/pillars";
import { getClusterById, getClustersByPillar } from "@/data/clusters";
import { getArticlesByPillar } from "@/lib/articles";
import ValueChainStepper from "@/components/ValueChainStepper";
import EditorialBreadcrumb from "@/components/EditorialBreadcrumb";
import ResponsiveImage from "@/components/ui/ResponsiveImage";
import PillarArticleBrowser, {
  type PillarArticleCard,
  type PillarClusterOption,
} from "@/components/ui/PillarArticleBrowser";
import JsonLd from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildCollectionSchema } from "@/lib/schema";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return PILLARS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pillar = getPillarBySlug(slug);
  if (!pillar) return {};
  const path = `/chuyen-muc/${pillar.slug}/`;
  const title = `Chặng ${pillar.stage}: ${pillar.name}`;
  return {
    title,
    description: pillar.description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description: pillar.description,
      url: `${SITE_URL}${path}`,
      type: "website",
      images: [{ url: pillar.coverImage, alt: pillar.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description: pillar.description,
      images: [pillar.coverImage],
    },
  };
}

export default async function PillarPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pillar = getPillarBySlug(slug);
  if (!pillar) notFound();

  const articles = getArticlesByPillar(pillar.slug);
  const clusters = getClustersByPillar(pillar.slug);
  const idx = PILLARS.findIndex((p) => p.slug === pillar.slug);
  const prev = idx > 0 ? PILLARS[idx - 1] : null;
  const next = idx < PILLARS.length - 1 ? PILLARS[idx + 1] : null;
  const path = `/chuyen-muc/${pillar.slug}/`;

  const browserArticles: PillarArticleCard[] = articles.map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    quickAnswer: a.quickAnswer,
    category: a.category,
    clusterId: a.clusterId,
    clusterName: getClusterById(a.clusterId)?.name ?? a.category,
    level: a.level,
    articleRole: a.articleRole,
    readTime: a.readTime,
    updatedAt: a.updatedAt,
    coverImage: a.coverImage,
    coverAlt: a.coverAlt,
  }));

  const browserClusters: PillarClusterOption[] = clusters.map((c) => ({
    id: c.id,
    name: c.name,
    description: c.description,
    hubSlug: c.hubSlug,
    count: articles.filter((a) => a.clusterId === c.id).length,
  }));

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "Kiến thức", path: "/kien-thuc/" },
    { name: `Chặng ${pillar.stage}: ${pillar.name}`, path },
  ]);

  const collectionSchema = buildCollectionSchema({
    name: `Chặng ${pillar.stage}: ${pillar.name}`,
    description: pillar.description,
    path,
    items: articles.map((a) => ({ title: a.title, slug: a.slug })),
  });

  return (
    <div style={{ background: "var(--bg)" }}>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={collectionSchema} />

      {/* Airy White Editorial Masthead */}
      <section className="border-b" style={{ borderColor: "var(--line)" }}>
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-6 md:pt-8">
          <EditorialBreadcrumb
            items={[
              { label: "Trang chủ", href: "/" },
              { label: "Kiến thức", href: "/kien-thuc/" },
              { label: `Chặng ${pillar.stage}: ${pillar.name}`, href: path },
            ]}
          />

          <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="t-eyebrow tabular-nums">
                Chuỗi giá trị · Chặng {pillar.stage} / 06
              </p>
              <h1 className="mt-2 font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--fg)] md:text-4xl">
                {pillar.name}
              </h1>
              <p className="mt-3 max-w-[60ch] text-[15.5px] leading-relaxed text-[var(--muted)]">
                {pillar.description}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[var(--muted)]">
                <span className="tabular-nums font-medium text-[var(--fg)]">
                  {articles.length} chuyên khảo đã xuất bản
                </span>
                {pillar.focusKeywords.map((kw) => (
                  <span key={kw} className="inline-flex items-center gap-1.5">
                    <span aria-hidden="true">·</span>
                    <span>{kw}</span>
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div
                className="tvcp-img-frame relative aspect-[16/10] overflow-hidden rounded-xl"
                style={{ background: "var(--surface)" }}
              >
                <ResponsiveImage
                  src={pillar.coverImage}
                  alt={pillar.coverAlt}
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shared Horizontal Stepper with Current Stage Highlighted */}
      <ValueChainStepper activeSlug={pillar.slug} />

      <div className="mx-auto w-full max-w-6xl px-4 py-8 pb-16">
        <PillarArticleBrowser
          stage={pillar.stage}
          pillarCoverImage={pillar.coverImage}
          articles={browserArticles}
          clusters={browserClusters}
        />

        {/* Connected Topic Clusters — All Published Articles Linked */}
        {clusters.length > 0 && (
          <section
            aria-labelledby="pillar-clusters-heading"
            className="tvcp-defer-section mt-14 border-t pt-10"
            style={{ borderColor: "var(--line)" }}
          >
            <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="t-eyebrow">Mạch chuyên đề · Chặng {pillar.stage}</p>
                <h2
                  id="pillar-clusters-heading"
                  className="mt-1 font-display text-[20px] font-semibold text-[var(--fg)] md:text-[24px]"
                >
                  Các nhánh kiến thức thuộc {pillar.name}
                </h2>
              </div>
              <p className="t-meta">
                Danh sách đủ bài đã xuất bản theo từng nhánh
              </p>
            </div>

            <div className="grid gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
              {clusters.map((cluster) => {
                const clusterArticles = articles
                  .filter((a) => a.clusterId === cluster.id)
                  .sort((a, b) => {
                    const aHub = Number(
                      a.slug === cluster.hubSlug || a.articleRole === "hub"
                    );
                    const bHub = Number(
                      b.slug === cluster.hubSlug || b.articleRole === "hub"
                    );
                    return bHub - aHub;
                  });
                const count = clusterArticles.length;
                return (
                  <div
                    key={cluster.id}
                    className="border-t pt-4"
                    style={{ borderColor: "var(--fg)" }}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className="font-heading text-[11.5px] font-semibold uppercase tracking-[0.14em]"
                        style={{
                          color: count > 0 ? "var(--forest-ink)" : "var(--muted)",
                        }}
                      >
                        {count > 0 ? "Có bài đọc" : "Dự kiến"}
                      </span>
                      <span className="t-meta tabular-nums">
                        {count > 0 ? `${count} bài` : "Chưa có bài"}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-[17px] font-semibold leading-snug text-[var(--fg)]">
                      {cluster.name}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--muted)]">
                      {cluster.description}
                    </p>

                    {count > 0 && (
                      <ul
                        className="mt-4 divide-y border-t"
                        style={{ borderColor: "var(--line)" }}
                      >
                        {clusterArticles.map((ca) => {
                          const isHub =
                            ca.slug === cluster.hubSlug ||
                            ca.articleRole === "hub";
                          return (
                            <li
                              key={ca.slug}
                              style={{ borderColor: "var(--line)" }}
                            >
                              <Link
                                href={`/bai-viet/${ca.slug}/`}
                                className="group flex items-start justify-between gap-3 py-2.5 text-[14px] leading-snug text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
                              >
                                <span className="min-w-0 flex-1">
                                  <span className="font-medium">{ca.title}</span>
                                  <span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[12px] text-[var(--muted)] tabular-nums">
                                    {isHub && (
                                      <span
                                        className="font-heading font-semibold"
                                        style={{ color: "var(--forest-ink)" }}
                                      >
                                        Bài nền tảng
                                      </span>
                                    )}
                                    <span>{ca.readTime}</span>
                                  </span>
                                </span>
                                <ArrowUpRight
                                  className="mt-0.5 size-3.5 shrink-0 text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]"
                                  aria-hidden="true"
                                />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Hairline Prev / Next Stage Navigation */}
        <nav
          aria-label="Chặng trước và sau"
          className="mt-14 grid gap-6 border-t pt-8 sm:grid-cols-2"
          style={{ borderColor: "var(--line)" }}
        >
          {prev ? (
            <Link href={`/chuyen-muc/${prev.slug}/`} className="group block">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide text-[var(--muted)]">
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                Chặng trước ({prev.stage})
              </span>
              <span className="mt-1.5 block font-display text-[17px] font-semibold text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                {prev.name}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={`/chuyen-muc/${next.slug}/`}
              className="group block sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide text-[var(--muted)]">
                Chặng tiếp theo ({next.stage})
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
              <span className="mt-1.5 block font-display text-[17px] font-semibold text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                {next.name}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </div>
  );
}
