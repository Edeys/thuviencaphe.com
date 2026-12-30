import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeExternalLinks from "rehype-external-links";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import {
  getAdjacentArticles,
  getAllArticles,
  getArticleBySlug,
  getRelatedArticles,
  slugifyHeading,
} from "@/lib/articles";
import { PILLARS, getPillarBySlug } from "@/data/pillars";
import { resolveAuthor } from "@/data/authors";
import {
  CoffeeAnatomyDiagram,
  RoastStagesDiagram,
} from "@/components/diagrams/CoffeeDiagrams";
import TermPopover from "@/components/ui/TermPopover";
import ResponsiveImage from "@/components/ui/ResponsiveImage";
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
    return <h2 id={slugifyHeading(text)} {...props} />;
  },
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => {
    const text = getTextFromNode(props.children);
    return <h3 id={slugifyHeading(text)} {...props} />;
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
  const authorProfile = resolveAuthor(article.authorId, article.author);
  const { prev, next } = getAdjacentArticles(article.slug);
  const related = getRelatedArticles(article, 3);
  const stages = PILLARS.map((p) => ({
    stage: p.stage,
    slug: p.slug,
    shortName: p.shortName,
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

      {/* Clean breadcrumb */}
      <nav aria-label="breadcrumb" className="text-[14px] text-[var(--muted)]">
        <Link href="/" className="hover:underline">
          Trang chủ
        </Link>
        <span aria-hidden="true"> › </span>
        <Link href="/kien-thuc/" className="hover:underline">
          Kiến thức
        </Link>
        {pillar && (
          <>
            <span aria-hidden="true"> › </span>
            <Link
              href={`/chuyen-muc/${pillar.slug}/`}
              className="text-[var(--fg)] hover:underline"
            >
              Chặng {pillar.stage}: {pillar.name}
            </Link>
          </>
        )}
      </nav>

      <article className="mt-7">
        {/* Streamlined Editorial Header */}
        <header className="max-w-3xl">
          <p className="t-eyebrow">
            Chặng {article.stage} / 06 · {article.category}
          </p>
          <h1 className="mt-3 font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--fg)] md:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 text-[16.5px] leading-[1.68] text-[var(--muted)]">
            {article.quickAnswer}
          </p>

          <div
            className="t-meta mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t pt-4"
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
                <span>•</span>
                <span>Rà soát: {article.reviewer}</span>
              </>
            )}
            <span>•</span>
            <time dateTime={article.updatedAt}>Cập nhật {article.updatedAt}</time>
            <span>•</span>
            <span>{article.readTime}</span>
          </div>
        </header>

        {/* 2-Column Editorial Layout: 740px Reading Left + 250px Sticky Rail Right */}
        <div className="mt-8 grid gap-12 xl:grid-cols-[minmax(0,740px)_250px] xl:justify-between">
          <div className="min-w-0">
            <figure>
              <div
                className="relative aspect-[16/9] overflow-hidden rounded-xl"
                style={{ background: "var(--surface)" }}
              >
                <ResponsiveImage
                  src={article.coverImage}
                  alt={article.coverAlt}
                  sizes="(min-width: 1280px) 740px, 100vw"
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="t-meta mt-2">{article.coverAlt}</figcaption>
            </figure>

            {/* Single compact 30-second summary strip */}
            {article.takeaways.length > 0 && (
              <aside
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
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[14.5px] leading-relaxed text-[var(--fg)]">
                  {article.takeaways.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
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

            {/* Clean Hairline FAQ */}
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
                    <details key={idx} open={idx === 0} className="group py-4">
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

            {/* Hairline References */}
            {article.references.length > 0 && (
              <section className="mt-12">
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
                      <div>
                        <p className="font-semibold text-[var(--fg)]">
                          {ref.title}
                        </p>
                        <p className="t-meta mt-0.5">{ref.source}</p>
                      </div>
                      {ref.url && (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 text-[var(--accent)] hover:underline"
                          aria-label={`Mở nguồn: ${ref.title}`}
                        >
                          <ExternalLink className="size-4" />
                        </a>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Hairline Editorial E-E-A-T Note */}
            <section
              className="mt-10 border-t pt-6 text-[14px] leading-relaxed text-[var(--muted)]"
              style={{ borderColor: "var(--line)" }}
            >
              <p className="font-heading text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Biên tập &amp; Kiểm chứng
              </p>
              <p className="mt-2">
                <strong className="text-[var(--fg)]">{authorProfile.name}</strong> — {authorProfile.bio} Trạng thái hiện tại:{" "}
                <strong className="text-[var(--fg)]">
                  {article.reviewer ?? "Đã đối chiếu tài liệu nguồn"}
                </strong>
                .{" "}
                <Link
                  href={`/tac-gia/#${authorProfile.id}`}
                  className="font-semibold text-[var(--accent)] hover:underline"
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
            </section>

            {/* Prev / Next hairline links */}
            {(prev || next) && (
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
                    <span className="mt-1.5 block font-heading text-[15px] font-semibold leading-snug text-[var(--fg)] group-hover:text-[var(--accent)]">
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
                    <span className="mt-1.5 block font-heading text-[15px] font-semibold leading-snug text-[var(--fg)] group-hover:text-[var(--accent)]">
                      {next.title}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}
              </nav>
            )}
          </div>

          {/* Sticky Right Rail (Desktop >= xl) */}
          <div className="hidden xl:block">
            <EditorialSidebarTOC
              headings={article.headings}
              currentStage={article.stage}
              stages={stages}
            />
          </div>
        </div>
      </article>

      {/* Related Articles — 3-col frameless grid */}
      {related.length > 0 && (
        <section
          className="mt-14 border-t pt-10"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="font-display text-[20px] font-semibold text-[var(--fg)] md:text-[24px]">
              Bài viết liên quan
            </h2>
            <Link
              href="/kien-thuc/"
              className="text-[14px] font-semibold text-[var(--accent)] hover:underline"
            >
              Tất cả bài viết →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/bai-viet/${item.slug}/`}
                className="group block"
              >
                <div
                  className="relative aspect-[16/9] overflow-hidden rounded-xl"
                  style={{ background: "var(--surface)" }}
                >
                  <ResponsiveImage
                    src={item.coverImage}
                    alt={item.coverAlt}
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="t-eyebrow mt-3">
                  Chặng {item.stage} · {item.category}
                </p>
                <h3 className="mt-1 line-clamp-2 font-heading text-[15.5px] font-semibold leading-snug text-[var(--fg)] group-hover:text-[var(--accent)]">
                  {item.title}
                </h3>
                <p className="t-meta mt-1">
                  {item.updatedAt} • {item.readTime}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
