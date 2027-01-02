# AGENTS.md — LUẬT VẬN HÀNH & BẢO VỆ THIẾT KẾ `THUVIENCAPHE.COM`

> **Tài liệu bắt buộc đọc đầu tiên** trước khi bất kỳ AI agent hoặc biên tập viên nào sửa code, giao diện, nội dung hoặc cấu hình SEO trong kho `F:\Thuviencaphe.com\`.

---

## 1. Nhận diện kho & Tách biệt dự án

- **Kho này (`F:\Thuviencaphe.com\web\`)** là chuyên trang blog tri thức cà phê thuần chữ **Next.js 15 + Tailwind CSS v4 + MDX (`next-mdx-remote/rsc`) + Static Export (`output: "export"`, `trailingSlash: true`)**.
- **TÁCH BIỆT HOÀN TOÀN** với kho anh em `F:\Khóa Học Cà Phê\web\` (dùng Astro / Obsidian Workspace). **TUYỆT ĐỐI KHÔNG** đem kiến trúc Astro, Starlight, CSS Obsidian, hay script từ kho `Khóa Học Cà Phê` sang `Thuviencaphe.com`.
- **Thư mục / File CẤM CHẠM** (trừ khi người dùng ra lệnh đích danh):
  - `F:\Thuviencaphe.com\prototype\` (bản mẫu lịch sử: `atlas.html`, `monograph.html`, `flagship.html`, `index.html`)
  - `F:\Thuviencaphe.com\scripts\deploy*.py` (kịch bản đẩy hosting thật)

---

## 2. 10 LUẬT CỨNG BẤT KHẢ XÂM PHẠM (PHÁ LÀ FAIL `npm run check`)

1. **Thuần chữ & Static Export (`output: "export"`, `trailingSlash: true`)**
   - Giữ `output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }` trong `web/next.config.ts`.
   - **CẤM:** `three`, `@types/three`, `@react-three/*`, WebGL, `<canvas>`, `/lab-3d`, `src/components/labs`, hoặc di cư sang Astro/SSR.
   - Không dùng `useSearchParams()` từ `next/navigation` (phải đọc `window.location.search` trong `useEffect` để tương thích static export).
   - Không dùng `next start`; kiểm tra bản tĩnh luôn phục vụ trực tiếp từ `web/out/`.

2. **Typography bất biến (chuẩn `dautudatnongnghiep.com`)**
   - Chỉ nạp và sử dụng **2 họ font**: `Lexend` (400–700, tiêu đề/display/eyebrow) và `Roboto` (400–700, thân bài/UI) qua `next/font/google` trong `web/src/app/layout.tsx`.
   - **CẤM:** Serif (`Newsreader`, `Lora`, `Merriweather`, `Georgia`), `Montserrat`, chữ viết hoa dày đặc ở H1/H2.
   - **KHÓA CỨNG kích thước cốt lõi trong `globals.css`:**
     - `body` & `.prose-body`: `15.5px / 1.75`
     - Header sticky (`SiteHeader.tsx`): cao `60px` (`61px` kèm viền `1px`), container `max-w-7xl`
     - H1 bài viết: `26px` (mobile) / `36px` (`md:text-4xl` desktop)
     - H2 trong `.prose-body`: `18px` (mobile) / `26px` (desktop `>= 768px`)
     - H3 trong `.prose-body`: `15px` (mobile) / `18px` (desktop `>= 768px`)

3. **Bảng màu thương hiệu Cà Phê Việt Nam (`web/src/app/globals.css`)**
   - Mọi màu sắc trong component JSX/TSX **bắt buộc** dùng CSS variables: `--bg`, `--surface`, `--surface-2`, `--card`, `--fg`, `--muted`, `--line`, `--accent`, `--accent-hover`, `--accent-bg`, `--cta`, `--cta-hover`, `--forest`, `--forest-2`, `--forest-ink`, `--on-forest-muted`, `--verified`.
   - **Tương phản Dark Mode (`:root[data-theme="dark"]`, nền `#121110`):** Khi viết chữ hoặc viền mảnh màu xanh lá trên nền `--bg`/`--surface`, **LUÔN dùng `var(--forest-ink)`** (`#16382b` ở Light / `#74cf9f` ở Dark), KHÔNG dùng `var(--forest)`.
   - **CẤM:** Xanh dương bất động sản (`#005ce6`, `#0d4599`), nâu bùn cũ (`#5c3a21`), hoặc hardcode hex màu tùy tiện trong JSX (ngoại trừ màu trắng `#ffffff` trên nền `--forest`/`--cta`).

4. **Quy tắc Layout Phương án A — Tạp chí Tối Giản (đã chốt cứng 02/01/2027)**
   - **Mọi trang** đều mở đầu bằng **Airy White Editorial Masthead** trên nền `var(--bg)` có đường kẻ mảnh `border-b` (`var(--line)`), container `max-w-6xl`.
   - Điều hướng ngang 6 chặng `01 → 06` dùng thống nhất component **`<ValueChainStepper />`** (`web/src/components/ValueChainStepper.tsx`).
   - Nhịp thị giác dựa trên **hairline `1px` (`border-t`/`border-b`/`divide-y`)** và khoảng thở rộng — **KHÔNG** bọc card bóng dày quanh từng bài hay từng mục từ điển.
   - **Tối giản chữ phụ & ảnh thừa:** Trang chủ chỉ dùng **1 ảnh tiêu điểm lớn** + 5 dòng cốt lõi thuần chữ + mục lục 6 chặng kiểu mục lục sách; trang `/kien-thuc/` và `/chuyen-muc/[slug]/` hiển thị **mục lục 1 dòng thuần chữ** (bỏ thumbnail card, bỏ đoạn `excerpt` lặp lại).
   - **Tìm kiếm `CommandSearch` (`⌘K`):** BẮT BUỘC tải lười từ file tĩnh `public/search-index.json` (tạo lúc build bởi `web/scripts/generate-search-index.mjs`), **CẤM** nhúng full-text search index vào `RootLayout` để giữ HTML gọn khi mở rộng lên 300–600 bài.
   - **Dải `.brand-banner` (nền xanh rừng):** **CHỈ được đặt ở đáy trang** để neo thị giác (như ở `/` và `/tac-gia/`). **CẤM** đặt `.brand-banner` ở đầu bất kỳ trang nào!
   - **Trang bài viết (`/bai-viet/[slug]/`):**
     - Lưới 2 cột trên `>= 1280px` (`xl:grid-cols-[minmax(0,660px)_256px] xl:justify-between`) với mục lục sticky không khung bên phải (`<EditorialSidebarTOC />`, giữ đủ tương phản WCAG AA).
     - Trên `< 1280px` hiển thị `<CompactMobileTOC />`.
     - **CẤM** xếp chồng 3 hộp xám (quote + InlineTOC + Quick Answer) trước đoạn 1. Chỉ được có **1 dải `Tóm tắt 30 giây` thu gọn (`<details>`)** duy nhất dưới ảnh hero.
     - Ngay sau thân bài là **`#mach-doc-lien-quan` (`<RelatedDiscovery />`)**: lộ trình chuyên đề đánh số tối đa 6 bài + 3 bài liên quan có ảnh gọn (đã loại trùng, chỉ Ảnh + Tiêu đề + số phút đọc) + Prev/Next; FAQ & Nguồn đối chiếu thu gọn bên dưới.

5. **Đóng băng cấu trúc URL 2 tầng (`web/src/data/pillars.ts`)**
   - Giữ cứng 2 tầng URL lập chỉ mục: `/chuyen-muc/<slug>/` (6 chặng) và `/bai-viet/<slug>/` (bài Hub & Spoke), cùng `/kien-thuc/`, `/tu-dien/`, `/tac-gia/`, `/chinh-sach/`. **KHÔNG** tạo URL nhánh `/chu-de/<id>/` lập chỉ mục khi nhánh chưa đủ 10–15+ bài độc lập.
   - Giữ neo `id="chuoi-gia-tri"` ở trang chủ để liên kết `/#chuoi-gia-tri` từ `SiteHeader` và `Footer` hoạt động chính xác.

6. **Chuẩn soạn bài MDX & Chống AI Slop**
   - Toàn bộ bài viết nằm tại `web/src/content/articles/<slug>.mdx`.
   - Bắt buộc đủ frontmatter: `title`, `kicker`, `category`, `pillarSlug` (khớp `PILLARS`), `stage` (khớp chặng của `pillarSlug`), `excerpt`, `quickAnswer` (45–60 từ trả lời trực diện), `date`, `updatedAt`, `readTime`, `coverImage` (file tồn tại trong `web/public/images/`), `coverAlt`, `author`, `reviewer`, `takeaways` (`>= 2` mục), `faq` (`>= 2` cặp `q`/`a`), `references` (`>= 1` nguồn).
   - **CẤM bảng Markdown pipe thô (`| :--- |`)** — bắt buộc viết bằng `<div className="table-wrap"><table>...</table></div>` để render chuẩn không lỗi trên `next-mdx-remote/rsc`.
   - Mọi thẻ `<Term id="..." />` phải khớp một `id` tồn tại thật trong `web/src/data/glossary.ts`.
   - Anti-slop: Không bịa mốc giờ lên men / nhiệt độ rang cứng; phân biệt rõ tiêu chuẩn quốc tế, nghiên cứu phản biện và kinh nghiệm thực địa; ghi trung thực trạng thái `reviewer`.

7. **Đồ họa & Ảnh minh họa**
   - Ảnh bài viết lưu cục bộ tại `web/public/images/*.webp`, có `coverAlt` mô tả cụ thể bằng tiếng Việt.
   - Sơ đồ kỹ thuật chỉ dùng SVG thuần 0-JS tại `web/src/components/diagrams/CoffeeDiagrams.tsx`, sử dụng bảng màu đất/cà phê đã chốt.

8. **Chuẩn Technical SEO & AI Search**
   - Đúng **1 `<h1>`/trang**, có `<title>`, `<meta name="description">`, canonical trailing slash (`https://thuviencaphe.com/...`).
   - Đủ 7 loại JSON-LD trên toàn site: `Organization`, `WebSite`, `CollectionPage`, `BreadcrumbList`, `Article`, `FAQPage`, `DefinedTermSet`.
   - Giữ `export const dynamic = "force-static";` trong `web/src/app/sitemap.ts` và `web/src/app/robots.ts`.
   - Mỗi lần thêm/sửa bài viết hoặc đổi slug: **bắt buộc cập nhật `web/public/llms.txt`**.

9. **An toàn Staging & Go-Live**
   - Giữ nguyên công tắc **`SITE_INDEXABLE = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true"`** trong `web/src/lib/site.ts` (mặc định `false` khi build staging → xuất `noindex, nofollow` và `robots.txt` `Disallow: /`).
   - **CẤM** tự ý đặt `NEXT_PUBLIC_SITE_INDEXABLE=true`, chạy `deploy.py --mode production`, hoặc đẩy build lên hosting thật khi người dùng chưa chỉ đạo rõ ràng.

10. **Cổng Kiểm Định Tự Động Bắt Buộc**
    - Trước khi kết thúc bất kỳ tác vụ chỉnh sửa nào, **BẮT BUỘC** chạy từ `F:\Thuviencaphe.com\web`:
      ```powershell
      cd F:\Thuviencaphe.com\web; npm run check
      ```
      *(chạy `npm run build && npm run verify && npm run seo:check`)* và đạt **100% PASS (exit code 0)**.
    - Khi thay đổi giao diện/layout/CSS, chạy thêm kiểm tra trình duyệt kèm ảnh chụp và **mở xem ảnh trực tiếp** trên Desktop (`1440×900`, Light & Dark) và Mobile (`390×844`):
      ```powershell
      node scripts/verify-site.mjs --strict-browser --shots "<thu-muc-luu-anh>"
      ```
    - Lưu ý PowerShell 5.1 trên Windows không hỗ trợ `&&`; hãy dùng `;` hoặc `; if ($LASTEXITCODE -ne 0) { throw "failed" }`.

---

## 3. Bản đồ 6 loại trang chính thức

Xem chi tiết wireframe, breakpoint, tokens và sơ đồ SVG tại [DESIGN-SYSTEM-VA-LAYOUT-CHOT.md](docs/DESIGN-SYSTEM-VA-LAYOUT-CHOT.md).

| Loại trang | Route | File chính | Masthead / Layout | JSON-LD |
| :--- | :--- | :--- | :--- | :--- |
| Trang chủ | `/` | `web/src/app/page.tsx` | Masthead thoáng + Stepper + Tâm điểm 50/50 (1 ảnh lớn + 5 dòng thuần chữ) + Mục lục 6 chặng (`#chuoi-gia-tri`) + Dải Từ điển nhanh + Dải neo đáy `.brand-banner` | `Organization`, `WebSite` (từ `layout.tsx`) |
| Bài viết chi tiết | `/bai-viet/[slug]/` | `web/src/app/bai-viet/[slug]/page.tsx` | Header gọn + `quickAnswer` + byline tác giả & `updatedAt` + lưới `660px + 256px` sticky rail + `<details>` `Tóm tắt 30 giây` + `#mach-doc-lien-quan` (lộ trình ≤ 6 bài + 3 ảnh gọn không trùng + Prev/Next) + FAQ/Nguồn thu gọn | `Article`, `BreadcrumbList`, `FAQPage` |
| Chuyên mục chặng | `/chuyen-muc/[slug]/` | `web/src/app/chuyen-muc/[slug]/page.tsx` | Masthead 12-col kèm 1 ảnh chặng + Stepper highlight + lọc nhánh URL-sync + mục lục 1 dòng theo nhánh (`id={cluster.id}`, mô tả SSR, xem thêm > 15 bài) + Prev/Next | `CollectionPage`, `BreadcrumbList` |
| Toàn bộ kiến thức | `/kien-thuc/` | `web/src/app/kien-thuc/page.tsx` | Masthead gọn + Stepper (ẩn self-link) + bộ lọc chặng/cấp độ/từ khóa + mục lục 1 dòng thuần chữ theo `01 → 06` | `CollectionPage`, `BreadcrumbList` |
| Từ điển thuật ngữ | `/tu-dien/` | `web/src/app/tu-dien/page.tsx` | Masthead trắng + bộ lọc không dấu hỗ trợ `?q=` + danh sách hàng hairline 12 cột | `DefinedTermSet`, `BreadcrumbList` |
| Nguyên tắc biên tập | `/tac-gia/` | `web/src/app/tac-gia/page.tsx` | Masthead trắng + hồ sơ người sáng lập & ban biên tập + cột đọc `max-w-[68ch]` + dải neo đáy `.brand-banner` | `AboutPage`, `Person`, `BreadcrumbList` |
| Chính sách & Liên hệ | `/chinh-sach/` | `web/src/app/chinh-sach/page.tsx` | Masthead trắng + cột đọc `max-w-[68ch]` + liên kết hairline | `ContactPage`, `BreadcrumbList` |
| Kênh RSS | `/rss.xml` | `web/src/app/rss.xml/route.ts` | Static RSS 2.0 feed tự động tổng hợp từ bài viết MDX | N/A (XML feed) |

---

## 4. Quy trình thao tác nhanh cho Agent

Xem SOP từng bước (mẫu frontmatter, đồng bộ `llms.txt`, quy trình Go-Live) tại [QUY-TRINH-XUAT-BAN-VA-SEO.md](docs/QUY-TRINH-XUAT-BAN-VA-SEO.md).

1. **Thêm bài viết mới:** Tạo `.mdx` trong `web/src/content/articles/` → đảm bảo `coverImage` có trong `web/public/images/` → cập nhật `web/public/llms.txt` → chạy `npm run check`.
2. **Thêm thuật ngữ từ điển:** Thêm mục vào `web/src/data/glossary.ts` (đảm bảo `articleSlug` tồn tại nếu khai báo) → chạy `npm run check`.
3. **Thêm sơ đồ SVG:** Thêm component 0-JS vào `web/src/components/diagrams/CoffeeDiagrams.tsx` → đăng ký trong `mdxComponents` của `web/src/app/bai-viet/[slug]/page.tsx` → chạy `npm run check` + soi ảnh chụp Desktop/Mobile/Dark Mode.
4. **Hàng rào tự kiểm tra:** Mọi lỗi vi phạm 10 luật cứng đều sẽ bị chặn tự động bởi `web/scripts/verify-site.mjs`. **Không bao giờ** sửa hoặc nới lỏng `verify-site.mjs` để "lách" bài kiểm tra bị fail — hãy sửa nguyên nhân gốc.
