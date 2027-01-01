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
  getRelatedArticlesDetailed,
  READING_LEVEL_LABELS,
  slugifyHeading,
} from "@/lib/articles";
import { getClusterById } from "@/data/clusters";
import { GLOSSARY_TERMS } from "@/data/glossary";
import { PILLARS, getPillarBySlug } from "@/data/pillars";
import { resolveAuthor } from "@/data/authors";
import {
  CoffeeAnatomyDiagram,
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
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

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
  return {
    title: metaTitle,
    description: metaDesc,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      locale: "vi_VN",
      url: `${SITE_URL}${path}`,
      title: article.title,
      description: metaDesc,
      publishedTime: article.date,
      modifiedTime: article.updatedAt,
      section: article.category,
      images: [{ url: article.coverImage, alt: article.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: metaDesc,
      images: [article.coverImage],
    },
  };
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

const mdxComponents = {
  CoffeeAnatomyDiagram,
  RoastStagesDiagram,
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
  const cluster = getClusterById(article.clusterId);
  const clusterPath = getClusterReadingPath(article);
  const authorProfile = resolveAuthor(article.authorId, article.author);
  const { prev, next } = getAdjacentArticles(article.slug);
  const relatedDetailed = getRelatedArticlesDetailed(article, 4);
  const levelLabel = article.level
    ? READING_LEVEL_LABELS[article.level]
    : undefined;
  const stages = PILLARS.map((p) => ({
    stage: p.stage,
    slug: p.slug,
    shortName: p.shortName,
  }));
  const railRelated = relatedDetailed.slice(0, 3).map((item) => ({
    slug: item.article.slug,
    title: item.article.title,
    readTime: item.article.readTime,
    reason: item.reason,
  }));
  const path = `/bai-viet/${article.slug}/`;

  const articleSchema = buildArticleSchema(article, pillar);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "Kiến thức", path: "/kien-thuc/" },
    ...(pillar
      ? [
          {
            name: `Chặng ${pillar.stage}: ${pillar.name}`,
            path: `/chuyen-muc/${pillar.slug}/`,
          },
        ]
      : []),
    { name: article.title, path },
  ]);
  const faqSchema = buildFaqSchema(article.faq);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 pb-20 md:py-10">
      <ReadingProgressBar />
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}

      {/* Clean breadcrumb + quiet stage/level micro-meta */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <EditorialBreadcrumb
          currentIsLast={false}
          items={[
            { label: "Trang chủ", href: "/" },
            { label: "Kiến thức", href: "/kien-thuc/" },
            ...(pillar
              ? [
                  {
                    label: `Chặng ${pillar.stage}: ${pillar.name}`,
                    href: `/chuyen-muc/${pillar.slug}/`,
                  },
                ]
              : []),
          ]}
        />
        {levelLabel && (
          <span
            className="hidden text-[12px] font-medium tabular-nums sm:inline"
            style={{ color: "var(--muted)" }}
          >
            Chặng {article.stage} / 06 · {levelLabel}
          </span>
        )}
      </div>

      <article className="mt-7">
        {/* Streamlined Monograph Header */}
        <header className="max-w-3xl">
          <p className="t-eyebrow">
            {cluster ? cluster.name : `Chặng ${article.stage} · ${article.category}`}
          </p>
          <h1 className="mt-3 font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--fg)] md:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 text-[16.5px] leading-[1.68] text-[var(--muted)]">
            {article.quickAnswer}
          </p>

          <div
            className="t-meta mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t pt-4"
            style={{ borderColor: "var(--line)" }}
          >
            <Link
              href={`/tac-gia/#${authorProfile.id}`}
              className="font-semibold text-[var(--fg)] hover:text-[var(--accent)]"
            >
              {authorProfile.name}
            </Link>
            {article.reviewer && (
              <>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span>{article.reviewer}</span>
              </>
            )}
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <time dateTime={article.updatedAt} className="whitespace-nowrap">
              Cập nhật {article.updatedAt}
            </time>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="whitespace-nowrap">{article.readTime}</span>
            <a
              href="#mach-doc-lien-quan"
              className="font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] hover:underline sm:ml-auto"
            >
              Mạch bài liên quan ↓
            </a>
          </div>
        </header>

        {/* Golden-measure 2-Column Layout: 680px Reading Left + 280px Sticky Rail Right */}
        <div className="mt-8 grid gap-12 xl:grid-cols-[minmax(0,680px)_280px] xl:justify-between">
          <div className="min-w-0">
            <figure>
              <div
                className="tvcp-img-frame relative aspect-[16/9] overflow-hidden rounded-[10px]"
                style={{ background: "var(--surface)" }}
              >
                <ResponsiveImage
                  src={article.coverImage}
                  alt={article.coverAlt}
                  sizes="(min-width: 1280px) 680px, 100vw"
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="t-meta mt-2">{article.coverAlt}</figcaption>
            </figure>

            {/* Single compact 30-second summary strip */}
            {article.takeaways.length > 0 && (
              <aside
                aria-label="Tóm tắt 30 giây"
                className="mt-7 rounded-r-xl border-l-[3px] px-5 py-4"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--forest-ink)",
                }}
              >
                <p
                  className="font-heading text-[11.5px] font-semibold uppercase tracking-[0.16em]"
                  style={{ color: "var(--forest-ink)" }}
                >
                  Tóm tắt 30 giây
                </p>
                <ol className="mt-2.5 list-decimal space-y-1.5 pl-5 text-[14.5px] leading-relaxed text-[var(--fg)] marker:font-semibold marker:tabular-nums marker:text-[var(--forest-ink)]">
                  {article.takeaways.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ol>
              </aside>
            )}

            <CompactMobileTOC headings={article.headings} />

            {/* Pure Text Reading Body */}
            <div className="prose-body mt-8 space-y-6">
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

            {/* Minimalist Hairline FAQ */}
            {article.faq.length > 0 && (
              <section
                aria-labelledby="faq-heading"
                className="mt-12 border-t pt-8"
                style={{ borderColor: "var(--line)" }}
              >
                <h2
                  id="faq-heading"
                  className="font-display text-[20px] font-semibold text-[var(--fg)] md:text-[24px]"
                >
                  Câu hỏi thường gặp
                </h2>
                <div
                  className="mt-4 divide-y border-y"
                  style={{ borderColor: "var(--line)" }}
                >
                  {article.faq.map((item, idx) => (
                    <details
                      key={idx}
                      open={idx === 0}
                      className="tvcp-disclosure group py-4"
                    >
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-heading text-[15px] font-semibold leading-snug text-[var(--fg)]">
                        <span>{item.q}</span>
                        <span className="shrink-0 font-bold text-[var(--accent)] group-open:hidden">
                          +
                        </span>
                        <span className="hidden shrink-0 font-bold text-[var(--accent)] group-open:inline">
                          −
                        </span>
                      </summary>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--muted)]">
                        {item.a}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Combined Scholarly Endnotes: References + Editorial E-E-A-T */}
            <section
              aria-label="Tài liệu đối chiếu và biên tập"
              className="mt-12 border-t pt-8"
              style={{ borderColor: "var(--line)" }}
            >
              {article.references.length > 0 && (
                <div>
                  <p className="font-heading text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                    Nguồn tài liệu đối chiếu
                  </p>
                  <ol
                    className="mt-3 divide-y border-t"
                    style={{ borderColor: "var(--line)" }}
                  >
                    {article.references.map((ref, idx) => (
                      <li
                        key={idx}
                        className="flex items-start justify-between gap-4 py-3 text-[14px]"
                        style={{ borderColor: "var(--line)" }}
                      >
                        <div className="flex min-w-0 items-baseline gap-3">
                          <span className="shrink-0 text-[12px] font-medium tabular-nums text-[var(--muted)]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <div className="min-w-0">
                            <p className="font-semibold text-[var(--fg)]">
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
                            className="shrink-0 text-[var(--accent)] hover:text-[var(--accent-hover)] hover:underline"
                            aria-label={`Mở nguồn: ${ref.title}`}
                          >
                            <ExternalLink className="size-4" />
                          </a>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              <div
                className={`${
                  article.references.length > 0 ? "mt-7 border-t pt-5" : ""
                } text-[14px] leading-relaxed text-[var(--muted)]`}
                style={{ borderColor: "var(--line)" }}
              >
                <p className="font-heading text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                  Biên tập &amp; Kiểm chứng
                </p>
                <p className="mt-2">
                  <strong className="text-[var(--fg)]">{authorProfile.name}</strong>{" "}
                  — {authorProfile.bio}{" "}
                  <strong className="text-[var(--fg)]">
                    {article.reviewer ?? "Chưa ghi nhận người duyệt"}
                  </strong>
                  .{" "}
                  <Link
                    href={`/tac-gia/#${authorProfile.id}`}
                    className="font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] hover:underline"
                  >
                    Xem nguyên tắc biên tập →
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
            </section>
          </div>

          {/* Sticky Right Rail (Desktop >= xl) */}
          <div className="hidden xl:block">
            <EditorialSidebarTOC
              headings={article.headings}
              currentStage={article.stage}
              stages={stages}
              relatedItems={railRelated}
              clusterName={cluster?.name}
              glossaryCount={GLOSSARY_TERMS.length}
            />
          </div>
        </div>
      </article>

      {/* Post-Article Related Discovery */}
      <RelatedDiscovery
        clusterPath={clusterPath}
        relatedDetailed={relatedDetailed}
        prev={prev}
        next={next}
      />
    </div>
  );
}
