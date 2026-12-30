# Prototype Thư Viện Cà Phê

## Atlas, bản thử mới

Mở [atlas.html](atlas.html) trong trình duyệt. Tệp chứa sẵn nội dung, hình minh họa và phông chữ. Bản thử giúp đánh giá hai việc. Người mới có tìm được bài đáng đọc và biết ai viết bài đó không? Người đã có câu hỏi có thể tra cứu rồi quay lại đúng đoạn đang đọc không?

- **Tạp chí** (`?variant=A`) mở bằng bài thu hoạch. Bấm “Đọc bài viết”, mở “Ai làm phần nào?” rồi chọn tên người viết hoặc người rà soát.
- **Mục lục** (`?variant=B`) xếp tạm 18 bài vào 8 trong 10 chủ đề. Phơi sấy & bảo quản và Pha chế chưa có bài riêng. Trong Nước & chiết xuất, mở bài về TDS rồi bấm “độ kiềm” để xem giải thích tại chỗ.
- **Chuyên đề** (`?variant=C`) giữ sáu chuỗi đọc từ website cũ. Mở từng chuyên đề để chọn điểm bắt đầu.
- **Tác giả** có ba hồ sơ giả định và [mẫu đề xuất cho cộng tác viên](atlas/de-xuat-bai-viet.md). Tìm `thanh ha` để xem cùng một người viết bài này và rà soát bài khác. Chưa nhận bản thảo hay cấp tài khoản trong bản thử.

Ở trang đầu, dùng phím mũi tên trái và phải để chuyển mẫu. Chọn “So bố cục” cuối trang nếu muốn hiện thanh chuyển nổi. Phím `/` mở tìm kiếm. Bài đã lưu chỉ được giữ trong lần mở hiện tại. Xem [căn cứ thiết kế và đề xuất cách biên tập](../docs/research-v0.1/DOI-CHIEU-GIAI-THUONG-WEB.md).

Chạy `node prototype/atlas/build.mjs` từ thư mục gốc để dựng lại Atlas từ dữ liệu đã lọc trong [index.html](index.html) và [danh mục dự kiến](../docs/research-v0.1/taxonomy-v0.1.json). Khi thay đổi danh sách bài, đối chiếu lại cách phân chủ đề trong [atlas.js](atlas/atlas.js). Hình minh họa do AI tạo. Hai phông [Newsreader](atlas/assets/newsreader-OFL.txt) và [Be Vietnam Pro](atlas/assets/bevietnampro-OFL.txt) đi kèm giấy phép SIL Open Font License.

## Bản thử đầu tiên

Mở trực tiếp [index.html](index.html) bằng trình duyệt để thử ba phương án cũ. Thanh A/B/C ở cuối màn hình chuyển giữa các mẫu. Có thể chọn danh mục, tìm bài và mở nội dung.

Bản thử được tạo từ dữ liệu đã đánh dấu công khai trong website cũ tại F:\Khóa Học Cà Phê\web. Chương trình dùng bộ lọc công khai của website đó, không đưa các chuỗi có bản nháp vào bản thử. Đây là dữ liệu chụp tại thời điểm dựng prototype, không tự cập nhật.

Ba mẫu cũ hiển thị sáu danh mục của website gốc. Các bài trong cả hai bản thử chưa được xác nhận đã thẩm định để xuất bản.

Để tạo lại sau khi dữ liệu nguồn thay đổi, chạy từ thư mục F:\Thuviencaphe.com:

    node prototype/build-prototype.mjs
    node prototype/verify.mjs

Hai lệnh chỉ đọc website cũ. Lệnh kiểm tra dùng Playwright đã có trong website cũ và Chrome tại đường dẫn mặc định; có thể đặt BROWSER_PATH nếu Chrome nằm ở nơi khác. Prototype là bản thử riêng, chưa được tích hợp vào website Astro. Bản Atlas hiện được đăng thử tại [thuviencaphe.com](https://thuviencaphe.com/) (chặn máy tìm kiếm bằng `noindex, nofollow`, chuyển HTTP và `www` về `https://thuviencaphe.com`). Chạy `python scripts/deploy.py` từ thư mục gốc để cập nhật bản đang đăng (cần `scripts/deploy-config.json`, xem file mẫu).
