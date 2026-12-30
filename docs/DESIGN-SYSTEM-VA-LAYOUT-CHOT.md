# DESIGN SYSTEM & ĐẶC TẢ LAYOUT ĐÃ CHỐT (VARIANT B)

> Phiên bản chốt: **Variant B — Tạp chí Tri thức Mở × Chuỗi Giá Trị 01 → 06**  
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
- Bài viết 2 cột: bật tại **`xl` (`>= 1280px`)** với `xl:grid-cols-[minmax(0,740px)_250px] xl:justify-between`. Dưới `1280px` tự thu về 1 cột kèm `<CompactMobileTOC />`.
- Kiểm thử bắt buộc ở 2 khung nhìn chuẩn: Desktop `1440×900` và Mobile `390×844` (`0` tràn ngang).

---

## 3. Wireframe chi tiết cho 6 loại trang

### 3.1. Trang chủ `/` (`web/src/app/page.tsx`)
1. **Tầng 1 — Airy White Masthead (`border-b`)**: trái gồm eyebrow + H1 + mô tả ngắn; phải gồm `<HomeSearchTrigger />` (pill `⌘K`).
2. **Tầng 2 — `<ValueChainStepper />`**: dải ngang 6 chặng `01 → 06` cuộn ngang gọn trên mobile.
3. **Tầng 3 — Mặt báo bất đối xứng 12 cột**: trái `lg:col-span-7` (1 bài tiêu điểm `16/10` trỏ `/bai-viet/[slug]/`), phải `lg:col-span-5` chia `border-l` (4 bài đánh số `01–04`, hairline `divide-y`, thumbnail `80×80`). Đảm bảo hiển thị **5 bài thật ngay màn hình đầu Desktop**.
4. **Tầng 4 — Bản đồ 6 chặng (`id="chuoi-gia-tri"`, nền `--surface`, `border-y`)**: lưới `2×3` hairline trên (`border-t` màu `--fg`), số chặng `28px` dùng `--forest-ink`, mô tả và link bài đầu tiên của chặng.
5. **Tầng 5 — Spotlight 50/50**: 2 bài tìm kiếm cao tại Việt Nam (`Cà phê mộc`, `Fine Robusta`).
6. **Tầng 6 — Từ điển hairline 2 cột + Dải neo `.brand-banner` ở đáy**: 6 thuật ngữ cốt lõi dạng dòng mảnh + duy nhất 1 khối `.brand-banner` bo `rounded-2xl` giới thiệu E-E-A-T và dẫn sang `/tac-gia/`.

### 3.2. Bài viết chi tiết `/bai-viet/[slug]/` (`web/src/app/bai-viet/[slug]/page.tsx`)
- `<ReadingProgressBar />` `2px` dưới header.
- Breadcrumb gọn: `Trang chủ › Kiến thức › Chặng XX: Tên chặng`.
- Header tối đa `max-w-3xl`: eyebrow → H1 (`26/36px`) → `quickAnswer` dẫn trực diện (`16.5px`) → thanh metadata hairline `border-t`.
- Grid `740px + 250px` sticky rail bên phải (`xl:`):
  - **Cột trái**: ảnh hero `16/9` + `<figcaption>` → **duy nhất 1 strip `Tóm tắt 30 giây`** (`border-l-[3px]` màu `--forest-ink`) → `<CompactMobileTOC />` (`< xl`) → thân bài `.prose-body` → FAQ hairline (`divide-y border-y`, mở mặc định câu 1) → Nguồn đối chiếu hairline → Ghi chú biên tập E-E-A-T hairline → Điều hướng Bài trước / Bài tiếp hairline.
  - **Cột phải (`>= xl`)**: `<EditorialSidebarTOC />` sticky, không viền hộp, gồm % tiến độ đọc + mục lục H2 + định vị 6 chặng + link từ điển.
- Đáy trang (`border-t pt-10`): **Bài viết liên quan** lưới 3 cột frameless (ưu tiên cùng chặng trước).

### 3.3. Chuyên mục chặng `/chuyen-muc/[slug]/` (`web/src/app/chuyen-muc/[slug]/page.tsx`)
- Airy White Masthead 12 cột: trái (`lg:col-span-7`) breadcrumb + eyebrow `Chặng XX / 06` + H1 + mô tả + `.chip-pill` từ khóa; phải (`lg:col-span-5`) ảnh đại diện chặng `16/10`.
- `<ValueChainStepper activeSlug={pillar.slug} />` highlight chặng hiện tại (`bg: var(--forest)`, chữ trắng).
- Lưới 3 cột bài viết frameless + điều hướng Chặng trước / Chặng sau hairline.

### 3.4. Toàn bộ kiến thức `/kien-thuc/` (`web/src/app/kien-thuc/page.tsx`)
- Airy White Masthead (trái: breadcrumb + eyebrow + H1 + mô tả; phải: `<HomeSearchTrigger />`).
- `<ValueChainStepper />`.
- Lưới 3 cột frameless toàn bộ bài viết sắp theo `01 → 06`.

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
