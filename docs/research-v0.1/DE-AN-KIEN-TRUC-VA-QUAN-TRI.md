# THƯ VIỆN CÀ PHÊ — ĐỀ ÁN NỀN TẢNG v0.1
**Ngày:** 30/12/2026 • **Trạng thái:** nghiên cứu và đặc tả. Chưa thay đổi website hiện có, chưa đăng ký tên miền hoặc chi tiền.

## 1. Quyết định định vị và kiến trúc
Thư viện tri thức toàn chuỗi cà phê tiếng Việt, không phải blog theo ngày đăng. Người đọc học từ đầu đến chuyên sâu, tìm thuật ngữ, nhảy theo liên kết, áp dụng vào công việc. Giọng văn rõ như người làm nghề đang hướng dẫn, không viết hàn lâm. Kiểm chứng kỹ ở hậu trường, diễn đạt đơn giản ở mặt tiền; không gắn nguồn từng câu phổ thông, nhưng số liệu, tranh luận, phát hiện mới, hướng dẫn an toàn và nguồn yêu cầu ghi công phải chỉ rõ. Không sao chép PrimeCoffee hoặc khóa học.

**Khuyến nghị:** giữ Astro + Starlight + Pagefind hiện có. Thiết kế mô hình dữ liệu độc lập framework, ID/URL bền vững. Dùng Git + tệp nội dung chuẩn hoặc manifest kiểm tra được làm nguồn biên tập đầu; không dựng VPS/database/Next.js chỉ vì dự kiến nhiều bài. Khi cần CMS nhiều biên tập viên, relations và quyền sâu, chuyển Payload + PostgreSQL thông qua adapter xuất snapshot đã duyệt, không cần viết lại frontend. Chưa chốt triển khai trước khi benchmark trên repo thật.

## 2. Kiểm toán kho cũ — không làm lại
Đã đọc PROJECT.md (kho riêng; xem bản gốc trong Library), đặc tả 04/11/2026 (kho riêng; xem bản gốc trong Library), README website (kho riêng; xem bản gốc trong Library), kết quả kiểm thử cũ (kho riêng; xem bản gốc trong Library), BLOG_KNOWLEDGE_MAP (kho riêng; xem bản gốc trong Library).
- Xác minh 24 thư mục Barista Hustle, 256 file Markdown transcript (phân trang đến hết), 6 corpus tổng hợp NotebookLM, 25 file cấp đầu + 2 thư mục con Research - Robusta Processing, 60 file cấp đầu Tamba. Coffee Knowledge Corpus có 8 nhánh.
- README báo 956 bản lưu, 950 URL riêng và 18 bài nhập môn chưa thẩm định đầy đủ. Đây là báo cáo dự án, chưa đếm lại toàn bộ.
- SHA256 xác nhận 4 cặp PDF trùng tuyệt đối UCDA Handbook, CQI FineRobusta, HuangMei2023, CN113439793A giữa nhóm PDF Robusta và NotebookLM. Không xóa, di chuyển hay tải lại.
- Tìm thấy library.json (kho riêng; xem bản gốc trong Library) (159.849 byte) và source-index.json (kho riêng; xem bản gốc trong Library) (333.524 byte). README đã mô tả inventory, draft, review, series, publish có tên người duyệt, hash chống ghi đè, backup manifest, unpublish, kiểm tra không lộ draft/nguồn private. **Nâng cấp mô hình hiện hữu, không tạo nguồn chỉnh sửa thứ hai.**
- Web hiện có giao diện workspace đọc kiểu Obsidian, cây trái/nội dung giữa/mục lục phải, tab, lịch sử, đọc không JS, Pagefind, mobile, preview loopback. Giữ cơ chế build/release; làm cây điều hướng nhỏ gọn cho quy mô lớn.
- Mạnh về rang, nước pha, espresso, xử lý/lên men Robusta; thiếu canh tác VN chuyên sâu, hồ sơ giống, phin đo thực nghiệm, decaf, bảo quản, luật và thị trường cập nhật, tiêu chuẩn hiện hành. Các tóm tắt AI là nguồn thứ cấp; không mặc định đúng.
- Kho hiện có (kho riêng; xem bản gốc trong Library) giữ nguyên. Không tự công khai khóa học, tài liệu quyền hạn chế hoặc nhật ký farm.

