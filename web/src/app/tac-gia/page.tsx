import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { AUTHORS } from "@/data/authors";
import {
  buildAboutPageSchema,
  buildBreadcrumbSchema,
  buildFounderPersonSchema,
} from "@/lib/schema";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_DESC =
  "Tìm hiểu người xây dựng Thư Viện Cà Phê, cách chọn nguồn, ghi nhận ví dụ tính toán, ảnh minh họa và trạng thái rà soát chuyên môn của mỗi bài.";

export const metadata: Metadata = {
  title: "Nguyên tắc biên tập & Tác giả",
  description: PAGE_DESC,
  alternates: { canonical: "/tac-gia/" },
  openGraph: {
    title: `Nguyên tắc biên tập & Tác giả | ${SITE_NAME}`,
    description: PAGE_DESC,
    url: `${SITE_URL}/tac-gia/`,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `Nguyên tắc biên tập & Tác giả | ${SITE_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Nguyên tắc biên tập & Tác giả | ${SITE_NAME}`,
    description: PAGE_DESC,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function EditorialPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "Nguyên tắc biên tập & Tác giả", path: "/tac-gia/" },
  ]);
  const aboutSchema = buildAboutPageSchema();
  const founderSchema = buildFounderPersonSchema();
  const profiles = Object.values(AUTHORS);

  return (
    <div style={{ background: "var(--bg)" }}>
      <JsonLd data={breadcrumb} />
      <JsonLd data={aboutSchema} />
      <JsonLd data={founderSchema} />

      {/* Airy White Editorial Masthead */}
      <section className="border-b" style={{ borderColor: "var(--line)" }}>
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-6 md:pt-8">
          <nav aria-label="breadcrumb" className="text-[14px] text-[var(--muted)]">
            <Link href="/" className="hover:underline">
              Trang chủ
            </Link>
            <span aria-hidden="true"> › </span>
            <span style={{ color: "var(--fg)" }}>Nguyên tắc biên tập</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <p className="t-eyebrow">Thư Viện Cà Phê</p>
            <h1 className="mt-2 font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--fg)] md:text-4xl">
              Nguyên tắc biên tập &amp; đối chiếu nguồn
            </h1>
            <p className="mt-4 text-[16.5px] leading-[1.68] text-[var(--muted)]">
              Thư Viện Cà Phê hướng tới việc trở thành tài liệu tra cứu tiếng Việt đáng tin cậy cho người uống cà phê, thợ rang, barista lẫn nhà sản xuất Tây Nguyên — đặt tính chính xác và khả năng đối chiếu lên trên ngôn từ quảng cáo.
            </p>
            <p
              className="t-meta mt-5 border-t pt-4"
              style={{ borderColor: "var(--line)" }}
            >
              Ban biên tập Thư Viện Cà Phê • Cập nhật 2026-12-31
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 pb-16">
        {/* Hairline Editorial & Field Author Profiles */}
        <section className="mb-10 max-w-3xl" aria-labelledby="authors-heading">
          <p className="t-eyebrow">Giới thiệu</p>
          <h2
            id="authors-heading"
            className="mt-1.5 font-display text-[20px] font-semibold text-[var(--fg)] md:text-[24px]"
          >
            Người xây dựng thư viện
          </h2>
          <div
            className="mt-4 divide-y border-y"
            style={{ borderColor: "var(--line)" }}
          >
            {profiles.map((profile) => (
              <div
                key={profile.id}
                id={profile.id}
                className="scroll-mt-24 py-5"
                style={{ borderColor: "var(--line)" }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-[17px] font-semibold text-[var(--fg)]">
                    {profile.name}
                  </h3>
                  <span
                    className="font-heading text-[11.5px] font-semibold uppercase tracking-[0.14em]"
                    style={{ color: "var(--forest-ink)" }}
                  >
                    {profile.type === "Person"
                      ? "Sáng lập"
                      : "Biên tập"}
                  </span>
                </div>
                <p className="t-meta mt-0.5">{profile.role}</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--muted)]">
                  {profile.bio}
                </p>
                <p className="mt-1.5 text-[13.5px] font-medium text-[var(--fg)]">
                  {profile.credentials}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="prose-body max-w-3xl space-y-6">
          <h2>1. Thứ bậc nguồn tài liệu ưu tiên</h2>
          <ul>
            <li>
              <strong>Tiêu chuẩn &amp; quy phạm quốc tế/quốc gia:</strong> Codex Alimentarius / FAO (phòng ngừa OTA), CQI (Fine Robusta Standards), SCA (giao thức cupping &amp; nước pha), Trung tâm Khuyến nông Quốc gia / Bộ NN&amp;PTNT.
            </li>
            <li>
              <strong>Sách chuyên khảo &amp; nghiên cứu phản biện:</strong> Incaper (<em>Conilon Coffee</em>), Elsevier (<em>The Craft and Science of Coffee</em>), các bài báo bình duyệt mở (như Münchow et al., 2020 về màu rang và cảm quan).
            </li>
            <li>
              <strong>Thực tế sản xuất tại Việt Nam:</strong> Ghi chép thực địa theo vùng, giống, nhiệt độ và thời vụ — luôn nêu rõ giới hạn áp dụng thay vì khái quát hóa tùy tiện.
            </li>
          </ul>

          <h2>2. Cách đọc trạng thái rà soát</h2>
          <ul>
            <li><em>Chờ rà soát</em> nghĩa là bài còn chờ người có chuyên môn kiểm tra hoặc chờ thử thực tế theo nội dung ghi cạnh tên tác giả. Bạn có thể mở từng nguồn ở cuối bài để đối chiếu.</li>
            <li>Với công thức pha, chúng tôi ghi rõ phần nào lấy từ nhà rang và phần nào đã điều chỉnh. Bảng tính mẫu giúp bạn kiểm tra cách tính trước khi ghi số đo của mình.</li>
            <li>Thư viện có sử dụng AI để hỗ trợ soạn thảo và đối chiếu tài liệu. Ảnh tạo bằng AI được chú thích trong bài và chỉ dùng để minh họa. Việc đối chiếu tài liệu bằng AI không thay thế xác nhận của chuyên gia.</li>
          </ul>

          <h2>3. Định hướng kỹ thuật &amp; dữ liệu mở</h2>
          <p>
            Toàn bộ chuyên mục được xuất dưới dạng HTML tĩnh gọn nhẹ để tốc độ tải nhanh trên mạng di động và dễ lập chỉ mục. Xem thêm{" "}
            <Link href="/chinh-sach/">
              chính sách quyền riêng tư, miễn trừ chuyên môn và liên hệ đính chính
            </Link>
            .
          </p>
        </div>

        {/* Grounded Highland Green Anchor at Bottom */}
        <div className="brand-banner mt-12 flex flex-col gap-5 rounded-2xl p-7 md:flex-row md:items-center md:justify-between md:p-9">
          <div className="max-w-2xl">
            <p
              className="font-heading text-[12px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--on-forest-muted)" }}
            >
              Khám phá thư viện
            </p>
            <h2 className="mt-2 font-display text-[20px] font-semibold leading-snug text-white md:text-[24px]">
              Đọc tuần tự theo 6 chặng của chuỗi giá trị cà phê
            </h2>
            <p
              className="mt-2 text-[14.5px] leading-relaxed"
              style={{ color: "var(--on-forest-muted)" }}
            >
              Từ giống cây và thổ nhưỡng Tây Nguyên đến sơ chế, Fine Robusta, rang mộc, pha phin và cảm quan.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/#chuoi-gia-tri"
              className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold text-white transition-colors"
              style={{ background: "var(--cta)" }}
            >
              Chuỗi giá trị 01 → 06
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/kien-thuc/"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Tất cả bài viết
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
