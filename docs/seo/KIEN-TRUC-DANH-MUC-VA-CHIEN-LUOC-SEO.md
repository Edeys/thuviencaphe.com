# Chiến lược nội dung Thư Viện Cà Phê

Bản ngày 31/12/2026 · Áp dụng cho [lộ trình đợt 1](LO-TRINH-50-BAI-DOT-1.csv) và [bảng từ khóa Việt Nam](TU-KHOA-VN-2026-12-31.csv).

Thư viện giúp người uống chọn đúng túi hạt và pha lại một ly ngon, giúp người làm cà phê giải thích và kiểm tra chất lượng một lô. Ưu tiên những câu hỏi có thể trả lời bằng quan sát, phép tính, hồ sơ có nguồn hoặc cách so sánh người đọc tự làm được.

## Chọn bài theo việc người đọc muốn làm

| Chặng | Các nhóm biên tập | Việc người đọc làm được |
| --- | --- | --- |
| 01 · Cây và vùng trồng | Giống, canh tác, vùng trồng | Phân biệt tên loài, nguồn chồi và hồ sơ giống. Ghi lại xuất xứ trước khi gom quả. |
| 02 · Sơ chế và lên men | Thu hoạch và sơ chế, lên men, phơi và bảo quản | Đọc tỷ lệ chín và Brix, phân biệt cách sơ chế, đối chiếu nhật ký lô. |
| 03 · Hạt và Fine Robusta | Rang mộc, Fine Robusta và Specialty, nhân xanh và Decaf | Kiểm tra nhãn, phiếu lỗi, cách chấm và phạm vi chứng nhận. |
| 04 · Khoa học rang | Hóa học và mức rang, lỗi rang, thiết bị | So hai mẻ bằng màu, sự kiện và kết quả nếm trong cùng điều kiện. |
| 05 · Pha chế và chiết xuất | Phin và đồ uống Việt, Cold Brew và pha thủ công, espresso và thiết bị, nước và chiết xuất | Cân nước, chỉnh dòng chảy, nếm để quyết định thay đổi lần sau. |
| 06 · Cảm quan và thị trường | Cupping và cảm quan, kinh tế chuỗi | Viết nhận xét kiểm chứng được. Các bài giá vốn, hồ sơ thương mại và truy xuất đi theo nhánh riêng. |

Giữ 6 chặng và 7 đường dẫn bài cũ. Mỗi bài có một URL phẳng, một nhiệm vụ chính và các từ đồng nghĩa phù hợp. Không mở thêm trang chỉ vì có biến thể dấu, chính tả hay nhãn. 18 cụm trong [danh mục](../../web/src/data/clusters.ts) là cách quản lý đề tài. Mốc số bài trong từng cụm chỉ gợi ý thời điểm xem xét làm trang chủ đề, còn phải có đủ bài đã duyệt và một nhu cầu điều hướng riêng. Mã D01–D10 dùng nội bộ, tra theo [bản đồ tri thức](../research-v0.1/BAN-DO-TRI-THUC.md).

## Bốn đợt làm việc

| Đợt | Quy mô | Đầu việc và điều kiện chuyển bước |
| --- | --- | --- |
| W1 · Rà soát | 13 bài và 1 công cụ trong bản phát hành | 7 bài được sửa, 6 bài mới gồm phin, Cold Brew giải nghĩa, Cold Brew thực hành, cà phê muối, thu hoạch và phiếu lỗi nhân xanh. Đã đối chiếu tài liệu và phép tính. Chờ người có chuyên môn rà soát và thử công thức. |
| W2 · Viết tiếp | 12 bài | Bắt đầu từ Decaf, so sánh Arabica và Robusta, Specialty và cà phê sữa đá. Chỉ giao viết sau khi xác định độc giả, nguồn và liên kết về bài đang có. |
| W3 · Cần thêm tư liệu | 15 bài và 2 công cụ | Ưu tiên hồ sơ giống, vùng trồng, ảnh và phép so có thể kiểm lại. Dùng một mục nhỏ trong bài nền khi chưa đủ lý do tách URL. |
| W4 · Chờ điều kiện | 10 bài và 1 công cụ | Hoãn so sánh thiết bị thiếu mẫu thử, hướng dẫn nông học thiếu người rà soát và nội dung pháp quy chưa có người theo dõi hiệu lực. |

