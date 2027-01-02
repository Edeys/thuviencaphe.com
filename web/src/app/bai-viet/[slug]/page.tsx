import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeExternalLinks from "rehype-external-links";
import { ExternalLink } from "lucide-react";
import {
  getAdjacentArticles,
  getAllArticles,
  getArticleBySlug,
  getClusterReadingPath,
  getMagazineRelatedArticles,
  slugifyHeading,
  stripStageKicker,
} from "@/lib/articles";
import { GLOSSARY_TERMS } from "@/data/glossary";
import { getPillarBySlug } from "@/data/pillars";
import { resolveAuthor } from "@/data/authors";
import {
  BrewExtractionChartDiagram,
  CoffeeAnatomyDiagram,
  CoffeeSpeciesTreeDiagram,
  CoffeeValueChainCostDiagram,
  DryingAndAwDiagram,
  FermentationControlDiagram,
  GreenGradingSieveDiagram,
  RoastStagesDiagram,
} from "@/components/diagrams/CoffeeDiagrams";
import TermPopover from "@/components/ui/TermPopover";
import ResponsiveImage from "@/components/ui/ResponsiveImage";
import EditorialBreadcrumb from "@/components/EditorialBreadcrumb";
import RelatedDiscovery from "@/components/ui/RelatedDiscovery";
import {
  CompactMobileTOC,
  EditorialSidebarTOC,
  ReadingProgressBar,
} from "@/components/ui/ArticleTOC";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/lib/schema";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  const path = `/bai-viet/${article.slug}/`;
  const metaTitle = article.seoTitle ?? article.title;
  const metaDesc = article.seoDescription ?? article.excerpt;

  return buildPageMetadata({
    title: metaTitle,
    ogTitle: article.title,
    description: metaDesc,
    path,
    ogType: "article",
    image: article.coverImage,
    imageAlt: article.coverAlt,
    publishedTime: article.date,
    modifiedTime: article.updatedAt,
    section: article.category,
  });
}

function getTextFromNode(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(getTextFromNode).join("");
  if (node && typeof node === "object" && "props" in node) {
    const props = (node as { props?: { children?: React.ReactNode } }).props;
    return getTextFromNode(props?.children);
  }
  return "";
}

function formatEditorialCaption(coverAlt: string, coverCaption?: string): {
  text: string;
  isAiIllustration: boolean;
} {
  if (coverCaption?.trim()) {
    return {
      text: coverCaption.trim(),
      isAiIllustration: /minh họa bằng ai/i.test(coverAlt),
    };
  }
  const isAi = /^minh họa (?:bằng ai|biên tập)[,:]?\s*/i.test(coverAlt);
  const cleaned = coverAlt
    .replace(/^minh họa (?:bằng ai|biên tập)[,:]?\s*/i, "")
    .trim();
  const text = cleaned
    ? cleaned.charAt(0).toUpperCase() + cleaned.slice(1)
    : coverAlt;
  return { text, isAiIllustration: isAi };
}

