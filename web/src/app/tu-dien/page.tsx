import type { Metadata } from "next";
import Link from "next/link";
import GlossaryBrowser from "@/components/ui/GlossaryBrowser";
import JsonLd from "@/components/seo/JsonLd";
import { GLOSSARY_TERMS } from "@/data/glossary";
import { buildBreadcrumbSchema, buildGlossarySchema } from "@/lib/schema";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_DESC = `Tra cứu nhanh ${GLOSSARY_TERMS.length} thuật ngữ cốt lõi về giải phẫu quả, sơ chế, lên men, hóa học rang, chiết xuất và tiêu chuẩn Fine Robusta tại Việt Nam.`;

export const metadata: Metadata = {
  title: "Từ điển Thuật ngữ Cà phê",
  description: PAGE_DESC,
  alternates: { canonical: "/tu-dien/" },
  openGraph: {
    title: `Từ điển Thuật ngữ Cà phê | ${SITE_NAME}`,
    description: PAGE_DESC,
    url: `${SITE_URL}/tu-dien/`,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `Từ điển Thuật ngữ Cà phê | ${SITE_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Từ điển Thuật ngữ Cà phê | ${SITE_NAME}`,
    description: PAGE_DESC,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function GlossaryPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "Từ điển cà phê", path: "/tu-dien/" },
  ]);

  const schema = buildGlossarySchema(GLOSSARY_TERMS);

  return (
    <div style={{ background: "var(--bg)" }}>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={schema} />

      {/* Airy White Editorial Masthead */}
      <section className="border-b" style={{ borderColor: "var(--line)" }}>
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-6 md:pt-8">
          <nav aria-label="breadcrumb" className="text-[14px] text-[var(--muted)]">
            <Link href="/" className="hover:underline">
              Trang chủ
            </Link>
            <span aria-hidden="true"> › </span>
            <span style={{ color: "var(--fg)" }}>Từ điển cà phê</span>
          </nav>

          <div className="mt-5 max-w-2xl">
            <p className="t-eyebrow">Thuật ngữ chuẩn hóa</p>
            <h1 className="mt-2 font-display text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--fg)] md:text-4xl">
              Từ điển cà phê ({GLOSSARY_TERMS.length} khái niệm cốt lõi)
            </h1>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--muted)]">
              Định nghĩa ngắn gọn, thuật ngữ tiếng Anh đối chiếu, công thức hóa học khi cần và đường dẫn thẳng về bài giải thích chuyên sâu.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4 py-8 pb-16">
        <GlossaryBrowser />
      </div>
    </div>
  );
}
