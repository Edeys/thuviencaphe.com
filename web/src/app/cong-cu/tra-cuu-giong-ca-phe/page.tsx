import type { Metadata } from "next";
import Link from "next/link";
import VarietyLookup from "@/components/ui/VarietyLookup";
import EditorialBreadcrumb from "@/components/EditorialBreadcrumb";
import JsonLd from "@/components/seo/JsonLd";
import {
  buildBreadcrumbSchema,
  buildWebApplicationSchema,
} from "@/lib/schema";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_DESC =
  "Tra cứu và so sánh giống cà phê Việt Nam (TR4, TR9, TR11, TR14, TRS1, Xanh lùn, Catimor, THA1) theo loài, cách nhân giống, vùng trồng và nguồn đối chiếu.";

export const metadata: Metadata = {
  title: "Bảng tra cứu giống cà phê Việt Nam",
  description: PAGE_DESC,
  alternates: { canonical: "/cong-cu/tra-cuu-giong-ca-phe/" },
  openGraph: {
    title: `Bảng tra cứu giống cà phê Việt Nam | ${SITE_NAME}`,
    description: PAGE_DESC,
    url: `${SITE_URL}/cong-cu/tra-cuu-giong-ca-phe/`,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `Bảng tra cứu giống cà phê Việt Nam | ${SITE_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Bảng tra cứu giống cà phê Việt Nam | ${SITE_NAME}`,
    description: PAGE_DESC,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function VarietyLookupPage() {
  const path = "/cong-cu/tra-cuu-giong-ca-phe/";
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "Chặng 01: Cây & Vùng trồng", path: "/chuyen-muc/cay-va-vung-trong/" },
    { name: "Bảng tra cứu giống cà phê Việt Nam", path },
  ]);
  const appSchema = buildWebApplicationSchema({
    name: `Bảng tra cứu giống cà phê Việt Nam — ${SITE_NAME}`,
    description: PAGE_DESC,
    path,
    applicationCategory: "ReferenceApplication",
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
              { label: "Cây & Vùng trồng", href: "/chuyen-muc/cay-va-vung-trong/" },
              { label: "Tra cứu giống cà phê", href: path },
            ]}
          />

          <div className="mt-5 max-w-3xl">
            <p className="t-eyebrow">Công cụ tra cứu · Chặng 01</p>
            <h1 className="mt-2 font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--fg)] md:text-4xl">
              Bảng tra cứu giống cà phê Việt Nam
            </h1>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--muted)]">
              Lọc nhanh theo loài (Robusta, Arabica), phương pháp nhân giống và trạng thái xác minh hồ sơ nguồn. Mỗi dòng đều tách rõ mã chính thức khỏi tên gọi dân gian trên thị trường.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Filterable & Sortable Table */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <VarietyLookup />
      </section>

      {/* Editorial Reading Guide */}
      <section className="border-t" style={{ borderColor: "var(--line)" }}>
        <div className="mx-auto max-w-6xl px-4 py-12 pb-16">
          <div className="prose-body max-w-3xl space-y-6">
            <h2>Cách dùng bảng tra cứu khi chọn cây giống hoặc đọc hồ sơ lô</h2>
            <p>
              Bảng trên tổng hợp hồ sơ nền cho các nhóm giống phổ biến tại Việt Nam, bắt đầu từ câu hỏi cốt lõi trong bài{" "}
              <Link href="/bai-viet/giong-ca-phe-robusta-va-vung-trong-tay-nguyen/">
                cà phê vối ở Tây Nguyên và cách đọc tên giống
              </Link>
              : cây được nhân từ chồi vô tính hay gieo từ hạt, và tên gọi đó là mã công nhận hay tên dân gian.
            </p>
            <p>
              Để đối chiếu sâu giữa ba vật liệu phổ biến nhất khi tái canh Robusta, đọc thêm bài{" "}
              <Link href="/bai-viet/giong-ca-phe-tr4-tr9-trs1-wasi/">
                so sánh giống cà phê TR4, TR9 và TRS1 của WASI
              </Link>
              . Nếu gặp nguồn chào bán cây tán thấp gắn tên địa phương, kiểm tra quy trình xác minh nguồn chồi trong bài{" "}
              <Link href="/bai-viet/giong-ca-phe-xanh-lun/">
                giống cà phê Xanh lùn là gì và cách tra nguồn
              </Link>
              .
            </p>
            <p>
              <em>Lưu ý giới hạn:</em> Năng suất, khả năng kháng bệnh và cảm quan trong tách biến động mạnh theo đất, nước tưới, mật độ tán che và sơ chế sau thu hoạch. Bảng tra cứu không thay thế chứng nhận vườn cây đầu dòng hay khảo nghiệm tại địa phương.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
