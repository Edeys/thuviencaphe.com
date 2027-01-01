import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  getAllArticles,
  getArticlesByPillar,
  type ArticleMeta,
  type ReadingLevel,
} from "@/lib/articles";
import { PILLARS } from "@/data/pillars";
import { GLOSSARY_TERMS } from "@/data/glossary";
import HomeSearchTrigger from "@/components/ui/HomeSearchTrigger";
import ResponsiveImage from "@/components/ui/ResponsiveImage";
import ValueChainStepper from "@/components/ValueChainStepper";

const LEVEL_LABEL: Record<ReadingLevel, string> = {
  basic: "Nền tảng",
  intermediate: "Trung cấp",
  advanced: "Chuyên sâu",
};

const QUICK_TOPIC_CANDIDATES = [
  { label: "Fine Robusta", slug: "fine-robusta-la-gi" },
  { label: "Cà phê mộc", slug: "ca-phe-moc-va-cach-phan-biet" },
  { label: "Pha phin", slug: "cach-pha-ca-phe-phin-ngon-chuan-ty-le" },
  { label: "Lên men", slug: "len-men-ca-phe-ph-brix-nhiet-do" },
] as const;

const ESSENTIAL_SLUGS = [
  "thu-hoach-ca-phe-do-chin-va-brix",
  "fine-robusta-la-gi",
  "ca-phe-moc-va-cach-phan-biet",
  "phan-loai-loi-nhan-xanh-tcvn-va-cqi",
  "cach-pha-ca-phe-phin-ngon-chuan-ty-le",
] as const;

const READING_PATHS = [
  {
    code: "Lộ trình 01",
    title: "Chọn hạt & Hiểu cà phê Việt",
    audience: "Dành cho người mua hạt rang mộc và muốn đọc hiểu bao bì.",
    slugs: [
      "ca-phe-moc-va-cach-phan-biet",
      "doc-nhan-tui-ca-phe-hat",
      "cac-muc-do-rang-ca-phe-light-medium-dark",
      "fine-robusta-la-gi",
    ],
    footerHref: "/kien-thuc/",
    footerLabel: "Khám phá toàn bộ mục lục",
  },
  {
    code: "Lộ trình 02",
    title: "Pha ngon & Kiểm soát chiết xuất",
    audience: "Đi từ công thức phin, ủ lạnh đến cỡ xay và hóa học nước.",
    slugs: [
      "cach-pha-ca-phe-phin-ngon-chuan-ty-le",
      "cold-brew-la-gi",
      "chinh-co-xay-ca-phe",
      "nuoc-pha-ca-phe-tds-do-cung-do-kiem",
    ],
    footerHref: "/chuyen-muc/pha-che-va-chiet-xuat/",
    footerLabel: "Xem trọn chặng Pha chế",
  },
  {
    code: "Lộ trình 03",
    title: "Vùng trồng, Giống & Sơ chế",
    audience: "Theo dõi vật liệu di truyền, độ chín quả và kiểm soát lên men.",
    slugs: [
      "giong-ca-phe-tr4-tr9-trs1-wasi",
      "thu-hoach-ca-phe-do-chin-va-brix",
      "ca-phe-honey-la-gi-quy-trinh-so-che",
      "len-men-ca-phe-ph-brix-nhiet-do",
    ],
    footerHref: "/chuyen-muc/cay-va-vung-trong/",
    footerLabel: "Xem trọn chặng Cây & Vùng trồng",
  },
] as const;

const CORE_TERM_IDS = [
  "fine-robusta",
  "ca-phe-moc",
  "natural",
  "honey",
  "washed",
  "maillard",
  "first-crack",
  "degas",
  "tds",
  "extraction-yield",
] as const;

