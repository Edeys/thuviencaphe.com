# Prototype Thư Viện Cà Phê

Mở trực tiếp file index.html bằng trình duyệt để thử ba phương án. Thanh A/B/C ở cuối màn hình chuyển giữa các mẫu; có thể chọn danh mục, tìm bài và mở nội dung.

Bản thử được tạo từ dữ liệu đã đánh dấu công khai trong website cũ tại F:\Khóa Học Cà Phê\web. Chương trình dùng bộ lọc công khai của website đó, không đưa các chuỗi có bản nháp vào bản thử. Đây là dữ liệu chụp tại thời điểm dựng prototype, không tự cập nhật.

Các mẫu hiển thị sáu danh mục của website cũ. Đề án mới quy hoạch mười trụ cột; việc ánh xạ nội dung từ sáu sang mười chưa được thực hiện. Những bài đọc thử cũng chưa được xác nhận đã thẩm định để xuất bản.

Để tạo lại sau khi dữ liệu nguồn thay đổi, chạy từ thư mục F:\Thuviencaphe.com:

    node prototype/build-prototype.mjs
    node prototype/verify.mjs

Hai lệnh chỉ đọc website cũ. Lệnh kiểm tra dùng Playwright đã có trong website cũ và Chrome tại đường dẫn mặc định; có thể đặt BROWSER_PATH nếu Chrome nằm ở nơi khác. Prototype là bản thử riêng, chưa được tích hợp vào website Astro hoặc triển khai công khai.
