# KIẾN TRÚC DANH MỤC & CHIẾN LƯỢC SEO TỔNG THỂ — `THUVIENCAPHE.COM`

> **Tài liệu chuẩn định hướng SEO (Source of Truth v1.0 · 30/12/2026)**  
> Hợp nhất 3 trục: **6 chặng chuỗi giá trị** (`web/src/data/pillars.ts`), **10 trụ cột học thuật – 581 đề mục** (`docs/research-v0.1/BAN-DO-TRI-THUC.md`), và **dữ liệu tìm kiếm thực tế tại Việt Nam** (`docs/research-v0.1/THI-TRUONG-TU-KHOA-VN-2026.md`).

---

## 1. Kiến trúc 3 Lớp — Khóa cấu trúc URL vĩnh viễn

Để mở rộng từ 7 bài lên 500–1.000 bài mà **không bao giờ phải đổi URL bài viết**, website áp dụng kiến trúc 3 lớp tách bạch:

```mermaid
flowchart TD
    Home["Trang chủ /"] --> P["6 Chặng Chuỗi Giá Trị<br/>/chuyen-muc/&lt;slug&gt;/"]
    Home --> Tools["Công cụ thực hành<br/>/cong-cu/&lt;slug&gt;/"]
    Home --> Gloss["Từ điển 1 trang<br/>/tu-dien/#term"]
    P --> C["18 Cụm Chủ Đề SEO<br/>(web/src/data/clusters.ts)"]
    C -->|Đủ >= 5 bài| SubHub["Sub-Hub /chu-de/&lt;id&gt;/<br/>(Chỉ mở khi đủ độ sâu)"]
    C --> Hub["Bài Nền Tảng (Hub)<br/>/bai-viet/&lt;slug&gt;/"]
    Hub <--> Spoke["Bài Chuyên Biệt (Spoke)<br/>/bai-viet/&lt;slug&gt;/<br/>1 URL = 1 Search Intent"]
    Spoke -.->|Metadata nội bộ<br/>KHÔNG index tag URL| Facets["Facets: D01–D10, species,<br/>methods, level, intent"]
```

### Quy tắc bất biến về URL (5 mẫu duy nhất)
1. **`/chuyen-muc/<6-chang>/`** — Đóng băng 6 slug trong `web/src/data/pillars.ts` làm xương sống điều hướng.
2. **`/bai-viet/<slug>/`** — URL phẳng độc lập hoàn toàn với chặng và mã `D01–D10`. Chuyển bài giữa các nhóm **không đổi URL**, **không mất hạng**.
3. **`/chu-de/<cluster-id>/`** — **Chỉ tạo trang index công khai khi cụm đạt ≥ 5 bài đã duyệt** (chống *index bloat* và trang danh mục rỗng). Trước mốc này, bản đồ cụm hiển thị trực tiếp ngay trên trang `/chuyen-muc/<slug>/`.
4. **`/tu-dien/`** — Gom toàn bộ khái niệm ngắn (<300 từ) vào 1 trang `DefinedTermSet`. Chỉ tách thành bài riêng `/bai-viet/<khai-niem>-la-gi/` nếu từ khóa có volume thực ≥ 200/tháng hoặc đủ chiều sâu ≥ 1.000 từ.
5. **`/cong-cu/<slug>/`** — Tầng tiện ích tương tác tĩnh 0-JS làm mồi kéo backlink tự nhiên và người dùng quay lại.

---

## 2. Bản đồ Hợp nhất: 6 Chặng ↔ 18 Cụm SEO ↔ 10 Trụ cột (`D01–D10`)

Danh sách 18 cụm đã được mã hóa chuẩn tại `web/src/data/clusters.ts` và kiểm duyệt tự động bằng `npm run seo:check`:

