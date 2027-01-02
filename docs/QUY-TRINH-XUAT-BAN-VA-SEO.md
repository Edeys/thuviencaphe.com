# QUY TRÌNH XUẤT BẢN, SEO & KIỂM ĐỊNH (`THUVIENCAPHE.COM`)

> Quy trình thao tác chuẩn (SOP) dành cho biên tập viên và AI agent khi thêm nội dung mới, đồng bộ dữ liệu AI Search và triển khai Go-Live.
> Xem thêm kiến trúc 3 lớp & lộ trình nội dung tại: [KIEN-TRUC-DANH-MUC-VA-CHIEN-LUOC-SEO.md](seo/KIEN-TRUC-DANH-MUC-VA-CHIEN-LUOC-SEO.md), [LO-TRINH-50-BAI-DOT-1.csv](seo/LO-TRINH-50-BAI-DOT-1.csv), [CONTENT-BRIEF-TEMPLATE.md](seo/CONTENT-BRIEF-TEMPLATE.md) và [CHECKLIST-DAU-VAO-CHU-WEB.md](seo/CHECKLIST-DAU-VAO-CHU-WEB.md).

---

## 1. Quy trình thêm 1 bài viết mới (6 bước)

1. Chốt câu hỏi theo [phiếu giao bài](seo/CONTENT-BRIEF-TEMPLATE.md). Đối chiếu từ khóa đúng truy vấn, không lấy tổng nhóm. Cập nhật trạng thái, liên kết và nguồn trong [lộ trình](seo/LO-TRINH-50-BAI-DOT-1.csv). **Chọn đúng chặng (`01`–`06`) và kiểm tra slug không trùng** trong `web/src/data/pillars.ts` và `web/src/content/articles/`.
   - `01` → `cay-va-vung-trong`
   - `02` → `so-che-va-len-men`
   - `03` → `hat-va-fine-robusta`
   - `04` → `khoa-hoc-rang`
   - `05` → `pha-che-va-chiet-xuat`
   - `06` → `cam-quan-va-thi-truong`
2. **Chuẩn bị ảnh bìa `.webp`** tại `web/public/images/<ten-anh>.webp` (ưu tiên tỉ lệ `16:9` hoặc `16:10`, dung lượng gọn).
3. **Tạo file MDX** tại `web/src/content/articles/<slug>.mdx` theo mẫu frontmatter bắt buộc dưới đây.
4. **Quy tắc viết thân bài MDX:**
   - **Bảng dữ liệu:** **KHÔNG** dùng bảng Markdown pipe (`| :--- |`). Luôn dùng HTML/JSX:
     ```jsx
     <div className="table-wrap">
       <table>
         <thead>
           <tr><th>Tiêu chí</th><th>Giá trị</th></tr>
         </thead>
         <tbody>
           <tr><td>Mẫu</td><td>Dữ liệu</td></tr>
         </tbody>
       </table>
     </div>
     ```
   - **Thuật ngữ tại chỗ:** `<Term id="maillard" />` — kiểm tra `id` tồn tại thật trong `web/src/data/glossary.ts`.
   - **Sơ đồ 0-JS (nếu có):** `<CoffeeAnatomyDiagram />` hoặc `<RoastStagesDiagram />`.
   - **Cấu trúc H2/H3:** Đặt tiêu đề H2 rõ nghĩa để `EditorialSidebarTOC` và `CompactMobileTOC` tự sinh neo `id` tự động.
   - **Chống AI Slop:** Mọi con số cứng phải có nguồn đối chiếu; không khẳng định mốc nhiệt độ/giờ lên men chung cho mọi máy/giống; ghi rõ `reviewer` trung thực (ví dụ `"Chờ rà soát thực địa"` nếu chưa có Q/R Grader duyệt).
5. **Đồng bộ `web/public/llms.txt`:** Thêm 1 dòng `- <Tiêu đề>: https://thuviencaphe.com/bai-viet/<slug>/` vào mục `## Bài viết nền tảng`. (`sitemap.xml` sẽ tự cập nhật khi build.)
6. Từ thư mục gốc, chạy `python scripts/check-editorial-plan.py` để kiểm tra bảng 50 bài và 4 công cụ. Chạy tiếp cổng kiểm định từ thư mục web.
   ```powershell
   cd F:\Thuviencaphe.com\web; npm run check
   ```
   Nếu bài viết mới có thêm sơ đồ hoặc bảng rộng, chụp ảnh kiểm tra luôn:
   ```powershell
   node scripts/verify-site.mjs --strict-browser --shots "<thu-muc-scratch>"
   ```

