# DESIGN SYSTEM & ĐẶC TẢ LAYOUT ĐÃ CHỐT (VARIANT B)

> Phiên bản chốt cứng (02/01/2027): **Phương án A — Tạp chí Tối Giản (Ít chữ · Thoáng mắt · Tập trung vào Content) × Chuỗi Giá Trị 01 → 06**  
> Nguồn kích thước/nhịp đọc: kế thừa từ `dautudatnongnghiep.com` (`Lexend` + `Roboto`, `15.5px / 1.75`).  
> Nguồn màu sắc: bảng màu đặc trưng **Xanh Lá Cà Phê Tây Nguyên × Đồng Rang × Giấy Ấm × Mực Espresso** (Light & Dark Mode).

---

## 1. Hệ Design Tokens (`web/src/app/globals.css`)

| Biến CSS | Light Mode | Dark Mode (`[data-theme="dark"]`) | Mục đích sử dụng |
| :--- | :--- | :--- | :--- |
| `--bg` | `#ffffff` | `#121110` | Nền trang chính, masthead mở, header |
| `--surface` | `#f7f5f0` | `#1b1917` | Nền tầng phụ (`#chuoi-gia-tri`, footer, strip `Tóm tắt 30 giây`, ô tìm kiếm) |
| `--surface-2` | `#eeeae2` | `#24211e` | Nền hover/nhấn nhẹ |
| `--card` | `#ffffff` | `#1b1917` | Nền chip, `<kbd>`, bảng `.table-wrap` |
| `--fg` | `#1f1b18` | `#f2eee8` | Chữ chính (tiêu đề & thân bài) |
| `--muted` | `#665e57` | `#a9a196` | Chữ phụ, mô tả ngắn, metadata, caption |
| `--line` | `#dfdad0` | `#342f2a` | Đường kẻ hairline `1px` phân tách vùng & dòng |
| `--accent` | `#a8421b` | `#e2855b` | Eyebrow, số `01–04`, link, thanh tiến độ đọc, mục đang active |
| `--accent-hover` | `#8b3413` | `#f0a17c` | Hover link & accent |
| `--accent-bg` | `#fdf0ea` | `#2d1e17` | Selection highlight |
| `--cta` | `#b5481e` | `#c25326` | Nút hành động chính (Search header, CTA cuối dải xanh) |
| `--cta-hover` | `#963915` | `#d46233` | Hover nút CTA |
| `--forest` | `#16382b` | `#143227` | Nền dải `.brand-banner` (đáy trang), pill chặng đang active |
| `--forest-2` | `#0f271e` | `#0d221a` | Điểm cuối gradient của `.brand-banner` |
| `--forest-ink` | `#16382b` | `#74cf9f` | **Bắt buộc dùng** cho chữ/số/viền xanh lá trên nền `--bg` hoặc `--surface` |
| `--on-forest-muted` | `#c8dbd2` | `#b6cfc4` | Chữ phụ trên nền `.brand-banner` và số chặng trong pill active |
| `--verified` | `#1f6e4a` | `#74cf9f` | Trạng thái đối chiếu nguồn |

### Màu cấm tuyệt đối
- ❌ `#005ce6`, `#0d4599` (xanh dương BĐS)
- ❌ `#5c3a21` (nâu bùn cũ)
- ❌ Hardcode mã hex trực tiếp trong JSX/TSX (trừ `#ffffff` trên nền tối `--forest` / `--cta`)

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

### Breakpoints chuẩn
- Container chung: `max-w-6xl mx-auto px-4` (`1152px`).
- Header bar: `max-w-7xl mx-auto px-4` (`1280px`).
- Bài viết 2 cột: bật tại **`xl` (`>= 1280px`)** với `xl:grid-cols-[minmax(0,660px)_256px] xl:justify-between`. Dưới `1280px` tự thu về 1 cột kèm `<CompactMobileTOC />`.
- Kiểm thử bắt buộc ở 2 khung nhìn chuẩn: Desktop `1440×900` và Mobile `390×844` (`0` tràn ngang).

---

## 3. Wireframe chi tiết cho 6 loại trang

### 3.1. Trang chủ `/` (`web/src/app/page.tsx`)
1. **Nhịp 1 — Đầu trang thoáng + `<ValueChainStepper />`**: H1 + 1 dòng định vị gọn bên trái, `<HomeSearchTrigger />` bên phải; ngay dưới là dải ngang 6 chặng `01 → 06`.
2. **Nhịp 2 — Tâm điểm đọc 50/50**: Trái (`lg:col-span-6`) giữ **đúng 1 ảnh lớn** (`16/10`) cho bài tiêu điểm + tiêu đề + 1 đoạn dẫn ngắn; phải (`lg:col-span-6`, `border-l`) là **5 dòng cốt lõi thuần chữ** (`01–05` + Tiêu đề + số phút đọc, không thumbnail, không ngày tháng).
3. **Nhịp 3 — Mục lục 6 chặng (`id="chuoi-gia-tri"`, nền `--surface`, `border-y`)**: Kiểu mục lục sách — chỉ Số chặng + Tên chặng + 3 tiêu đề bài + `Xem cả N bài →`. Bên dưới là 1 hàng **Từ điển nhanh** gọn và dải `.brand-banner` neo đáy mỏng nhẹ dẫn sang `/tac-gia/`.

