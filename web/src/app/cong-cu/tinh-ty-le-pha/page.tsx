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
              Chuẩn hóa lượng bột, nước ủ nở (bloom), nhiệt độ và thời gian cho Phin Việt Nam, Cold Brew, V60, Espresso — kèm bảng ước tính thu hồi nhân xanh &amp; diện tích giàn phơi cho xưởng sơ chế.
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
            <h2>1. Vì sao nên cân theo tỷ lệ khối lượng thay vì đong muỗng?</h2>
            <p>
              Cùng một muỗng cà phê bột, hạt <Link href="/bai-viet/fine-robusta-la-gi/">Fine Robusta</Link> rang vừa nặng hơn đáng kể so với hạt Arabica rang đậm xốp. Khi chuẩn hóa theo tỷ lệ <strong>gram bột : gram nước</strong>, bạn có thể lặp lại hương vị ổn định mỗi sáng và điều chỉnh chính xác từng biến số khi pha <Link href="/bai-viet/ca-phe-moc-va-cach-phan-biet/">cà phê rang mộc</Link>.
            </p>
            <p>
              Thông thường, bã cà phê sau khi lọc giữ lại lượng nước xấp xỉ <strong>1,8–2,0 lần khối lượng bột khô</strong>. Vì vậy khi pha 25 g bột phin với 100 g nước nóng (tỷ lệ 1:4), lượng nước cốt nhỏ xuống ly sẽ vào khoảng 50–55 ml. Xem thêm hướng dẫn chi tiết cỡ xay và hóa học nước trong bài{" "}
              <Link href="/bai-viet/cach-pha-ca-phe-phin-va-cold-brew-chuan-ty-le/">
                Cách pha cà phê phin &amp; Cold Brew chuẩn tỷ lệ
              </Link>
              .
            </p>

            <h2>2. Nguyên tắc đọc bảng quy đổi quả tươi → nhân xanh tại xưởng</h2>
            <p>
              Tỷ lệ quy đổi giữa quả chín tươi và nhân xanh khô (~11–12% ẩm) không cố định cho mọi vườn. Ở Tây Nguyên, các giống <Link href="/bai-viet/giong-ca-phe-robusta-va-vung-trong-tay-nguyen/">Robusta vô tính (TR4, TR9, Xanh lùn)</Link> chăm sóc tốt, hái chín đều thường đạt khoảng <strong>4,2–4,7 kg tươi cho 1 kg nhân xanh</strong>; trong khi quả non, vỏ dày hoặc thiếu nước giai đoạn nuôi nhân có thể lên trên 5,0 kg tươi/kg nhân.
            </p>
            <p>
              Diện tích giàn phơi ước tính trong công cụ dựa trên mật độ rải an toàn để hạn chế lên men tự phát và nguy cơ <Link href="/tu-dien/#ota">độc tố nấm mốc OTA</Link>. Tham khảo thêm cơ chế truyền ẩm của ba phương pháp trong bài{" "}
              <Link href="/bai-viet/giai-phau-qua-ca-phe-va-co-che-so-che/">
                Giải phẫu quả cà phê &amp; Natural, Honey, Washed
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