| Chặng (`/chuyen-muc/.../`) | Mã `D01–D10` | 18 Cụm chủ đề SEO (`clusterId`) | Nhu cầu VN (DataForSEO) | Vai trò |
| :--- | :---: | :--- | :--- | :--- |
| **01. Cây & Vùng trồng**<br>`cay-va-vung-trong` | `D01`, `D02` | `giong-ca-phe-vn` · Giống cà phê Việt Nam<br>`canh-tac-tay-nguyen` · Canh tác Tây Nguyên thực chiến<br>`atlas-vung-trong` · Atlas vùng trồng & Terroir | ~26.000+/tháng (KD 0)<br>~2.400+/tháng (KD 0)<br>~6.000+/tháng | Traffic nông hộ & vùng miền |
| **02. Sơ chế & Lên men**<br>`so-che-va-len-men` | `D03`, `D04`, `D05` | `so-che-natural-honey-washed` · Giải phẫu quả & 3 PP sơ chế<br>`khoa-hoc-len-men-vi-sinh` · Khoa học lên men & vi sinh<br>`phoi-say-bao-quan-ota` · Phơi sấy, Dry Mill & an toàn OTA | ~1.100+/tháng (+467% vụ T9–T11)<br>Tầng Authority cốt lõi<br>Tầng Authority cốt lõi | **Chữ ký độc quyền số 1 VN** |
| **03. Hạt & Fine Robusta**<br>`hat-va-fine-robusta` | `D01`, `D05`, `D09` | `ca-phe-moc-nguyen-chat` · Cà phê mộc & minh bạch<br>`fine-robusta-specialty` · Fine Robusta & Specialty<br>`hat-nhan-xanh-decaf` · Nhân xanh, lỗi hạt & Decaf | **47.900+/tháng (KD 0)**<br>**19.300+/tháng (KD 0–10)**<br>~9.500+/tháng (KD 0) | **Đầu máy kéo Traffic #1** |
| **04. Khoa học Rang**<br>`khoa-hoc-rang` | `D06` | `hoa-hoc-muc-do-rang` · Hóa học & các mức độ rang<br>`ky-thuat-loi-rang` · Profile, RoR & lỗi rang<br>`may-rang-ca-phe-moc` · Thiết bị rang & rang mẫu | Tầng chiều sâu + Rang mộc<br>Tầng Authority Thợ rang<br>~2.200+/tháng | Uy tín nghề rang & kéo chéo `cà phê mộc` |
| **05. Pha chế & Chiết xuất**<br>`pha-che-va-chiet-xuat` | `D07`, `D08` | `ca-phe-phin-do-uong-viet` · Phin & Đồ uống Việt Nam<br>`cold-brew-pha-thu-cong` · Cold Brew & Pha thủ công<br>`espresso-thiet-bi` · Espresso, Máy pha & Máy xay<br>`nuoc-pha-chiet-xuat` · Khoa học Nước pha & Chiết xuất | **42.000+/tháng (KD 0)**<br>**22.600+/tháng (KD 0)**<br>**39.300+/tháng**<br>Tầng Authority Barista | **Đầu máy kéo Traffic #2 lớn nhất** |
| **06. Cảm quan & Thị trường**<br>`cam-quan-va-thi-truong` | `D09`, `D10` | `caffeine-suc-khoe` · Caffeine, thành phần & sức khỏe<br>`cupping-kinh-te-chuoi` · Cupping, Hương vị & Kinh tế chuỗi | **32.100+/tháng (KD 1)**<br>~2.200+/tháng + B2B | Traffic đại chúng + tệp B2B / Chủ quán |

---

## 3. Quy tắc Chống ăn thịt Từ khóa & Tách Search Intent

### 3.1. Khóa tự động `1 URL = 1 primaryKeyword`
- Mỗi bài MDX bắt buộc khai báo `primaryKeyword` và `clusterId` trong frontmatter.
- `npm run seo:check` sẽ **FAIL BUILD** nếu hai bài cùng nhắm một `primaryKeyword` chuẩn hóa không dấu, hoặc nếu bài viết bị mồ côi (`0` inbound link) hay thiếu liên kết nội bộ trong thân bài (`< 2` link).

