import type { Metadata } from "next";
import { getAllArticles } from "@/lib/articles";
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
  "Tập hợp toàn bộ bài viết khoa học và tri thức cà phê tiếng Việt sắp xếp theo 6 chặng của chuỗi giá trị từ cây trồng đến tách cà phê.";

export const metadata: Metadata = buildPageMetadata({
  title: "Chuyên mục & Toàn bộ bài viết",
  description: PAGE_DESC,
  path: "/kien-thuc/",
});

export default function KnowledgeIndexPage() {
  const articles = getAllArticles();

  const directoryArticles: DirectoryArticle[] = articles.map((a) => ({
    slug: a.slug,
    title: a.title,
    category: a.category,
    pillarSlug: a.pillarSlug,
    stage: a.stage,
    clusterName: getClusterById(a.clusterId)?.name ?? a.category,
    level: a.level,
    readTime: a.readTime,
    articleRole: a.articleRole,
  }));

  const directoryPillars: DirectoryPillar[] = PILLARS.map((p) => ({
    stage: p.stage,
    slug: p.slug,
    name: p.name,
    shortName: p.shortName,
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

      {/* Quiet Airy Editorial Masthead */}
      <section className="border-b" style={{ borderColor: "var(--line)" }}>
        <div className="mx-auto max-w-6xl px-4 pb-6 pt-6 md:pb-7 md:pt-8">
          <EditorialBreadcrumb
            items={[
              { label: "Trang chủ", href: "/" },
              { label: "Chuyên mục kiến thức", href: "/kien-thuc/" },
            ]}
          />

          <div className="mt-4 max-w-2xl">
            <h1 className="font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--fg)] md:text-4xl">
              Mục lục bài viết
            </h1>
            <p className="mt-1.5 text-[14.5px] text-[var(--muted)] tabular-nums">
              {articles.length} chuyên khảo thuần chữ · 6 chặng từ cây trồng đến tách cà phê.
            </p>
          </div>
        </div>
      </section>

      {/* Shared Horizontal Stepper (no self-link back to /kien-thuc/) */}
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