## 3. Bản đồ toàn ngành và phân loại
BAN-DO-TRI-THUC.md + taxonomy-v0.1.json: **10 trụ cột, 80 nhóm con, 581 đề mục hạt giống**, không phải 581 bài đã viết. Một bài có một chủ đề chính, nhiều quan hệ, nhiều lộ trình. Đề mục có thể hợp nhất sau rà soát.
| Sáu nhánh cũ | Mười nhánh mới |
|---|---|
| Nông học / terroir | D01 cây/giống/nguồn gốc + D02 canh tác |
| Sơ chế/lên men | D03 thu hoạch + D04 sơ chế/lên men + D05 phơi/nhân xanh |
| Rang | D06 rang |
| Chiết xuất/pha chế | D07 xay/nước/chiết xuất + D08 pha |
| Cảm quan/cupping | D09 cảm quan/QC |
| Kinh tế chuỗi | D10 giá trị/thị trường/văn hóa |

Loài, vùng, phương pháp, đối tượng, level, loại bài là chiều lọc, không phải cây lặp. Một trang pH sở hữu định nghĩa; trang đo pH dịch quả sở hữu SOP; trang pH nước pha là ứng dụng. Không tạo 10 bài pH giống nhau. Chỉ tách khi câu hỏi/ứng dụng đủ khác. Các dữ liệu catalog giống/vùng/thị trường dùng thực thể riêng, không copy vào hàng loạt bài. Data động phải kèm kỳ niên vụ, đơn vị và ngày nguồn.

## 4. Chuẩn dữ liệu độc lập (hợp đồng dữ liệu)
- Article: immutable ID, slug canonical, title/aliases, câu hỏi được giải quyết, type, primary_topic, secondary_topics, concepts, level, species/method/region, summary, sections, related IDs, state, source/evidence IDs, published/review date, version, old URLs. Dùng UUID hoặc key cấp một lần; không phụ thuộc thư mục.
- Topic: ID, parent, title, scope, order; một primary parent. Concept: ID/term/alias, bài canonical; glossary sinh từ đây, tag có danh mục kiểm soát.
- Relation: ID nguồn/đích, kiểu requires, explains, applies_to, measured_by, contrasts, troubleshoots, evidenced_by, related. Sinh backlink tự động; kiểm tra đích tồn tại và cycles requires. Không chỉ dùng related cho mọi link.
- Source: title, author, date/edition, language, URL/DOI, full PDF URL, access/rights, file hash/page count, retrieved_at, classification (nghiên cứu gốc, tổng quan, tổ chức hướng dẫn, practitioner, nguồn cũ), domain IDs.
- Evidence: claim ID + article ID, source ID, exact page/table/section/video timecode, paraphrase ngắn, method/species/region/sample/control, units/matrix, limitations, confidence, corroboration, review date. Sổ nguồn private; dẫn số liệu/chứng cứ khi cần; không nhầm nguyên văn với diễn giải.
- Revision: content hash, thay đổi, reviewer/date, status. Redirect: URL cũ → URL canonical; quản lý hợp nhất. Asset: hash, alt, license, source, private/public, variant. LearningPath: danh sách ordered article IDs và mục tiêu. Experiment: lot ID, treatment, methods, data/replicate/blind test and visibility. ReleaseSnapshot: reviewed revisions + approved assets only. Tách out private sources, draft, RAG và metadata khỏi output public.

Ví dụ một ID pH giữ cố định kể cả khi chuyển taxonomy; bài liên kết tới đo pH dịch quả, axit hữu cơ, lên men ít oxy. Bài nghiên cứu có exact conditions, không biến kết quả S-33 ở Thái Lan thành quy tắc Việt Nam.

## 5. Quy tắc biên tập
Một bài gồm: (1) tiêu đề/câu hỏi thật rõ, tóm tắt 30 giây; (2) định nghĩa và cơ chế từ dễ đến chuyên sâu, giải nghĩa tiếng Anh; (3) ví dụ cụ thể/hình tự thiết kế khi cần; (4) cách áp dụng và điều kiện; (5) lỗi và điều cần nhớ; (6) bài cần đọc trước, liên quan, tiếp theo; (7) nguồn chọn lọc khi số liệu/nghiên cứu/an toàn/tranh luận hoặc quyền yêu cầu.
Loại bài: định nghĩa, cơ chế, hướng dẫn, so sánh, chẩn đoán, case thực nghiệm, hồ sơ thực thể, tổng quan/hub. Không rập khuôn cả bài nào cũng có checklist hoặc recipe. Kiểm chứng claim quan trọng bằng gốc; nếu mâu thuẫn tìm thêm nguồn độc lập, ghi phạm vi/thời điểm. Không suy ra hương vị từ mùi quả hoặc dùng thí nghiệm khác loài/khí hậu để ra recipe tuyệt đối.
Workflow: đề xuất ID → tìm title/alias/concept và semantic chống trùng → xác định scope → đề cương + evidence map → viết nguyên gốc → kiểm chứng và đối chiếu → xét bản quyền/an toàn/links → preview private → biên tập viên duyệt → release snapshot → QA → publish. RAG hỗ trợ nghiên cứu; AI không tự publish. Khi sửa bài gốc, rà backlink, cập nhật revision, giữ redirect nếu hợp nhất. Kho tài liệu nguồn không được build public.

