import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getAllArticles,
  getArticlesByPillar,
  type ArticleMeta,
} from "@/lib/articles";
import { PILLARS } from "@/data/pillars";
import { GLOSSARY_TERMS } from "@/data/glossary";
import { RSS_ALTERNATE_TYPES } from "@/lib/metadata";
import HomeSearchTrigger from "@/components/ui/HomeSearchTrigger";
import ResponsiveImage from "@/components/ui/ResponsiveImage";
import ValueChainStepper from "@/components/ValueChainStepper";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    types: RSS_ALTERNATE_TYPES,
  },
};

const ESSENTIAL_SLUGS = [
  "thu-hoach-ca-phe-do-chin-va-brix",
  "fine-robusta-la-gi",
  "ca-phe-moc-va-cach-phan-biet",
  "phan-loai-loi-nhan-xanh-tcvn-va-cqi",
  "cach-pha-ca-phe-phin-ngon-chuan-ty-le",
] as const;

const QUICK_TERM_IDS = [
  "fine-robusta",
  "ca-phe-moc",
  "natural",
  "honey",
  "maillard",
  "tds",
] as const;

const QUICK_TERMS = QUICK_TERM_IDS.map((id) =>
  GLOSSARY_TERMS.find((t) => t.id === id)
).filter((t): t is NonNullable<typeof t> => Boolean(t));

function pickStageHighlights(items: ArticleMeta[], limit = 3): ArticleMeta[] {
  const rank = (a: ArticleMeta) => {
    if (a.articleRole === "hub") return 0;
    if (a.featured) return 1;
    return 2;
  };
  return [...items]
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, limit);
}

function compactReadTime(readTime: string): string {
  return readTime.replace(/\s*đọc$/i, "");
}

