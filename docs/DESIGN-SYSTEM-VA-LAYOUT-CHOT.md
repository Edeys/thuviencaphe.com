# DESIGN SYSTEM & ĐẶC TẢ LAYOUT ĐÃ CHỐT (PHƯƠNG ÁN B)

> Phiên bản chốt cứng (03/01/2027): **Phương án B — Tạp chí Tri thức Cà phê kiểu PrimeCoffee (Visual Magazine + Chống lặp ảnh thông minh)**  
> Nguồn kích thước/nhịp đọc: kế thừa từ `dautudatnongnghiep.com` (`Lexend` + `Roboto`, `15.5px / 1.75`).  
> Nguồn màu sắc: bảng màu đặc trưng **Xanh Lá Cà Phê Tây Nguyên × Đồng Rang × Giấy Ấm × Mực Espresso** (Light & Dark Mode).

---

## 1. Hệ Design Tokens (`web/src/app/globals.css`)

| Biến CSS | Light Mode | Dark Mode (`[data-theme="dark"]`) | Mục đích sử dụng |
| :--- | :--- | :--- | :--- |
| `--bg` | `#ffffff` | `#121110` | Nền trang chính, masthead mở, header |
| `--surface` | `#f7f5f0` | `#1b1917` | Nền tầng phụ (dải tạp chí xen kẽ, `#chuoi-gia-tri`, footer, ô tìm kiếm) |
| `--surface-2` | `#eeeae2` | `#24211e` | Nền hover/nhấn nhẹ, khung ảnh nền phụ |
| `--card` | `#ffffff` | `#1b1917` | Nền chip, `<kbd>`, bảng `.table-wrap` |
| `--fg` | `#1f1b18` | `#f2eee8` | Chữ chính (tiêu đề & thân bài) |
| `--muted` | `#665e57` | `#a9a196` | Chữ phụ, sapo/excerpt, metadata, caption |
| `--line` | `#dfdad0` | `#342f2a` | Đường kẻ hairline `1px` phân tách vùng & dòng |
| `--accent` | `#a8421b` | `#e2855b` | Eyebrow, link, chip lọc kiểu bài active, thanh tiến độ đọc, mục TOC active |
| `--accent-hover` | `#8b3413` | `#f0a17c` | Hover link & accent |
| `--accent-bg` | `#fdf0ea` | `#2d1e17` | Selection highlight |
| `--cta` | `#b5481e` | `#c25326` | Nút hành động chính (CTA cuối dải xanh) |
| `--cta-hover` | `#963915` | `#d46233` | Hover nút CTA |
| `--forest` | `#16382b` | `#143227` | Nền dải `.brand-banner` (đáy trang), pill chủ đề đang active |
| `--forest-2` | `#0f271e` | `#0d221a` | Điểm cuối gradient của `.brand-banner` |
| `--forest-ink` | `#16382b` | `#74cf9f` | **Bắt buộc dùng** cho nhãn chủ đề/viền xanh lá trên nền `--bg` hoặc `--surface` |
| `--on-forest-muted` | `#c8dbd2` | `#b6cfc4` | Chữ phụ trên nền `.brand-banner` và bộ đếm trong pill active |
| `--verified` | `#1f6e4a` | `#74cf9f` | Trạng thái đối chiếu nguồn |

### Màu cấm tuyệt đối
- ❌ `#005ce6`, `#0d4599` (xanh dương BĐS)
- ❌ `#5c3a21` (nâu bùn cũ)
- ❌ Hardcode mã hex trực tiếp trong JSX/TSX (trừ `#ffffff` trên nền tối `--forest` / `--cta` / `--accent`)

---

## 2. Typography Scale & Container Metrics

