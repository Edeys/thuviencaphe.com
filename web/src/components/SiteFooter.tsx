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
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-16">
        <div className="grid grid-cols-2 gap-8 text-[15px] md:grid-cols-12">
          <div className="col-span-2 md:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-[16px] font-bold"
              style={{ color: "var(--fg)" }}
            >
              <BrandLogo className="size-7 shrink-0" />
              Thư Viện Cà Phê
            </Link>
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-[var(--muted)]">
              Chuyên trang tri thức cà phê tiếng Việt xuyên suốt chuỗi giá trị từ cây trồng đến tách cà phê — giải nghĩa chuẩn xác, có số liệu và nguồn đối chiếu.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-heading text-[13px] font-semibold uppercase tracking-wide text-[var(--muted)]">
              Chuỗi giá trị (01–06)
            </h3>
            <ul className="mt-3 space-y-2 text-[14px]">
              {PILLARS.map((pillar) => (
                <li key={pillar.slug}>
                  <Link
                    href={`/chuyen-muc/${pillar.slug}/`}
                    className="transition-colors hover:text-[var(--accent)]"
                  >
                    <span className="mr-1.5 font-semibold text-[var(--muted)]">
                      {pillar.stage}
                    </span>
                    {pillar.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-heading text-[13px] font-semibold uppercase tracking-wide text-[var(--muted)]">
              Bài đọc nền tảng
            </h3>
            <ul className="mt-3 space-y-2 text-[14px]">
              <li>
                <Link
                  href="/bai-viet/ca-phe-moc-va-cach-phan-biet/"
                  className="hover:text-[var(--accent)]"
                >
                  Cà phê mộc là gì?
                </Link>
              </li>
              <li>
                <Link
                  href="/bai-viet/fine-robusta-la-gi/"
                  className="hover:text-[var(--accent)]"
                >
                  Fine Robusta là gì?
                </Link>
              </li>
              <li>
                <Link
                  href="/bai-viet/giai-phau-qua-ca-phe-va-co-che-so-che/"
                  className="hover:text-[var(--accent)]"
                >
                  Natural, Honey &amp; Washed
                </Link>
              </li>
              <li>
                <Link
                  href="/bai-viet/cach-pha-ca-phe-phin-va-cold-brew-chuan-ty-le/"
                  className="hover:text-[var(--accent)]"
                >
                  Pha phin &amp; Cold Brew
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2">
            <h3 className="font-heading text-[13px] font-semibold uppercase tracking-wide text-[var(--muted)]">
              Tài nguyên
            </h3>
            <ul className="mt-3 space-y-2 text-[14px]">
              <li>
                <Link href="/kien-thuc/" className="hover:text-[var(--accent)]">
                  Tất cả bài viết
                </Link>
              </li>
              <li>
                <Link href="/tu-dien/" className="hover:text-[var(--accent)]">
                  Từ điển thuật ngữ
                </Link>
              </li>
              <li>
                <Link
                  href="/cong-cu/tinh-ty-le-pha/"
                  className="hover:text-[var(--accent)]"
                >
                  Máy tính tỷ lệ pha
                </Link>
              </li>
              <li>
                <Link
                  href="/cong-cu/tra-cuu-giong-ca-phe/"
                  className="hover:text-[var(--accent)]"
                >
                  Tra cứu giống cà phê
                </Link>
              </li>
              <li>
                <Link
                  href="/cong-cu/chan-doan-loi-chiet-xuat/"
                  className="hover:text-[var(--accent)]"
                >
                  Chẩn đoán chiết xuất
                </Link>
              </li>
              <li>
                <Link href="/tac-gia/" className="hover:text-[var(--accent)]">
                  Nguyên tắc biên tập
                </Link>
              </li>
              <li>
                <Link href="/chinh-sach/" className="hover:text-[var(--accent)]">
                  Chính sách &amp; Liên hệ
                </Link>
              </li>
              <li>
                <a
                  href="/rss.xml"
                  className="text-[var(--muted)] hover:text-[var(--accent)]"
                >
                  RSS Feed
                </a>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  className="text-[var(--muted)] hover:text-[var(--accent)]"
                >
                  sitemap.xml
                </a>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  className="text-[var(--muted)] hover:text-[var(--accent)]"
                >
                  llms.txt
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-10 flex flex-col gap-2 border-t pt-6 text-[13px] text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between"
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
