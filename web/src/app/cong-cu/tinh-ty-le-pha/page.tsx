import type { Metadata } from "next";
import Link from "next/link";
import CoffeeCalculator from "@/components/ui/CoffeeCalculator";
import JsonLd from "@/components/seo/JsonLd";
import {
  buildBreadcrumbSchema,
  buildWebApplicationSchema,
} from "@/lib/schema";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_DESC =
  "Tính nhanh tỷ lệ pha cà phê phin, Cold Brew, V60, Espresso theo khối lượng gam và ước tính quy đổi cà phê quả tươi sang thóc, nhân xanh cho xưởng sơ chế.";

export const metadata: Metadata = {
  title: "Máy tính tỷ lệ pha & Quy đổi tươi – nhân",
  description: PAGE_DESC,
  alternates: { canonical: "/cong-cu/tinh-ty-le-pha/" },
  openGraph: {
    title: `Máy tính tỷ lệ pha & Quy đổi tươi – nhân | ${SITE_NAME}`,
    description: PAGE_DESC,
    url: `${SITE_URL}/cong-cu/tinh-ty-le-pha/`,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `Máy tính tỷ lệ pha cà phê & Quy đổi tươi nhân | ${SITE_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Máy tính tỷ lệ pha & Quy đổi tươi – nhân | ${SITE_NAME}`,
    description: PAGE_DESC,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function BrewCalculatorPage() {
  const path = "/cong-cu/tinh-ty-le-pha/";
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "Công cụ tính tỷ lệ pha & tươi – nhân", path },
  ]);
  const appSchema = buildWebApplicationSchema({
    name: `Máy tính tỷ lệ pha cà phê & Quy đổi tươi – nhân — ${SITE_NAME}`,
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
          <nav aria-label="breadcrumb" className="text-[14px] text-[var(--muted)]">
            <Link href="/" className="hover:underline">
              Trang chủ
            </Link>
            <span aria-hidden="true"> › </span>
            <span style={{ color: "var(--fg)" }}>
              Công cụ tính tỷ lệ pha &amp; quy đổi tươi – nhân
            </span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <p className="t-eyebrow">Công cụ thực hành · Miễn phí</p>
            <h1 className="mt-2 font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--fg)] md:text-4xl">
              Máy tính tỷ lệ pha cà phê &amp; quy đổi tươi sang nhân xanh
            </h1>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--muted)]">
              Nhập lượng bột để tính nước pha hoặc lượng espresso cần thu. Chọn quy đổi quả tươi để ước tính khối lượng nhân, số bao và diện tích giàn theo giả định hiển thị.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Calculator */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <CoffeeCalculator />
      </section>

      {/* Editorial Reference Guide */}
      <section
        className="border-t"
        style={{ borderColor: "var(--line)" }}
      >
        <div className="mx-auto max-w-6xl px-4 py-12 pb-16">
          <div className="prose-body max-w-3xl space-y-6">
            <h2>Cân nước vào hay cà phê ra?</h2>
            <p>
              Với <Link href="/bai-viet/cach-pha-ca-phe-phin-ngon-chuan-ty-le/">phin nhỏ</Link>, 25 g bột ở tỷ lệ 1:4
              cần 100 g nước, gồm 30 g để ủ và 70 g rót tiếp. Nếu bã và dụng cụ giữ
              lại tương đương 1,9 g nước mỗi gam bột, ước tính thu 52,5 g cốt. Hãy cân
              phần cốt thực tế trước khi thêm sữa hay đá.
            </p>
            <p>
              Khi <Link href="/bai-viet/cach-pha-cold-brew-tai-nha/">pha Cold Brew</Link>, 50 g bột ở tỷ lệ
              1:8 cần 400 g nước ngâm. Nước thêm vào ly sau lọc được tính riêng.
              Với espresso, 18 g bột ở tỷ lệ 1:2,2 đặt mục tiêu 39,6 g dịch trong tách.
              Xem thêm <Link href="/bai-viet/cach-pha-ca-phe-phin-va-cold-brew-chuan-ty-le/">bảng tỷ lệ pha theo khối lượng</Link>.
            </p>
            <h2>Kiểm tra số thu hồi của một lô quả</h2>
            <p>
              Ví dụ 900 kg quả tươi chia cho 4,5 kg tươi mỗi kg nhân được 200 kg nhân,
              tương đương 22,22% khối lượng đầu vào. Nếu đóng bao 60 kg, cần 3 bao
              đầy và một bao 20 kg. Tỷ lệ thay đổi theo
              {" "}<Link href="/bai-viet/thu-hoach-ca-phe-do-chin-va-brix/">độ chín và cách tuyển quả</Link>.
            </p>
            <p>
              Các hệ số mẫu chỉ minh họa cách tính. Máy không đo hay hiệu chỉnh độ ẩm.
              Hãy đối chiếu cân thực tế ở từng <Link href="/bai-viet/giai-phau-qua-ca-phe-va-co-che-so-che/">phương pháp sơ chế</Link>.
              Diện tích giàn là giả định lập kế hoạch, không phải định mức phơi an toàn.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
