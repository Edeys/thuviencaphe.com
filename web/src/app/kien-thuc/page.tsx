import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticles } from "@/lib/articles";
import ValueChainStepper from "@/components/ValueChainStepper";
import HomeSearchTrigger from "@/components/ui/HomeSearchTrigger";
import ResponsiveImage from "@/components/ui/ResponsiveImage";
import JsonLd from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildCollectionSchema } from "@/lib/schema";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_DESC =
  "Tập hợp toàn bộ bài viết khoa học và tri thức cà phê tiếng Việt sắp xếp theo 6 chặng của chuỗi giá trị từ cây trồng đến tách cà phê.";

export const metadata: Metadata = {
  title: "Chuyên mục & Toàn bộ bài viết",
  description: PAGE_DESC,
  alternates: { canonical: "/kien-thuc/" },
  openGraph: {
    title: `Chuyên mục & Toàn bộ bài viết | ${SITE_NAME}`,
    description: PAGE_DESC,
    url: `${SITE_URL}/kien-thuc/`,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `Chuyên mục & Toàn bộ bài viết | ${SITE_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Chuyên mục & Toàn bộ bài viết | ${SITE_NAME}`,
    description: PAGE_DESC,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function KnowledgeIndexPage() {
  const articles = getAllArticles();

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "Chuyên mục kiến thức", path: "/kien-thuc/" },
  ]);

  const collectionSchema = buildCollectionSchema({
    name: `Chuyên mục & Toàn bộ bài viết — ${SITE_NAME}`,
    description: PAGE_DESC,
    path: "/kien-thuc/",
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
            <span style={{ color: "var(--fg)" }}>Chuyên mục kiến thức</span>
          </nav>

          <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="t-eyebrow">Kiến thức chuyên sâu</p>
              <h1 className="mt-2 font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--fg)] md:text-4xl">
                Chuyên mục &amp; Toàn bộ bài viết
              </h1>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--muted)]">
                Chọn một trong 6 chặng chuỗi giá trị hoặc đọc tuần tự {articles.length} bài nền tảng được biên soạn thuần chữ, rõ nguồn đối chiếu.
              </p>
            </div>
            <div className="shrink-0">
              <HomeSearchTrigger />
            </div>
          </div>
        </div>
      </section>

      {/* Shared Horizontal Stepper */}
      <ValueChainStepper />

      <div className="mx-auto w-full max-w-6xl px-4 py-10 pb-16">
        <div
          className="mb-6 border-b pb-2.5"
          style={{ borderColor: "var(--line)" }}
        >
          <h2 className="font-display text-[20px] font-semibold text-[var(--fg)] md:text-[24px]">
            Tất cả bài viết ({articles.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, idx) => (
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
                  priority={idx === 0}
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
      </div>
    </div>
  );
}
