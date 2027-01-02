import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  compactReadTime,
  getAllArticles,
  getArticlesByPillar,
  getCleanTopicBadge,
  pickUniquePillarCover,
  selectUniqueCoverArticles,
  type ArticleMeta,
} from "@/lib/articles";
import { getClusterById } from "@/data/clusters";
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

const HERO_PREFERRED_SLUGS = [
  "giai-phau-qua-ca-phe-va-co-che-so-che",
] as const;

const WORTH_READING_SLUGS = [
  "ca-phe-moc-va-cach-phan-biet",
  "fine-robusta-la-gi",
  "giong-ca-phe-robusta-va-vung-trong-tay-nguyen",
  "cach-pha-v60",
] as const;

const INSIGHT_PREFERRED_SLUGS = [
  "rang-dam-co-nhieu-caffeine-hon-khong",
  "so-sanh-arabica-cau-dat-va-son-la",
  "doc-nhan-tui-ca-phe-hat",
] as const;

const BREW_CULTURE_SLUGS = [
  "cach-pha-ca-phe-phin-ngon-chuan-ty-le",
  "cach-pha-cold-brew-tai-nha",
  "ca-phe-trung-ha-noi-va-van-hoa-ca-phe-viet",
  "cach-pha-ca-phe-muoi",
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

function pickTopicHighlights(
  items: ArticleMeta[],
  preferredExclude: Set<string>,
  limit = 3
): ArticleMeta[] {
  const rank = (a: ArticleMeta) => {
    const freshPenalty = preferredExclude.has(a.slug) ? 10 : 0;
    const roleRank = a.articleRole === "hub" ? 0 : a.featured ? 1 : 2;
    return freshPenalty + roleRank;
  };
  return [...items]
    .sort((a, b) => {
      const diff = rank(a) - rank(b);
      if (diff !== 0) return diff;
      return b.updatedAt.localeCompare(a.updatedAt);
    })
    .slice(0, limit);
}

export default function HomePage() {
  const articles = getAllArticles();

  // Shared across EVERY visual card and topic header on `/` so zero coverImage repeats
  const pageUsedCovers = new Set<string>();
  const pageUsedSlugs = new Set<string>();

  const [lead] = selectUniqueCoverArticles(articles, {
    limit: 1,
    preferredSlugs: HERO_PREFERRED_SLUGS,
    usedCovers: pageUsedCovers,
    usedSlugs: pageUsedSlugs,
  });

  const worthReading = selectUniqueCoverArticles(articles, {
    limit: 4,
    preferredSlugs: WORTH_READING_SLUGS,
    usedCovers: pageUsedCovers,
    usedSlugs: pageUsedSlugs,
  });

  const insightCandidates = articles.filter(
    (a) =>
      a.searchIntent === "comparison" ||
      a.searchIntent === "informational" ||
      a.searchIntent === "troubleshooting" ||
      a.searchIntent === "commercial-investigation"
  );
  const insightReads = selectUniqueCoverArticles(
    insightCandidates.length >= 3 ? insightCandidates : articles,
    {
      limit: 3,
      preferredSlugs: INSIGHT_PREFERRED_SLUGS,
      usedCovers: pageUsedCovers,
      usedSlugs: pageUsedSlugs,
    }
  );

  const brewArticles = getArticlesByPillar("pha-che-va-chiet-xuat");
  const brewCultureStrip = selectUniqueCoverArticles(brewArticles, {
    limit: 4,
    preferredSlugs: BREW_CULTURE_SLUGS,
    usedCovers: pageUsedCovers,
    usedSlugs: pageUsedSlugs,
  });

  const topicBlocks = PILLARS.map((pillar) => {
    const items = getArticlesByPillar(pillar.slug);
    const cover = pickUniquePillarCover(pillar, items, pageUsedCovers);
    const highlights = pickTopicHighlights(items, pageUsedSlugs, 3);
    return { pillar, items, cover, highlights };
  });

  return (
    <div style={{ background: "var(--bg)" }}>
      {/* Airy White Editorial Masthead */}
      <section className="border-b" style={{ borderColor: "var(--line)" }}>
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 pb-6 pt-7 md:flex-row md:items-end md:justify-between md:pb-7 md:pt-9">
          <div className="max-w-2xl">
            <p className="t-eyebrow">Tạp chí tri thức cà phê Việt Nam</p>
            <h1 className="mt-1.5 font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--fg)] md:text-[32px]">
              Từ vườn cà phê Tây Nguyên đến tách cà phê mỗi sáng
            </h1>
            <p className="mt-1.5 text-[14.5px] text-[var(--muted)]">
              {articles.length} bài viết giải mã nông học, sơ chế, Fine Robusta, rang và pha chế — rõ số liệu, có nguồn đối chiếu.
            </p>
          </div>

          <div className="w-full shrink-0 md:w-auto">
            <HomeSearchTrigger />
          </div>
        </div>
      </section>

      {/* Unnumbered Magazine Topic Bar */}
      <ValueChainStepper totalArticles={articles.length} />

      {/* Nhịp 1: Tiêu điểm tạp chí (1 Hero 16:10 + 4 thẻ Đáng đọc có ảnh gọn) */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-8 md:pb-16 md:pt-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left: Single Priority Lead Feature */}
          {lead && (
            <article className="lg:col-span-7">
              <Link href={`/bai-viet/${lead.slug}/`} className="group block">
                <div
                  className="tvcp-img-frame relative aspect-[16/10] overflow-hidden rounded-[12px]"
                  style={{ background: "var(--surface)" }}
                >
                  <ResponsiveImage
                    src={lead.coverImage}
                    alt={lead.coverAlt}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    priority
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-[12.5px]">
                  <span
                    className="font-heading font-semibold uppercase tracking-[0.12em]"
                    style={{ color: "var(--forest-ink)" }}
                  >
                    {getCleanTopicBadge(lead)}
                  </span>
                  <span aria-hidden="true" className="text-[var(--muted)]">
                    ·
                  </span>
                  <span className="tabular-nums text-[var(--muted)]">
                    {lead.readTime}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-[23px] font-semibold leading-[1.22] tracking-[-0.02em] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)] md:text-[29px]">
                  {lead.title}
                </h2>
                <p className="mt-2.5 line-clamp-3 max-w-[60ch] text-[15px] leading-[1.68] text-[var(--muted)]">
                  {lead.excerpt}
                </p>
                <span className="mt-3.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--accent)] transition-colors group-hover:text-[var(--accent-hover)]">
                  <span>Đọc bài viết</span>
                  <ArrowRight
                    className="size-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </article>
          )}

          {/* Right: 4 "Đáng đọc" Compact Visual Cards (Zero numbering, unique covers) */}
          <div className="lg:col-span-5 lg:border-l lg:border-[var(--line)] lg:pl-8">
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-3">
              <h2 className="font-heading text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
                Đáng đọc
              </h2>
              <Link
                href="/kien-thuc/"
                className="shrink-0 text-[13px] font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
              >
                Khám phá tất cả →
              </Link>
            </div>

            <div className="divide-y divide-[var(--line)]">
              {worthReading.map((article) => (
                <article key={article.slug} className="py-4 first:pt-4 last:pb-0">
                  <Link
                    href={`/bai-viet/${article.slug}/`}
                    className="group flex items-start gap-4"
                  >
                    <div
                      className="tvcp-img-frame relative aspect-[4/3] w-[104px] shrink-0 overflow-hidden rounded-[8px] sm:w-[116px]"
                      style={{ background: "var(--surface)" }}
                    >
                      <ResponsiveImage
                        src={article.coverImage}
                        alt={article.coverAlt}
                        sizes="120px"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
                        <span
                          className="font-heading font-semibold uppercase tracking-[0.08em]"
                          style={{ color: "var(--forest-ink)" }}
                        >
                          {getCleanTopicBadge(article)}
                        </span>
                        <span aria-hidden="true" className="text-[var(--muted)]">
                          ·
                        </span>
                        <span className="tabular-nums text-[var(--muted)]">
                          {compactReadTime(article.readTime)}
                        </span>
                      </p>
                      <h3 className="mt-1 line-clamp-2 font-heading text-[15px] font-semibold leading-[1.38] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                        {article.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[13px] leading-[1.5] text-[var(--muted)]">
                        {article.excerpt}
                      </p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nhịp 2: Góc nhìn & Giải mã (3-column visual features) */}
      <section
        className="border-y"
        style={{ borderColor: "var(--line)", background: "var(--surface)" }}
      >
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="t-eyebrow">Góc nhìn &amp; Giải mã</p>
              <h2 className="mt-1.5 font-display text-[21px] font-semibold tracking-[-0.02em] text-[var(--fg)] md:text-[26px]">
                Những câu hỏi ít ai nhìn kỹ trong ly cà phê
              </h2>
            </div>
            <Link
              href="/kien-thuc/"
              className="shrink-0 text-[13.5px] font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
            >
              Xem thêm bài phân tích →
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {insightReads.map((article) => (
              <article key={article.slug} className="flex flex-col">
                <Link
                  href={`/bai-viet/${article.slug}/`}
                  className="group flex flex-1 flex-col"
                >
                  <div
                    className="tvcp-img-frame relative aspect-[16/10] overflow-hidden rounded-[10px]"
                    style={{ background: "var(--surface-2)" }}
                  >
                    <ResponsiveImage
                      src={article.coverImage}
                      alt={article.coverAlt}
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3.5 flex items-center gap-1.5 text-[12px]">
                    <span
                      className="font-heading font-semibold uppercase tracking-[0.1em]"
                      style={{ color: "var(--forest-ink)" }}
                    >
                      {getCleanTopicBadge(article)}
                    </span>
                    <span aria-hidden="true" className="text-[var(--muted)]">
                      ·
                    </span>
                    <span className="tabular-nums text-[var(--muted)]">
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-[18px] font-semibold leading-[1.32] tracking-[-0.015em] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                    {article.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[14px] leading-[1.6] text-[var(--muted)]">
                    {article.excerpt}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Nhịp 3a: Pha chế & Văn hóa tách cà phê Việt (4-card visual strip) */}
      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="font-heading text-[12px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--forest-ink)" }}
            >
              Pha chế &amp; Văn hóa Việt
            </p>
            <h2 className="mt-1.5 font-display text-[21px] font-semibold tracking-[-0.02em] text-[var(--fg)] md:text-[26px]">
              Từ phin truyền thống đến Cold Brew, cà phê trứng &amp; cà phê muối
            </h2>
          </div>
          <Link
            href="/chuyen-muc/pha-che-va-chiet-xuat/"
            className="shrink-0 text-[13.5px] font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
          >
            Xem tất cả bài Pha chế →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {brewCultureStrip.map((article) => {
            const clusterLabel =
              getClusterById(article.clusterId)?.name ??
              getCleanTopicBadge(article);
            return (
              <article key={article.slug} className="flex flex-col">
                <Link
                  href={`/bai-viet/${article.slug}/`}
                  className="group flex flex-1 flex-col"
                >
                  <div
                    className="tvcp-img-frame relative aspect-[4/3] overflow-hidden rounded-[10px]"
                    style={{ background: "var(--surface)" }}
                  >
                    <ResponsiveImage
                      src={article.coverImage}
                      alt={article.coverAlt}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3 flex items-center gap-1.5 text-[11.5px]">
                    <span
                      className="truncate font-heading font-semibold"
                      style={{ color: "var(--forest-ink)" }}
                    >
                      {clusterLabel}
                    </span>
                    <span aria-hidden="true" className="text-[var(--muted)]">
                      ·
                    </span>
                    <span className="shrink-0 tabular-nums text-[var(--muted)]">
                      {compactReadTime(article.readTime)}
                    </span>
                  </p>
                  <h3 className="mt-1 line-clamp-2 font-heading text-[15.5px] font-semibold leading-[1.36] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                    {article.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-[1.55] text-[var(--muted)]">
                    {article.excerpt}
                  </p>
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* Nhịp 3b: Khám phá theo chủ đề (#chuoi-gia-tri — 6 magazine topic blocks) */}
      <section
        id="chuoi-gia-tri"
        className="scroll-mt-20 border-y"
        style={{ borderColor: "var(--line)", background: "var(--surface)" }}
      >
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="t-eyebrow">Sáu mảng nội dung cốt lõi</p>
              <h2 className="mt-1.5 font-display text-[21px] font-semibold tracking-[-0.02em] text-[var(--fg)] md:text-[26px]">
                Khám phá theo chủ đề
              </h2>
            </div>
            <Link
              href="/kien-thuc/"
              className="shrink-0 text-[13.5px] font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
            >
              Xem đủ {articles.length} bài →
            </Link>
          </div>

          <div className="grid gap-x-8 gap-y-11 md:grid-cols-2 lg:grid-cols-3">
            {topicBlocks.map(({ pillar, items, cover, highlights }) => (
              <div
                key={pillar.slug}
                className="flex flex-col border-t pt-5"
                style={{ borderColor: "var(--line)" }}
              >
                <Link
                  href={`/chuyen-muc/${pillar.slug}/`}
                  className="group block"
                >
                  <div
                    className="tvcp-img-frame relative aspect-[16/9] overflow-hidden rounded-[10px]"
                    style={{ background: "var(--surface-2)" }}
                  >
                    <ResponsiveImage
                      src={cover.coverImage}
                      alt={cover.coverAlt}
                      sizes="(min-width: 1024px) 32vw, (min-width: 768px) 48vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-[19px] font-semibold leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                      {pillar.name}
                    </h3>
                    <span className="shrink-0 text-[12.5px] tabular-nums text-[var(--muted)]">
                      {items.length} bài
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-[1.58] text-[var(--muted)]">
                    {pillar.description}
                  </p>
                </Link>

                {highlights.length > 0 && (
                  <ul
                    className="mt-4 divide-y border-t"
                    style={{ borderColor: "var(--line)" }}
                  >
                    {highlights.map((item) => (
                      <li
                        key={item.slug}
                        style={{ borderColor: "var(--line)" }}
                      >
                        <Link
                          href={`/bai-viet/${item.slug}/`}
                          className="group block py-3"
                        >
                          <span className="line-clamp-1 block font-heading text-[14px] font-medium leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                            {item.title}
                          </span>
                          <span className="mt-0.5 line-clamp-1 block text-[12.5px] text-[var(--muted)]">
                            {item.excerpt}
                          </span>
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
                    <span>Xem tất cả {items.length} bài</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nhịp 4: Từ điển nhanh */}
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

      {/* Grounded Bottom Story Anchor (.brand-banner ONLY at bottom) */}
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-2">
        <div className="brand-banner flex flex-col gap-6 rounded-2xl px-7 py-8 md:flex-row md:items-center md:justify-between md:px-10 md:py-9">
          <div className="max-w-2xl">
            <p
              className="font-heading text-[11.5px] font-semibold uppercase tracking-[0.18em]"
              style={{ color: "var(--on-forest-muted)" }}
            >
              Từ vườn &amp; xưởng thực địa Tây Nguyên
            </p>
            <h2 className="mt-2 font-display text-[20px] font-semibold leading-snug text-white md:text-[24px]">
              Viết từ vườn cà phê Đắk Nông, đối chiếu cùng khoa học mở
            </h2>
            <p
              className="mt-2 text-[14.5px] leading-relaxed"
              style={{ color: "var(--on-forest-muted)" }}
            >
              Dự án do Xuân Lợi khởi xướng từ quá trình làm vườn và vận hành xưởng sơ chế Fine Robusta tại Tây Nguyên — nối ghi chép thực địa với tiêu chuẩn quốc tế (SCA, CQI, FAO) để mỗi bài viết đều rõ nguồn và dễ kiểm chứng.
            </p>
          </div>

          <Link
            href="/tac-gia/"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--cta)] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--cta-hover)]"
          >
            Về dự án &amp; biên tập
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
