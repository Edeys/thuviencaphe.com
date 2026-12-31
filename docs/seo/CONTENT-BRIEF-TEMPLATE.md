# Phiếu giao bài và kiểm tra trước khi viết

Dùng kèm [lộ trình](LO-TRINH-50-BAI-DOT-1.csv), [bảng đo](TU-KHOA-VN-2026-12-31.csv) và [mẫu frontmatter MDX](../QUY-TRINH-XUAT-BAN-VA-SEO.md#mẫu-frontmatter-mdx-chuẩn). Nếu có mục chưa rõ, ghi điều còn thiếu vào phiếu nội bộ. Không đưa phần ghi chú SEO vào bài.

## 1. Quyết định có cần bài mới

| Câu hỏi | Điền trước khi viết |
| --- | --- |
| Ai cần đọc? | Người pha tại nhà, người mua hạt, nông hộ, xưởng, người rang hoặc người thử nếm. |
| Sau khi đọc, họ tự làm được gì? | Một kết quả kiểm tra được như cân cốt, nhận diện cách ghi nhãn hoặc đọc phiếu lỗi. |
| Bài nào đã trả lời một phần? | Ghi URL và phần cần giữ. Nếu câu trả lời và bước tiếp theo giống nhau, ưu tiên sửa bài có sẵn. |
| Truy vấn nào đại diện? | Ghi đúng cụm từ, nước, ngôn ngữ, ngày, nguồn, lượng tìm và KD nếu có. Để trống nếu chưa đo. Không lấy tổng nhóm làm số của bài. |
| Kết quả tìm kiếm phục vụ ai? | Ghi truy vấn đối chứng, số kết quả thực nhận, URL chung, trang bán hàng, địa danh hoặc thương hiệu gây nhiễu. |
| Lý do tách trang? | Chỉ rõ thông tin hoặc thao tác mới. Ví dụ trang giải nghĩa Cold Brew phân biệt phương pháp, trang công thức cho hai phép tính và cách lọc. |
| Chỗ đứng trong thư viện? | Đối chiếu chặng, cụm, mã lĩnh vực và bài nền. Mỗi liên kết đến bài chưa dựng phải ghi ở kế hoạch, chưa chèn vào MDX. |

## 2. Phiếu bằng chứng

Với từng điểm người đọc có thể dùng để ra quyết định, điền một dòng.

| Nhận định | Nguồn, năm, trang hoặc mục | Phạm vi, mẫu, đơn vị | Điều chưa xác nhận | Người duyệt |
| --- | --- | --- | --- | --- |
| … | … | … | … | Chờ rà soát |

- Tách tài liệu lịch sử khỏi quy trình đang được sử dụng. Giữ nguyên tên và phiên bản của hệ đánh giá.
- Với công thức của bên thứ ba, ghi rõ phần trích dẫn, phép đổi đơn vị, phần điều chỉnh và việc đã thử hay chưa. Không gọi ví dụ tính là dữ liệu lô thật.
- Chỉ công bố ảnh và hồ sơ có quyền dùng. Ghi rõ ảnh minh họa bằng AI ngay trong chú thích. Không dùng ảnh tạo sinh làm bằng chứng phát hiện lỗi.
- Không gắn tên người rà soát, tác giả cá nhân hay tuyên bố chứng nhận nếu chưa có xác nhận thực tế.

## 3. Nghiệm thu bản thảo

- Mở bằng câu trả lời hoặc tình huống của người đọc. Bỏ số lượt tìm, KD, nhận định về thứ hạng và các đoạn lặp lại mở bài.
- Không giao số chữ cho toàn bài. Dùng bảng khi cần đối chiếu, ghi đơn vị ở từng cột và kiểm tra phép tính. Đọc lại trên điện thoại.
- Giữ `quickAnswer` 45–60 từ, từ hai ý chính, hai cặp hỏi đáp và một nguồn có tên. Chọn từ hai đích ngữ cảnh khác nhau. Kiểm tra đường về bài nền và bài cũ cần cập nhật bằng `add_links_from`.
- Dùng mẫu MDX trong quy trình xuất bản, đồng bộ CSV, `llms.txt`, ngày sửa và thông tin người duyệt. Chạy kiểm tra kế hoạch và bản tĩnh. Giữ staging cho tới khi có quyết định công khai.