const mdxComponents = {
  CoffeeAnatomyDiagram,
  RoastStagesDiagram,
  CoffeeSpeciesTreeDiagram,
  FermentationControlDiagram,
  DryingAndAwDiagram,
  GreenGradingSieveDiagram,
  BrewExtractionChartDiagram,
  CoffeeValueChainCostDiagram,
  Term: TermPopover,
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => {
    const text = getTextFromNode(props.children);
    return <h2 id={slugifyHeading(text)} tabIndex={-1} {...props} />;
  },
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => {
    const text = getTextFromNode(props.children);
    return <h3 id={slugifyHeading(text)} tabIndex={-1} {...props} />;
  },
};

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const pillar = getPillarBySlug(article.pillarSlug);
  const clusterPath = getClusterReadingPath(article, 8);
  const authorProfile = resolveAuthor(article.authorId, article.author);
  const { prev, next } = getAdjacentArticles(article.slug);

  // Magazine-first related cards: 6 visual cards with strictly unique covers (never repeating hero image)
  const magazineRelated = getMagazineRelatedArticles(article, 6);
  const relatedSlugSet = new Set(magazineRelated.map((r) => r.article.slug));

  // Compact unnumbered same-topic list below visual cards (excluding current article & deduplicated)
  const clusterOtherItems = clusterPath
    ? clusterPath.items.filter((item) => !item.isCurrent)
    : [];
  const dedupedClusterItems = clusterOtherItems.filter(
    (item) => !relatedSlugSet.has(item.slug)
  );
  const sameTopicItems = (
    dedupedClusterItems.length >= 2 ? dedupedClusterItems : clusterOtherItems
  ).slice(0, 5);

  // Sidebar quick reads ("Có thể bạn sẽ thích")
  const railRelated = magazineRelated.slice(0, 3).map((item) => ({
    slug: item.article.slug,
    title: item.article.title,
  }));

  const hasVerifiedReview = Boolean(
    article.reviewer && !/^chờ rà soát/i.test(article.reviewer.trim())
  );
  const caption = formatEditorialCaption(article.coverAlt, article.coverCaption);
  const topicDisplayName =
    pillar?.name ?? stripStageKicker(article.kicker) ?? article.category;

  const path = `/bai-viet/${article.slug}/`;
  const articleSchema = buildArticleSchema(article, pillar);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "Khám phá", path: "/kien-thuc/" },
    ...(pillar
      ? [
          {
            name: pillar.name,
            path: `/chuyen-muc/${pillar.slug}/`,
          },
        ]
      : []),
    { name: article.title, path },
  ]);
  const faqSchema = buildFaqSchema(article.faq);

  return (
    <div className="mx-auto max-w-6xl px-4 py-7 pb-20 md:py-9">
      <ReadingProgressBar />
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}

      <EditorialBreadcrumb
        currentIsLast={false}
        items={[
          { label: "Trang chủ", href: "/" },
          { label: "Khám phá", href: "/kien-thuc/" },
          ...(pillar
            ? [
                {
                  label: pillar.name,
                  href: `/chuyen-muc/${pillar.slug}/`,
                },
              ]
            : []),
        ]}
      />

      <article className="mt-6">
        {/* Editorial Magazine Header — natural sapo + clean byline */}
        <header className="max-w-3xl">
          <p className="t-meta tabular-nums">
            {pillar ? (
              <Link
                href={`/chuyen-muc/${pillar.slug}/`}
                className="font-heading font-semibold uppercase tracking-[0.12em] underline-offset-4 hover:underline"
                style={{ color: "var(--forest-ink)" }}
              >
                {topicDisplayName}
              </Link>
            ) : (
              <span
                className="font-heading font-semibold uppercase tracking-[0.12em]"
                style={{ color: "var(--forest-ink)" }}
              >
                {topicDisplayName}
              </span>
            )}
            <span aria-hidden="true"> · </span>
            <span>{article.readTime}</span>
          </p>

          <h1 className="mt-2.5 font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--fg)] md:text-4xl">
            {article.title}
          </h1>

          {/* Natural editorial sapo/lead deck (keeps story curiosity intact) */}
          <p className="mt-4 text-[16px] leading-[1.68] text-[var(--muted)]">
            {article.excerpt}
          </p>

          <div
            className="t-meta mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t pt-3.5"
            style={{ borderColor: "var(--line)" }}
          >
            <Link
              href={`/tac-gia/#${authorProfile.id}`}
              className="font-medium text-[var(--fg)] hover:text-[var(--accent)]"
            >
              {authorProfile.name}
            </Link>
            <span aria-hidden="true">·</span>
            <time
              dateTime={article.updatedAt}
              className="whitespace-nowrap tabular-nums"
            >
              Cập nhật {article.updatedAt}
            </time>
            {hasVerifiedReview && (
              <>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span
                  className="font-medium"
                  style={{ color: "var(--forest-ink)" }}
                >
                  {article.reviewer}
                </span>
              </>
            )}
          </div>
        </header>

        {/* Golden-Measure 2-Column Layout: 660px Reading Column + 256px Sticky Rail */}
        <div className="mt-7 grid gap-12 xl:grid-cols-[minmax(0,660px)_256px] xl:justify-between">
          <div className="min-w-0">
            <figure>
              <div
                className="tvcp-img-frame relative aspect-[16/9] overflow-hidden rounded-[10px]"
                style={{ background: "var(--surface)" }}
              >
                <ResponsiveImage
                  src={article.coverImage}
                  alt={article.coverAlt}
                  sizes="(min-width: 1280px) 660px, 100vw"
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="t-meta mt-2">{caption.text}</figcaption>
            </figure>

            {/* Single collapsible Quick Summary strip housing quickAnswer + takeaways */}
            {(article.quickAnswer || article.takeaways.length > 0) && (
              <details
                className="tvcp-disclosure mt-6 border-y py-3"
                style={{ borderColor: "var(--line)" }}
              >
                <summary className="tvcp-disclosure-trigger font-heading text-[13.5px] font-semibold text-[var(--fg)]">
                  <span>Tóm tắt nhanh</span>
                  {article.takeaways.length > 0 && (
                    <span className="t-meta ml-auto tabular-nums">
                      {article.takeaways.length} điểm chính
                    </span>
                  )}
                </summary>
                <div className="mt-3 space-y-3 pl-6">
                  {article.quickAnswer && (
                    <p
                      className="border-l-2 pl-3.5 text-[14.5px] leading-relaxed text-[var(--fg)]"
                      style={{ borderColor: "var(--forest-ink)" }}
                    >
                      {article.quickAnswer}
                    </p>
                  )}
                  {article.takeaways.length > 0 && (
                    <ol className="list-decimal space-y-1.5 pl-4 text-[14.5px] leading-relaxed text-[var(--muted)] marker:font-semibold marker:tabular-nums marker:text-[var(--forest-ink)]">
                      {article.takeaways.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ol>
                  )}
                </div>
              </details>
            )}

            <CompactMobileTOC headings={article.headings} />

            {/* Pure Text Reading Body */}
            <div className="prose-body mt-7 space-y-6">
              <MDXRemote
                source={article.content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [
                      [
                        rehypeExternalLinks,
                        { target: "_blank", rel: ["noopener", "noreferrer"] },
                      ],
                    ],
                  },
                }}
              />
            </div>
          </div>

          {/* Sticky Right Rail (Desktop >= xl) */}
          <div className="hidden xl:block">
            <EditorialSidebarTOC
              headings={article.headings}
              relatedItems={railRelated}
              glossaryCount={GLOSSARY_TERMS.length}
            />
          </div>
        </div>
      </article>

      {/* Magazine-First Discovery: Visual Cards FIRST + Unnumbered Same-Topic List + Prev/Next */}
      <RelatedDiscovery
        pillar={pillar ? { slug: pillar.slug, name: pillar.name } : undefined}
        relatedDetailed={magazineRelated}
        sameTopic={
          clusterPath && sameTopicItems.length > 0
            ? {
                clusterId: clusterPath.cluster.id,
                clusterName: clusterPath.cluster.name,
                totalCount: clusterPath.totalCount,
                items: sameTopicItems,
              }
            : null
        }
        prev={prev}
        next={next}
      />

      {/* Quiet Collapsible Endmatter: FAQ + Single-Row References & Editorial Transparency */}
      <div
        className="mt-12 max-w-[660px] space-y-8 border-t pt-8"
        style={{ borderColor: "var(--line)" }}
      >
        {article.faq.length > 0 && (
          <section aria-labelledby="faq-heading">
            <h2
              id="faq-heading"
              className="font-heading text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]"
            >
              Câu hỏi thường gặp ({article.faq.length})
            </h2>
            <div
              className="mt-3 divide-y border-y"
              style={{ borderColor: "var(--line)" }}
            >
              {article.faq.map((item, idx) => (
                <details
                  key={idx}
                  className="tvcp-disclosure py-3.5"
                  style={{ borderColor: "var(--line)" }}
                >
                  <summary className="tvcp-disclosure-trigger font-heading text-[14.5px] font-medium leading-snug text-[var(--fg)]">
                    <span>{item.q}</span>
                  </summary>
                  <p className="mt-2.5 pl-6 text-[14.5px] leading-relaxed text-[var(--muted)]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        <section aria-label="Nguồn đối chiếu và kiểm chứng">
          <details
            className="tvcp-disclosure border-y py-3.5"
            style={{ borderColor: "var(--line)" }}
          >
            <summary className="tvcp-disclosure-trigger font-heading text-[14px] font-medium text-[var(--fg)]">
              <span>
                Nguồn đối chiếu ({article.references.length}) &amp; Ghi chú biên tập
              </span>
              <span className="t-meta ml-auto tabular-nums">
                {article.updatedAt}
              </span>
            </summary>

            <div className="mt-4 space-y-5 pl-6">
              {article.references.length > 0 && (
                <ol
                  className="divide-y border-t"
                  style={{ borderColor: "var(--line)" }}
                >
                  {article.references.map((ref, idx) => (
                    <li
                      key={idx}
                      className="flex items-start justify-between gap-4 py-2.5 text-[13.5px]"
                      style={{ borderColor: "var(--line)" }}
                    >
                      <div className="flex min-w-0 items-baseline gap-2.5">
                        <span className="shrink-0 text-[12px] tabular-nums text-[var(--muted)]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <p className="font-medium text-[var(--fg)]">
                            {ref.title}
                          </p>
                          <p className="t-meta mt-0.5">{ref.source}</p>
                        </div>
                      </div>
                      {ref.url && (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 text-[var(--accent)] hover:text-[var(--accent-hover)]"
                          aria-label={`Mở nguồn: ${ref.title}`}
                        >
                          <ExternalLink className="size-3.5" />
                        </a>
                      )}
                    </li>
                  ))}
                </ol>
              )}

              <p
                className="border-t pt-4 text-[13.5px] leading-relaxed text-[var(--muted)]"
                style={{ borderColor: "var(--line)" }}
              >
                <strong className="text-[var(--fg)]">{authorProfile.name}</strong>{" "}
                · {article.reviewer ?? "Chưa ghi nhận người duyệt"} · Xuất bản{" "}
                <time dateTime={article.date} className="tabular-nums">
                  {article.date}
                </time>
                , cập nhật{" "}
                <time dateTime={article.updatedAt} className="tabular-nums">
                  {article.updatedAt}
                </time>
                {caption.isAiIllustration
                  ? " · Ảnh đầu bài là minh họa biên tập bằng AI."
                  : "."}{" "}
                <Link
                  href={`/tac-gia/#${authorProfile.id}`}
                  className="font-medium text-[var(--accent)] hover:underline"
                >
                  Về dự án &amp; nguyên tắc biên tập
                </Link>{" "}
                ·{" "}
                <Link
                  href="/chinh-sach/"
                  className="font-medium text-[var(--muted)] hover:text-[var(--accent)] hover:underline"
                >
                  Góp ý đính chính
                </Link>
              </p>
            </div>
          </details>
        </section>
      </div>
    </div>
  );
}
