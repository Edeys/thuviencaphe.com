import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { PILLARS } from "@/data/pillars";
import { SITE_INDEXABLE } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer
      className="mt-auto border-t"
      style={{
        background: "var(--surface)",
        borderColor: "var(--line)",
        color: "var(--fg)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-14 md:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 text-[14px] md:grid-cols-12 md:gap-8">
          <div className="col-span-2 md:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-[16px] font-bold tracking-[-0.01em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              style={{ color: "var(--fg)" }}
            >
              <BrandLogo className="size-7 shrink-0" />
              Thư Viện Cà Phê
            </Link>
            <p className="mt-3.5 max-w-xs text-[14px] leading-relaxed text-[var(--muted)]">
              Chuyên trang tri thức cà phê tiếng Việt xuyên suốt chuỗi giá trị từ cây trồng đến tách cà phê — giải nghĩa chuẩn xác, có số liệu và nguồn đối chiếu.
            </p>
            <p
              className="mt-4 inline-block border-t pt-3 font-heading text-[11.5px] font-medium uppercase tracking-[0.12em] text-[var(--muted)]"
              style={{ borderColor: "var(--line)" }}
            >
              Chuyên khảo thuần chữ · 6 chặng · Dẫn nguồn mở
            </p>
          </div>

          <div className="md:col-span-3">
            <h3
              className="border-t pt-3 font-heading text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]"
              style={{ borderColor: "var(--line)" }}
            >
              Chuỗi giá trị (01–06)
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-[14px]">
              {PILLARS.map((pillar) => (
                <li key={pillar.slug}>
                  <Link
                    href={`/chuyen-muc/${pillar.slug}/`}
                    className="group inline-flex items-baseline gap-2 transition-colors hover:text-[var(--accent)]"
                  >
                    <span
                      className="text-[12px] font-semibold tabular-nums"
                      style={{ color: "var(--forest-ink)" }}
                    >
                      {pillar.stage}
                    </span>
                    <span className="underline-offset-4 group-hover:underline">
                      {pillar.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3
              className="border-t pt-3 font-heading text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]"
              style={{ borderColor: "var(--line)" }}
            >
              Bài đọc nền tảng
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-[14px]">
              <li>
                <Link
                  href="/bai-viet/ca-phe-moc-va-cach-phan-biet/"
                  className="underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
                >
                  Cà phê mộc là gì?
                </Link>
              </li>
              <li>
                <Link
                  href="/bai-viet/fine-robusta-la-gi/"
                  className="underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
                >
                  Fine Robusta là gì?
                </Link>
              </li>
              <li>
                <Link
                  href="/bai-viet/giai-phau-qua-ca-phe-va-co-che-so-che/"
                  className="underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
                >
                  Natural, Honey &amp; Washed
                </Link>
              </li>
              <li>
                <Link
                  href="/bai-viet/cach-pha-ca-phe-phin-va-cold-brew-chuan-ty-le/"
                  className="underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
                >
                  Pha phin &amp; Cold Brew
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2">
            <h3
              className="border-t pt-3 font-heading text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]"
              style={{ borderColor: "var(--line)" }}
            >
              Tài nguyên
            </h3>
            <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[14px] md:grid-cols-1">
              <li>
                <Link
                  href="/kien-thuc/"
                  className="underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
                >
                  Tất cả bài viết
                </Link>
              </li>
              <li>
                <Link
                  href="/tu-dien/"
                  className="underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
                >
                  Từ điển thuật ngữ
                </Link>
              </li>
              <li>
                <Link
                  href="/tac-gia/"
                  className="underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
                >
                  Nguyên tắc biên tập
                </Link>
              </li>
              <li>
                <Link
                  href="/chinh-sach/"
                  className="underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
                >
                  Chính sách &amp; Liên hệ
                </Link>
              </li>
              <li
                className="col-span-2 flex flex-wrap items-center gap-x-3 gap-y-1 border-t pt-2.5 text-[12.5px] text-[var(--muted)] md:col-span-1"
                style={{ borderColor: "var(--line)" }}
              >
                <a
                  href="/rss.xml"
                  className="underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
                >
                  RSS Feed
                </a>
                <a
                  href="/sitemap.xml"
                  className="underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
                >
                  sitemap.xml
                </a>
                <a
                  href="/llms.txt"
                  className="underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
                >
                  llms.txt
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 flex flex-col gap-2 border-t pt-6 text-[13px] text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--line)" }}
        >
          <span>© 2026 Thư Viện Cà Phê · Tri thức chuỗi giá trị cà phê Việt Nam</span>
          <span>
            {SITE_INDEXABLE
              ? "Tài liệu tra cứu mở · Có nguồn đối chiếu"
              : "Bản staging nội bộ (noindex, nofollow) · Chưa triển khai công khai"}
          </span>
        </div>
      </div>
    </footer>
  );
}