## 6. Tech stack: so sánh, điểm yếu và đường thoát
| Giải pháp | Đánh giá |
|---|---|
| Astro + Starlight + JSON/Markdown Git + Pagefind | **Ưu tiên hiện tại.** Tiếp tục lõi có sẵn, HTML tĩnh, site độc lập backend, search tĩnh. Khi manifest phình, tách record theo ID/chunk và tạo snapshot bằng adapter. Không nhét PDF/media vào Git. |
| Decap / Keystatic | UI chỉnh Git, hữu ích cho người không dùng code. Hỗ trợ refs/schema/auth phải test. Decap editorial workflow PR; Keystatic GitHub cần Node/API cho admin. |
| Payload + PostgreSQL (headless) | **Đích cần xem xét** khi nhiều người và quan hệ/phân quyền/versions. Admin/backend riêng; Astro nhận snapshot approved. Export JSON/Markdown giữ ID và slug. |
| Directus + PostgreSQL | Studio và SQL tốt; giấy phép source-available MSCL, Open Innovation Grant có điều kiện; không mặc định free. |
| Next.js + Payload/ISR | Khi có app động/tài khoản/ISR nhiều hơn thư viện. Runtime/cache và vận hành tăng; không đổi chỉ vì nhiều bài. |
| WordPress headless / MediaWiki / Quartz / Hugo | WP quen thuộc nhưng relations/schema cần custom; MediaWiki hợp cộng đồng sửa; Quartz tham khảo graph/Obsidian; Hugo đối chứng build. Không rewrite vì mốt. |

