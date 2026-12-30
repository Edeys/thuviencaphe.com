# Thư Viện Cà Phê — Gói nghiên cứu số 01 (30/12/2026)

## Những gì đã hoàn thành
- Bản đồ toàn ngành: 10 trụ cột, 80 nhóm con, 581 đề mục hạt giống (không phải bài đã viết).
- 260 hồ sơ nguồn có nhãn truy cập/quyền sử dụng và ánh xạ danh mục; 239 mã canonical sau gộp alias, gồm cả phiên bản, nguồn web, sách thương mại và nguồn đã có. Không phải 239 sách.
- 86 tài liệu đã tải, kiểm tra định dạng/hash và lưu nguyên bản: 84 PDF (4.952 trang PDF, gồm 1 chương đọc thử James Hoffmann), 2 EPUB Gutenberg toàn văn. 45 lần tải không thành công; giữ link chính thức nếu còn. Các bản PDF bị lỗi không nằm trong gói.
- Chỉ mục TÌM KIẾM RIÊNG TƯ SQLite FTS5: 4.863 trang tìm được (86 trang từ OCR tiếng Việt vie+eng); còn 89 trang trắng/ảnh hoặc chưa có text. Kiểm tra bản PDF gốc trước khi dùng số liệu. Không phải toàn bộ kiến thức đã được chuyên gia thẩm định. Không có embedding/RAG cloud hay website đã triển khai.
- Kiểm kê kho cũ: 24 thư mục BH, 256 transcript Markdown, 6 corpus NotebookLM, 4 cặp PDF trùng SHA256. Tài liệu cũ giữ nguyên.
- 41 đề mục pilot thu hoạch/sơ chế/lên men/phơi sấy, có mã nguồn, phụ thuộc, trạng thái proposed. Chưa viết/duyệt bài công khai.
- Đề cương kiến trúc dài hạn: giữ sơ đồ Astro/Starlight/JSON-Git cũ, chuẩn hóa ID/schema/links, có adapter sang Payload/Postgres, chỉ quyết định sau benchmark. Chưa mua hosting/VPS, chưa chỉnh code.

## Các gói
01-Cay-giong-va-nguon-goc.zip (10 tài liệu)
02-Canh-tac.zip (20 tài liệu)
03-05-Thu-hoach-so-che-phoi-say.zip (15)
06-09-Rang-xay-pha-che-cam-quan.zip (25)
10-Thi-truong-van-hoa.zip (16)
00-Bo-quan-tri-va-tim-kiem.zip (hệ thống quản trị + chỉ mục, không chứa PDF gốc)

Mỗi ZIP nguồn có MANIFEST.json với URL chính thức, khoá nguồn, SHA256, số trang, ghi chú quyền. Giải nén cả 5 gói về cùng một thư mục; giữ nguyên cấu trúc pdf/<nhóm>. Các MANIFEST.json ở root từng gói có thể trùng tên khi giải nén, dùng download-manifest.json của gói 00 làm sổ toàn bộ. Không cần tải lại các PDF cũ trong Drive. Các gói chỉ dùng học/tra cứu riêng. Việc đọc miễn phí không đồng nghĩa quyền đăng lại nguyên văn, bản dịch, hình ảnh, bản PDF hoặc index ra công khai.
- Conilon Coffee ấn bản 3 Incaper: 974 trang tiếng Anh.
- Sổ tay cà phê vối bền vững VN: 80 trang và đã OCR tiếng Việt.
- WCR catalog Arabica 86 trang, Robusta 67 trang.
- FAO báo cáo kỹ thuật OTA 379 trang + Codex và hướng dẫn.
- ITC Coffee Guide bản toàn văn Pháp và Tây Ban Nha: 332 trang mỗi bản, UN Digital Library. Bản Anh chính thức gặp 403, không đánh dấu đã tải.
- All About Coffee 1922 và Coffee Merchandising 1924: EPUB công khai Project Gutenberg (nguồn lịch sử, không dùng thay khoa học hiện đại).
- James Hoffmann World Atlas: 3 trang Guatemala mẫu từ site tác giả. **Không phải sách đầy đủ.** PrimeCoffee Khoa Học Cà Phê và các ebook đang bán/có bản đọc thử; chưa xác minh bản full miễn phí hợp pháp, không dùng bản lậu.

## Cách dùng
1. Mở DE-AN-KIEN-TRUC-VA-QUAN-TRI.md trước.
2. Mở BAN-DO-TRI-THUC.md, hoặc taxonomy-v0.1.json để làm CMS.
3. SOURCE-CATALOG.csv có UTF-8 BOM để Excel đọc tiếng Việt; filter domains, status, language, quyền. source-catalog.json dành cho agent/script. Cột canonical_source_id nối alias (đừng đếm hai lần); actual_download_url/file/hash xác minh khi tải được.
4. PILOT-BACKLOG.csv là tuyến bài đầu; mỗi đề xuất tham chiếu source ID và prerequisite. ARTICLE-TEMPLATE.md và article-schema-v1-proposal.json để chuẩn bị trích xuất/định dạng. Schema còn dự thảo, cần test adapter vào manifest cũ.
5. Dùng tìm kiếm private-page-index.sqlite và search_private.py. Cần Python 3 có SQLite FTS5; không internet. Ví dụ:
   python search_private.py "ca phe voi" --domain 01 --limit 5
   python search_private.py "coffee fermentation" --domain 04
   python search_private.py "vietnam drip"
Kết quả trả source ID, trang PDF (theo số trang scan, khác số in), tiêu đề, đường dẫn và nếu có OCR. Chỉ mục chưa phải bằng chứng đã kiểm từng claim; mở trang gốc đối chiếu. EPUB không page-indexed. Khi dùng LightRAG/RAG riêng, giữ ID/trang và public/private tách biệt.

## Các việc chưa làm và giới hạn
Chưa đọc kỹ từng dòng 4.952 trang để chuyển thành 581 bài; việc đó cần tuyến biên tập theo chất lượng. Chưa benchmark mã Astro thật vì repo thực tế và dữ liệu đầy đủ cần lấy trên môi trường được phép. Không biến các chỉ số dự kiến thành cam kết thực tế. Link PDF được chỉ mục nhưng download chưa thành công được giữ riêng trong catalog; không bypass xác thực/403. Chưa OCR mọi trang ảnh (89 trang còn lại có thể là cover/mục trắng/hình). Không gắn kiến thức y tế/pháp lý đã cũ thành hiện trạng; tra nguồn mới khi cần.

**Quyết định giai đoạn tiếp theo:** tiếp tục hệ thống hóa bằng 41 bài pilot từ kho này rồi đo khả năng mở rộng 1.000/5.000/20.000 bài và thử roundtrip export/import. Không nhảy vào làm hàng trăm bài SEO hoặc thay stack khi chưa có dữ liệu.
