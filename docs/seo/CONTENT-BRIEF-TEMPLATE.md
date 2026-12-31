# MẪU SEO CONTENT BRIEF & FRONTMATTER v2 — `THUVIENCAPHE.COM`

> Dùng mẫu này trước khi viết mọi bài viết mới trong `LO-TRINH-50-BAI-DOT-1.csv`.  
> Mọi bài bắt buộc pass `cd F:\Thuviencaphe.com\web; npm run check` (gồm Next build + Playwright Variant B + SEO Quality Gate).

---

## Phần 1. Phiếu Định hướng SERP (Brief 1 phút trước khi viết)

| Trường | Yêu cầu chuẩn |
| :--- | :--- |
| **Slug URL phẳng** | `/bai-viet/<slug>/` (tiếng Việt không dấu, 3–7 từ, chứa từ khóa chính, không ghi năm) |
| **Chặng & Cụm SEO** | `pillarSlug` (1 trong 6 chặng) + `clusterId` (1 trong 18 cụm tại `web/src/data/clusters.ts`) + `primaryTopic` (`D01.01–D10.07`) |
| **Primary Keyword** | **Duy nhất trên toàn site** (`seo-check.mjs` sẽ chặn nếu trùng với bài khác!) |
| **Search Intent** | Chọn đúng 1 ý định chính: `definition` · `how-to` · `comparison` · `informational` · `troubleshooting` · `commercial-investigation` |
| **Góc nhìn vượt Top 10 (Information Gain)** | Nêu rõ 1–2 yếu tố bài này có mà đối thủ chưa có: *số liệu đo thực địa Tây Nguyên, bảng đối chiếu tiêu chuẩn CQI/SCA/FAO, sơ đồ SVG 0-JS, hoặc link thẳng công cụ tính.* |
| **Liên kết nội bộ bắt buộc** | Tối thiểu **3–5 link ngữ cảnh trong thân bài** (1 về bài Hub / Chặng + 2–3 bài Spoke liên quan + 1 về `/cong-cu/` hoặc `/tu-dien/` nếu hợp lý) |
| **Độ dài mục tiêu** | Hub Pillar: **2.200–3.200 từ** · Spoke chuyên sâu: **1.600–2.400 từ** · Giải nghĩa sâu: **1.200–1.800 từ** |

---

## Phần 2. Khung Cấu trúc Bài Chuẩn SEO + AI Citability (2026)

1. **Mở đầu (30% đầu trang — vùng AI trích dẫn nhiều nhất):**
   - `quickAnswer` (45–60 từ): trả lời trực diện câu hỏi chính ngay câu đầu theo cấu trúc *"X là..."* hoặc *"Tỷ lệ chuẩn là..."*.
   - `takeaways` (3 gạch đầu dòng ngắn gọn có con số/cơ chế cốt lõi).
   - Ảnh bìa thực tế (`coverImage` + `coverAlt` mô tả cụ thể bằng tiếng Việt, đã chạy `npm run assets:generate` để tạo bản responsive WebP).
2. **Thân bài (H2 dạng câu hỏi hoặc mục rõ nghĩa, đoạn văn 2–4 câu dễ đọc trên Mobile):**
   - Ít nhất **1 bảng đối chiếu** (viết bằng `<div className="table-wrap"><table>...</table></div>` theo đúng Luật 6 của `AGENTS.md`).
   - Nhúng `<Term id="..." />` cho thuật ngữ chuyên ngành đã có trong `glossary.ts`.
   - Có **1 khối Ghi chép thực địa / Điều kiện áp dụng tại Việt Nam** (loài, giống, vùng, nhiệt độ, giới hạn áp dụng — tuyệt đối không chép cứng mốc giờ/nhiệt độ như chân lý cho mọi máy/vùng).
3. **Kết bài:**
   - `faq` (3–4 câu hỏi thật sát People Also Ask Việt Nam).
   - `references` (tối thiểu 2 nguồn đối chiếu ưu tiên tiêu chuẩn quốc tế/quốc gia, sách chuyên khảo hoặc nghiên cứu bình duyệt).

---

## Phần 3. Mẫu Frontmatter MDX v2 (Tương thích 100% `verify-site.mjs` & `seo-check.mjs`)

```yaml
---
title: "Tiêu đề H1 đầy đủ, hấp dẫn và rõ nghĩa cho người đọc Việt Nam"
seoTitle: "Tiêu đề SEO ≤ 40 ký tự (cộng suffix ≤ 58)"
seoDescription: "Mô tả 125–155 ký tự súc tích, không lặp nguyên văn title, nêu rõ giá trị cụ thể bài viết mang lại."
kicker: "CHẶNG 03 · HẠT & FINE ROBUSTA"
category: "Hạt & Fine Robusta"
pillarSlug: "hat-va-fine-robusta"
stage: "03"
clusterId: "fine-robusta-specialty"
primaryTopic: "D09.04"
primaryKeyword: "từ khóa chính duy nhất của bài"
searchIntent: "definition"
articleRole: "spoke"
level: "basic"
species: ["robusta"]
methods: ["natural", "honey", "washed"]
excerpt: "Tóm tắt 1–2 câu dùng cho card bài viết (120–160 ký tự nếu không tách seoDescription)."
quickAnswer: "Đoạn trả lời trực diện 45–60 từ giải quyết ngay câu hỏi chính của người tìm kiếm."
date: "2026-12-30"
updatedAt: "2026-12-30"
readTime: "8 phút đọc"
coverImage: "/images/ten-anh-thuc-te.webp"
coverAlt: "Mô tả chính xác nội dung bức ảnh bằng tiếng Việt (20–110 ký tự)"
author: "Xuân Lợi"
authorId: "xuan-loi"
reviewer: "Đã đối chiếu nguồn tài liệu mở (Chờ rà soát R Grader)"
featured: false
relatedSlugs:
  - "slug-bai-lien-quan-1"
  - "slug-bai-lien-quan-2"
  - "slug-bai-lien-quan-3"
takeaways:
  - "Ý chính 1 có con số hoặc cơ chế rõ ràng."
  - "Ý chính 2 rút ra ứng dụng thực tế tại Việt Nam."
  - "Ý chính 3 nêu rõ giới hạn áp dụng hoặc sai lầm phổ biến."
faq:
  - q: "Câu hỏi thực tế 1 sát truy vấn người Việt?"
    a: "Câu trả lời trực diện, gọn rõ trong 2–3 câu."
  - q: "Câu hỏi thực tế 2?"
    a: "Câu trả lời có điều kiện áp dụng cụ thể."
references:
  - title: "Tên tiêu chuẩn / sách / nghiên cứu gốc"
    source: "Tác giả / Tổ chức (Năm)"
    url: "https://..."
---
```
