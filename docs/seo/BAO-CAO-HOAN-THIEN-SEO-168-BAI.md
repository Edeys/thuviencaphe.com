# BÁO CÁO HOÀN THIỆN KHUNG 168 BÀI CHUẨN `CLAUDE-SEO` — `THUVIENCAPHE.COM`

> **Ngày hoàn tất:** `2027-01-02`  
> **Trạng thái triển khai:** Sẵn sàng ở chế độ **Staging an toàn** (`SITE_INDEXABLE` mặc định `false`, chưa đẩy production, chưa bật index thật).

---

## 1. Tổng quan kết quả thực thi

| Hạng mục | Kết quả thực tế |
| :--- | :--- |
| **Tổng bài viết MDX trên ổ cứng** | **168 / 168 bài** (`40` bài cũ nâng cấp + `10` bài W4 mở khóa + `118` bài mới từ `tuyen-bai.json`) |
| **Tổng số từ thân bài** | **218.638 từ** (trung bình **1.301 từ/bài**, nhỏ nhất `1.061`, lớn nhất `1.944`) |
| **Cấu trúc chuyên mục** | **6 / 6 chặng**, **18 / 18 SEO clusters** (đều có `hubSlug`), **34 / 34 tuyến active** (`01.1`–`06.7`) |
| **Độ phủ nhóm khoa học (`taxonomy-v0.1.json` v0.2.0)** | **80 / 84 nhóm** dùng trực tiếp làm `primaryTopic` *(xem mục 5 về 4 nhóm còn lại)* |
| **Đồ thị liên kết nội bộ ngữ cảnh** | **824 cạnh liên kết** (TB `4,90` outbound/bài, **min inbound `2`**, max inbound `24`, 0 trùng đích, 0 tự trỏ, 0 link hỏng) |
| **Từ điển thuật ngữ (`glossary.ts`)** | **68 thuật ngữ** Việt – Anh chuẩn hóa |
| **Sơ đồ kỹ thuật SVG 0-JS (`CoffeeDiagrams.tsx`)** | **8 sơ đồ** responsive (`CoffeeAnatomyDiagram`, `CoffeeSpeciesTreeDiagram`, `FermentationControlDiagram`, `DryingAndAwDiagram`, `GreenGradingSieveDiagram`, `RoastStagesDiagram`, `BrewExtractionChartDiagram`, `CoffeeValueChainCostDiagram`) |
| **Kho ảnh bìa cục bộ (`web/public/images/*.webp`)** | **28 / 28 ảnh `.webp` đều được sử dụng** (`20/28` ảnh `<= 200 KB`, gồm cả 11 ảnh AI mới tạo ở Wave 1; `60/60` lượt dùng ảnh AI đều có tiền tố `"Minh họa biên tập bằng AI:"` trong `coverAlt`) |
| **Chỉ mục tìm kiếm tĩnh (`public/search-index.json`)** | **168 bài = 327,0 KB** (tải lười qua `⌘K`, không nhúng vào `RootLayout`) |
| **Điều hướng AI (`public/llms.txt`)** | Đồng bộ đầy đủ **168 bài** phân theo 6 chặng |
| **Tuyến kiểm chứng từ khóa (`LO-TRINH-50-BAI-DOT-1.csv`)** | **50 / 50 bài active đã mở khóa `release_review`**, **246 truy vấn** đối chiếu |

---

## 2. Phân bổ 168 bài theo 6 chặng & 18 cụm chuyên đề

| Chặng | Số bài (`hub` / `spoke`) | Tổng số từ | TB từ/bài | Các SEO cluster (`số bài`) |
| :--- | :---: | :---: | :---: | :--- |
| **01 — Cây & Vùng trồng** | **37** (`6` / `31`) | `46.034` | `1.244` | `canh-tac-tay-nguyen` (16), `atlas-vung-trong` (11), `giong-ca-phe-vn` (10) |
| **02 — Sơ chế & Lên men** | **28** (`4` / `24`) | `35.461` | `1.266` | `so-che-natural-honey-washed` (11), `khoa-hoc-len-men-vi-sinh` (11), `phoi-say-bao-quan-ota` (6) |
| **03 — Hạt & Fine Robusta** | **22** (`8` / `14`) | `28.761` | `1.307` | `hat-nhan-xanh-decaf` (17), `fine-robusta-specialty` (3), `ca-phe-moc-nguyen-chat` (2) |
| **04 — Rang cà phê** | **15** (`4` / `11`) | `19.471` | `1.298` | `may-rang-ca-phe-moc` (6), `hoa-hoc-muc-do-rang` (5), `ky-thuat-loi-rang` (4) |
| **05 — Pha chế & Chiết xuất** | **38** (`10` / `28`) | `50.259` | `1.323` | `espresso-thiet-bi` (14), `ca-phe-phin-do-uong-viet` (9), `cold-brew-pha-thu-cong` (9), `nuoc-pha-chiet-xuat` (6) |
| **06 — Cảm quan & Thị trường** | **28** (`6` / `22`) | `38.652` | `1.380` | `cupping-cam-quan` (14), `kinh-te-chuoi` (14) |
| **Tổng cộng** | **168** (`38` / `130`) | **`218.638`** | **`1.301`** | **18 / 18 cluster đều có `hubSlug`** |

