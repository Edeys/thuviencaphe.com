import type { Metadata } from "next";
import { getAllArticles, getTopicNavLabel } from "@/lib/articles";
import { PILLARS } from "@/data/pillars";
import { getClusterById } from "@/data/clusters";
import ValueChainStepper from "@/components/ValueChainStepper";
import EditorialBreadcrumb from "@/components/EditorialBreadcrumb";
import KnowledgeDirectory, {
  type DirectoryArticle,
  type DirectoryPillar,
} from "@/components/ui/KnowledgeDirectory";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildCollectionSchema } from "@/lib/schema";
import { SITE_NAME } from "@/lib/site";

const PAGE_DESC =
  "Tổng hợp toàn bộ kho bài viết tri thức cà phê Việt Nam theo chủ đề và nhu cầu đọc: vùng trồng, sơ chế, Fine Robusta, rang mộc, pha chế và cảm quan.";

export const metadata: Metadata = buildPageMetadata({
  title: "Khám phá bài viết",
  description: PAGE_DESC,
  path: "/kien-thuc/",
});

export default function KnowledgeIndexPage() {
  const articles = getAllArticles();

  const directoryArticles: DirectoryArticle[] = articles.map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    coverImage: a.coverImage,
    coverAlt: a.coverAlt,
    category: a.category,
    pillarSlug: a.pillarSlug,
    topicLabel: getTopicNavLabel(a.pillarSlug, a.category),
    clusterName: getClusterById(a.clusterId)?.name ?? a.category,
    searchIntent: a.searchIntent,
    readTime: a.readTime,
    articleRole: a.articleRole,
    featured: a.featured,
    updatedAt: a.updatedAt,
  }));

  const directoryPillars: DirectoryPillar[] = PILLARS.map((p) => ({
    slug: p.slug,
    name: p.name,
    shortName: getTopicNavLabel(p.slug, p.shortName),
  }));

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "Khám phá bài viết", path: "/kien-thuc/" },
  ]);

  const collectionSchema = buildCollectionSchema({
    name: `Khám phá bài viết — ${SITE_NAME}`,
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
        <div className="mx-auto max-w-6xl px-4 pb-6 pt-6 md:pb-7 md:pt-8">
          <EditorialBreadcrumb
            items={[
              { label: "Trang chủ", href: "/" },
              { label: "Khám phá", href: "/kien-thuc/" },
            ]}
          />

          <div className="mt-4 max-w-2xl">
            <h1 className="font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--fg)] md:text-4xl">
              Khám phá bài viết
            </h1>
            <p className="mt-1.5 text-[14.5px] text-[var(--muted)] tabular-nums">
              {articles.length} bài viết về cà phê Việt Nam — lọc nhanh theo chủ đề, kiểu bài hoặc từ khóa bạn quan tâm.
            </p>
          </div>
        </div>
      </section>

      {/* Unnumbered Magazine Topic Bar (no self-link back to /kien-thuc/) */}
      <ValueChainStepper hideIndexLink />

      <div className="mx-auto w-full max-w-6xl px-4 py-8 pb-16">
        <KnowledgeDirectory
          articles={directoryArticles}
          pillars={directoryPillars}
        />
      </div>
    </div>
  );
}
