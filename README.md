# Thư Viện Cà Phê

Kho kiến thức cà phê tiếng Việt theo chuỗi từ nông trại đến tách cà phê, tổ chức như một thư viện liên kết. Đây là bản nền tảng nghiên cứu v0.1, chưa phải website đã triển khai.

## Bắt đầu

- [Tủ sách biên tập](docs/research-v0.1/TU-SACH-CA-PHE.md) và [bảng tra Excel](docs/research-v0.1/TU-SACH-CA-PHE.xlsx) gồm 30 đầu sách, sổ tay và bộ tra cứu theo 10 danh mục, kèm 10 nghiên cứu gốc và phiếu kiểm chứng từng nhận định.
- [Bản đồ tri thức](docs/research-v0.1/BAN-DO-TRI-THUC.md): 10 trụ cột, 80 nhóm, 581 đề mục dự kiến.
- [Taxonomy JSON](docs/research-v0.1/taxonomy-v0.1.json): cây danh mục dùng cho CMS, giữ ID ổn định.
- [Đề án kiến trúc và quản trị](docs/research-v0.1/DE-AN-KIEN-TRUC-VA-QUAN-TRI.md).
- [Nguồn tham khảo](docs/research-v0.1/SOURCE-CATALOG.csv): 260 hồ sơ, 239 mã canonical; metadata và link công khai, không phải nội dung PDF.
- [Backlog pilot](docs/research-v0.1/PILOT-BACKLOG.csv): 41 đề mục ưu tiên thu hoạch, chế biến, lên men và phơi sấy.
- [Mẫu bài](docs/research-v0.1/ARTICLE-TEMPLATE.md) và [schema v1 dự thảo](docs/research-v0.1/article-schema-v1-proposal.json).
- [Biên bản gói nghiên cứu](docs/research-v0.1/BAT-DAU-O-DAY.md): mô tả kho đầy đủ, thống kê, giới hạn và cách tra cứu.

## Phạm vi repository

Repo này lưu cấu trúc và tài liệu biên tập do dự án tổng hợp, không chứa bản PDF/EPUB gốc, transcript khóa học, chỉ mục toàn văn, tài liệu riêng tư hay nhật ký thử nghiệm farm. Các tài liệu gốc và bộ tìm kiếm nằm trong kho Library riêng; các đường dẫn Drive riêng đã được lược bỏ. Không dùng các tệp trong docs như bài xuất bản hay đưa registry nguồn lên website tự động.

## Tiếp theo

Đối chiếu mã Astro/Starlight hiện hữu, thử adapter schema với bài pilot, kiểm chứng từng claim, benchmark tìm kiếm tiếng Việt và build theo quy mô trước khi quyết định CMS/hosting. Không triển khai hoặc tạo bài công khai trước khi kiểm duyệt.
