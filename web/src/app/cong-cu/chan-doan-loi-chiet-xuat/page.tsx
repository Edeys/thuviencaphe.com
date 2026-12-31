import type { Metadata } from "next";
import Link from "next/link";
import ExtractionCompass from "@/components/ui/ExtractionCompass";
import EditorialBreadcrumb from "@/components/EditorialBreadcrumb";
import JsonLd from "@/components/seo/JsonLd";
import {
  buildBreadcrumbSchema,
  buildWebApplicationSchema,
} from "@/lib/schema";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_DESC =
  "Chẩn đoán nguyên nhân cà phê bị chua gắt, đắng chát, nhạt mỏng hay chảy lệch dòng cho phin, Espresso, Cold Brew và V60 kèm máy tính hiệu suất EY%.";

export const metadata: Metadata = {
  title: "Công cụ chẩn đoán lỗi chiết xuất cà phê",
  description: PAGE_DESC,
  alternates: { canonical: "/cong-cu/chan-doan-loi-chiet-xuat/" },
  openGraph: {
    title: `Công cụ chẩn đoán lỗi chiết xuất cà phê | ${SITE_NAME}`,
    description: PAGE_DESC,
    url: `${SITE_URL}/cong-cu/chan-doan-loi-chiet-xuat/`,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `Công cụ chẩn đoán lỗi chiết xuất cà phê | ${SITE_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Công cụ chẩn đoán lỗi chiết xuất cà phê | ${SITE_NAME}`,
    description: PAGE_DESC,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function ExtractionDiagnosticPage() {
  const path = "/cong-cu/chan-doan-loi-chiet-xuat/";
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "Chặng 05: Pha chế & Chiết xuất", path: "/chuyen-muc/pha-che-va-chiet-xuat/" },
    { name: "Chẩn đoán lỗi chiết xuất", path },
  ]);
  const appSchema = buildWebApplicationSchema({
    name: `Công cụ chẩn đoán lỗi chiết xuất cà phê — ${SITE_NAME}`,
    description: PAGE_DESC,
    path,
    applicationCategory: "UtilitiesApplication",
  });

  return (
    <div style={{ background: "var(--bg)" }}>
      <JsonLd data={breadcrumb} />
      <JsonLd data={appSchema} />

      {/* Airy White Editorial Masthead */}
      <section className="border-b" style={{ borderColor: "var(--line)" }}>
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-6 md:pt-8">
          <EditorialBreadcrumb
            items={[
              { label: "Trang chủ", href: "/" },
              { label: "Pha chế & Chiết xuất", href: "/chuyen-muc/pha-che-va-chiet-xuat/" },
              { label: "Chẩn đoán lỗi chiết xuất", href: path },
            ]}
          />

          <div className="mt-5 max-w-3xl">
            <p className="t-eyebrow">Công cụ thực hành · Chặng 05</p>
            <h1 className="mt-2 font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--fg)] md:text-4xl">
              Công cụ chẩn đoán lỗi chiết xuất cà phê
            </h1>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--muted)]">
              Chọn dụng cụ pha, tốc độ dòng chảy và cảm giác vị nổi bật nhất trong tách để khoanh vùng nguyên nhân — ưu tiên thay đổi đúng một biến số ở mỗi lần thử lại.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Compass + EY% Calculator */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <ExtractionCompass />
      </section>

      {/* Reference Guide */}
      <section className="border-t" style={{ borderColor: "var(--line)" }}>
        <div className="mx-auto max-w-6xl px-4 py-12 pb-16">
          <div className="prose-body max-w-3xl space-y-6">
            <h2>Ba nền tảng đứng sau mọi bước chỉnh pha</h2>
            <p>
              Khi tách cà phê có vị chua gắt hay chát khô, bước đầu tiên là hiểu ranh giới giữa độ đậm (TDS%) và{" "}
              <Link href="/bai-viet/hieu-suat-chiet-xuat-ca-phe/">
                hiệu suất chiết xuất (Extraction Yield — EY%)
              </Link>
              . Thay đổi lượng nước sau khi pha chỉ sửa độ đậm, còn thay đổi cỡ xay và thời gian tiếp xúc mới dịch chuyển hiệu suất chiết xuất.
            </p>
            <p>
              Với đa số người pha tại nhà, thao tác tạo khác biệt nhanh nhất nằm ở việc{" "}
              <Link href="/bai-viet/chinh-co-xay-ca-phe/">
                chỉnh cỡ xay cà phê theo tốc độ dòng chảy
              </Link>
              . Nếu đã điều chỉnh cỡ xay và tỷ lệ hợp lý nhưng tách vẫn phẳng vị hoặc mất cân bằng chua – ngọt, hãy kiểm tra lại{" "}
              <Link href="/bai-viet/nuoc-pha-ca-phe-tds-do-cung-do-kiem/">
                độ cứng và độ kiềm của nước pha cà phê
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