| Thành phần | Font Family | Mobile (`< 768px`) | Desktop (`>= 768px`) | Line Height / Tracking |
| :--- | :--- | :--- | :--- | :--- |
| Header sticky (`SiteHeader`) | `Lexend` | cao `60px` (`61px` kèm viền) | cao `60px` (`61px` kèm viền) | container `max-w-7xl` |
| H1 Trang chủ (`/`) | `Lexend` (600) | `24px` | `32px` | `1.2` / `-0.02em` |
| H1 Bài viết & Hub | `Lexend` (600) | `26px` | `36px` (`md:text-4xl`) | `1.18` / `-0.02em` |
| H2 trong `.prose-body` | `Lexend` (500) | `18px` | `26px` | `1.35` / `1.3`, `-0.52px` |
| H3 trong `.prose-body` | `Lexend` (700) | `15px` | `18px` | `1.45` |
| Thân bài (`body`, `.prose-body`) | `Roboto` (400) | `15.5px` | `15.5px` | `1.75` |
| Eyebrow (`.t-eyebrow`) | `Lexend` (600) | `12px` | `12px` | uppercase, `0.22em` |
| Metadata / Caption (`.t-meta`) | `Roboto` (400) | `13px` | `13px` | `1.5` |

### Quy tắc Chống lặp ảnh thông minh (`web/src/lib/editorial.ts`)
- Kho 168 bài viết dùng chung 28 ảnh `.webp` cục bộ trong `web/public/images/`.
- Mọi khu vực thẻ trực quan đều chọn bài qua `selectUniqueCoverArticles` / `pickUniquePillarCover` / `getMagazineRelatedArticles`:
  - **Trang chủ (`/`):** 18 ảnh (1 Hero + 4 Đáng đọc + 3 Góc nhìn & Giải mã + 4 Pha chế & Văn hóa Việt + 6 ảnh chủ đề `#chuoi-gia-tri`) — **100% khác biệt, 0 lặp ảnh**.
  - **Chuyên mục (`/chuyen-muc/[slug]/`):** 1 ảnh masthead (`priority`) + 3 thẻ nổi bật không trùng nhau và không trùng ảnh masthead; toàn bộ danh sách lưu trữ bên dưới không gắn thumbnail.
  - **Khám phá (`/kien-thuc/`):** 6 thẻ gợi ý nổi bật (mỗi chủ đề 1 bài, 6 ảnh khác nhau) + danh sách kho lưu trữ 168 bài không gắn thumbnail.
  - **Bài viết (`/bai-viet/[slug]/`):** 1 ảnh hero (`priority`) + 6 thẻ `Có thể bạn quan tâm` không trùng nhau và không trùng ảnh hero.
- Mỗi trang chỉ có **tối đa 1 ảnh `priority`** (LCP hero); toàn bộ thẻ bên dưới dùng `loading="lazy"` (`imagePreloads.length <= 2`).

### Breakpoints chuẩn
- Container chung: `max-w-6xl mx-auto px-4` (`1152px`).
- Header bar: `max-w-7xl mx-auto px-4` (`1280px`).
- Bài viết 2 cột: bật tại **`xl` (`>= 1280px`)** với `xl:grid-cols-[minmax(0,660px)_256px] xl:justify-between`. Dưới `1280px` tự thu về 1 cột kèm `<CompactMobileTOC />`.
- Kiểm thử bắt buộc ở 2 khung nhìn chuẩn: Desktop `1440×900` và Mobile `390×844` (`0` tràn ngang).

---

## 3. Wireframe chi tiết cho 6 loại trang

### 3.1. Trang chủ `/` (`web/src/app/page.tsx`)
1. **Đầu trang thoáng + Thanh chủ đề không đánh số (`<ValueChainStepper />`)**: Eyebrow + H1 + 1 dòng dẫn bên trái, `<HomeSearchTrigger />` bên phải; ngay dưới là dải 6 chủ đề (`Vùng trồng`, `Sơ chế`, `Hạt & Robusta`, `Rang`, `Pha chế`, `Cảm quan`, bỏ số `01–06`).
2. **Nhịp 1 — Tiêu điểm tạp chí (7/5)**: Trái (`lg:col-span-7`) là 1 Hero 16:10 (`priority` duy nhất) kèm nhãn chủ đề, tiêu đề lớn, 2–3 dòng `excerpt`; phải (`lg:col-span-5`, `border-l`) là **4 thẻ `Đáng đọc`** có ảnh nhỏ `4/3` (không đánh số `01–04`), nhãn chủ đề, tiêu đề và 1–2 dòng `excerpt`.
3. **Nhịp 2 — `Góc nhìn & Giải mã` (nền `--surface`, `border-y`)**: Lưới 3 cột trình bày các bài phân tích/giải mã gợi tò mò với ảnh riêng, nhãn chủ đề, tiêu đề và 2 dòng teaser.
4. **Nhịp 3 — Cụm chủ đề biến tấu**:
   - Dải 4 thẻ ảnh `4/3` cho **`Pha chế & Văn hóa Việt`** (Phin, Cold Brew, Cà phê trứng, Cà phê muối) dẫn về `/chuyen-muc/pha-che-va-chiet-xuat/`.
   - Khối **`Khám phá theo chủ đề` (`id="chuoi-gia-tri"`, nền `--surface`, `border-y`)**: 6 khối chủ đề tạp chí — mỗi khối có ảnh 16:9 riêng (không lặp với các nhịp trên), tên chủ đề + số bài, mô tả 2 dòng, 3 bài chọn lọc kèm 1 dòng teaser và link `Xem tất cả N bài →`.
