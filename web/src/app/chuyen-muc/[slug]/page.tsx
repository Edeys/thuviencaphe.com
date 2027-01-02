import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PILLARS, getPillarBySlug } from "@/data/pillars";
import { getClusterById, getClustersByPillar } from "@/data/clusters";
import { getArticlesByPillar } from "@/lib/articles";
import ValueChainStepper from "@/components/ValueChainStepper";
import EditorialBreadcrumb from "@/components/EditorialBreadcrumb";
import ResponsiveImage from "@/components/ui/ResponsiveImage";
import PillarArticleBrowser, {
  type PillarArticleRow,
  type PillarClusterOption,
} from "@/components/ui/PillarArticleBrowser";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildCollectionSchema } from "@/lib/schema";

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

  return buildPageMetadata({
    title: pillar.name,
    description: pillar.description,
    path,
    image: pillar.coverImage,
    imageAlt: pillar.coverAlt,
  });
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

  const browserArticles: PillarArticleRow[] = articles.map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    coverImage: a.coverImage,
    coverAlt: a.coverAlt,
    clusterId: a.clusterId,
    clusterName: getClusterById(a.clusterId)?.name ?? a.category,
    articleRole: a.articleRole,
    featured: a.featured,
    searchIntent: a.searchIntent,
    date: a.date,
    readTime: a.readTime,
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
    { name: "Khám phá", path: "/kien-thuc/" },
    { name: pillar.name, path },
  ]);

  const collectionSchema = buildCollectionSchema({
    name: pillar.name,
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
        <div className="mx-auto max-w-6xl px-4 pb-7 pt-6 md:pb-8 md:pt-8">
          <EditorialBreadcrumb
            items={[
              { label: "Trang chủ", href: "/" },
              { label: "Khám phá", href: "/kien-thuc/" },
              { label: pillar.name, href: path },
            ]}
          />

          <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="t-meta tabular-nums">
                <span
                  className="font-heading font-semibold uppercase tracking-[0.14em]"
                  style={{ color: "var(--forest-ink)" }}
                >
                  Chủ đề
                </span>
                <span aria-hidden="true"> · </span>
                <span>{articles.length} bài viết</span>
              </p>
              <h1 className="mt-2 font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--fg)] md:text-4xl">
                {pillar.name}
              </h1>
              <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-[var(--muted)]">
                {pillar.description}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div
                className="tvcp-img-frame relative aspect-[16/10] overflow-hidden rounded-[10px]"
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

      {/* Unnumbered Magazine Topic Bar */}
      <ValueChainStepper activeSlug={pillar.slug} />

      <div className="mx-auto w-full max-w-6xl px-4 py-8 pb-16">
        <PillarArticleBrowser
          articles={browserArticles}
          clusters={browserClusters}
          mastheadCoverImage={pillar.coverImage}
        />

        {/* Hairline Prev / Next Topic Navigation */}
        <nav
          aria-label="Chủ đề trước và sau"
          className="mt-14 grid gap-6 border-t pt-7 sm:grid-cols-2"
          style={{ borderColor: "var(--line)" }}
        >
          {prev ? (
            <Link href={`/chuyen-muc/${prev.slug}/`} className="group block">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--muted)]">
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                Chủ đề trước
              </span>
              <span className="mt-1 block font-display text-[17px] font-semibold text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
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
              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--muted)]">
                Chủ đề tiếp theo
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
              <span className="mt-1 block font-display text-[17px] font-semibold text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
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