### 3.2. Kế hoạch tách 3 bài pilot đang gộp nhiều Intent
Ba bài nền tảng hiện có đóng vai trò **Hub tổng quan**, và trong Đợt 1 sẽ tách các **Spoke chuyên biệt** (xem chi tiết tại `LO-TRINH-50-BAI-DOT-1.csv`):
1. `cach-pha-ca-phe-phin-va-cold-brew-chuan-ty-le` *(Hub tỷ lệ pha)* → tách riêng:
   - `/bai-viet/cach-pha-ca-phe-phin-ngon-chuan-ty-le/` (`cách pha cà phê phin` · 2.400 + `cà phê phin` · 6.600)
   - `/bai-viet/cold-brew-la-gi-cach-pha-ca-phe-u-lanh/` (`cold brew` · 14.800 + `cold brew là gì` · 4.400)
   - `/bai-viet/nuoc-pha-ca-phe-tds-do-cung-do-kiem/` (`nước pha cà phê`, TDS, GH/KH)
2. `giai-phau-qua-ca-phe-va-co-che-so-che` *(Hub giải phẫu & 3 PP)* → tách riêng:
   - `/bai-viet/ca-phe-honey-la-gi-quy-trinh-so-che/` (`cà phê honey` · 140–260)
   - `/bai-viet/so-che-natural-ca-phe-kho-nguyen-qua/` (`sơ chế natural`)
   - `/bai-viet/so-che-washed-che-bien-uot-ca-phe/` (`sơ chế washed`)
3. `giong-ca-phe-robusta-va-vung-trong-tay-nguyen` *(Hub giống & Tây Nguyên)* → tách riêng:
   - `/bai-viet/giong-ca-phe-xanh-lun-ts5/` (`giống cà phê xanh lùn` · 320)
   - `/bai-viet/giong-ca-phe-tr4-tr9-trs1-wasi/` (`giống cà phê tr4`, `trs1`)
   - `/bai-viet/ca-phe-cau-dat-da-lat-lam-dong/` (`cà phê đà lạt` · 2.900 + `cà phê cầu đất` · 1.300)

---

## 4. Công thức Xuất bản 60 / 30 / 10 & Lịch Mùa vụ Việt Nam

### Tỷ lệ Đợt 1 (50 bài + 4 công cụ trong `LO-TRINH-50-BAI-DOT-1.csv`)
- **60% (30 bài) Traffic Engine (KD 0–10):** đánh thẳng từ khóa lượng tìm lớn (*cà phê mộc, fine robusta, specialty coffee, cold brew, cà phê muối, cà phê phin, cà phê sữa đá, caffeine, giống cà phê, máy pha/máy xay, vùng trồng VN*) để kéo traffic sớm và thoát giai đoạn Sandbox.
- **30% (16 bài) Authority & Khoa học sâu:** chọn lọc tinh hoa từ `PILOT-BACKLOG.csv` (lên men pH/Brix, SIAF, men S-33 đối chứng, phơi sấy $a_w$, OTA) + Rang (RoR/Agtron/lỗi rang/Degas) + Nước pha + Cupping CVA/CQI + EUDR.
- **10% (4 trang) Công cụ tương tác (`/cong-cu/.../`):**
  1. `/cong-cu/tinh-ty-le-pha/` — Máy tính tỷ lệ pha Phin/Cold Brew/V60/Espresso & Quy đổi Tươi → Nhân *(đã triển khai xong)*.
  2. `/cong-cu/tra-cuu-giong-ca-phe/` — Bảng tra cứu & lọc giống TR WASI, Xanh lùn, Arabica VN.
  3. `/cong-cu/chan-doan-loi-chiet-xuat/` — La bàn chỉnh lỗi vị Phin & Espresso tương tác.
  4. `/cong-cu/tinh-gia-von-rang-pha/` — Tính hao hụt rang (15–20%) & giá vốn ly cho quán/xưởng.