export default function HomePage() {
  const articles = getAllArticles();
  const bySlug = new Map(articles.map((a) => [a.slug, a]));

  const lead =
    bySlug.get("giai-phau-qua-ca-phe-va-co-che-so-che") ?? articles[0];

  const essentialReads: ArticleMeta[] = [];
  const usedInHero = new Set<string>(lead ? [lead.slug] : []);

  for (const slug of ESSENTIAL_SLUGS) {
    const item = bySlug.get(slug);
    if (item && !usedInHero.has(item.slug) && essentialReads.length < 5) {
      usedInHero.add(item.slug);
      essentialReads.push(item);
    }
  }
  for (const item of articles) {
    if (essentialReads.length >= 5) break;
    if (!usedInHero.has(item.slug)) {
      usedInHero.add(item.slug);
      essentialReads.push(item);
    }
  }

  return (
    <div style={{ background: "var(--bg)" }}>
      {/* Nhịp 1: Airy White Editorial Masthead */}
      <section className="border-b" style={{ borderColor: "var(--line)" }}>
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 pb-6 pt-7 md:flex-row md:items-end md:justify-between md:pb-7 md:pt-9">
          <div className="max-w-2xl">
            <h1 className="font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--fg)] md:text-[32px]">
              Từ cây trồng đến tách cà phê Việt Nam
            </h1>
            <p className="mt-1.5 text-[14.5px] text-[var(--muted)]">
              Thư viện chuyên khảo cà phê thuần chữ · {articles.length} bài viết có nguồn đối chiếu.
            </p>
          </div>

          <div className="w-full shrink-0 md:w-auto">
            <HomeSearchTrigger />
          </div>
        </div>
      </section>

      {/* Shared Horizontal Stepper 01 → 06 */}
      <ValueChainStepper totalArticles={articles.length} />

      {/* Nhịp 2: Tâm điểm đọc (50/50 — đúng 1 ảnh lớn + 5 dòng cốt lõi thuần chữ) */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-9 md:pb-16 md:pt-11">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Single Lead Photograph Essay */}
          {lead && (
            <div className="lg:col-span-6">
              <Link href={`/bai-viet/${lead.slug}/`} className="group block">
                <div
                  className="tvcp-img-frame relative aspect-[16/10] overflow-hidden rounded-[10px]"
                  style={{ background: "var(--surface)" }}
                >
                  <ResponsiveImage
                    src={lead.coverImage}
                    alt={lead.coverAlt}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    priority
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <p className="t-meta mt-4 tabular-nums">
                  Chặng {lead.stage} · {lead.readTime}
                </p>
                <h2 className="mt-1.5 font-display text-[22px] font-semibold leading-[1.24] tracking-[-0.02em] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)] md:text-[26px]">
                  {lead.title}
                </h2>
                <p className="mt-2.5 line-clamp-2 max-w-[54ch] text-[15px] leading-[1.68] text-[var(--muted)]">
                  {lead.excerpt}
                </p>
              </Link>
            </div>
          )}

          {/* Right: 5 Essential Reads — Pure 1-Line Typography */}
          <div className="lg:col-span-6 lg:border-l lg:border-[var(--line)] lg:pl-10">
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-3">
              <h2 className="font-heading text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                Đọc nhiều &amp; cốt lõi
              </h2>
              <Link
                href="/kien-thuc/"
                className="shrink-0 text-[13px] font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
              >
                Tất cả {articles.length} bài →
              </Link>
            </div>

            <ol className="divide-y divide-[var(--line)]">
              {essentialReads.map((article, idx) => (
                <li key={article.slug}>
                  <Link
                    href={`/bai-viet/${article.slug}/`}
                    className="group flex items-baseline gap-4 py-4 first:pt-4 last:pb-1"
                  >
                    <span
                      className="w-5 shrink-0 font-display text-[13px] font-semibold tabular-nums"
                      style={{ color: "var(--forest-ink)" }}
                    >
                      0{idx + 1}
                    </span>
                    <span className="min-w-0 flex-1 font-heading text-[15.5px] font-medium leading-[1.42] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                      {article.title}
                    </span>
                    <span className="shrink-0 text-[12.5px] tabular-nums text-[var(--muted)]">
                      {compactReadTime(article.readTime)}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Nhịp 3: Mục lục 6 chặng kiểu mục lục sách (#chuoi-gia-tri) */}
      <section
        id="chuoi-gia-tri"
        className="scroll-mt-20 border-y"
        style={{ borderColor: "var(--line)", background: "var(--surface)" }}
      >
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <div className="mb-9 flex items-baseline justify-between gap-4">
            <h2 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[var(--fg)] md:text-[24px]">
              Mục lục 6 chặng
            </h2>
            <Link
              href="/kien-thuc/"
              className="shrink-0 text-[13.5px] font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
            >
              Xem cả {articles.length} bài →
            </Link>
          </div>

          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((pillar) => {
              const items = getArticlesByPillar(pillar.slug);
              const highlights = pickStageHighlights(items, 3);

              return (
                <div
                  key={pillar.slug}
                  className="flex flex-col border-t pt-4"
                  style={{ borderColor: "var(--line)" }}
                >
                  <Link
                    href={`/chuyen-muc/${pillar.slug}/`}
                    className="group flex items-baseline gap-2.5"
                  >
                    <span
                      className="font-display text-[14px] font-semibold tabular-nums"
                      style={{ color: "var(--forest-ink)" }}
                    >
                      {pillar.stage}
                    </span>
                    <h3 className="font-display text-[17px] font-semibold leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                      {pillar.name}
                    </h3>
                  </Link>

                  {highlights.length > 0 && (
                    <ul
                      className="mt-3.5 divide-y border-t"
                      style={{ borderColor: "var(--line)" }}
                    >
                      {highlights.map((item) => (
                        <li key={item.slug} style={{ borderColor: "var(--line)" }}>
                          <Link
                            href={`/bai-viet/${item.slug}/`}
                            className="block py-2.5 text-[14px] leading-snug text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
                          >
                            <span className="line-clamp-1">{item.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-auto pt-3">
                    <Link
                      href={`/chuyen-muc/${pillar.slug}/`}
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
                    >
                      <span>Xem cả {items.length} bài</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiet Quick Glossary Strip */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13.5px]">
          <span className="font-heading text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
            Từ điển nhanh
          </span>
          {QUICK_TERMS.map((term) => (
            <Link
              key={term.id}
              href={`/tu-dien/#${term.id}`}
              className="text-[var(--fg)] underline decoration-[var(--line)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
            >
              {term.term}
            </Link>
          ))}
          <Link
            href="/tu-dien/"
            className="font-semibold text-[var(--accent)] underline-offset-4 hover:underline sm:ml-auto"
          >
            Đủ {GLOSSARY_TERMS.length} thuật ngữ →
          </Link>
        </div>
      </section>

      {/* Grounded Bottom Editorial Anchor */}
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-2">
        <div className="brand-banner flex flex-col gap-5 rounded-2xl px-7 py-7 md:flex-row md:items-center md:justify-between md:px-9 md:py-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-[19px] font-semibold leading-snug text-white md:text-[22px]">
              Phân biệt rõ tiêu chuẩn quốc tế, nghiên cứu mở và ghi chép thực địa
            </h2>
            <p
              className="mt-1.5 text-[14px] leading-relaxed"
              style={{ color: "var(--on-forest-muted)" }}
            >
              Mỗi chuyên khảo đều liệt kê nguồn tham chiếu cuối bài để độc giả tự đối chiếu.
            </p>
          </div>

          <Link
            href="/tac-gia/"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--cta)] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--cta-hover)]"
          >
            Nguyên tắc biên tập
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