Sources: [Astro Content Collections](https://docs.astro.build/en/guides/content-collections/), [Starlight](https://starlight.astro.build/), [Payload Postgres](https://payloadcms.com/docs/database/postgres), [relationships](https://payloadcms.com/docs/fields/relationship), [drafts](https://payloadcms.com/docs/versions/drafts), [versioning](https://payloadcms.com/docs/versions/overview), [Directus](https://directus.com/pricing), [Decap](https://decapcms.org/docs/editorial-workflows/), [Keystatic](https://keystatic.com/docs/github-mode), [Next ISR](https://nextjs.org/docs/app/guides/incremental-static-regeneration), [WordPress REST](https://developer.wordpress.org/rest-api/reference/).

## 7. Hosting, storage và chi phí
Website public: HTML/CSS/JS/CDN, không cần VPS riêng lúc đầu. Cloudflare đang hướng dự án Astro mới sang Workers Static Assets ([hướng dẫn](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)). Pages đang chạy tốt vẫn giữ được. Free 20.000 **files**, paid 100.000 files, không phải bài. Pages 500 builds/tháng, timeout 20 phút, 25 MiB/file. Workers Paid tối thiểu $5/tháng (khác zone Pro). Request static trực tiếp không thu phí theo policy; phần động có quota/chi phí riêng.
- PDF private: kho riêng, không Git/site public. Ảnh public: object storage/CDN, chỉ tài sản được phép. R2 Standard 10GB-tháng free, miễn egress trực tiếp; từ 1/1/2027 thuê bao mới $0,0185/GB-tháng vượt quota. Ví dụ 100GB, vẫn trong quota request: 90×$0,0185≈$1,67/tháng storage chưa thuế. Không bật thẻ.
- Khi cần CMS: VPS hoặc managed Node runtime + Postgres. Ví dụ CloudFly Standard 2vCPU/4GB/80GB 300.000đ/tháng; 4vCPU/8GB/120GB 520.000đ; DO 2vCPU/4GiB $24/tháng (kiểm 30/12/2026 chưa backup/VAT); phải thử độ trễ VN/backup/bảo mật. Không bắt đầu bằng free VPS phụ thuộc điều kiện/quota.
- Mốc free 14.000 files: cảnh báo; >18.000 thử tier trả phí/host khác, không cần migrate CMS. 20.000 bài không fit 20k files chưa tính index/CSS/ảnh. Backup bản dữ liệu và media gốc độc lập.
- Các tài liệu thu thập để học cá nhân; nếu chuyển sang Drive dùng folder private đã kiểm access. Không đặt PDF bản quyền ở folder anyone-with-link.

Nguồn: [Workers limits](https://developers.cloudflare.com/workers/platform/limits/), [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/), [Pages limits](https://developers.cloudflare.com/pages/platform/limits/), [R2 pricing](https://developers.cloudflare.com/r2/pricing/), [CloudFly](https://cloudfly.vn/cloud-server-standard), [DO](https://www.digitalocean.com/pricing/droplets). Giá recheck trước khi mua.

## 8. Tìm kiếm, UX, SEO, bảo mật
Pagefind trước: lang=vi, aliases VN/Anh, dấu/không dấu, kiểm test đ/d, S33/S-33, cà phê vối/robusta/canephora. Mục tiêu ≥90% đúng top5 trên 100–200 câu hỏi tra cứu gán nhãn; nguồn [Pagefind search config](https://pagefind.app/docs/search-config/). Nếu thiếu typo/facet/hybrid, thử Meilisearch/Typesense hoặc Postgres pg_trgm/unaccent/pgvector sau đo, không thêm vector DB ngay. Index private RAG khác public.
Mobile-first: cây thu gọn, nội dung HTML khi JS tắt, mục lục, graph local vài bước; không load 20k nodes hay sidebar full ở mỗi page. Canonical, sitemap publish-only, breadcrumbs, redirects 301, hub có giá trị; không tạo hàng nghìn tag mỏng. Preview private xác thực; noindex không phải quyền. Agent không có quyền publish. Sao lưu DB, assets, nguồn, export snapshot độc lập; thử restore định kỳ.

## 9. Benchmark trước khi chốt CMS/hosting
Repo cũ mô tả npm test, check, test:browser, test:review, content validate/inventory và build/current.json. Kiểm package.json thật khi máy online. **Chưa chạy benchmark repo thật**. Kết quả 04/11/2026 4/4 tests và 6/6 browser là lịch sử, không phải hôm nay.
Tạo 30–50 bài thật mẫu + fixture synthetic 1k, 5k, 20k (độ dài gần thực, 6–12 relations, Unicode/ảnh metadata), 3 lần cold/warm trên cấu hình CI. Không publish fixture.
- Target build 1k≤3 phút, 5k≤10 phút, 20k≤15 phút nếu CI timeout 20 phút; đo RAM, file count, index MB, time to publish. Target không phải kết quả đảm bảo.
- 0 broken links, trùng ID/slug, thiếu source, draft/raw leak; 100% sitemap/canonical đúng; URL cũ hoạt động; roundtrip export/import giữ IDs, slug, content, relations. Mobile LCP≤2,5s, INP≤200ms, CLS≤0,1 ở P75 người thật sau triển khai; lab chỉ chỉ báo.
- Search top5≥90%, responsive/noJS/accessibility; test 2 editor và collision; backup/restore compare count và SHA.
- Nếu thất bại, profiling trước; thử CI khác/partial render/SSR phù hợp, không đổi framework mù.
- Migration: export current manifest/file → chuẩn normalize → staging Payload/Postgres → so roundtrip Markdown/JSON, hình/bảng, link, slug, IDs/sitemap → chỉ chuyển writer authority khi pass → rollback snapshot cũ. Không dual-write.

## 10. Kế hoạch thi hành
A: giữ domain (anh tự mua), kiểm kê/taxonomy/catalog. Chốt schema v1 và mapping 6→10.
B: pilot 41 đề mục D03–D05 trong PILOT-BACKLOG.csv; kiểm nguồn và viết bài sau. Thêm 10–20 bài cross-domain làm prerequisite.
C: đọc repo thật, branch staging, không ghi đè; adapter, test preview/privacy/export 1k/5k/20k. Chọn CMS/host khi có số liệu.
D: domain DNS/hosting, QA/editor duyệt, deploy approved articles, SEO; ưu tiên nội dung thực tế Fine Robusta.
E: mở rộng D01/D02/D05–D09, D10 dữ liệu sống tách, atlas, giống, phin; chỉ triển khai CMS động khi nhu cầu rõ.
**Không mua dịch vụ, không thay code, không xuất bản public.** v0.1 là bản nghiên cứu để quyết định, không cam kết không có refactor: mục tiêu tiếp tục tăng trưởng mà không mất dữ liệu/đường dẫn khi thay công cụ.