const CORE_TERMS = CORE_TERM_IDS.map((id) =>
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

export default function HomePage() {
  const articles = getAllArticles();
  const bySlug = new Map(articles.map((a) => [a.slug, a]));

  const quickTopics = QUICK_TOPIC_CANDIDATES.filter((t) => bySlug.has(t.slug));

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

  const essayStream = articles
    .filter((a) => !usedInHero.has(a.slug))
    .sort((a, b) => {
      const updCmp = b.updatedAt.localeCompare(a.updatedAt);
      if (updCmp !== 0) return updCmp;
      const advCmp =
        Number(b.level === "advanced") - Number(a.level === "advanced");
      if (advCmp !== 0) return advCmp;
      return a.stage.localeCompare(b.stage);
    })
    .slice(0, 7);

  return (
    <div style={{ background: "var(--bg)" }}>
      {/* Tầng 1: Airy Monograph Masthead */}
      <section className="border-b border-[var(--line)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pb-7 pt-7 md:flex-row md:items-end md:justify-between md:pb-8 md:pt-10">
          <div className="max-w-2xl">
            <p className="t-eyebrow">
              Thư Viện Cà Phê · {articles.length} chuyên khảo thuần chữ
            </p>
            <h1 className="mt-2.5 font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--fg)] md:text-[32px]">
              Từ cây trồng đến tách cà phê Việt Nam
            </h1>
            <p className="mt-2.5 max-w-[56ch] text-[15px] leading-relaxed text-[var(--muted)]">
              Chuyên trang tra cứu theo chuỗi giá trị 6 chặng — tách bạch tiêu
              chuẩn quốc tế, nghiên cứu mở và ghi chép thực địa.
            </p>
          </div>

          <div className="flex w-full shrink-0 flex-col items-start gap-2.5 md:w-auto md:items-end">
            <HomeSearchTrigger />
            {quickTopics.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] text-[var(--muted)] md:justify-end">
                <span className="w-full sm:w-auto">Đọc nhanh:</span>
                {quickTopics.map((topic) => (
                  <Link
                    key={topic.slug}
                    href={`/bai-viet/${topic.slug}/`}
                    className="whitespace-nowrap underline decoration-[var(--line)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                  >
                    {topic.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Tầng 2: Seed-to-Cup Architectural Stepper */}
      <ValueChainStepper />

      {/* Tầng 3: Lead Monograph Essay + 5 Essential Reads */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-8 md:pb-14 md:pt-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-9">
          {/* Left Lead Essay */}
          {lead && (
            <div className="lg:col-span-7">
              <Link href={`/bai-viet/${lead.slug}/`} className="group block">
                <div
                  className="tvcp-img-frame relative aspect-[16/10] overflow-hidden rounded-[10px]"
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
                <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px]">
                  <span className="font-heading font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                    Chặng {lead.stage} · Bài trụ cột
                  </span>
                  <span aria-hidden="true" className="text-[var(--muted)]">
                    ·
                  </span>
                  <span className="text-[var(--muted)]">{lead.readTime}</span>
                  <span aria-hidden="true" className="text-[var(--muted)]">
                    ·
                  </span>
                  <span className="text-[var(--muted)] tabular-nums">
                    Cập nhật {lead.updatedAt}
                  </span>
                </div>
                <h2 className="mt-2.5 font-display text-[22px] font-semibold leading-[1.22] tracking-[-0.02em] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)] md:text-[28px]">
                  {lead.title}
                </h2>
                <p className="mt-3 max-w-[60ch] text-[15.5px] leading-[1.7] text-[var(--muted)]">
                  {lead.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--accent)]">
                  Đọc chuyên khảo
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </div>
          )}

          {/* Right Essential Reads Rail */}
          <div className="lg:col-span-5 lg:border-l lg:border-[var(--line)] lg:pl-8">
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-2.5">
              <h2 className="font-heading text-[12px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                Bài đọc cốt lõi
              </h2>
              <Link
                href="/kien-thuc/"
                className="shrink-0 text-[13px] font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
              >
                Tất cả {articles.length} bài →
              </Link>
            </div>

            <div className="divide-y divide-[var(--line)]">
              {essentialReads.map((article, idx) => (
                <Link
                  key={article.slug}
                  href={`/bai-viet/${article.slug}/`}
                  className="group flex items-start gap-3.5 py-3.5 first:pt-4 last:pb-0"
                >
                  <span
                    className="w-5 shrink-0 pt-0.5 font-display text-[13px] font-semibold tabular-nums"
                    style={{ color: "var(--forest-ink)" }}
                  >
                    0{idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11.5px] font-medium uppercase tracking-[0.06em] text-[var(--muted)]">
                      Chặng {article.stage} · {article.category}
                    </p>
                    <h3 className="mt-1 line-clamp-2 font-heading text-[14.5px] font-semibold leading-[1.35] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)] md:text-[15px]">
                      {article.title}
                    </h3>
                    <p className="t-meta mt-1">{article.readTime}</p>
                  </div>
                  <div
                    className="tvcp-img-frame relative size-[72px] shrink-0 overflow-hidden rounded-lg"
                    style={{ background: "var(--surface)" }}
                  >
                    <ResponsiveImage
                      src={article.coverImage}
                      alt={article.coverAlt}
                      sizes="72px"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tầng 4: Curated Reading Paths */}
      <section className="border-t border-[var(--line)]">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-14">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="t-eyebrow">Lộ trình gợi ý</p>
              <h2 className="mt-1.5 font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--fg)] md:text-[26px]">
                Bắt đầu đọc từ đâu?
              </h2>
            </div>
            <p className="max-w-md text-[14px] leading-relaxed text-[var(--muted)]">
              Ba mạch đọc ngắn theo nhu cầu phổ biến — mỗi lộ trình đi từ khái
              niệm cơ bản đến thực hành kiểm chứng.
            </p>
          </div>

          <div className="grid gap-x-10 gap-y-10 md:grid-cols-3">
            {READING_PATHS.map((path) => {
              const steps = path.slugs
                .map((slug) => bySlug.get(slug))
                .filter((a): a is ArticleMeta => Boolean(a));

              return (
                <div
                  key={path.code}
                  className="flex flex-col border-t border-[var(--fg)] pt-5"
                >
                  <p
                    className="font-heading text-[12px] font-semibold uppercase tracking-[0.16em]"
                    style={{ color: "var(--forest-ink)" }}
                  >
                    {path.code}
                  </p>
                  <h3 className="mt-1.5 font-display text-[18px] font-semibold leading-snug text-[var(--fg)]">
                    {path.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--muted)]">
                    {path.audience}
                  </p>

                  <ol className="mt-4 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                    {steps.map((step, idx) => (
                      <li key={step.slug}>
                        <Link
                          href={`/bai-viet/${step.slug}/`}
                          className="group flex items-start gap-3 py-3"
                        >
                          <span className="w-5 shrink-0 pt-0.5 text-[12px] font-semibold tabular-nums text-[var(--muted)]">
                            0{idx + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            <span className="block text-[14px] font-medium leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                              {step.title}
                            </span>
                            <span className="mt-0.5 block text-[12px] text-[var(--muted)]">
                              {step.readTime}
                            </span>
                          </div>
                          <ArrowRight className="mt-1 size-3.5 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                        </Link>
                      </li>
                    ))}
                  </ol>

                  <div className="mt-auto pt-4">
                    <Link
                      href={path.footerHref}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
                    >
                      <span>{path.footerLabel}</span>
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tầng 5: 6-Stage Value Chain Map (#chuoi-gia-tri) */}
      <section
        id="chuoi-gia-tri"
        className="scroll-mt-20 border-y border-[var(--line)]"
        style={{ background: "var(--surface)" }}
      >
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-14">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="t-eyebrow">Kiến trúc chuyên ngành</p>
              <h2 className="mt-1.5 font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--fg)] md:text-[26px]">
                Bản đồ 6 chặng cà phê
              </h2>
            </div>
            <p className="max-w-md text-[14px] leading-relaxed text-[var(--muted)]">
              Cấu trúc theo trình tự từ nông trại tới tách cà phê — mở nhanh
              chuyên khảo trọng tâm hoặc đi trọn từng chặng.
            </p>
          </div>

          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((pillar) => {
              const items = getArticlesByPillar(pillar.slug);
              const highlights = pickStageHighlights(items, 3);

              return (
                <div
                  key={pillar.slug}
                  className="flex flex-col border-t border-[var(--fg)] pt-5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className="font-display text-[28px] font-medium leading-none tabular-nums"
                      style={{ color: "var(--forest-ink)" }}
                    >
                      {pillar.stage}
                    </span>
                    <span className="t-meta tabular-nums">
                      {items.length} bài
                    </span>
                  </div>

                  <Link
                    href={`/chuyen-muc/${pillar.slug}/`}
                    className="group mt-3 block"
                  >
                    <h3 className="font-display text-[18px] font-semibold leading-snug text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                      {pillar.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-[var(--muted)]">
                      {pillar.description}
                    </p>
                  </Link>

                  {highlights.length > 0 && (
                    <ul className="mt-4 divide-y divide-[var(--line)] border-t border-[var(--line)]">
                      {highlights.map((item) => (
                        <li key={item.slug}>
                          <Link
                            href={`/bai-viet/${item.slug}/`}
                            className="group flex items-start justify-between gap-2 py-2.5 text-[13.5px] leading-snug text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
                          >
                            <span className="line-clamp-1">{item.title}</span>
                            <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]" />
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
                      <span>Xem trọn chặng {pillar.stage}</span>
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tầng 6: Minimalist Essay Stream & Quick Glossary */}
      <section className="tvcp-defer-section mx-auto max-w-6xl px-4 pb-12 pt-12 md:pb-14 md:pt-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Pure Typographic Essay Stream */}
          <div className="lg:col-span-8">
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-2.5">
              <h2 className="font-display text-[20px] font-semibold tracking-[-0.015em] text-[var(--fg)] md:text-[24px]">
                Chuyên khảo mới &amp; chuyên sâu
              </h2>
              <Link
                href="/kien-thuc/"
                className="hidden shrink-0 text-[13px] font-semibold text-[var(--accent)] underline-offset-4 hover:underline sm:inline"
              >
                Mục lục →
              </Link>
            </div>

            <div className="divide-y divide-[var(--line)]">
              {essayStream.map((article) => (
                <Link
                  key={article.slug}
                  href={`/bai-viet/${article.slug}/`}
                  className="group block py-5 first:pt-5"
                >
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[var(--muted)]">
                    <span className="font-medium uppercase tracking-[0.06em]">
                      Chặng {article.stage} · {article.category}
                    </span>
                    {article.level && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span
                          className="font-semibold"
                          style={{ color: "var(--forest-ink)" }}
                        >
                          {LEVEL_LABEL[article.level]}
                        </span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                    <span aria-hidden="true" className="hidden sm:inline">
                      ·
                    </span>
                    <span className="hidden tabular-nums sm:inline">
                      {article.updatedAt}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-[17px] font-semibold leading-[1.35] tracking-[-0.01em] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)] md:text-[18px]">
                    {article.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 max-w-[65ch] text-[14.5px] leading-relaxed text-[var(--muted)]">
                    {article.excerpt}
                  </p>
                </Link>
              ))}
            </div>

            <div className="border-t border-[var(--line)] pt-5">
              <Link
                href="/kien-thuc/"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
              >
                <span>Xem đủ {articles.length} bài viết trong mục lục</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          {/* Right: Quick Glossary */}
          <div className="lg:col-span-4 lg:border-l lg:border-[var(--line)] lg:pl-8">
            <div>
              <div className="flex items-baseline justify-between gap-2 border-b border-[var(--line)] pb-2.5">
                <h2 className="font-heading text-[12px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                  Từ điển tra cứu nhanh
                </h2>
                <Link
                  href="/tu-dien/"
                  className="shrink-0 text-[13px] font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
                >
                  Đủ {GLOSSARY_TERMS.length} →
                </Link>
              </div>

              <div className="divide-y divide-[var(--line)]">
                {CORE_TERMS.map((term) => (
                  <Link
                    key={term.id}
                    href={`/tu-dien/#${term.id}`}
                    className="group flex items-baseline justify-between gap-3 py-3"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <span className="font-display text-[14.5px] font-semibold text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                          {term.term}
                        </span>
                        <span className="text-[12px] text-[var(--muted)]">
                          {term.en}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-[13px] text-[var(--muted)]">
                        {term.short}
                      </p>
                    </div>
                    <ArrowRight className="size-3.5 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                  </Link>
                ))}
              </div>

              <div className="pt-3">
                <Link
                  href="/tu-dien/"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--accent)] underline-offset-4 hover:underline"
                >
                  <span>Đủ {GLOSSARY_TERMS.length} thuật ngữ</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tầng 7: Grounded Bottom Editorial Anchor */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-2">
        <div className="brand-banner flex flex-col gap-6 rounded-2xl p-7 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-2xl">
            <p
              className="font-heading text-[12px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--on-forest-muted)" }}
            >
              Nguyên tắc biên tập
            </p>
            <h2 className="mt-2 font-display text-[20px] font-semibold leading-snug text-white md:text-[24px]">
              Phân biệt rõ số liệu chuẩn, nghiên cứu mở và kinh nghiệm thực địa
            </h2>
            <p
              className="mt-2 text-[14.5px] leading-relaxed"
              style={{ color: "var(--on-forest-muted)" }}
            >
              Cuối mỗi chuyên khảo đều liệt kê nguồn tham chiếu để tra cứu lại.
              Công thức nhà rang, giả định quy đổi và ghi chép thực địa được ghi
              chú tách bạch kèm trạng thái rà soát.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-3 md:flex-col md:items-end lg:flex-row lg:items-center">
            <Link
              href="/tac-gia/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--cta)] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[var(--cta-hover)]"
            >
              Xem nguyên tắc biên tập
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/kien-thuc/"
              className="text-[14px] font-medium text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
            >
              Tất cả bài viết
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