5. **Nhịp 4 — Từ điển nhanh + Dải neo đáy `.brand-banner`**: 1 hàng từ điển nhanh gọn + dải xanh rừng ở đáy trang kể câu chuyện thực địa vườn & xưởng Fine Robusta Tây Nguyên của Xuân Lợi dẫn sang `/tac-gia/`.

### 3.2. Bài viết chi tiết `/bai-viet/[slug]/` (`web/src/app/bai-viet/[slug]/page.tsx`)
- `<ReadingProgressBar />` `2px` dưới header.
- Breadcrumb gọn: `Trang chủ › Khám phá › Tên chủ đề` (không gắn `Chặng XX:`).
- Header tối đa `max-w-3xl`: Nhãn chủ đề (liên kết về chuyên mục) · `X phút đọc` → H1 (`26/36px`) → **`excerpt` làm sapo dẫn chuyện tự nhiên** → byline hairline gồm `Tác giả · Cập nhật <time>` (kèm ghi chú duyệt khi đã xác thực; bỏ link nhảy thừa trước ảnh).
- Grid `660px + 256px` sticky rail bên phải (`xl:`):
  - **Cột trái**: ảnh hero `16/9` (`priority`) + `<figcaption>` gọn → **1 dải `<details>` `Tóm tắt nhanh` đóng mặc định** chứa `quickAnswer` và `takeaways` (giữ `quickAnswer` trong HTML tĩnh SSR cho SEO/AI) → `<CompactMobileTOC />` (`< xl`) → thân bài `.prose-body`.
  - **Cột phải (`>= xl`)**: `<EditorialSidebarTOC />` sticky (đủ tương phản WCAG AA, bỏ `%` tiến độ), gồm mục lục H2 (`Trong bài này`) + 3 gợi ý `Có thể bạn sẽ thích` + link từ điển.
- Ngay sau thân bài: **`#mach-doc-lien-quan` (`<RelatedDiscovery />`)** — đặt **`Có thể bạn quan tâm`** (6 thẻ ảnh không trùng lặp, trộn cùng chủ đề & đa chủ đề, gồm Ảnh + Nhãn chủ đề + Tiêu đề + 2 dòng `excerpt` + phút đọc) lên **trên cùng**, theo sau bởi danh sách **`Cùng chủ đề`** không đánh số (bỏ `01–06` và badge `Đang đọc`) + Prev/Next hairline.
- Cuối trang (`max-w-[660px]`): FAQ hairline `<details>` đóng mặc định + **1 dòng `<details>` `Nguồn đối chiếu & Ghi chú biên tập`**.

### 3.3. Chuyên mục chủ đề `/chuyen-muc/[slug]/` (`web/src/app/chuyen-muc/[slug]/page.tsx`)
- Airy White Masthead 12 cột: trái (`lg:col-span-7`) breadcrumb + `Chủ đề · N bài viết` + H1 + mô tả; phải (`lg:col-span-5`) 1 ảnh đại diện chủ đề `16/10` (`priority`).
- `<ValueChainStepper activeSlug={pillar.slug} />`.
- `<PillarArticleBrowser />`: thanh tìm kiếm + lọc nhánh (`?nhanh=`) + lọc kiểu bài đọc thực (`searchIntent`, chỉ hiện mục có số lượng > 0).
  - **Tầng 1:** Lưới 3 thẻ `Nổi bật trong chủ đề` có ảnh riêng (không trùng ảnh masthead).
  - **Tầng 2:** Danh sách lưu trữ đầy đủ 100% SSR chia theo nhánh (`id={cluster.id}`), mỗi dòng gồm Tiêu đề + 1–2 dòng `excerpt` + kiểu bài + phút đọc (không thumbnail, không nhãn `Bài nền tảng`).