> Số liệu sử dụng sơ đồ SVG trong thân bài: `FermentationControlDiagram` (2), `GreenGradingSieveDiagram` (2), `CoffeeValueChainCostDiagram` (2), `BrewExtractionChartDiagram` (2), `DryingAndAwDiagram` (2), `CoffeeAnatomyDiagram` (1), `RoastStagesDiagram` (1), `CoffeeSpeciesTreeDiagram` (1).

---

## 3. Phân bổ điều phối đa tài khoản (5 AI subs song song)

- **Wave 0:** Xây nền tảng taxonomy (84 nhóm), 18 `hubSlug`, 68 thuật ngữ, 8 SVG, `LO-TRINH-NEN-172-BAI.csv`, `claude-seo-audit.mjs`, `WORKER-MDX-SPEC.md`.
- **Wave 1 (30 bài mới + 11 ảnh AI):** 5 tài khoản chạy song song (`codex_thuviencaphe`, `codex`, `codex_984dbf75...`, `codex_xuanloitest`, `antigravity` / `gemini-4-neon`).
- **Wave 2 (nâng cấp 40 bài cũ):** 5 × 8 bài/sub → mở khóa 10 dòng `hold` (W4) sang `release_review` → PASS `--strict` 70/70.
- **Wave 3 (`Wave3-A`, 30 bài mới):** 6/6/6/6/6 → tổng 100/168 MDX.
- **Wave 4 (`Wave4-B`, 22 bài mới):** 5/5/4/4/4 → tổng 122/168 MDX (`min inbound: 2`).
- **Wave 5 (`Wave5-C`, 19 bài mới):** 4/4/4/4/3 → tổng 141/168 MDX.
- **Wave 6 (`Wave6-D`, 27 bài cuối):** 6/6/5/5/5 → đủ **168/168 MDX**.
- **Wave 7:** Khóa đồ thị `--strict`, dry-run production, build & kiểm định staging, chụp & soi ảnh trình duyệt thật.

---

## 4. Kết quả toàn bộ cổng kiểm định tự động

| Cổng kiểm định | Chế độ | Kết quả | Chi tiết thực đo |
| :--- | :--- | :---: | :--- |
| `python scripts/check-editorial-plan.py --all` | Toàn khung 168 | **PASS** | `50 plan50 active (50 released), 168 master articles (168 MDX on disk), 246 queries, 18 clusters, 84 taxonomy groups.` |
| `node web/scripts/claude-seo-audit.mjs --strict` | Nghiêm ngặt + `metadata_template.py` | **PASS** | `0/168 flagged as templated`, `824 link edges`, `min inbound: 2`, `0 warnings`, `0 errors` |
| `NEXT_PUBLIC_SITE_INDEXABLE=true npm run build && npm run seo:check:prod` | Production Dry-Run *(tạm thời, đã xóa biến môi trường)* | **PASS** | `186/186` static routes SSG, `181` HTML pages, `179` sitemap URLs, `168` canonical keywords, `0 errors` |
| `npm run check` | Staging mặc định (`noindex, nofollow`) | **PASS** | `verify-site.mjs`: **`7.460 passed, 0 warning(s), 0 failed`**; `seo:check`: **`0 errors`** |
| `node scripts/verify-site.mjs --strict-browser --shots <dir>` | Headless Chromium nghiêm ngặt | **PASS** | **`7.460 passed, 0 warning(s), 0 failed`**, đã mở soi trực quan 8 ảnh (Desktop Light/Dark `1440×900` & Mobile `390×844`: Trang chủ, Bài viết, Chuyên mục, Kiến thức, Từ điển) |