### Mẫu Frontmatter MDX chuẩn

```yaml
---
title: "Tiêu đề chính xác, tự nhiên theo truy vấn Việt Nam"
seoTitle: "Tiêu đề SEO ≤ 40 ký tự (cộng suffix ≤ 58)"
kicker: "CHUYÊN KHẢO"
category: "Tên chuyên mục ngắn"
pillarSlug: "so-che-va-len-men"
stage: "02"
clusterId: "so-che-natural-honey-washed"
primaryTopic: "D04.01"
primaryKeyword: "từ khóa chính duy nhất của bài"
searchIntent: "informational"
articleRole: "spoke"
level: "basic"
species: ["robusta"]
methods: ["natural", "honey", "washed"]
excerpt: "Tóm tắt 1–2 câu hấp dẫn dùng cho thẻ bài viết và meta description (120–160 ký tự)."
quickAnswer: "Đoạn trả lời trực diện 45–60 từ giải quyết ngay câu hỏi chính của người đọc và tối ưu trích dẫn AI Overviews."
date: "2026-12-30"
updatedAt: "2026-12-30"
readTime: "8 phút đọc"
coverImage: "/images/harvest.webp"
coverAlt: "Mô tả cụ thể ảnh bằng tiếng Việt để phục vụ SEO ảnh và trình đọc màn hình"
author: "Ban biên tập Thư Viện Cà Phê"
reviewer: "Chờ rà soát chuyên gia thực địa"
featured: false
takeaways:
  - "Ý chính 1 ngắn gọn, có số liệu hoặc cơ chế cốt lõi."
  - "Ý chính 2 rút ra ứng dụng thực tế tại Việt Nam."
  - "Ý chính 3 nêu rõ giới hạn áp dụng hoặc sai lầm cần tránh."
faq:
  - q: "Câu hỏi thường gặp sát ý định tìm kiếm?"
    a: "Câu trả lời súc tích, chính xác, không vòng vo."
  - q: "Câu hỏi thực tế thứ hai?"
    a: "Câu trả lời rõ ràng kèm điều kiện áp dụng."
references:
  - title: "Tên tiêu chuẩn / báo cáo / sách"
    source: "Tổ chức hoặc tác giả, năm"
    url: "https://..."
---
```

---

## 2. Quy trình thêm thuật ngữ mới vào Từ điển

1. Mở `web/src/data/glossary.ts` và thêm object mới với `id` kebab-case không dấu.
2. `category` phải thuộc 1 trong 5 nhóm lọc hiện có: `"Giải phẫu"`, `"Sơ chế"`, `"Hóa học & Rang"`, `"Chiết xuất"`, `"Tiêu chuẩn"`.
3. `articleSlug` (nếu có) phải khớp đúng tên file `.mdx` (không đuôi `.mdx`).
4. `DefinedTermSet` JSON-LD, trang `/tu-dien/` và đếm số mục sẽ tự động đồng bộ từ `GLOSSARY_TERMS.length`.
5. Chạy `npm run check`.

---

## 3. Quy trình kiểm định chất lượng trước khi bàn giao

Không có ngưỡng số từ cho toàn bài. `web/scripts/seo-check.mjs` kiểm tra câu trả lời 45–60 từ, nguồn, trạng thái rà soát, từ khóa trùng sau chuẩn hóa, liên kết và tính nhất quán của cụm. Số bài chờ rà soát được báo riêng. Kiểm tra ngữ nghĩa và xác thực nguồn vẫn do người biên tập thực hiện.

Cổng `web/scripts/verify-site.mjs` kiểm tra tự động 3 lớp.

