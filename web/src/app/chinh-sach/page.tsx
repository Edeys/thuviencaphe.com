import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import EditorialBreadcrumb from "@/components/EditorialBreadcrumb";
import { buildBreadcrumbSchema } from "@/lib/schema";
import {
  DEFAULT_OG_IMAGE,
  SITE_CONTACT_EMAIL,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

const PAGE_DESC =
  "Chính sách quyền riêng tư, miễn trừ trách nhiệm nông học – thực phẩm, quy trình tiếp nhận đính chính và thông tin liên hệ biên tập Thư Viện Cà Phê.";

export const metadata: Metadata = {
  title: "Chính sách, Đính chính & Liên hệ",
  description: PAGE_DESC,
  alternates: { canonical: "/chinh-sach/" },
  openGraph: {
    title: `Chính sách, Đính chính & Liên hệ | ${SITE_NAME}`,
    description: PAGE_DESC,
    url: `${SITE_URL}/chinh-sach/`,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `Chính sách, Đính chính & Liên hệ | ${SITE_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Chính sách, Đính chính & Liên hệ | ${SITE_NAME}`,
    description: PAGE_DESC,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function PolicyPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "Chính sách & Liên hệ", path: "/chinh-sach/" },
  ]);

  return (
    <div style={{ background: "var(--bg)" }}>
      <JsonLd data={breadcrumb} />

      {/* Airy White Editorial Masthead */}
      <section className="border-b" style={{ borderColor: "var(--line)" }}>
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-6 md:pt-8">
          <EditorialBreadcrumb
            items={[
              { label: "Trang chủ", href: "/" },
              { label: "Chính sách & Liên hệ", href: "/chinh-sach/" },
            ]}
          />

          <div className="mt-5 max-w-[68ch]">
            <p className="t-eyebrow">Minh bạch &amp; Tin cậy</p>
            <h1 className="mt-2 font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--fg)] md:text-4xl">
              Chính sách quyền riêng tư, đính chính &amp; liên hệ
            </h1>
            <p className="mt-3 text-[16px] leading-[1.68] text-[var(--muted)]">
              Minh bạch cách vận hành website, giới hạn áp dụng số liệu kỹ thuật thực địa, quyền trích dẫn lại và kênh tiếp nhận phản hồi đính chính.
            </p>
            <p
              className="t-meta mt-5 border-t pt-4 tabular-nums"
              style={{ borderColor: "var(--line)" }}
            >
              {SITE_NAME} · Cập nhật lần cuối 2026-12-31
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 pb-16">
        <div className="prose-body max-w-[68ch] space-y-6">
          <h2>1. Chính sách quyền riêng tư</h2>
          <p>
            {SITE_NAME} hoạt động như một chuyên trang tra cứu tri thức mở. Website không yêu cầu đăng ký tài khoản để đọc bài, không thu thập dữ liệu nhạy cảm của độc giả và lưu tùy chọn giao diện sáng/tối (<code>tvcp-theme</code>) cục bộ trên trình duyệt của bạn.
          </p>
          <p>
            Để đo lường lưu lượng truy cập và cải thiện nội dung, website dùng <strong>Google Analytics 4</strong> (Google LLC) trên bản production. GA4 dùng cookie và mã nhận diện ẩn danh để ghi nhận lượt xem trang, nguồn truy cập, loại thiết bị và trình duyệt; dữ liệu được xử lý theo chính sách của Google và không dùng để xác định danh tính cá nhân. Bạn có thể chặn cookie, dùng chế độ duyệt riêng tư hoặc cài tiện ích trình duyệt chặn Google Analytics để không bị đo lường.
          </p>

          <h2>2. Miễn trừ trách nhiệm chuyên môn &amp; thực địa</h2>
          <ul>
            <li>
              <strong>Nông học, sơ chế &amp; an toàn thực phẩm:</strong> Mọi thông số nhiệt độ, độ ẩm, độ Brix, pH dịch lên men hay mốc thời gian phơi sấy chỉ mang tính tham chiếu theo điều kiện nêu rõ trong bài. Nhà sản xuất cần thử nghiệm ở quy mô nhỏ (pilot) và tuân thủ quy chuẩn an toàn thực phẩm/OTA tại cơ sở của mình.
            </li>
            <li>
              <strong>Sức khỏe &amp; caffeine:</strong> Các nội dung về caffeine hoặc thành phần hóa học trong cà phê chỉ phục vụ mục đích tham khảo kiến thức phổ thông, không thay thế tư vấn y tế cá nhân.
            </li>
          </ul>

          <h2>3. Quy trình đính chính &amp; cập nhật nội dung</h2>
          <p>
            Khi có tiêu chuẩn mới (từ SCA, CQI, FAO/Codex hoặc Bộ NN&amp;PTNT) hoặc phát hiện sai sót về số liệu, công thức, trích dẫn, ban biên tập sẽ đối chiếu lại nguồn gốc, chỉnh sửa trực tiếp trong bài và cập nhật ngày <em>Cập nhật lần cuối</em> một cách minh bạch.
          </p>

          <h2>4. Bản quyền &amp; trích dẫn lại</h2>
          <p>
            Bạn được phép trích dẫn ngắn nội dung, bảng đối chiếu hoặc sơ đồ của {SITE_NAME} cho mục đích học tập và trao đổi chuyên môn với điều kiện ghi rõ nguồn kèm liên kết về bài gốc. Không sao chép toàn văn tự động hoặc phát hành lại vì mục đích thương mại khi chưa có đồng ý bằng văn bản.
          </p>

          <h2>5. Liên hệ ban biên tập</h2>
          <p>
            Mọi góp ý chuyên môn, đề xuất đính chính nguồn tài liệu hoặc trao đổi hợp tác rà soát học thuật (R Grader, Q Grader, kỹ sư nông học), vui lòng gửi về:{" "}
            <a href={`mailto:${SITE_CONTACT_EMAIL}`}>{SITE_CONTACT_EMAIL}</a>.
          </p>
        </div>

        {/* Hairline Cross-Links */}
        <nav
          aria-label="Liên kết biên tập liên quan"
          className="mt-12 max-w-[68ch] divide-y border-y"
          style={{ borderColor: "var(--line)" }}
        >
          {[
            {
              href: "/tac-gia/",
              label: "Nguyên tắc biên tập & người xây dựng thư viện",
            },
            {
              href: "/kien-thuc/",
              label: "Mục lục chuyên mục & toàn bộ bài viết",
            },
            {
              href: "/tu-dien/",
              label: "Từ điển thuật ngữ cà phê Việt – Anh",
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center justify-between gap-4 py-3.5 text-[14.5px] font-medium text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
              style={{ borderColor: "var(--line)" }}
            >
              <span>{item.label}</span>
              <ArrowRight
                className="size-4 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                aria-hidden="true"
              />
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