*Ghi chú: 3 cảnh báo LightningCSS về pseudo-class `:target-current` trong CSS mục lục có sẵn từ thiết kế trước đó — không phát sinh lỗi build hay lỗi render trình duyệt.*

---

## 5. Ghi chú minh bạch & Tồn đọng cần theo dõi

1. **4 nhóm `taxonomy-v0.1.json` chưa đặt làm `primaryTopic` trực tiếp:**
   - `D10.08` (4 bài y tế/sức khỏe — tuyến `06.8`): giữ nghiêm ngặt ở dạng brief tại [hold-medical/README.md](file:///F:/Thuviencaphe.com/docs/seo/briefs/hold-medical/README.md), **chỉ xuất bản sau khi có bác sĩ/chuyên gia dinh dưỡng rà soát**.
   - `D02.08`, `D04.06`, `D08.01`: chưa gán làm `primaryTopic` đơn lẻ ở vòng nền 168 bài; có thể triển khai ở các đợt mở rộng tiếp theo từ lộ trình 635 bài (`docs/tuyen-bai/MO-RONG-635-BAI.md`).
2. **Trạng thái `reviewer` trung thực:** Toàn bộ 168 bài giữ nhãn `"Chờ rà soát ..."` theo đúng lĩnh vực chuyên môn (chưa tự gán tên chuyên gia ký duyệt khi chưa qua rà soát thực tế).
3. **8 ảnh bìa cũ `> 200 KB`:** `roast.webp` (`200,7 KB`), `harvest.webp` (`223,0 KB`), `dak-nong-farm.webp` (`257,3 KB`), `nhan-xanh.webp` (`275,4 KB`), `washed-process.webp` (`275,5 KB`), `cau-dat-arabica.webp` (`289,6 KB`), `hill.webp` (`310,7 KB`), `scenes.webp` (`372,8 KB`). Có thể nén lại xuống `< 180 KB` khi tối ưu LCP ở đợt bảo trì kế tiếp. Toàn bộ 11 ảnh AI mới tạo ở Wave 1 đều `< 200 KB`.
4. **Nhãn minh bạch ảnh AI (IPTC/XMP):** Máy Windows hiện chưa cài `exiftool` nên `iptc_ai_label.py` không ghi được metadata XMP trực tiếp vào file `.webp`; thay vào đó toàn bộ **60/60 lượt dùng** 11 ảnh AI đều hiển thị công khai tiền tố `"Minh họa biên tập bằng AI: ..."` ngay trong `coverAlt` (hiển thị dưới ảnh bìa).
5. **An toàn Staging:** File `web/src/lib/site.ts` giữ nguyên `SITE_INDEXABLE = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true"`. Không chạm `prototype/`, `scripts/deploy*.py`, `TVCP-CODEX-CONTEXT.md`, `TVCP-TAXONOMY-PROPOSAL.json`. Không tự ý commit, push hay deploy.

---

## 6. Checklist 1 bước khi Go-Live & Nộp chỉ mục Google / Bing

Khi anh sẵn sàng mở index thật cho `https://thuviencaphe.com`:

1. **Build bản Production bật index (PowerShell 5.1):**
   ```powershell
   Set-Location "F:\Thuviencaphe.com\web"
   $env:NEXT_PUBLIC_SITE_INDEXABLE = "true"
   npm run build; if ($LASTEXITCODE -ne 0) { throw "Build failed" }
   npm run seo:check:prod; if ($LASTEXITCODE -ne 0) { throw "SEO check failed" }
   ```
2. **Đẩy `web/out/` lên hosting** (chỉ chạy kịch bản deploy kèm `scripts/production.htaccess` khi anh chủ động xác nhận Go-Live).
3. **Kiểm tra sau khi lên sóng:** xác nhận `https://thuviencaphe.com/robots.txt` cho phép thu thập (`Allow: /`, có khai báo `Sitemap: https://thuviencaphe.com/sitemap.xml`) và trang chủ không còn thẻ `noindex`.
4. **Nộp chỉ mục & theo dõi:**
   - **Google Search Console:** nộp `https://thuviencaphe.com/sitemap.xml`, kiểm tra URL mẫu cho 6 trang chặng `/chuyen-muc/.../` và 10 bài Hub chủ lực.
   - **Bing Webmaster Tools + IndexNow:** import từ Google Search Console để đồng bộ nguồn trích dẫn cho Microsoft Copilot.
   - **AI Search (`llms.txt`):** kiểm tra `https://thuviencaphe.com/llms.txt` truy cập được `HTTP 200`.
