# Thư Viện Cà Phê

Kho kiến thức cà phê tiếng Việt theo chuỗi từ nông trại đến tách cà phê, tổ chức như một thư viện liên kết. Website chính thức được xây dựng bằng **Next.js 15 Static Export** theo **Layout Variant B (Tạp chí Tri thức Mở × Chuỗi Giá Trị 01 → 06)** trong thư mục `web/`, hiện đang chạy bản staging (`noindex, nofollow`, `Disallow: /`) tại [thuviencaphe.com](https://thuviencaphe.com/) để chờ thẩm định biên tập trước khi mở công khai.

## Quy chuẩn & Vận hành

- [AGENTS.md](AGENTS.md): 10 luật cứng bảo vệ kiến trúc static export, typography `Lexend`/`Roboto`, bảng màu thương hiệu và quy trình kiểm định bắt buộc cho AI agent / biên tập viên.
- [Thiết kế & Đặc tả layout đã chốt](docs/DESIGN-SYSTEM-VA-LAYOUT-CHOT.md): tokens Light/Dark, breakpoints và wireframe chi tiết cho từng loại trang.
- [Quy trình xuất bản & SEO](docs/QUY-TRINH-XUAT-BAN-VA-SEO.md): SOP thêm bài MDX, đồng bộ `llms.txt`, kiểm định tự động và checklist Go-Live.

## Bắt đầu nghiên cứu

- [Tủ sách biên tập](docs/research-v0.1/TU-SACH-CA-PHE.md) và [bảng tra Excel](docs/research-v0.1/TU-SACH-CA-PHE.xlsx) gồm 30 đầu sách, sổ tay và bộ tra cứu theo 10 danh mục, kèm 10 nghiên cứu gốc và phiếu kiểm chứng từng nhận định.
- [Bản đồ tri thức](docs/research-v0.1/BAN-DO-TRI-THUC.md): 10 trụ cột, 80 nhóm, 581 đề mục dự kiến.
- [Taxonomy JSON](docs/research-v0.1/taxonomy-v0.1.json): cây danh mục dùng cho CMS, giữ ID ổn định.
- [Đề án kiến trúc và quản trị](docs/research-v0.1/DE-AN-KIEN-TRUC-VA-QUAN-TRI.md).
- [Nguồn tham khảo](docs/research-v0.1/SOURCE-CATALOG.csv): 260 hồ sơ, 239 mã canonical; metadata và link công khai, không phải nội dung PDF.
- [Backlog pilot](docs/research-v0.1/PILOT-BACKLOG.csv): 41 đề mục ưu tiên thu hoạch, chế biến, lên men và phơi sấy.
- [Mẫu bài](docs/research-v0.1/ARTICLE-TEMPLATE.md) và [schema v1 dự thảo](docs/research-v0.1/article-schema-v1-proposal.json).
- [Biên bản gói nghiên cứu](docs/research-v0.1/BAT-DAU-O-DAY.md): mô tả kho đầy đủ, thống kê, giới hạn và cách tra cứu.

## Phạm vi repository

Repo này lưu cấu trúc, mã nguồn website tĩnh `web/` và tài liệu biên tập do dự án tổng hợp, không chứa bản PDF/EPUB gốc, transcript khóa học, chỉ mục toàn văn, tài liệu riêng tư hay nhật ký thử nghiệm farm. Các tài liệu gốc và bộ tìm kiếm nằm trong kho Library riêng; các đường dẫn Drive riêng đã được lược bỏ. Không dùng các tệp trong `docs/` như bài xuất bản hay đưa registry nguồn lên website tự động.

## Tiếp theo

Mở rộng độ sâu nội dung các bài trụ cột (mục tiêu ≥ 1.500 từ/bài), tổ chức rà soát thực địa bởi R Grader / Q Grader / kỹ sư nông học và chỉ bật `NEXT_PUBLIC_SITE_INDEXABLE=true` khi người dùng phê duyệt Go-Live.