### 3.2. Bài viết chi tiết `/bai-viet/[slug]/` (`web/src/app/bai-viet/[slug]/page.tsx`)
- `<ReadingProgressBar />` `2px` dưới header.
- Breadcrumb gọn: `Trang chủ › Kiến thức › Chặng XX: Tên chặng`.
- Header tối đa `max-w-3xl`: `Chặng · X phút đọc` → H1 (`26/36px`) → `quickAnswer` (`16px`, không hộp) → byline hairline gồm `Tác giả · Cập nhật <time>` (+ huy hiệu duyệt nếu đã xác thực) và link `Mạch đọc tiếp ↓`.
- Grid `660px + 256px` sticky rail bên phải (`xl:`):
  - **Cột trái**: ảnh hero `16/9` + `<figcaption>` gọn → **1 dải `<details>` `Tóm tắt 30 giây` đóng mặc định** → `<CompactMobileTOC />` (`< xl`) → thân bài `.prose-body`.
  - **Cột phải (`>= xl`)**: `<EditorialSidebarTOC />` sticky (đủ tương phản WCAG AA), gồm % tiến độ + mục lục H2 + 3 bài đọc tiếp + link từ điển.
- Ngay sau thân bài: **`#mach-doc-lien-quan` (`<RelatedDiscovery />`)** — lộ trình chuyên đề đánh số tối đa 6 bài + **3 bài liên quan có ảnh gọn** (đã loại trùng, chỉ Ảnh + Tiêu đề + số phút đọc) + Prev/Next hairline.
- Cuối trang (`max-w-[660px]`): FAQ hairline `<details>` đóng mặc định + **1 dòng `<details>` `Nguồn đối chiếu & Ghi chú biên tập`**.

### 3.3. Chuyên mục chặng `/chuyen-muc/[slug]/` (`web/src/app/chuyen-muc/[slug]/page.tsx`)
- Airy White Masthead 12 cột: trái (`lg:col-span-7`) breadcrumb + `Chặng XX / 06 · N bài` + H1 + mô tả; phải (`lg:col-span-5`) 1 ảnh đại diện chặng `16/10`.
- `<ValueChainStepper activeSlug={pillar.slug} />`.
- `<PillarArticleBrowser />`: thanh lọc nhánh đồng bộ `?nhanh=`, hiển thị mục lục 1 dòng thuần chữ theo từng nhánh (có `id={cluster.id}`, mô tả ngắn trong SSR và nút xem thêm khi > 15 bài) + Prev/Next chặng hairline.

### 3.4. Toàn bộ kiến thức `/kien-thuc/` (`web/src/app/kien-thuc/page.tsx`)
- Airy White Masthead gọn + `<ValueChainStepper hideIndexLink />` + `<KnowledgeDirectory />` (lọc từ khóa/chặng/cấp độ + mục lục 1 dòng thuần chữ nhóm theo `01 → 06`).

### 3.5. Từ điển thuật ngữ `/tu-dien/` (`web/src/app/tu-dien/page.tsx`)
- Airy White Masthead (`max-w-2xl`).
- `GlossaryBrowser`: thanh lọc pill không dấu (hỗ trợ `?q=`) + nhóm nút lọc (active nền `--forest`, chữ trắng) + đếm số mục.
- Danh sách **hàng hairline** (`divide-y`, KHÔNG bọc card), mỗi hàng chia `4 / 6 / 2` cột (tên + tiếng Anh + công thức / giải thích ngắn + chi tiết / link `Bài gốc ↗`).

### 3.6. Nguyên tắc biên tập `/tac-gia/` (`web/src/app/tac-gia/page.tsx`)
- Airy White Masthead (`max-w-3xl`) kèm đoạn dẫn `16.5px` (không đặt hộp xám italic đầu trang) và metadata hairline.
- Thân bài `.prose-body max-w-3xl` trình bày 3 mục E-E-A-T.
- Dải neo đáy `.brand-banner` bo `rounded-2xl` điều hướng về `/#chuoi-gia-tri` và `/kien-thuc/`.

---

## 4. Component dùng chung & Sơ đồ SVG 0-JS

- `web/src/components/SiteHeader.tsx`: Thanh đầu `60px`, đổi Dark Mode (`localStorage: "tvcp-theme"`), mở tìm kiếm (`tvcp-open-search`), menu di động.
- `web/src/components/SiteFooter.tsx`: Footer 4 cột trên nền `--surface`.
- `web/src/components/ValueChainStepper.tsx`: Dải 6 chặng `01 → 06` 0-JS.
- `web/src/components/ui/HomeSearchTrigger.tsx`: Pill kích hoạt Command Search.
- `web/src/components/ui/CommandSearch.tsx`: Tìm kiếm không dấu toàn site (`⌘K`).
- `web/src/components/ui/ArticleTOC.tsx`: `ReadingProgressBar`, `EditorialSidebarTOC`, `CompactMobileTOC` (KHÔNG tái lập `InlineArticleTOC`).
- `web/src/components/ui/TermPopover.tsx`: Giải nghĩa thuật ngữ tại chỗ trong MDX (`<Term id="..." />`).
- `web/src/components/ui/GlossaryBrowser.tsx`: Bộ lọc từ điển hỗ trợ `?q=`.
- `web/src/components/diagrams/CoffeeDiagrams.tsx`: Chỉ dùng SVG thuần 0-JS với bảng màu botanical/thermal đã đồng bộ (`#A83226`, `#C96A34`, `#C99A2E`, `#4F6F52`, `#B5481E`, `#16382B`).