1. **Lớp 1 — Luật mã nguồn & Nội dung:** Không có `three`/WebGL/`labs`/`mau-2`; cấu hình `output: "export"` + `trailingSlash: true`; giữ đủ token màu và font `Lexend`/`Roboto`; đủ frontmatter MDX, `pillarSlug`/`stage` khớp nhau, không có pipe table thô, mọi `<Term id>` hợp lệ, `llms.txt` đồng bộ đủ bài & chặng.
2. **Lớp 2 — Static Export (`web/out/`):** Đủ mọi trang HTML tĩnh, `sitemap.xml`, `robots.txt`, `llms.txt`, `icon.svg`, không còn `out/mau-2/`, `robots.txt` khớp biến `SITE_INDEXABLE`.
3. **Lớp 3 — Chromium Headless thực tế (Desktop `1440×900`, Mobile `390×844`, Dark Mode):** HTTP `200` trên mọi route, `0` console/page error, `1` `<h1>`/trang, canonical đúng domain, đủ 7 loại JSON-LD, `0` `<canvas>`, `0` tràn ngang, **không có `.brand-banner` ở đầu bất kỳ trang nào**, font `Lexend` + `Roboto` đã load, thông số cỡ chữ khớp đúng chuẩn `dautudatnongnghiep.com`, tìm kiếm `?q=Maillard` hoạt động, Dark Mode `#121110` hoạt động.

---

## 4. Checklist Go-Live (CHỈ làm khi người dùng yêu cầu công khai)

1. Rà soát lại toàn bộ bài viết có nhãn `reviewer: "Chờ rà soát..."` và cập nhật trạng thái thực tế.
2. Kiểm tra chính xác `SITE_URL = "https://thuviencaphe.com"` trong `web/src/lib/site.ts`.
3. Build production với biến môi trường `NEXT_PUBLIC_SITE_INDEXABLE=true` (trong `web/src/lib/site.ts`, công tắc `SITE_INDEXABLE` đọc trực tiếp biến này — bước này đồng thời gỡ `noindex` ở metadata và chuyển `robots.txt` sang chế độ cho phép Googlebot, Bingbot, Applebot, OAI-SearchBot, Claude-SearchBot, PerplexityBot).
4. Dùng phiên PowerShell riêng cho production để bản dựng sau vẫn an toàn. Dừng ngay khi có lỗi.

   ```powershell
   Set-Location -LiteralPath 'F:\Thuviencaphe.com\web'
   $env:NEXT_PUBLIC_SITE_INDEXABLE = "true"
   try {
     npm run build
     if ($LASTEXITCODE -ne 0) { throw "Production build failed" }
     node scripts/verify-site.mjs --strict-browser --shots "$env:TEMP\tvc-release"
     if ($LASTEXITCODE -ne 0) { throw "Browser check failed" }
     npm run seo:check:prod
     if ($LASTEXITCODE -ne 0) { throw "Production SEO check failed" }
   } finally {
     Remove-Item Env:NEXT_PUBLIC_SITE_INDEXABLE -ErrorAction SilentlyContinue
   }
   ```

5. Kiểm tra commit đã hợp nhất, sao lưu bản đang chạy và `.htaccess` ngoài thư mục công khai. Khi được duyệt, triển khai đúng nội dung `web/out/` đã kiểm định. Ưu tiên FTPS, tải tài nguyên trước HTML rồi thay `.htaccess` bằng `scripts/production.htaccess` cuối cùng. Giữ lại cấu hình riêng của hosting. Nếu có lỗi, khôi phục bản sao cùng cấu hình cũ.
6. Làm mới cache CDN cho các URL đã thay đổi, đặc biệt `robots.txt`, `sitemap.xml`, `rss.xml` và `llms.txt`. Mở URL chính xác không kèm tham số. Kiểm tra HTTP 200, canonical, meta robots và header X-Robots-Tag trên từng trang trong sitemap. Kiểm tra cả chuyển hướng HTTPS, tên miền chính và mã 404 cho trang không tồn tại.
7. Khi đã có quyền quản trị công cụ tìm kiếm, khai báo `https://thuviencaphe.com/sitemap.xml` trên Google Search Console và Bing Webmaster Tools.
8. **IndexNow (Bing, Copilot, Yandex):** File khóa xác thực `web/public/a69466d88df59931614b24b7639dff50.txt` đã được tạo sẵn trong repo. Sau khi deploy bản production chứa file khóa này lên `https://thuviencaphe.com/a69466d88df59931614b24b7639dff50.txt`, chạy lệnh gửi toàn bộ URL trong sitemap:

   ```powershell
   Set-Location -LiteralPath 'F:\Thuviencaphe.com'
   $env:INDEXNOW_KEY = "a69466d88df59931614b24b7639dff50"
   node scripts/ping-indexnow.mjs
   Remove-Item Env:INDEXNOW_KEY -ErrorAction SilentlyContinue
   ```