### Bám nhịp mùa vụ tìm kiếm Việt Nam (đi trước đỉnh 6–8 tuần)
- **Tháng 1–2 (chuẩn bị mùa nóng T3–T6):** Đẩy mạnh cụm `Cold Brew`, `Cà phê muối`, `Cà phê sữa đá`, `Máy pha cà phê` (đỉnh T4–T5 lên tới 49.500/tháng) và `Fine Robusta` (đỉnh T5: 14.800/tháng).
- **Tháng 6–8 (chuẩn bị vụ thu hoạch T9–T11):** Đẩy mạnh cụm `Canh tác (bón lân, thả đọt)`, `Sơ chế cà phê` (+467% vào T11), `Cà phê Honey` (tăng gấp đôi vào T11), `Phơi sấy & OTA`, và `Công cụ quy đổi tươi → nhân`.
- **Tháng 11–12 (cuối năm & xuất khẩu):** Đẩy mạnh cụm `Cà phê mộc`, `Hạt nhân xanh`, `Cupping CQI`, `EUDR` và tổng kết số liệu thực nghiệm vụ mùa mới.

---

## 5. Lợi thế Cạnh tranh Độc quyền: Information Gain & E-E-A-T Thực địa

Để vượt qua các trang nội dung đã có tuổi domain (`vinbarista.com`, `primecoffea.com`, `visty.vn`) và tránh bị đánh đồng với nội dung AI đại trà:
1. **Chèn khối "Ghi chép thực địa Tây Nguyên"** vào các bài sơ chế, giống, rang và pha chế — dùng số liệu đo thực tế từ vườn/xưởng Gia Nghĩa (nhiệt độ khối ủ, đường cong giảm pH, Brix quả chín, tỷ lệ tươi/nhân, kết quả thử nếm đối chứng).
2. **Dùng ảnh chụp gốc tại vườn, xưởng, hạt rang, ly pha** (tối thiểu 2–3 ảnh gốc cho mỗi bài Pillar) kèm `figcaption` ghi rõ bối cảnh chụp.
3. **Minh bạch quan hệ hệ sinh thái:** Giữ `thuviencaphe.com` ở vị thế thư viện tri thức trung lập; khi trích case study thực nghiệm từ xưởng Gia Nghĩa hoặc `6thocoffee.com`, ghi rõ nguồn thực nghiệm và mối quan hệ tác giả trên `/tac-gia/`.
4. **Chu kỳ làm tươi nội dung (Freshness Loop):** Rà soát và cập nhật số liệu mới thực chất mỗi 3–6 tháng cho top 20 bài trụ cột (chỉ đổi `updatedAt` khi có bổ sung thật).

---

## 6. Chiến lược AI Search / GEO (2026) & Điều kiện Phase 2 (`/gia-ca-phe/`)

- **Tối ưu trích dẫn AI Overviews / AI Mode / ChatGPT Search / Perplexity:**
  - Giữ vững khối `quickAnswer` (45–60 từ trả lời trực diện) + `Tóm tắt 30 giây` nằm trong 30% đầu trang.
  - Cấu hình `robots.ts` cho phép rõ `Googlebot`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot` khi Go-Live.
  - Kết hợp video ngắn thực địa (YouTube 2–4 phút) và nhắc tên thương hiệu đồng nhất trên cộng đồng cà phê VN để tăng tín hiệu **Brand Mentions** (tương quan mạnh với trích dẫn AI).
- **Quyết định Phase 2 cho `/gia-ca-phe/` (thị trường 2,7 triệu lượt tìm/tháng):**
  - Chỉ mở khi đáp ứng đủ 3 điều kiện: (1) có nguồn dữ liệu giá ổn định tự động cập nhật sáng sớm hằng ngày, (2) hiển thị biểu đồ 30 ngày + phân tích biến động theo niên vụ (không chỉ đăng 1 bảng số trần), và (3) gắn cụm liên kết mượt về các bài nông học, sơ chế, Fine Robusta và công cụ quy đổi tươi–nhân.
