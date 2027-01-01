import type { Metadata } from "next";
import { getAllArticles } from "@/lib/articles";
import { PILLARS } from "@/data/pillars";
import { getClusterById } from "@/data/clusters";
import ValueChainStepper from "@/components/ValueChainStepper";
import EditorialBreadcrumb from "@/components/EditorialBreadcrumb";
import HomeSearchTrigger from "@/components/ui/HomeSearchTrigger";
import KnowledgeDirectory, {
  type DirectoryArticle,
  type DirectoryPillar,
} from "@/components/ui/KnowledgeDirectory";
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

  const directoryArticles: DirectoryArticle[] = articles.map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    category: a.category,
    pillarSlug: a.pillarSlug,
    stage: a.stage,
    clusterName: getClusterById(a.clusterId)?.name ?? a.category,
    level: a.level,
    readTime: a.readTime,
    updatedAt: a.updatedAt,
    coverImage: a.coverImage,
    coverAlt: a.coverAlt,
    articleRole: a.articleRole,
  }));

  const directoryPillars: DirectoryPillar[] = PILLARS.map((p) => ({
    stage: p.stage,
    slug: p.slug,
    name: p.name,
    shortName: p.shortName,
    description: p.description,
  }));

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
          <EditorialBreadcrumb
            items={[
              { label: "Trang chủ", href: "/" },
              { label: "Chuyên mục kiến thức", href: "/kien-thuc/" },
            ]}
          />

          <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="t-eyebrow">Mục lục thư viện · 01 → 06</p>
              <h1 className="mt-2 font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--fg)] md:text-4xl">
                Chuyên mục &amp; Toàn bộ bài viết
              </h1>
              <p className="mt-3 max-w-[62ch] text-[15.5px] leading-relaxed text-[var(--muted)]">
                Tra cứu đủ {articles.length} chuyên khảo thuần chữ sắp xếp theo 6 chặng chuỗi giá trị, có lọc nhanh theo chặng, cấp độ đọc và từ khóa.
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

      <div className="mx-auto w-full max-w-6xl px-4 py-8 pb-16">
        <KnowledgeDirectory
          articles={directoryArticles}
          pillars={directoryPillars}
        />
      </div>
    </div>
  );
}
