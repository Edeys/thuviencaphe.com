import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getAllArticles, getArticlesByPillar } from "@/lib/articles";
import { PILLARS } from "@/data/pillars";
import { GLOSSARY_TERMS } from "@/data/glossary";
import HomeSearchTrigger from "@/components/ui/HomeSearchTrigger";
import ResponsiveImage from "@/components/ui/ResponsiveImage";
import ValueChainStepper from "@/components/ValueChainStepper";

const CORE_TERMS = GLOSSARY_TERMS.filter((t) =>
  ["fine-robusta", "ca-phe-moc", "natural", "honey", "maillard", "tds"].includes(
    t.id
  )
);

export default function HomePage() {
  const articles = getAllArticles();
  const lead =
    articles.find((a) => a.slug === "giai-phau-qua-ca-phe-va-co-che-so-che") ??
    articles[0];
  const sideStories = [
    "thu-hoach-ca-phe-do-chin-va-brix",
    "phan-loai-loi-nhan-xanh-tcvn-va-cqi",
    "cach-pha-ca-phe-phin-ngon-chuan-ty-le",
    "cold-brew-la-gi",
  ]
    .map((slug) => articles.find((article) => article.slug === slug))
    .filter((article) => article !== undefined);
  const spotlight = [
    articles.find((a) => a.slug === "ca-phe-moc-va-cach-phan-biet"),
    articles.find((a) => a.slug === "fine-robusta-la-gi"),
  ].filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <div style={{ background: "var(--bg)" }}>
      {/* Tầng 1: Airy White Editorial Masthead */}
      <section className="border-b" style={{ borderColor: "var(--line)" }}>
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 pb-6 pt-7 md:flex-row md:items-end md:justify-between md:pt-8">
          <div className="max-w-2xl">
            <p className="t-eyebrow">Thư Viện Cà Phê · Tri thức chuỗi giá trị</p>
            <h1 className="mt-2 font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--fg)] md:text-[32px]">
              Từ cây trồng đến tách cà phê Việt Nam
            </h1>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--muted)]">
              Tra cứu cách chọn hạt, pha một ly cà phê hoặc theo dõi từng công đoạn từ vườn đến bàn thử nếm.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-start md:items-end">
            <HomeSearchTrigger />
          </div>
        </div>
      </section>

      {/* Tầng 2: Horizontal Seed-to-Cup Stepper Strip */}
      <ValueChainStepper />

      {/* Tầng 3: Asymmetric 12-Col Magazine Front Page */}
      <section className="mx-auto max-w-6xl px-4 py-8 md:py-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Lead Story */}
          {lead && (
            <div className="lg:col-span-7">
              <Link href={`/bai-viet/${lead.slug}/`} className="group block">
                <div
                  className="relative aspect-[16/10] overflow-hidden rounded-xl"
                  style={{ background: "var(--surface)" }}
                >
                  <ResponsiveImage
                    src={lead.coverImage}
                    alt={lead.coverAlt}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    priority
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="t-eyebrow mt-4">
                  Chặng {lead.stage} · Bài tiêu điểm
                </p>
                <h2 className="mt-2 font-display text-[22px] font-semibold leading-[1.24] tracking-[-0.02em] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)] md:text-[28px]">
                  {lead.title}
                </h2>
                <p className="mt-2.5 text-[15.5px] leading-relaxed text-[var(--muted)]">
                  {lead.excerpt}
                </p>
                <p className="t-meta mt-3">
                  Cập nhật {lead.updatedAt} • {lead.readTime}
                </p>
              </Link>
            </div>
          )}

          {/* Right Curated Numbered Rail */}
          <div
            className="lg:col-span-5 lg:border-l lg:pl-8"
            style={{ borderColor: "var(--line)" }}
          >
            <div
              className="flex items-baseline justify-between border-b pb-2.5"
              style={{ borderColor: "var(--line)" }}
            >
              <h2 className="font-heading text-[12px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                Ban biên tập chọn
              </h2>
              <Link
                href="/kien-thuc/"
                className="text-[13px] font-semibold text-[var(--accent)] hover:underline"
              >
                Tất cả →
              </Link>
            </div>

            <div className="divide-y" style={{ borderColor: "var(--line)" }}>
              {sideStories.map((article, idx) => (
                <Link
                  key={article.slug}
                  href={`/bai-viet/${article.slug}/`}
                  className="group flex items-start gap-4 py-4"
                  style={{ borderColor: "var(--line)" }}
                >
                  <span
                    className="w-5 shrink-0 pt-0.5 font-display text-[13px] font-semibold tabular-nums"
                    style={{ color: "var(--accent)" }}
                  >
                    0{idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11.5px] font-semibold uppercase tracking-wide text-[var(--muted)]">
                      Chặng {article.stage} · {article.category}
                    </p>
                    <h3 className="mt-1 line-clamp-2 font-heading text-[15px] font-semibold leading-snug text-[var(--fg)] group-hover:text-[var(--accent)]">
                      {article.title}
                    </h3>
                    <p className="t-meta mt-1">{article.readTime}</p>
                  </div>
                  <div
                    className="relative size-20 shrink-0 overflow-hidden rounded-lg"
                    style={{ background: "var(--surface)" }}
                  >
                    <ResponsiveImage
                      src={article.coverImage}
                      alt={article.coverAlt}
                      sizes="80px"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tầng 4: Hairline Editorial Value Chain Map */}
      <section
        id="chuoi-gia-tri"
        className="scroll-mt-16 border-y"
        style={{ background: "var(--surface)", borderColor: "var(--line)" }}
      >
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-14">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="t-eyebrow">Kiến trúc chuyên ngành</p>
              <h2 className="mt-1 font-display text-[22px] font-semibold tracking-[-0.02em] text-[var(--fg)] md:text-[26px]">
                Bản đồ 6 chặng cà phê
              </h2>
            </div>
            <p className="max-w-md text-[14px] leading-relaxed text-[var(--muted)]">
              Cấu trúc silo nội bộ rõ ràng từ nông trại tới tách cà phê — đọc theo đúng trình tự ngành nghề.
            </p>
          </div>

          <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((pillar) => {
              const items = getArticlesByPillar(pillar.slug);
              const first = items[0];
              return (
                <div
                  key={pillar.slug}
                  className="border-t pt-5"
                  style={{ borderColor: "var(--fg)" }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className="font-display text-[28px] font-medium leading-none tabular-nums"
                      style={{ color: "var(--forest-ink)" }}
                    >
                      {pillar.stage}
                    </span>
                    <span className="t-meta">{items.length} bài</span>
                  </div>
                  <Link
                    href={`/chuyen-muc/${pillar.slug}/`}
                    className="group mt-3 block"
                  >
                    <h3 className="font-display text-[18px] font-semibold leading-snug text-[var(--fg)] group-hover:text-[var(--accent)]">
                      {pillar.name}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--muted)]">
                      {pillar.description}
                    </p>
                  </Link>
                  {first && (
                    <Link
                      href={`/bai-viet/${first.slug}/`}
                      className="mt-3 inline-flex items-start gap-1.5 text-[13.5px] font-medium text-[var(--accent)] hover:underline"
                    >
                      <span className="line-clamp-1">{first.title}</span>
                      <ArrowUpRight className="mt-0.5 size-3.5 shrink-0" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tầng 5: 50/50 High-Volume Spotlight */}
      <section className="mx-auto max-w-6xl px-4 py-12 md:py-14">
        <div
          className="mb-6 flex items-baseline justify-between border-b pb-2.5"
          style={{ borderColor: "var(--line)" }}
        >
          <h2 className="font-display text-[20px] font-semibold text-[var(--fg)] md:text-[24px]">
            Chủ đề được tìm nhiều tại Việt Nam
          </h2>
          <Link
            href="/chuyen-muc/hat-va-fine-robusta/"
            className="text-[14px] font-semibold text-[var(--accent)] hover:underline"
          >
            Xem chuyên đề →
          </Link>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          {spotlight.map((article) => (
            <Link
              key={article.slug}
              href={`/bai-viet/${article.slug}/`}
              className="group block"
            >
              <div
                className="relative aspect-[16/10] overflow-hidden rounded-xl"
                style={{ background: "var(--surface)" }}
              >
                <ResponsiveImage
                  src={article.coverImage}
                  alt={article.coverAlt}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <p className="t-eyebrow mt-4">
                Chặng {article.stage} · {article.category}
              </p>
              <h3 className="mt-1.5 font-display text-[20px] font-semibold leading-snug text-[var(--fg)] group-hover:text-[var(--accent)] md:text-[22px]">
                {article.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">
                {article.excerpt}
              </p>
              <p className="t-meta mt-2.5">
                {article.updatedAt} • {article.readTime}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Tầng 6: Clean Hairline Glossary Index + Grounded Highland Green Anchor */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div
          className="border-t pt-12"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="font-display text-[20px] font-semibold text-[var(--fg)] md:text-[24px]">
              Từ điển tra cứu nhanh
            </h2>
            <Link
              href="/tu-dien/"
              className="text-[14px] font-semibold text-[var(--accent)] hover:underline"
            >
              Đủ {GLOSSARY_TERMS.length} thuật ngữ →
            </Link>
          </div>

          <div className="grid gap-x-10 md:grid-cols-2">
            {CORE_TERMS.map((term) => (
              <Link
                key={term.id}
                href={`/tu-dien/#${term.id}`}
                className="group flex items-baseline justify-between gap-4 border-b py-4"
                style={{ borderColor: "var(--line)" }}
              >
                <div className="min-w-0">
                  <span className="font-display text-[15.5px] font-semibold text-[var(--fg)] group-hover:text-[var(--accent)]">
                    {term.term}
                  </span>
                  <span className="ml-2 text-[13px] text-[var(--muted)]">
                    {term.en}
                  </span>
                  <p className="mt-1 line-clamp-1 text-[14px] text-[var(--muted)]">
                    {term.short}
                  </p>
                </div>
                <ArrowRight className="size-4 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]" />
              </Link>
            ))}
          </div>
        </div>

        {/* Grounded Highland Green Editorial Band at Bottom */}
        <div className="brand-banner mt-12 flex flex-col gap-5 rounded-2xl p-7 md:flex-row md:items-center md:justify-between md:p-9">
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
              Cuối mỗi bài có nguồn để bạn tra lại. Công thức của nhà rang, ví dụ tính và ghi chép thực địa được ghi riêng, kèm trạng thái rà soát.
            </p>
          </div>
          <Link
            href="/tac-gia/"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold text-white transition-colors"
            style={{ background: "var(--cta)" }}
          >
            Xem nguyên tắc biên tập
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