Đợt là thứ tự biên tập. Không ấn định ngày lên hạng hay lấy tỷ lệ 60/30/10 làm chỉ tiêu. Bản staging vẫn khóa lập chỉ mục. Kiểm thử phần mềm thành công không thay cho biên tập viên duyệt nội dung hoặc chủ website duyệt công khai.

### Cách dùng bảng lộ trình

- `id` giữ số tham chiếu của bản thẩm định. `order` là thứ tự xử lý mới. Hai mã 55 và 56 tương ứng với D03 và #4b của bản thẩm định. Hai chủ đề sức khỏe cũ được lưu ở bảng chờ bên dưới. Tổng lộ trình vẫn là 50 bài và 4 công cụ.
- `release_review` là bài trong bản phát hành còn chờ rà soát chuyên môn hoặc thử thực tế. `release_tool` là công cụ trong bản phát hành. `planned` là đề bài. `section_first` ưu tiên viết thành mục trong bài hiện có. `hold` đợi điều kiện ghi ở `editorial_note`. Chưa tạo liên kết thật đến các URL dự kiến.
- `primary_keyword` là truy vấn đối chiếu của bài. Dùng cả `editorial_note` và `search_intent` để viết. Từ khóa gợi ý không phải tiêu đề bắt buộc. `source_refs` của bài dự kiến là nơi bắt đầu tìm nguồn, cần mở và kiểm chứng trước khi trích.
- `internal_links_to` liệt kê slug đích trong cùng đợt hoặc đợt trước. `add_links_from` liệt kê **bài đã có cần sửa** khi thêm một bài mới. Ví dụ khi đăng bài sữa đá #15, chèn đường đi từ bài tỷ lệ #11 về #15 và kiểm tra đường về. Nếu các bài cùng đợt chưa ra đồng thời, chỉ đặt liên kết khi cả hai đích đã dựng.
- Cần kiểm tra hai chiều với `hub_parent_slug`. Chẳng hạn #41 về hiệu suất chiết xuất dùng slug bài nước #39 thay vì mã cụm. Cupping không làm bài cha của giá vốn hay EUDR.

### Đề tài chờ, giữ ngoài 54 mục

| Đề tài | Quyết định |
| --- | --- |
| #7 cũ · Caffeine là gì? | Tách phần hợp chất khỏi tư vấn sức khỏe. Kiểm chứng hướng dẫn y khoa và người duyệt trước khi bàn đến liều hoặc nhóm nhạy cảm. |
| #50 cũ · Tại sao uống cà phê bị say? | Chờ nguồn y khoa và chuyên gia. Không thay bằng trải nghiệm cá nhân. |
| Bạc xỉu, Moka Pot, cà phê chồn | Giữ riêng với sữa đá, V60, Culi. Chỉ tách bài khi có công thức hoặc bằng chứng riêng. |
| Cách lập menu, máy cho quán nhỏ | Khác câu hỏi về giá vốn một ly và chọn máy gia đình. Đợi mô hình quán hoặc bộ thử phù hợp. |
| Giá hằng ngày | Chỉ xem xét sau khi có dữ liệu được phép dùng, người vận hành, giờ cập nhật và cách xử lý dữ liệu lỗi. |

## Dữ liệu dùng để ra quyết định

Ảnh chụp dữ liệu của thị trường Việt Nam, mã 2704, ngôn ngữ vi. Lần tra DataForSEO Labs ngày 31/12/2026 gửi 240 truy vấn, gồm 54 chính cũ, 152 phụ và 34 đối chứng. Có 89 dòng trả về, trong đó 67 dòng có KD. Dữ liệu Google Ads lưu từ 30/12 bổ sung 5 dòng trong nhóm 240. Tệp tra cứu có thêm 6 truy vấn khác từ cùng bản lưu, gắn nhãn `archive-6`. Không có lần tra trả phí bổ sung cho sáu truy vấn đó.

