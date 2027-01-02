# Phiếu giao bài chờ rà soát y khoa — Tuyến `06.8` (`D10.08`: Cà phê, dinh dưỡng & sức khỏe)

> [!IMPORTANT]
> **Trạng thái: GIỮ CHỜ (`hold_medical`) — KHÔNG XUẤT BẢN.**
> Theo quy định biên tập tại `AGENTS.md` và `docs/seo/KIEN-TRUC-DANH-MUC-VA-CHIEN-LUOC-SEO.md`, nhóm nội dung `D10.08` liên quan trực tiếp tới sức khỏe/YMYL (Your Money or Your Life). Toàn bộ 4 đề bài nền dưới đây chỉ được phép viết và xuất bản khi có **nguồn y khoa chính thống cập nhật** (WHO, EFSA, FDA, các tổng quan hệ thống có bình duyệt) VÀ **bác sĩ / chuyên gia dinh dưỡng đủ thẩm quyền ký duyệt**.

| STT | Mã đề tài | Vai trò | Tiêu đề dự kiến | Truy vấn tham chiếu | Điều kiện mở xuất bản |
|---:|---|---|---|---|---|
| 1 | `B06.8.01` | Mở tuyến | Một “tách cà phê” trong nghiên cứu được tính thế nào? | `caffeine là gì`, `hàm lượng caffeine trong một tách cà phê` | Đối chiếu USDA / EFSA về thể tích cốc, phương pháp pha, loài hạt và sai số định lượng caffeine; tránh nêu khuyến nghị liều cá nhân. |
| 2 | `B06.8.02` | Giải thích | Nghiên cứu phân biệt chuyển hóa caffeine với cảm nhận của người uống ra sao? | `chuyển hóa caffeine`, `nửa đời thải trừ caffeine` | Đối chiếu tài liệu dược động học (CYP1A2, chu kỳ bán rã), tách biến sinh học khỏi khảo sát tự báo cáo; chuyên gia y khoa rà soát. |
| 3 | `B06.8.03` | So sánh | Nghiên cứu về caffeine và giấc ngủ đã quan sát hay thử nghiệm điều gì? | `uống cà phê mất ngủ`, `caffeine và giấc ngủ` | Đối chiếu tối thiểu 2 nghiên cứu gốc (RCT vs quan sát), chỉ rõ thời điểm uống, cỡ mẫu và biến nhiễu; không chẩn đoán hay kê liều. |
| 4 | `B06.8.04` | Đọc dữ liệu | Tổng quan về cà phê và sức khỏe có bao gồm nhóm người mình quan tâm? | `tác hại và lợi ích của cà phê`, `uống cà phê có tốt không` | Đối chiếu tổng quan hệ thống/meta-analysis, ghi rõ nhóm loại trừ (thai kỳ, tim mạch, nhạy cảm caffeine) và mức độ chắc chắn của bằng chứng. |

## Nguồn y khoa khuyến nghị bắt đầu tra cứu (phải mở kiểm chứng trước khi trích)

1. EFSA (2015) — *Scientific Opinion on the safety of caffeine*, EFSA Journal 13(5):4102.
2. U.S. FDA — *Spilling the Beans: How Much Caffeine is Too Much?*
3. IARC Monographs Vol. 116 — *Drinking Coffee, Mate, and Very Hot Beverages*.
4. Các tổng quan hệ thống trên PubMed/Cochrane về caffeine, giấc ngủ và bệnh lý chuyển hóa (ưu tiên xuất bản 2021–2026).

## Quy tắc gắn vào kế hoạch SEO

- Không tạo file `.mdx` công khai trong `web/src/content/articles/` cho 4 đề bài này cho tới khi đủ điều kiện duyệt y khoa.
- Không đưa vào `sitemap.xml`, `rss.xml`, hay `llms.txt`.
- Các bài đề cập chữ *caffeine* theo góc độ hóa học nhân xanh, khử caffeine (Decaf) hoặc sinh lý thực vật vẫn được viết bình thường ở `D05.09`, `D05.10`, `D06.03` — tuyệt đối không chèn lời khuyên y tế cá nhân.