- Prev/Next chủ đề hairline (`Chủ đề trước` / `Chủ đề tiếp theo`).

### 3.4. Khám phá bài viết `/kien-thuc/` (`web/src/app/kien-thuc/page.tsx`)
- Airy White Masthead gọn (`<h1>` `Khám phá bài viết`) + `<ValueChainStepper hideIndexLink />` + `<KnowledgeDirectory />`:
  - Thanh tìm kiếm + lọc 6 chủ đề (không đánh số) + lọc kiểu bài đọc (`searchIntent`, bỏ lọc cấp độ học thuật).
  - **Tầng 1:** Lưới 6 thẻ `Gợi ý nổi bật` (3 cột × 2 hàng, 6 ảnh riêng biệt đại diện 6 chủ đề).
  - **Tầng 2:** Kho lưu trữ 168 bài 100% SSR nhóm theo 6 chủ đề, dòng hairline 2 dòng không thumbnail.

### 3.5. Từ điển thuật ngữ `/tu-dien/` (`web/src/app/tu-dien/page.tsx`)
- Airy White Masthead (`max-w-2xl`).
- `GlossaryBrowser`: thanh lọc pill không dấu (hỗ trợ `?q=`) + nhóm nút lọc (active nền `--forest`, chữ trắng) + đếm số mục.
- Danh sách **hàng hairline** (`divide-y`, KHÔNG bọc card), mỗi hàng chia `4 / 6 / 2` cột.

### 3.6. Về dự án & Nguyên tắc biên tập `/tac-gia/` (`web/src/app/tac-gia/page.tsx`)
- Airy White Masthead (`max-w-3xl`) + hồ sơ người sáng lập (Xuân Lợi) & ban biên tập + thân bài `.prose-body max-w-[68ch]` + dải neo đáy `.brand-banner`.

---

## 4. Component dùng chung & Sơ đồ SVG 0-JS

- `web/src/lib/editorial.ts`: Helper client-safe (`stripStageKicker`, `getCleanTopicBadge`, `SEARCH_INTENT_LIST`, `selectUniqueCoverArticles`, `pickUniquePillarCover`, `TOPIC_NAV_LABELS`).
- `web/src/components/SiteHeader.tsx`: Thanh đầu `60px` (`Khám phá`, `Chủ đề`, `Fine Robusta`, `Từ điển`, `Về dự án`), đổi Dark Mode (`localStorage: "tvcp-theme"`), mở tìm kiếm (`tvcp-open-search`), menu di động.
- `web/src/components/SiteFooter.tsx`: Footer 4 cột tạp chí trên nền `--surface`.
- `web/src/components/ValueChainStepper.tsx`: Dải 6 chủ đề không đánh số 0-JS.
- `web/src/components/ui/HomeSearchTrigger.tsx`: Pill kích hoạt Command Search.
- `web/src/components/ui/CommandSearch.tsx`: Tìm kiếm không dấu toàn site (`⌘K`), tải lười `/search-index.json`.
- `web/src/components/ui/ArticleTOC.tsx`: `ReadingProgressBar`, `EditorialSidebarTOC`, `CompactMobileTOC`.
- `web/src/components/ui/TermPopover.tsx`: Giải nghĩa thuật ngữ tại chỗ trong MDX (`<Term id="..." />`).
- `web/src/components/ui/GlossaryBrowser.tsx`: Bộ lọc từ điển hỗ trợ `?q=`.
- `web/src/components/diagrams/CoffeeDiagrams.tsx`: Chỉ dùng SVG thuần 0-JS với bảng màu botanical/thermal đã đồng bộ (`#A83226`, `#C96A34`, `#C99A2E`, `#4F6F52`, `#B5481E`, `#16382B`).