- Bản cũ đối chiếu được 23/54 truy vấn chính. 19 mục ghi cao hơn, 4 khớp. 31 mục khác chưa đủ dữ liệu. Đơn cử 47.900 là phép cộng hai biến thể rộng, còn “cà phê mộc là gì” có 40 lượt tìm ước tính mỗi tháng.
- Bản mới có 39/54 mục có lượng tìm và 21/54 có KD. Hai tỷ lệ khác nhau vì bộ truy vấn đã đổi. Không diễn giải đây là tăng trưởng.
- `labs-2026-12-31` là kết quả Keyword Overview. `ads-2026-12-30` là Search Volume. Giữ ô thiếu trống, chỉ ghi 0 khi có số đo 0. Không sao chép KD của từ gần nghĩa. Cột cạnh tranh quảng cáo là số liệu riêng. [Google Ads giải thích biến thể gần và cạnh tranh quảng cáo](https://support.google.com/google-ads/answer/3022575?hl=vi).
- Không cộng từ chính với từ phụ để dự báo truy cập. Labs nhóm “giống cafe” với “gióng cafe” và “cafe mộc” với “mộc cafe”. Phải kiểm tra tên riêng, địa điểm và nhu cầu mua hàng trước khi dùng.
- Lịch mùa vụ cần nhiều chu kỳ. Số “sơ chế cà phê” tăng từ 30 tháng 2 lên 170 tháng 11/2026 chỉ là hai tháng trong một năm. Không ngoại suy cho toàn bộ mảng sơ chế.

### Kiểm tra nhu cầu tìm kiếm

Đã đối chiếu 32 truy vấn qua Serper, 244 kết quả tại Việt Nam. Mỗi truy vấn có 6–10 kết quả tự nhiên, so URL đã bỏ tham số theo dõi. Cùng tên miền nhưng khác đường dẫn được tính riêng. Đây là mẫu tại thời điểm kiểm tra, không phải thang điểm xếp hạng.

| Cặp truy vấn | Cỡ mẫu | URL chung | Quyết định |
| --- | --- | --- | --- |
| cà phê mộc là gì / cà phê rang mộc là gì | 7 và 8 | 5 | Một bài giải nghĩa. |
| cà phê mộc / cà phê mộc là gì | 7 và 7 | 1 | Không gán lượng tìm mua hàng và thương hiệu cho bài định nghĩa. |
| cách pha cà phê phin / cà phê phin | 6 và 8 | 0 | Ưu tiên thao tác pha, bỏ ý định mua hàng khỏi bài. |
| cold brew là gì / cách pha cold brew | 8 và 6 | 1 | Một trang phân biệt phương pháp và một trang công thức có tính pha loãng. |
| cách pha cà phê sữa đá / cách pha bạc xỉu | 6 và 7 | 0 | Hai đề bài độc lập. |
| cách pha v60 / cách pha moka pot | 7 và 6 | 0 | Tách theo dụng cụ. |
| cà phê culi / cà phê chồn | 8 và 10 | 0 | Tách hình thái hạt khỏi nguồn gốc và quy trình. |
| cà phê đà lạt / cà phê cầu đất | 7 và 8 | 0 | Viết về vùng nguyên liệu, tránh nhắm truy vấn tìm quán. |

## Điều kiện duyệt và cách đo sau khi công khai

1. Mở [mẫu đề bài](CONTENT-BRIEF-TEMPLATE.md). Đánh giá theo câu hỏi đã giải quyết và bằng chứng. Không đặt số chữ tối thiểu cho toàn bài. [Google hướng dẫn viết nội dung hữu ích](https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=vi).
2. Phân biệt tài liệu lịch sử, hướng dẫn của hãng, nghiên cứu, dữ liệu thực địa và ví dụ tính. Ảnh AI chỉ dùng minh họa, không làm căn cứ nhận dạng lỗi. Chỉ dùng dữ liệu vườn hoặc xưởng có quyền công bố. Nêu quan hệ thương mại khi có.
3. Chạy `python scripts/check-editorial-plan.py` ở thư mục gốc và `npm run check` trong `web`. Soát các link thật khi một mục đổi trạng thái. Không chèn URL chưa có vào bài, kể cả khi CSV đã có slug.
4. Sau khi được phép công khai, xác minh trạng thái URL trong Search Console. So hai kỳ 28 ngày tương đương khi có dữ liệu. Tách nhóm thương hiệu, mua hàng và tra cứu. Xem truy vấn, CTR theo vị trí, lượt đi tiếp và lượt hoàn tất công cụ nếu có đo lường. Hai bài có chung một truy vấn chưa đủ lý do gộp. So câu trả lời và xem chúng có thực sự thay nhau mất hiển thị hay không.
