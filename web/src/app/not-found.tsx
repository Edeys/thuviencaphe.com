import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PILLARS } from "@/data/pillars";

export const metadata: Metadata = {
  title: "Không tìm thấy trang (404)",
  description:
    "Đường dẫn bạn truy cập không tồn tại hoặc đã được chuyển vị trí trong Thư Viện Cà Phê.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div style={{ background: "var(--bg)" }}>
      <section className="border-b" style={{ borderColor: "var(--line)" }}>
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-10 md:pt-14">
          <p className="t-eyebrow">Lỗi 404 · Không tìm thấy trang</p>
          <h1 className="mt-2 max-w-2xl font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--fg)] md:text-4xl">
            Trang bạn tìm không tồn tại hoặc đã di chuyển
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[var(--muted)]">
            Hãy quay lại trang chủ, tra cứu trong từ điển thuật ngữ hoặc chọn trực tiếp một trong 6 chặng của chuỗi giá trị cà phê bên dưới.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold text-white transition-colors"
              style={{ background: "var(--cta)" }}
            >
              <ArrowLeft className="size-4" />
              Về trang chủ
            </Link>
            <Link href="/kien-thuc/" className="chip-pill font-medium">
              Tất cả bài viết
            </Link>
            <Link href="/tu-dien/" className="chip-pill font-medium">
              Từ điển cà phê
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 pb-16">
        <p className="t-eyebrow">Điều hướng nhanh</p>
        <h2 className="mt-1 font-display text-[20px] font-semibold text-[var(--fg)] md:text-[24px]">
          6 chặng chuỗi giá trị cà phê
        </h2>
        <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar) => (
            <Link
              key={pillar.slug}
              href={`/chuyen-muc/${pillar.slug}/`}
              className="group block border-t pt-4"
              style={{ borderColor: "var(--line)" }}
            >
              <div className="flex items-baseline justify-between">
                <span
                  className="font-display text-[22px] font-medium tabular-nums"
                  style={{ color: "var(--forest-ink)" }}
                >
                  {pillar.stage}
                </span>
                <ArrowUpRight className="size-4 text-[var(--muted)] group-hover:text-[var(--accent)]" />
              </div>
              <p className="mt-2 font-display text-[16.5px] font-semibold text-[var(--fg)] group-hover:text-[var(--accent)]">
                {pillar.name}
              </p>
              <p className="mt-1 text-[14px] leading-relaxed text-[var(--muted)]">
                {pillar.tagline}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
