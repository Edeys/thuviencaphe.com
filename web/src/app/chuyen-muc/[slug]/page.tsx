import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PILLARS, getPillarBySlug } from "@/data/pillars";
import { getClustersByPillar } from "@/data/clusters";
import { getArticlesByPillar } from "@/lib/articles";
import ValueChainStepper from "@/components/ValueChainStepper";
import ResponsiveImage from "@/components/ui/ResponsiveImage";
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
          <nav aria-label="breadcrumb" className="text-[14px] text-[var(--muted)]">
            <Link href="/" className="hover:underline">
              Trang chủ
            </Link>
            <span aria-hidden="true"> › </span>
            <Link href="/kien-thuc/" className="hover:underline">
              Kiến thức
            </Link>
            <span aria-hidden="true"> › </span>
            <span style={{ color: "var(--fg)" }}>
              Chặng {pillar.stage}: {pillar.name}
            </span>
          </nav>

          <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="t-eyebrow">
                Chuỗi giá trị · Chặng {pillar.stage} / 06
              </p>
              <h1 className="mt-2 font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--fg)] md:text-4xl">
                {pillar.name}
              </h1>
              <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[var(--muted)]">
                {pillar.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {pillar.focusKeywords.map((kw) => (
                  <span key={kw} className="chip-pill font-medium">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div
                className="relative aspect-[16/10] overflow-hidden rounded-xl"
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

      <div className="mx-auto w-full max-w-6xl px-4 py-10 pb-16">
        <div
          className="mb-6 flex items-baseline justify-between border-b pb-2.5"
          style={{ borderColor: "var(--line)" }}
        >
          <h2 className="font-display text-[20px] font-semibold text-[var(--fg)] md:text-[24px]">
            Bài viết trong chặng này ({articles.length})
          </h2>
          <Link
            href="/kien-thuc/"
            className="text-[14px] font-semibold text-[var(--accent)] hover:underline"
          >
            Toàn bộ bài viết →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/bai-viet/${article.slug}/`}
              className="group block"
            >
              <div
                className="relative aspect-[16/9] overflow-hidden rounded-xl"
                style={{ background: "var(--surface)" }}
              >
                <ResponsiveImage
                  src={article.coverImage}
                  alt={article.coverAlt}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <p className="t-eyebrow mt-3">
                Chặng {article.stage} · {article.category}
              </p>
              <h3 className="mt-1.5 line-clamp-2 font-heading text-[16px] font-semibold leading-snug text-[var(--fg)] group-hover:text-[var(--accent)]">
                {article.title}
              </h3>
              <p className="t-meta mt-1.5">
                {article.updatedAt} • {article.readTime}
              </p>
              <p className="mt-1.5 line-clamp-2 text-[14.5px] leading-relaxed text-[var(--muted)]">
                {article.excerpt}
              </p>
            </Link>
          ))}
        </div>

        {/* Hairline Topic Cluster Map for this Pillar (3-Layer SEO Architecture) */}
        {clusters.length > 0 && (
          <section
            aria-labelledby="pillar-clusters-heading"
            className="mt-14 border-t pt-10"
            style={{ borderColor: "var(--line)" }}
          >
            <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="t-eyebrow">Gợi ý đọc · Chặng {pillar.stage}</p>
                <h2
                  id="pillar-clusters-heading"
                  className="mt-1 font-display text-[20px] font-semibold text-[var(--fg)] md:text-[24px]"
                >
                  Các nhánh kiến thức thuộc {pillar.name}
                </h2>
              </div>
              <p className="t-meta">
                Chọn một chủ đề để tìm bài liên quan
              </p>
            </div>

            <div className="grid gap-x-8 gap-y-6 md:grid-cols-3">
              {clusters.map((cluster) => {
                const count = articles.filter((a) => a.clusterId === cluster.id).length;
                return (
                  <div
                    key={cluster.id}
                    className="border-t pt-4"
                    style={{ borderColor: "var(--fg)" }}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className="font-heading text-[11.5px] font-semibold uppercase tracking-[0.14em]"
                        style={{ color: "var(--forest-ink)" }}
                      >
                        {count > 0 ? "Có bài đọc" : "Dự kiến"}
                      </span>
                      <span className="t-meta tabular-nums">
                        {count > 0 ? `${count} bài` : "Chưa có bài"}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-[16.5px] font-semibold leading-snug text-[var(--fg)]">
                      {cluster.name}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--muted)]">
                      {cluster.description}
                    </p>
                    {cluster.hubSlug && articles.some((a) => a.slug === cluster.hubSlug) && (
                      <Link
                        href={`/bai-viet/${cluster.hubSlug}/`}
                        className="mt-3 inline-block text-[13.5px] font-semibold text-[var(--accent)] hover:underline"
                      >
                        Đọc bài nền tảng →
                      </Link>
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
                <ArrowLeft className="size-3.5" />
                Chặng trước ({prev.stage})
              </span>
              <span className="mt-1.5 block font-display text-[17px] font-semibold text-[var(--fg)] group-hover:text-[var(--accent)]">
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
                <ArrowRight className="size-3.5" />
              </span>
              <span className="mt-1.5 block font-display text-[17px] font-semibold text-[var(--fg)] group-hover:text-[var(--accent)]">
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
