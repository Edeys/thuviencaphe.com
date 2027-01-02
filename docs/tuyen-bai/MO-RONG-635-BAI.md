# Cây tuyến bài chuyên sâu Thư Viện Cà Phê (v2.0 · 635 đầu bài)

[Tổng quan & cách giao việc](README.md) · [Cây nền 172 bài](CAY-TUYEN-BAI.md) · [Dữ liệu mở rộng JSON](mo-rong.json) · [Cây khoa học 84 nhóm](../doi-chieu-taxonomy-2027-01-01/CAY-VA-LOI-DOC.md)

**Bản đề xuất đào sâu ngày 01/01/2027** (mốc bản thảo `70cec05`). Mở rộng trên nền 172 đầu bài thành **635 đầu bài** thuộc **35 tuyến** và **144 nhánh chuyên sâu** (phủ đủ 84/84 nhóm khoa học, bám vào 133 bài nền, trong đó có **131 đề xuất mới nối trực tiếp từ 40 bản thảo hiện có**).

## 5 lộ trình đọc xuyên tuyến

### 1. Từ vườn Đắk Nông đến phiếu lô

**Nông hộ và người thu mua** — Có thể lần lại địa điểm, mã giao nhận, dữ liệu đo và phản hồi của cùng một lô không?

1. **Hai phiếu cùng ghi Đắk Mil nhưng khác năm, có thể nối vào một vùng không?** (`M01.3.06.01` · [Tuyến 01.3](#t01-3) · *Tình huống*)  
   Đối chiếu tên huyện, thị trấn và xã với hai mốc bản đồ. Tách điểm thu mua khỏi thửa trồng trên từng phiếu.
2. **Một túi cà phê ghi Gia Nghĩa có thể lần về nơi hái đến mức nào?** (`M01.3.06.02` · [Tuyến 01.3](#t01-3) · *Hồ sơ*)  
   Theo mã hàng từ địa chỉ rang, qua trạm nhận tới tên vườn. Chỉ rõ chỗ còn thiếu để xác định nơi thu hoạch.
3. **Tỷ lệ chín tính theo số quả và theo cân nặng lệch nhau bao nhiêu?** (`M02.1.01.03` · [Tuyến 02.1](#t02-1) · *Đọc dữ liệu*)  
   Dùng cùng một mẫu để tính hai tỷ lệ và phát hiện nơi mẫu số thay đổi giữa hai phiếu mua.
4. **So Natural, Honey và Washed từ cùng một vườn như thế nào?** (`M02.2.04.02` · [Tuyến 02.2](#t02-2) · *So sánh*)  
   Đối chiếu độ chín, cách tuyển và mã lô để chỉ ra phần khác biệt chưa thể quy cho sơ chế.
5. **Độ ẩm trung bình đẹp có che mất một góc giàn còn ẩm?** (`M02.5.01.03` · [Tuyến 02.5](#t02-5) · *Đọc dữ liệu*)  
   Vẽ bản đồ số đo từng ô để thấy chỗ giá trị trung bình bỏ qua.
6. **Một túi mẫu chia cho ba nơi, làm sao giữ được lịch sử từng phần?** (`M03.5.03.03` · [Tuyến 03.5](#t03-5) · *Thực hành*)  
   Lập cây mã con từ mẫu gốc tới phần rang thử, phần kiểm nghiệm và phần lưu.
7. **Làm bản đồ nhận xét cupping theo từng ngày hái** (`M06.2.04.01` · [Tuyến 06.2](#t06-2) · *Thực hành*)  
   Ghép phản hồi với ngày thu quả và mã mẻ, giữ riêng lô gộp khi không thể lần về một ngày.

### 2. Đọc một nhãn lên men

**Người mua và người sơ chế** — Điều nào trên nhãn có bằng chứng, điều nào cần hỏi lại xưởng?

1. **Natural và sun-dried có nói cùng một điều trên túi hạt?** (`M02.2.01.01` · [Tuyến 02.2](#t02-2) · *So sánh*)  
   Tách phần quả được giữ lại khỏi nguồn làm khô bằng ba nhãn có hồ sơ đối chiếu.
2. **Một ảnh bồn kín chứng minh được gì về điều kiện khí trong mẻ?** (`M02.3.02.01` · [Tuyến 02.3](#t02-3) · *Đọc dữ liệu*)  
   Đối chiếu tuyên bố trên nhãn với vị trí và thời gian quan sát mà tài liệu thực sự ghi.
3. **Từ nhãn “double fermented” về sơ đồ của nhà sản xuất** (`M02.3.02.02` · [Tuyến 02.3](#t02-3) · *Hồ sơ*)  
   So hai cách nhà sản xuất đếm công đoạn và đánh dấu chỗ bản dịch bỏ mất ý.
4. **“Hương đào” và “có dùng đào” trên nhãn khác nhau ở đâu?** (`M02.3.03.01` · [Tuyến 02.3](#t02-3) · *So sánh*)  
   Đánh dấu vị trí ghi cảm nhận, thành phần và mô tả chế biến trên các nhãn đối chứng.
5. **Từ dòng quảng cáo “tạo hương” lần về công trình được dẫn** (`M02.4.03.03` · [Tuyến 02.4](#t02-4) · *Hồ sơ*)  
   Đối chiếu câu quảng cáo với đối tượng, phép đo và kết luận thực tế của tác giả.
6. **Mùi trái cây rõ ở quả khô nhưng vắng trên phiếu cốc** (`M02.4.01.03` · [Tuyến 02.4](#t02-4) · *Tình huống*)  
   Lần theo mã mẫu qua nhân, hạt rang và cốc, đánh dấu công đoạn nào thiếu bằng chứng.

### 3. Từ mẫu chào đến hàng thực nhận

**Người mua nhân xanh** — Có thể dùng mẫu và phiếu nào để đối chiếu khi nhận hàng?

1. **Chỉ lấy mẫu ở các bao ngoài cùng, phần nào của lô chưa có mặt?** (`M03.5.03.01` · [Tuyến 03.5](#t03-5) · *Hồ sơ*)  
   Tô sơ đồ chồng bao theo vị trí đã tiếp cận và phạm vi được mô tả trên phiếu.
2. **Một túi mẫu chia cho ba nơi, làm sao giữ được lịch sử từng phần?** (`M03.5.03.03` · [Tuyến 03.5](#t03-5) · *Thực hành*)  
   Lập cây mã con từ mẫu gốc tới phần rang thử, phần kiểm nghiệm và phần lưu.
3. **“Sàng 18” là cỡ lỗ hay tỷ lệ hạt nằm trên sàng?** (`M03.5.01.01` · [Tuyến 03.5](#t03-5) · *Đọc dữ liệu*)  
   Đọc hai cách chào hàng cạnh bảng phân bố đầy đủ và viết lại câu hỏi về tỷ lệ giữ lại.
4. **Hạt nâu sẫm hay hạt đen một phần, người chấm thống nhất bằng gì?** (`M03.5.02.02` · [Tuyến 03.5](#t03-5) · *So sánh*)  
   Đặt ảnh tham chiếu và điều kiện chiếu sáng cạnh ghi nhận độc lập, tách màu khỏi nguyên nhân.
5. **Hai người cùng chấm một khay, bất đồng tập trung ở loại lỗi nào?** (`M03.5.02.03` · [Tuyến 03.5](#t03-5) · *Thực hành*)  
   Lập bảng đối chiếu theo từng hạt, chỉ ra nơi cần thống nhất cách gọi trước lần chấm sau.
6. **Túi mẫu lưu mất niêm phong, còn đối chiếu được gì?** (`M03.5.03.04` · [Tuyến 03.5](#t03-5) · *Tình huống*)  
   Tách thông tin còn kiểm được trên hồ sơ khỏi điều không còn xác minh được trên chính túi mẫu.
7. **“Không phát hiện” trên phiếu kiểm nghiệm nghĩa là gì?** (`M03.4.04.01` · [Tuyến 03.4](#t03-4) · *Giải thích*)  
   Chỉ ra vị trí giới hạn phát hiện, giới hạn định lượng và phạm vi phép thử, để kết luận an toàn cho người có thẩm quyền.

### 4. Chọn mẻ Robusta cho quán phin

**Nhà rang và người pha** — Mẻ nào đáp ứng ly phục vụ thực tế và có thể làm lại?

1. **Cùng một mẫu rang, đổi cỡ xay làm số đo màu chênh bao nhiêu?** (`M04.1.03.01` · [Tuyến 04.1](#t04-1) · *Thực hành*)  
   Chia một mẫu thành các phần xay khác nhau, giữ nguyên cách dàn bột và đo lặp trên cùng thiết bị.
2. **Robusta nổ thưa, hai người cùng nghe sẽ đánh dấu tiếng nổ đầu ở đâu?** (`M04.2.01.01` · [Tuyến 04.2](#t04-2) · *Thực hành*)  
   Đặt hai lần đánh dấu độc lập lên bản ghi âm, ghi khoảng chưa chắc chắn khi tiếng nổ lẫn tiếng máy.
3. **Chọn mẻ Robusta cho phin đen đá, nếm cốt hay nếm ly đã tan đá?** (`M04.3.04.01` · [Tuyến 04.3](#t04-3) · *Thực hành*)  
   Chấm cùng các mẻ ở dạng cốt và khi phục vụ theo một mức pha loãng đã cân. Tìm lúc thứ tự ưa thích thay đổi.
4. **Làm sao biết phin chảy đều suốt mẻ hay chỉ đều lúc đầu?** (`M05.1.01.04` · [Tuyến 05.1](#t05-1) · *Đọc dữ liệu*)  
   Vẽ đường khối lượng theo thời gian của nhiều lần pha. Tìm đoạn làm các lần pha tách xa nhau nhất.
5. **Chia bình cốt phin sao cho ly đầu và ly cuối giống nhau?** (`M05.1.03.02` · [Tuyến 05.1](#t05-1) · *Thực hành*)  
   Đối chiếu hai cách chia bình qua thứ tự rót, khối lượng và vị của từng phần.
6. **Hương nào còn nhận ra khi chuyển từ cốc cupping sang ly phin?** (`M06.1.04.01` · [Tuyến 06.1](#t06-1) · *So sánh*)  
   Đặt mô tả hai kiểu pha cạnh nhau cho cùng một lô. Khoanh những từ còn được nhận ra qua cả hai cách uống.
7. **Nhà vườn nhận hai nhận xét trái chiều từ hai khách mua** (`M06.2.04.02` · [Tuyến 06.2](#t06-2) · *Tình huống*)  
   So mục đích sử dụng, cách gọi thuộc tính và bằng chứng từng khách gửi để soạn câu hỏi phản hồi riêng.

### 5. Từ bàn cân đến giá bán

**Chủ xưởng và chủ quán** — Đơn vị, tỷ lệ thu hồi và khoản thu nào làm thay đổi phép tính?

1. **Tỷ lệ chín tính theo số quả và theo cân nặng lệch nhau bao nhiêu?** (`M02.1.01.03` · [Tuyến 02.1](#t02-1) · *Đọc dữ liệu*)  
   Dùng cùng một mẫu để tính hai tỷ lệ và phát hiện nơi mẫu số thay đổi giữa hai phiếu mua.
2. **Một đơn hàng ba kiểu sơ chế cần bao nhiêu quả đầu vào?** (`M02.2.04.03` · [Tuyến 02.2](#t02-2) · *Đọc dữ liệu*)  
   Tính ngược từ lượng nhân giao theo tỷ lệ thu hồi đã ghi riêng cho từng phương pháp.
3. **Giá vốn lệch dự toán từ lúc xát hay lúc loại hạt sau sàng?** (`M06.4.02.02` · [Tuyến 06.4](#t06-4) · *Đọc dữ liệu*)  
   Tách sai lệch ở từng lần cân khi tính số kg nhân đạt yêu cầu. Không dùng một tỷ lệ thu hồi gộp cho cả hai bước.
4. **Nhân phụ bán sau ngày chốt sổ, ghi lại giá vốn lô bằng dữ liệu nào?** (`M06.4.02.01` · [Tuyến 06.4](#t06-4) · *Giải thích*)  
   Đối chiếu hai thời điểm tạm tính và đã thu, đánh dấu giá trị hàng còn tồn để không ghi trùng.
5. **Tính chi phí một túi phối trộn từ nhiều lô nhân** (`M06.4.03.01` · [Tuyến 06.4](#t06-4) · *Thực hành*)  
   Lần theo lượng thực dùng của từng thành phần và giá vốn riêng trước khi quy về một đơn vị đóng gói.
6. **Cùng một ly sữa đá, bán tại quầy và giao tận nơi khác khoản nào?** (`M06.5.03.01` · [Tuyến 06.5](#t06-5) · *So sánh*)  
   So bao bì, phụ phí, phần khuyến mãi quán chịu và số tiền về trên hai đơn cùng món.

## Mục lục 6 chặng & 35 tuyến

**[01 · Cây & Vùng trồng](#chang-01)**  
[01.1 Lần theo nguồn gốc một giống cà phê](#t01-1) · [01.2 Kiểm tra cây giống trước khi trồng](#t01-2) · [01.3 Đọc hồ sơ vùng trồng Việt Nam](#t01-3) · [01.4 Tra vùng trồng trên thế giới](#t01-4) · [01.5 Theo dõi cây từ lúc ra hoa đến khi quả chín](#t01-5) · [01.6 Đọc nhật ký vườn để giải thích chênh lệch năng suất](#t01-6)

**[02 · Sơ chế & Lên men](#chang-02)**  
[02.1 Từ ngày hái đến lúc nhận quả](#t02-1) · [02.2 Đọc tên phương pháp sơ chế trên bao cà phê](#t02-2) · [02.3 Đọc nhật ký lên men và thông tin trên nhãn](#t02-3) · [02.4 Đọc nghiên cứu về hương vị sau sơ chế](#t02-4) · [02.5 Theo dõi một lô cà phê từ giàn phơi đến kho](#t02-5)

**[03 · Hạt & Fine Robusta](#chang-03)**  
[03.1 Chọn túi hạt từ thông tin trên nhãn](#t03-1) · [03.2 Kiểm tra lời giới thiệu về chất lượng lô](#t03-2) · [03.3 Bên trong hạt cà phê trước khi rang](#t03-3) · [03.4 Theo dấu một lô nhân qua xưởng và kho](#t03-4) · [03.5 Kiểm phẩm nhân xanh trước khi nhận hàng](#t03-5)

**[04 · Khoa học Rang](#chang-04)**  
[04.1 Theo dõi hạt từ lúc rang đến khi mở túi](#t04-1) · [04.2 Đọc hồ sơ rang để tìm chỗ hai mẻ bắt đầu khác nhau](#t04-2) · [04.3 Chọn mục tiêu rang cho từng lô hạt](#t04-3)

**[05 · Pha chế & Chiết xuất](#chang-05)**  
[05.1 Pha phin từ một ly đến cả mẻ](#t05-1) · [05.2 Giữ vị cà phê trong những ly có sữa và kem](#t05-2) · [05.3 Tìm nguyên nhân khi cùng túi hạt lại pha ra hai vị](#t05-3) · [05.4 Chọn cách pha ngâm và pha lạnh](#t05-4) · [05.5 Đọc dòng nước khi pha lọc thủ công](#t05-5) · [05.6 Đọc và chỉnh một ly espresso](#t05-6) · [05.7 Giữ chất lượng đồ uống qua từng ca làm](#t05-7) · [05.8 Từ dịch chiết công nghiệp đến gói hòa tan và chai uống liền](#t05-8)

**[06 · Cảm quan & Thị trường](#chang-06)**  
[06.1 Gọi tên điều mình nếm thấy](#t06-1) · [06.2 Kiểm tra kết quả nếm và phản hồi cho nhà vườn](#t06-2) · [06.3 Lần theo một lô cà phê và đọc báo giá](#t06-3) · [06.4 Tính giá vốn từ quả tươi đến túi rang](#t06-4) · [06.5 Đọc chi phí và doanh số của quán](#t06-5) · [06.6 Kiểm chứng lời giới thiệu về cà phê bền vững](#t06-6) · [06.7 Tìm dấu vết văn hóa qua cách uống cà phê](#t06-7) · [06.8 Đọc nghiên cứu về cà phê, dinh dưỡng và sức khỏe](#t06-8)

<a id="chang-01"></a>

## 01 · Cây & Vùng trồng

*6 tuyến · 29 nhánh · 37 bài nền + 90 đề xuất bổ sung = 127 đầu bài.*

<a id="t01-1"></a>

### 01.1 · Lần theo nguồn gốc một giống cà phê

**Người mới tìm hiểu và nhà rang** — Một cái tên trên bao cho biết loài, giống hay nguồn gốc của cây?

- **Đích của tuyến:** Một cây phả hệ có mã giống và nguồn xác nhận cho từng mối nối.
- **Ranh giới kiểm soát:** Hai tên thương mại giống nhau có thể thuộc hai hồ sơ khác nhau. So mã trước khi gộp.
- **Quy mô:** 6 đầu bài nền + 15 đề xuất mới trong 5 nhánh.
- **Đọc chéo sang:** [Kiểm tra cây giống trước khi trồng](#t01-2)

#### N01.1.01 · Dấu vết lai tạo trên nhãn Arabica

*Neo bài nền:* `B01.1.05` — Ghi Catimor trên phiếu lô đã đủ xác định giống chưa? (*Đề xuất*)

- **`M01.1.01.01` · Cùng ghi Catimor, hai mã tuyển chọn ở hai nước có phải cùng một dòng?**  
  *Đề xuất mới · Hồ sơ · D01.05 (Hồ sơ giống)* — Đọc trước: `B01.1.05` (Ghi Catimor trên phiếu lô đã đủ xác định giống chưa?).  
  **Góc viết:** Đối chiếu mã địa phương, mã lưu giữ và lịch sử chuyển giao. Ghi rõ nơi chỉ có tên gọi mà thiếu bằng chứng về vật liệu.  
  **Tư liệu cần có:** Danh mục WCR và hai hồ sơ chọn tạo có mã vật liệu.
- **`M01.1.01.02` · Catimor và Sarchimor khác nhau ở nhánh nào trên cây phả hệ?**  
  *Đề xuất mới · So sánh · D01.05 (Hồ sơ giống)* — Đọc trước: `B01.1.05` (Ghi Catimor trên phiếu lô đã đủ xác định giống chưa?).  
  **Góc viết:** Đặt hai sơ đồ cạnh nhau để người đọc tìm đúng cây bố mẹ được ghi trong mỗi hồ sơ.  
  **Tư liệu cần có:** Hồ sơ giống có mã vật liệu của cả hai nhóm và tư liệu của đơn vị chọn tạo.
- **`M01.1.01.03` · THA1 trên phiếu vườn cà phê chè Việt Nam là giống nào?**  
  *Đề xuất mới · Hồ sơ · D01.05 (Hồ sơ giống)* — Đọc trước: `B01.1.05` (Ghi Catimor trên phiếu lô đã đủ xác định giống chưa?).  
  **Góc viết:** Lập thẻ tra tên, nguồn vật liệu, đặc điểm khảo nghiệm và nơi từng ghi nhận giống này.  
  **Tư liệu cần có:** Tài liệu giống cà phê chè của WASI, báo cáo khảo nghiệm và phiếu vườn có thể đối chiếu.
- **`M01.1.01.04` · Chữ F1 trong tên giống cà phê kể được bao nhiêu về đời cây sau?**  
  *Đề xuất mới · Giải thích · D01.04 (Di truyền và cải tiến giống)* — Đọc trước: `B01.1.05` (Ghi Catimor trên phiếu lô đã đủ xác định giống chưa?).  
  **Góc viết:** Minh họa hai thế hệ trên cùng sơ đồ để phân biệt tên tổ hợp lai với thông tin về cây con.  
  **Tư liệu cần có:** Tài liệu di truyền giống Arabica và hồ sơ một tổ hợp F1 có bố mẹ xác định.

#### N01.1.02 · Tên dân gian, tên khoa học và những lần đổi tên

*Neo bài nền:* `B01.1.01` — Từ Coffea đến Liberica, đọc tên khoa học của cây cà phê thế nào? (*Đề xuất*)

- **`M01.1.02.01` · “Cà phê mít” trong sách cũ và ngoài vườn có cùng chỉ một loài?**  
  *Đề xuất mới · Hồ sơ · D01.01 (Lịch sử và phân loại)* — Đọc trước: `B01.1.01` (Từ Coffea đến Liberica, đọc tên khoa học của cây cà phê thế nào?).  
  **Góc viết:** Lập bảng tra tên địa phương theo vùng, gắn mỗi cách gọi với mô tả cây và tên tác giả đã dùng.  
  **Tư liệu cần có:** Sách nông học Việt Nam thuộc hai thời kỳ, ảnh và mẫu tiêu bản có địa điểm.
- **`M01.1.02.02` · Vì sao có tài liệu xếp Excelsa cùng Liberica, tài liệu khác lại tách riêng?**  
  *Đề xuất mới · Giải thích · D01.01 (Lịch sử và phân loại)* — Đọc trước: `B01.1.01` (Từ Coffea đến Liberica, đọc tên khoa học của cây cà phê thế nào?).  
  **Góc viết:** Xếp các cách định danh theo năm và dẫn người đọc về nguồn dùng tên tương ứng.  
  **Tư liệu cần có:** Bài tu chỉnh phân loại chi Coffea, mục tên đồng nghĩa và hồ sơ mẫu chuẩn.
- **`M01.1.02.03` · Tra một mẫu cà phê Việt Nam trong kho tiêu bản thực vật**  
  *Đề xuất mới · Thực hành · D01.01 (Lịch sử và phân loại)* — Đọc trước: `B01.1.01` (Từ Coffea đến Liberica, đọc tên khoa học của cây cà phê thế nào?).  
  **Góc viết:** Chú giải nhãn tiêu bản từ số hiệu, ngày thu mẫu đến lần định danh lại. Phân biệt nơi lưu mẫu và nơi thu mẫu.  
  **Tư liệu cần có:** Tiêu bản số hóa có quyền minh họa và hướng dẫn đọc nhãn của bảo tàng thực vật.

#### N01.1.03 · Các tính trạng dễ bị nhầm với tên giống

*Neo bài nền:* `B01.1.04` — Typica, Bourbon, Caturra và Catuaí liên hệ với nhau ra sao? (*Đề xuất*)

- **`M01.1.03.01` · Bourbon đỏ và Bourbon vàng, màu quả giúp nhận giống đến đâu?**  
  *Đề xuất mới · So sánh · D01.05 (Hồ sơ giống)* — Đọc trước: `B01.1.04` (Typica, Bourbon, Caturra và Catuaí liên hệ với nhau ra sao?).  
  **Góc viết:** So hồ sơ hai nguồn Bourbon kèm ảnh quả cùng độ chín và chỉ ra bằng chứng còn thiếu khi chỉ có ảnh.  
  **Tư liệu cần có:** Hồ sơ nguồn giống, ảnh quả đã xác nhận cây mẹ và ghi chú mùa vụ.
- **`M01.1.03.02` · Thấy chữ “Bourbon” trong tên Pink Bourbon, có thể suy ra họ hàng không?**  
  *Đề xuất mới · Tình huống · D01.05 (Hồ sơ giống)* — Đọc trước: `B01.1.04` (Typica, Bourbon, Caturra và Catuaí liên hệ với nhau ra sao?).  
  **Góc viết:** Tách lịch sử đặt tên khỏi kết quả khảo sát vật liệu và ghi rõ mẫu nào đã được phân tích.  
  **Tư liệu cần có:** Báo cáo nhận diện di truyền có danh sách mẫu và tài liệu ghi nhận tên thương mại.
- **`M01.1.03.03` · Dáng cây thấp ở Caturra và Catuaí liên quan gì đến cách chọn giống?**  
  *Đề xuất mới · Giải thích · D01.04 (Di truyền và cải tiến giống)* — Đọc trước: `B01.1.04` (Typica, Bourbon, Caturra và Catuaí liên hệ với nhau ra sao?).  
  **Góc viết:** Lần theo tính trạng chiều cao qua các bước chọn lọc và lai tạo, tách ảnh cây đã tỉa khỏi mô tả giống.  
  **Tư liệu cần có:** Bản mô tả giống gốc, sơ đồ lai và ảnh cây có ghi lịch tạo tán.

#### N01.1.04 · Từ nguồn gen đến tên giống bán trên thị trường

*Neo bài nền:* `B01.1.06` — Hai lô cùng ghi Gesha, làm sao đối chiếu nguồn giống? (*Đề xuất*)

- **`M01.1.04.01` · Mã T2722 trong hồ sơ Gesha dùng để tra điều gì?**  
  *Đề xuất mới · Đọc dữ liệu · D01.04 (Di truyền và cải tiến giống)* — Đọc trước: `B01.1.06` (Hai lô cùng ghi Gesha, làm sao đối chiếu nguồn giống?).  
  **Góc viết:** Lần theo số hiệu mẫu nguồn gen đến một lần chuyển giao vật liệu và nhận diện chỗ chuỗi hồ sơ dừng lại.  
  **Tư liệu cần có:** Phiếu lưu mẫu của CATIE cùng tài liệu lịch sử phân phối giống.
- **`M01.1.04.02` · Một mẫu lưu trong ngân hàng gen đại diện cho bao nhiêu cây?**  
  *Đề xuất mới · Giải thích · D01.04 (Di truyền và cải tiến giống)* — Đọc trước: `B01.1.06` (Hai lô cùng ghi Gesha, làm sao đối chiếu nguồn giống?).  
  **Góc viết:** Dùng hồ sơ một lần thu thập để phân biệt mẫu lưu, quần thể ban đầu và giống đã được chọn lọc.  
  **Tư liệu cần có:** Phiếu thu thập tại nguồn, danh mục mẫu và mô tả phạm vi bảo tồn.
- **`M01.1.04.03` · Kết quả xét nghiệm giống cà phê ghi “không khớp”, nên hiểu thế nào?**  
  *Đề xuất mới · Đọc dữ liệu · D01.04 (Di truyền và cải tiến giống)* — Đọc trước: `B01.1.06` (Hai lô cùng ghi Gesha, làm sao đối chiếu nguồn giống?).  
  **Góc viết:** Chú giải tập mẫu tham chiếu và mức nhận diện mà báo cáo hỗ trợ khi tên giống chưa có trong bộ so sánh.  
  **Tư liệu cần có:** Báo cáo nhận diện giống đã ẩn danh và mô tả bộ mẫu tham chiếu của phòng phân tích.

#### N01.1.05 · Các nhóm cà phê vối ngoài tên Robusta

*Neo bài nền:* `B01.1.03` — Conilon, Robusta và Canephora là ba cách gọi ở cấp nào? (*Đề xuất*)

- **`M01.1.05.01` · Đọc bản đồ đa dạng di truyền của cà phê vối châu Phi**  
  *Đề xuất mới · Đọc dữ liệu · D01.04 (Di truyền và cải tiến giống)* — Đọc trước: `B01.1.03` (Conilon, Robusta và Canephora là ba cách gọi ở cấp nào?).  
  **Góc viết:** Đánh dấu điểm thu mẫu và vùng chưa được khảo sát để nhận ra giới hạn của bản đồ phân nhóm.  
  **Tư liệu cần có:** Bài gốc có bản đồ lấy mẫu, chú giải và danh sách quần thể Coffea canephora.
- **`M01.1.05.02` · Một giống Conilon ở Brazil có thể gồm nhiều dòng cây thế nào?**  
  *Đề xuất mới · Hồ sơ · D01.05 (Hồ sơ giống)* — Đọc trước: `B01.1.03` (Conilon, Robusta và Canephora là ba cách gọi ở cấp nào?).  
  **Góc viết:** Bóc tách danh sách dòng cấu thành của một giống cụ thể để tra mã giống và mã từng dòng.  
  **Tư liệu cần có:** Danh mục giống của Incaper và bản mô tả thành phần giống được chọn.

*Gợi ý tra nguồn của tuyến:* `AGR002` Arabica Coffee Varieties Catalog; `AGR003` Robusta Coffee Varieties Catalog.

[Xem 6 bài nền của tuyến 01.1](CAY-TUYEN-BAI.md#t01-1) · [Về chặng 01](#chang-01)

<a id="t01-2"></a>

### 01.2 · Kiểm tra cây giống trước khi trồng

**Nông hộ và người phụ trách vườn ươm** — Từ lời chào bán đến lúc nhận cây, cần kiểm tra những gì để chọn giống phù hợp với vườn?

- **Đích của tuyến:** Phiếu kiểm lô cây giống từ giấy tờ nguồn đến bàn giao tại vườn.
- **Ranh giới kiểm soát:** Tách kết quả khảo nghiệm khỏi lời cam kết năng suất của người bán.
- **Quy mô:** 6 đầu bài nền + 16 đề xuất mới trong 5 nhánh.
- **Đọc chéo sang:** [Theo dõi cây từ lúc ra hoa đến khi quả chín](#t01-5)

#### N01.2.01 · Chọn giống theo lịch chín và nhu cầu thu hái

*Neo bài nền:* `B01.2.02` — Giống cà phê TR4, TR9 và TRS1 của WASI khác nhau ở điểm nào? (*Đã có bản thảo*)

- **`M01.2.01.01` · TR11 và TR12 chín vào lúc nào so với TR4 trong cùng khảo nghiệm?**  
  *Đề xuất mới · So sánh · D01.05 (Hồ sơ giống)* — Đọc trước: `B01.2.02` (Giống cà phê TR4, TR9 và TRS1 của WASI khác nhau ở điểm nào?).  
  **Góc viết:** Đặt các đợt hái trên một trục thời gian, ghi rõ nơi trồng và cách xác định thời điểm chín.  
  **Tư liệu cần có:** Báo cáo WASI có cùng điểm khảo nghiệm, cùng vụ và lịch thu từng dòng.
- **`M01.2.01.02` · Tìm giống cà phê vối chín muộn, nên đọc gì trong hồ sơ TR14 và TR15?**  
  *Đề xuất mới · Hồ sơ · D01.05 (Hồ sơ giống)* — Đọc trước: `B01.2.02` (Giống cà phê TR4, TR9 và TRS1 của WASI khác nhau ở điểm nào?).  
  **Góc viết:** Tra tiêu chí xếp nhóm chín muộn, tỷ lệ quả chín theo đợt và mức biến động qua mùa.  
  **Tư liệu cần có:** Hồ sơ công nhận giống và số liệu gốc về phân bố đợt chín theo vụ.
- **`M01.2.01.03` · Một vườn có nhiều giống, làm sao biết lịch hái có dồn vào cùng tuần?**  
  *Đề xuất mới · Tình huống · D02.09 (Quản lý farm)* — Đọc trước: `B01.2.02` (Giống cà phê TR4, TR9 và TRS1 của WASI khác nhau ở điểm nào?).  
  **Góc viết:** Ghép sản lượng dự kiến từng hàng cây với lịch nhân công để tìm thời điểm trùng đợt cao điểm.  
  **Tư liệu cần có:** Sơ đồ hàng giống và sổ cân theo ngày của một vườn qua nhiều vụ.

#### N01.2.02 · Những cách bán cây giống dễ gây hiểu lầm

*Neo bài nền:* `B01.2.03` — Giống cà phê Xanh lùn là gì? Cách tách tên dân gian và hồ sơ giống (*Đã có bản thảo*)

- **`M01.2.02.01` · Vườn chồi TS5 có thể cung cấp đủ số mắt ghép ghi trên phiếu giao không?**  
  *Đề xuất mới · Tình huống · D01.05 (Hồ sơ giống)* — Đọc trước: `B01.2.03` (Giống cà phê Xanh lùn là gì? Cách tách tên dân gian và hồ sơ giống).  
  **Góc viết:** Đối chiếu lượng chồi thực cắt, phần hao hụt và số cây giao cho nhiều đợt để phát hiện chỗ cần hỏi lại.  
  **Tư liệu cần có:** Sổ cắt chồi của vườn đầu dòng và nhật ký ghép, xuất cây cùng kỳ đã ẩn thông tin hộ.
- **`M01.2.02.02` · Gieo hạt hái từ cây TR4, nên ghi tên cây con thế nào?**  
  *Đề xuất mới · Giải thích · D01.04 (Di truyền và cải tiến giống)* — Đọc trước: `B01.2.03` (Giống cà phê Xanh lùn là gì? Cách tách tên dân gian và hồ sơ giống).  
  **Góc viết:** Vẽ đường đi của hạt từ cây mẹ đến bầu ươm và xác định phần thông tin còn thiếu về nguồn phấn.  
  **Tư liệu cần có:** Tài liệu sinh học thụ phấn cà phê vối và mẫu sổ thu hạt giống.
- **`M01.2.02.03` · Một lô TRS1 có cây cao cây thấp, vậy đã đủ để kết luận lẫn giống?**  
  *Đề xuất mới · Đọc dữ liệu · D01.05 (Hồ sơ giống)* — Đọc trước: `B01.2.03` (Giống cà phê Xanh lùn là gì? Cách tách tên dân gian và hồ sơ giống).  
  **Góc viết:** Đặt độ đồng đều của cây con cạnh hồ sơ lô hạt và điều kiện ươm để đánh giá mức độ chắc chắn.  
  **Tư liệu cần có:** Mô tả giống TRS1, phiếu lô hạt và số đo cây con cùng tuổi.

#### N01.2.03 · Nhận biết cây ghép và theo dõi sau bàn giao

*Neo bài nền:* `B01.2.05` — Nhận một lô cây ghép ở vườn ươm, cần ghi lại những gì? (*Đề xuất*)

- **`M01.2.03.01` · Nhìn từ gốc lên ngọn, đâu là vết ghép và đâu là chồi mọc từ gốc?**  
  *Đề xuất mới · Thực hành · D02.01 (Vườn ươm và kiến lập vườn)* — Đọc trước: `B01.2.05` (Nhận một lô cây ghép ở vườn ươm, cần ghi lại những gì?).  
  **Góc viết:** Làm bộ ảnh có chú thích để người nhận cây ghi vị trí chồi và gọi đúng bộ phận khi hỏi vườn ươm.  
  **Tư liệu cần có:** Ảnh nhiều góc của cây có hồ sơ ghép và xác nhận của kỹ thuật viên.
- **`M01.2.03.02` · Hai bầu cây cùng chiều cao, bộ rễ bên trong khác nhau thế nào?**  
  *Đề xuất mới · So sánh · D02.01 (Vườn ươm và kiến lập vườn)* — Đọc trước: `B01.2.05` (Nhận một lô cây ghép ở vườn ươm, cần ghi lại những gì?).  
  **Góc viết:** Đặt ảnh bầu và ảnh rễ của cùng cây cạnh nhau để đối chiếu rễ cuộn, rễ gãy và phần bầu bị vỡ.  
  **Tư liệu cần có:** Bộ ảnh đánh giá cây xuất vườn và tiêu chí kiểm tra do cơ sở chuyên môn công bố.
- **`M01.2.03.03` · Cây héo sau chuyến vận chuyển, cần ghi lại những mốc nào?**  
  *Đề xuất mới · Tình huống · D02.01 (Vườn ươm và kiến lập vườn)* — Đọc trước: `B01.2.05` (Nhận một lô cây ghép ở vườn ươm, cần ghi lại những gì?).  
  **Góc viết:** Dựng lại tình trạng cây lúc xuất, lúc nhận và sau khi vào vườn. Tách các dấu hiệu xuất hiện ở từng chặng.  
  **Tư liệu cần có:** Ảnh có ngày giờ, biên bản vận chuyển và nhật ký tiếp nhận cây.
- **`M01.2.03.04` · Trồng dặm nhiều lần, làm sao còn biết cây nào thuộc lô giống nào?**  
  *Đề xuất mới · Thực hành · D02.09 (Quản lý farm)* — Đọc trước: `B01.2.05` (Nhận một lô cây ghép ở vườn ươm, cần ghi lại những gì?).  
  **Góc viết:** Lập sơ đồ hàng cây có ký hiệu vị trí trồng dặm, mã cây thay và lịch sử đổi nguồn giống.  
  **Tư liệu cần có:** Sơ đồ thửa, sổ cây chết và phiếu giao cây thay thế qua hai đợt.

#### N01.2.04 · Đọc kết quả khảo nghiệm trước khi đặt giống

*Neo bài nền:* `B01.2.04` — Giống cho năng suất cao ở nơi khác có hợp với vườn mình? (*Đề xuất*)

- **`M01.2.04.01` · Năng suất ghi theo cây và theo hecta có thể làm đổi thứ hạng giống ra sao?**  
  *Đề xuất mới · Đọc dữ liệu · D01.04 (Di truyền và cải tiến giống)* — Đọc trước: `B01.2.04` (Giống cho năng suất cao ở nơi khác có hợp với vườn mình?).  
  **Góc viết:** Thử tính lại trên diện tích thực thu có cả khoảng mất cây rồi so với cách tính theo số cây còn sống.  
  **Tư liệu cần có:** Bảng số liệu từng ô khảo nghiệm, mật độ và tỷ lệ sống qua các năm.
- **`M01.2.04.02` · Một giống đứng đầu ở điểm này nhưng tụt hạng ở điểm khác, đọc bảng thế nào?**  
  *Đề xuất mới · So sánh · D01.04 (Di truyền và cải tiến giống)* — Đọc trước: `B01.2.04` (Giống cho năng suất cao ở nơi khác có hợp với vườn mình?).  
  **Góc viết:** Vẽ biểu đồ đổi hạng của cùng bộ giống tại nhiều điểm và chỉ ra khác biệt chưa đủ cơ sở kết luận.  
  **Tư liệu cần có:** Báo cáo khảo nghiệm nhiều địa điểm có số lần lặp và khoảng biến động.
- **`M01.2.04.03` · Cùng ghi “kháng gỉ sắt”, hai hồ sơ giống đã được đánh giá như nhau chưa?**  
  *Đề xuất mới · Đọc dữ liệu · D01.05 (Hồ sơ giống)* — Đọc trước: `B01.2.04` (Giống cho năng suất cao ở nơi khác có hợp với vườn mình?).  
  **Góc viết:** Đối chiếu thang điểm, thời kỳ khảo sát, điều kiện vùng và phiên bản đánh giá trước khi so hai giống.  
  **Tư liệu cần có:** Tài liệu mô tả phép đánh giá và bảng kết quả thực địa có giống đối chiếu.

#### N01.2.05 · Lập phương án thay cây cho vườn đang kinh doanh

*Neo bài nền:* `B01.2.06` — Vườn cà phê già nên ghép cải tạo hay trồng lại? (*Đề xuất*)

- **`M01.2.05.01` · Lập bản đồ tuổi cây khi một vườn đã qua nhiều đợt ghép cải tạo**  
  *Đề xuất mới · Thực hành · D02.01 (Vườn ươm và kiến lập vườn)* — Đọc trước: `B01.2.06` (Vườn cà phê già nên ghép cải tạo hay trồng lại?).  
  **Góc viết:** Tách tuổi gốc, tuổi phần ghép và năm bắt đầu thu của mỗi khoảnh trên cùng sơ đồ.  
  **Tư liệu cần có:** Sổ trồng cũ, nhật ký ghép và năm thu đầu tiên của từng đợt.
- **`M01.2.05.02` · Thay cây từng khoảnh hay làm lại cả vườn, vụ nào có thể hụt sản lượng?**  
  *Đề xuất mới · Tình huống · D02.01 (Vườn ươm và kiến lập vườn)* — Đọc trước: `B01.2.06` (Vườn cà phê già nên ghép cải tạo hay trồng lại?).  
  **Góc viết:** Đặt hai lịch thay cây cạnh nhau để nhận ra năm có nhiều diện tích chưa cho thu nhất.  
  **Tư liệu cần có:** Phương án tái canh của hộ, diện tích từng khoảnh và lịch thu đã ghi nhận tại vùng.
- **`M01.2.05.03` · Đặt bao nhiêu cây cho thửa đất có đường đi, bờ lô và cây trồng xen?**  
  *Đề xuất mới · Đọc dữ liệu · D02.01 (Vườn ươm và kiến lập vườn)* — Đọc trước: `B01.2.06` (Vườn cà phê già nên ghép cải tạo hay trồng lại?).  
  **Góc viết:** Minh họa cách đếm vị trí thực trồng theo sơ đồ hàng và giải thích chênh lệch so với tính trên diện tích sổ đất.  
  **Tư liệu cần có:** Bản vẽ thửa, khoảng cách hiện hữu và đối chiếu số hố thực tế.

*Gợi ý tra nguồn của tuyến:* `AGR012` Clonal Robusta Coffee Nursery Manual; `AGR015` Good Practice Guide: Coffee Nursery Management.

[Xem 6 bài nền của tuyến 01.2](CAY-TUYEN-BAI.md#t01-2) · [Về chặng 01](#chang-01)

<a id="t01-3"></a>

### 01.3 · Đọc hồ sơ vùng trồng Việt Nam

**Người mua nhân xanh và nhà rang** — Từ một tên vùng trên bao, làm sao lần về đúng vườn và niên vụ?

- **Đích của tuyến:** Một hồ sơ vùng cho thấy nơi trồng, nơi nhận quả, địa chỉ theo từng năm và giới hạn truy xuất.
- **Ranh giới kiểm soát:** Lưu nguyên tên trên giấy tờ. Đối chiếu địa giới và phạm vi bảo hộ theo đúng thời điểm, không gán vị cho cả vùng.
- **Quy mô:** 5 đầu bài nền + 19 đề xuất mới trong 6 nhánh.
- **Đọc chéo sang:** [Từ ngày hái đến lúc nhận quả](#t02-1)

#### N01.3.01 · Những tên vùng trên bao Robusta Tây Nguyên

*Neo bài nền:* `B01.3.01` — Một hồ sơ vùng trồng cà phê cần những thông tin gì? (*Đề xuất*)

- **`M01.3.01.01` · Cà phê Buôn Ma Thuột có nhất thiết trồng trong phường Buôn Ma Thuột?**  
  *Đề xuất mới · Hồ sơ · D01.07 (Atlas vùng trồng)* — Đọc trước: `B01.3.01` (Một hồ sơ vùng trồng cà phê cần những thông tin gì?).  
  **Góc viết:** Dùng trường hợp Ea Tu để phân biệt ranh đô thị, tên thương mại và vùng xuất xứ theo từng thời kỳ.  
  **Tư liệu cần có:** Bản đồ chỉ dẫn địa lý 00004 đúng phiên bản, hồ sơ địa giới và địa chỉ thửa đã ẩn danh.
- **`M01.3.01.02` · Lô Đăk Hà ghi Kon Tum trên bao cũ và Quảng Ngãi trên phiếu mới**  
  *Đề xuất mới · Tình huống · D01.08 (Danh mục hồ sơ vùng)* — Đọc trước: `B01.3.01` (Một hồ sơ vùng trồng cà phê cần những thông tin gì?).  
  **Góc viết:** Ghép hai chứng từ của một nơi sản xuất theo ngày lập, xác định lúc nào cần mã vườn để nối hồ sơ.  
  **Tư liệu cần có:** Văn bản sắp xếp địa giới, bản đồ hai thời điểm và phiếu lô đối chứng.
- **`M01.3.01.03` · Chư Prông và Ia Grai vào mùa khô, hai vườn cà phê lấy nước từ đâu?**  
  *Đề xuất mới · So sánh · D01.06 (Terroir và sinh thái)* — Đọc trước: `B01.3.01` (Một hồ sơ vùng trồng cà phê cần những thông tin gì?).  
  **Góc viết:** Vẽ sơ đồ nguồn nước của hai hộ Gia Lai, đặt cạnh địa hình và lịch mưa. Giữ kết luận ở quy mô vườn.  
  **Tư liệu cần có:** Bản đồ lưu vực, nhật ký nguồn nước của hai hộ và chuỗi mưa gần vườn.
- **`M01.3.01.04` · Di Linh trên phiếu thu mua có phải nơi trồng cả lô?**  
  *Đề xuất mới · Hồ sơ · D01.07 (Atlas vùng trồng)* — Đọc trước: `B01.3.01` (Một hồ sơ vùng trồng cà phê cần những thông tin gì?).  
  **Góc viết:** Theo một chuyến gom quả từ nhiều thửa đến nơi cân, xác định mức chi tiết địa danh có thể giữ lại.  
  **Tư liệu cần có:** Sổ thu mua ghi nguồn giao, sơ đồ điểm cân và mã thửa được phép dùng.

#### N01.3.02 · Những thung lũng và sườn đồi ở Tây Bắc

*Neo bài nền:* `B01.3.04` — Cà phê Sơn La và vùng Arabica Tây Bắc: đọc hồ sơ CDĐL 00058 (*Đã có bản thảo*)

- **`M01.3.02.01` · Một vụ cà phê Mường Ảng kéo dài từ bản thấp đến bản cao thế nào?**  
  *Đề xuất mới · Hồ sơ · D01.07 (Atlas vùng trồng)* — Đọc trước: `B01.3.04` (Cà phê Sơn La và vùng Arabica Tây Bắc: đọc hồ sơ CDĐL 00058).  
  **Góc viết:** Kể lịch hái ở Điện Biên theo nhóm vườn và độ cao, tách ngày thu tại vườn khỏi ngày nhập trạm.  
  **Tư liệu cần có:** Nhật ký hái theo bản, độ cao thửa và phiếu nhận cùng một vụ.
- **`M01.3.02.02` · Một đêm sương muối ở Mai Sơn, vì sao số đo tại trạm chưa kể hết chuyện trong vườn?**  
  *Đề xuất mới · Tình huống · D01.06 (Terroir và sinh thái)* — Đọc trước: `B01.3.04` (Cà phê Sơn La và vùng Arabica Tây Bắc: đọc hồ sơ CDĐL 00058).  
  **Góc viết:** Đặt số đo chính thức cạnh quan sát ở đáy thung lũng và sườn dốc. Khoanh vùng chưa có dữ liệu.  
  **Tư liệu cần có:** Bản tin khí tượng, mặt cắt địa hình và ảnh vườn có thời điểm xác nhận.
- **`M01.3.02.03` · Năng suất cà phê Sơn La thay đổi ra sao nếu chỉ tính diện tích đang cho quả?**  
  *Đề xuất mới · Đọc dữ liệu · D01.08 (Danh mục hồ sơ vùng)* — Đọc trước: `B01.3.04` (Cà phê Sơn La và vùng Arabica Tây Bắc: đọc hồ sơ CDĐL 00058).  
  **Góc viết:** Tính lại một chỉ tiêu của cùng năm theo hai mẫu số để tránh so sai giữa vùng trồng mới và vùng kinh doanh.  
  **Tư liệu cần có:** Niên giám cùng năm có sản lượng, diện tích trồng và diện tích thu hoạch.

#### N01.3.03 · Arabica dọc dãy Trường Sơn

*Neo bài nền:* `B01.3.01` — Một hồ sơ vùng trồng cà phê cần những thông tin gì? (*Đề xuất*)

- **`M01.3.03.01` · Khe Sanh, Hướng Hóa và Hướng Phùng trên cùng một bao cà phê**  
  *Đề xuất mới · Hồ sơ · D01.07 (Atlas vùng trồng)* — Đọc trước: `B01.3.01` (Một hồ sơ vùng trồng cà phê cần những thông tin gì?).  
  **Góc viết:** Đọc từng tên theo hồ sơ địa lý của niên vụ, đánh dấu nơi có vườn, nơi tập kết và tên người bán dùng.  
  **Tư liệu cần có:** Bản đồ Quảng Trị theo năm, ảnh bao hai mặt và sổ giao quả của đơn vị sơ chế.
- **`M01.3.03.02` · Vườn che bóng ở Hướng Phùng có tiết kiệm nước tưới hơn không?**  
  *Đề xuất mới · Đọc dữ liệu · D01.06 (Terroir và sinh thái)* — Đọc trước: `B01.3.01` (Một hồ sơ vùng trồng cà phê cần những thông tin gì?).  
  **Góc viết:** Đọc lại chỉ số ẩm đất và mục ghi tưới của từng mô hình để xác định câu hỏi nào nghiên cứu thực sự trả lời.  
  **Tư liệu cần có:** Nghiên cứu gốc tại Hướng Phùng, bảng độ ẩm đất và mô tả điều kiện hai mô hình.
- **`M01.3.03.03` · Một đợt mưa ở hai sườn Trường Sơn chạm vào giai đoạn nào của vụ cà phê?**  
  *Đề xuất mới · So sánh · D01.06 (Terroir và sinh thái)* — Đọc trước: `B01.3.01` (Một hồ sơ vùng trồng cà phê cần những thông tin gì?).  
  **Góc viết:** Ghép lịch mưa với lịch ra hoa và hái của hai điểm trồng để nhận diện khác biệt bị che khi cộng theo năm.  
  **Tư liệu cần có:** Số liệu mưa ngày, hồ sơ vị trí hai trạm và lịch sinh trưởng của vườn lân cận.

#### N01.3.04 · Từ địa danh Đà Lạt đến từng thửa cà phê

*Neo bài nền:* `B01.3.03` — Cà phê Cầu Đất: hồ sơ vùng nguyên liệu Arabica và CDĐL Lâm Đồng (*Đã có bản thảo*)

- **`M01.3.04.01` · Đo độ cao cho một vườn Cầu Đất trải dài trên sườn dốc**  
  *Đề xuất mới · Thực hành · D01.06 (Terroir và sinh thái)* — Đọc trước: `B01.3.03` (Cà phê Cầu Đất: hồ sơ vùng nguyên liệu Arabica và CDĐL Lâm Đồng).  
  **Góc viết:** Đối chiếu cao độ ở cổng, giữa vườn và hai đầu sườn để chọn cách công bố khoảng cao độ có căn cứ.  
  **Tư liệu cần có:** Ranh thửa đã giản lược, dữ liệu cao độ địa hình và ghi chép thiết bị đo.
- **`M01.3.04.02` · Cùng độ cao ở Đà Lạt, hai hướng sườn đón nắng khác nhau thế nào?**  
  *Đề xuất mới · So sánh · D01.06 (Terroir và sinh thái)* — Đọc trước: `B01.3.03` (Cà phê Cầu Đất: hồ sơ vùng nguyên liệu Arabica và CDĐL Lâm Đồng).  
  **Góc viết:** Vẽ hành trình bóng đổ của hai sườn trong một ngày, tách ảnh hưởng địa hình khỏi tán che của vườn.  
  **Tư liệu cần có:** Mô hình địa hình, ảnh theo giờ cùng ngày và số đo ánh sáng tại hai điểm.
- **`M01.3.04.03` · Sản lượng cà phê Lâm Đồng qua lần đổi địa giới, nối chuỗi số liệu thế nào?**  
  *Đề xuất mới · Tình huống · D01.08 (Danh mục hồ sơ vùng)* — Đọc trước: `B01.3.03` (Cà phê Cầu Đất: hồ sơ vùng nguyên liệu Arabica và CDĐL Lâm Đồng).  
  **Góc viết:** Dựng bảng so theo cùng phạm vi địa lý, đánh dấu năm thiếu dữ liệu để tránh gán phần tăng do đổi ranh cho cây trồng.  
  **Tư liệu cần có:** Niên giám từng địa bàn trước sắp xếp, công bố sau sắp xếp và chú giải thống kê.

#### N01.3.05 · Tìm lại vườn cà phê Đông Nam Bộ

*Neo bài nền:* `B01.3.01` — Một hồ sơ vùng trồng cà phê cần những thông tin gì? (*Đề xuất*)

- **`M01.3.05.01` · Từ Gia Kiệm đến Định Quán, vườn cà phê Đồng Nai còn hiện diện ở đâu?**  
  *Đề xuất mới · Hồ sơ · D01.07 (Atlas vùng trồng)* — Đọc trước: `B01.3.01` (Một hồ sơ vùng trồng cà phê cần những thông tin gì?).  
  **Góc viết:** Lần theo bản đồ canh tác và hồ sơ địa phương để tách vùng từng trồng khỏi diện tích còn thu hoạch.  
  **Tư liệu cần có:** Thống kê cây lâu năm cấp cơ sở, bản đồ sử dụng đất và xác minh tại vườn.
- **`M01.3.05.02` · Gặp tên Bù Đăng trong báo cáo cà phê Bình Phước cũ, nên tra tiếp ở đâu?**  
  *Đề xuất mới · Tình huống · D01.07 (Atlas vùng trồng)* — Đọc trước: `B01.3.01` (Một hồ sơ vùng trồng cà phê cần những thông tin gì?).  
  **Góc viết:** So tên địa bàn trong niên giám và hồ sơ của người trồng để tìm đúng đơn vị có số liệu qua các năm.  
  **Tư liệu cần có:** Danh mục mã địa bàn theo thời kỳ, niên giám và hồ sơ hợp tác xã.
- **`M01.3.05.03` · Một vườn cà phê xen cây ăn trái ở Cẩm Mỹ được tính diện tích ra sao?**  
  *Đề xuất mới · Đọc dữ liệu · D01.08 (Danh mục hồ sơ vùng)* — Đọc trước: `B01.3.01` (Một hồ sơ vùng trồng cà phê cần những thông tin gì?).  
  **Góc viết:** Phân biệt diện tích thửa, phần có cà phê và diện tích quy đổi khi đọc số liệu hai cây cùng trồng trên một mảnh đất.  
  **Tư liệu cần có:** Sơ đồ trồng xen, số cây thực đếm và hướng dẫn điều tra cây lâu năm áp dụng trong kỳ.

#### N01.3.06 · Đọc lại hồ sơ cà phê Đắk Nông sau khi đổi địa giới

*Neo bài nền:* `B01.3.02` — Cà phê Đắk Nông: đọc hồ sơ vùng Robusta, địa danh cũ và mới (*Đã có bản thảo*)

- **`M01.3.06.01` · Hai phiếu cùng ghi Đắk Mil nhưng khác năm, có thể nối vào một vùng không?**  
  *Đề xuất mới · Tình huống · D01.08 (Danh mục hồ sơ vùng)* — Đọc trước: `B01.3.02` (Cà phê Đắk Nông: đọc hồ sơ vùng Robusta, địa danh cũ và mới).  
  **Góc viết:** Đối chiếu tên huyện, thị trấn và xã với hai mốc bản đồ. Tách điểm thu mua khỏi thửa trồng trên từng phiếu.  
  **Tư liệu cần có:** Điều 1 khoản 81–82 Nghị quyết 1671, bản đồ có năm và chứng từ ẩn danh.
- **`M01.3.06.02` · Một túi cà phê ghi Gia Nghĩa có thể lần về nơi hái đến mức nào?**  
  *Đề xuất mới · Hồ sơ · D01.07 (Atlas vùng trồng)* — Đọc trước: `B01.3.02` (Cà phê Đắk Nông: đọc hồ sơ vùng Robusta, địa danh cũ và mới).  
  **Góc viết:** Theo mã hàng từ địa chỉ rang, qua trạm nhận tới tên vườn. Chỉ rõ chỗ còn thiếu để xác định nơi thu hoạch.  
  **Tư liệu cần có:** Ảnh nhãn, phiếu nhập quả, bản ghi xuất xưởng và đối chiếu địa danh theo năm.
- **`M01.3.06.03` · So diện tích cà phê Đắk Nông qua hai kỳ thống kê khi ranh giới đã đổi**  
  *Đề xuất mới · Đọc dữ liệu · D01.08 (Danh mục hồ sơ vùng)* — Đọc trước: `B01.3.02` (Cà phê Đắk Nông: đọc hồ sơ vùng Robusta, địa danh cũ và mới).  
  **Góc viết:** Lập bảng chuyển đơn vị thống kê, đánh dấu các phần không thể chia ngược. Tách thay đổi phạm vi khỏi thay đổi diện tích.  
  **Tư liệu cần có:** Hai niên giám và danh mục địa bàn của từng kỳ, thuyết minh về cách cộng gộp.

*Gợi ý tra nguồn của tuyến:* `AGR004` Sổ tay hướng dẫn sản xuất cà phê vối bền vững tại Việt Nam; `AGR005` Sổ tay hướng dẫn sản xuất cà phê chè bền vững tại Việt Nam.

[Xem 5 bài nền của tuyến 01.3](CAY-TUYEN-BAI.md#t01-3) · [Về chặng 01](#chang-01)

<a id="t01-4"></a>

### 01.4 · Tra vùng trồng trên thế giới

**Nhà rang tìm nguồn hàng và người đọc nhãn** — Cần đọc bản đồ và số liệu nước sản xuất thế nào để hiểu một lô hàng cụ thể?

- **Đích của tuyến:** Bản đồ các địa danh, trạm, vụ và đơn vị giao dịch trên một nhãn nhập khẩu.
- **Ranh giới kiểm soát:** Theo hai đơn hàng cụ thể. Không lặp một bài giới thiệu giống nhau cho từng quốc gia.
- **Quy mô:** 6 đầu bài nền + 12 đề xuất mới trong 4 nhánh.
- **Đọc chéo sang:** [Lần theo một lô cà phê và đọc báo giá](#t06-3)

#### N01.4.01 · Đọc bản đồ cà phê Đông Phi

*Neo bài nền:* `B01.4.02` — Đọc nhãn Ethiopia và Kenya, đâu là tên vùng, đâu là tên trạm? (*Đề xuất*)

- **`M01.4.01.01` · Yirgacheffe, Yirga Cheffe và những cách viết khiến người mua tìm sai địa điểm**  
  *Đề xuất mới · Thực hành · D01.07 (Atlas vùng trồng)* — Đọc trước: `B01.4.02` (Đọc nhãn Ethiopia và Kenya, đâu là tên vùng, đâu là tên trạm?).  
  **Góc viết:** Tạo bảng đối chiếu chữ trên bao với tên bản địa, cách phiên âm và tọa độ ghi trong hồ sơ có nguồn.  
  **Tư liệu cần có:** Bản đồ Ethiopia, danh mục tên địa phương và hai nhãn lô có địa chỉ đối chứng.
- **`M01.4.01.02` · Một trạm rửa ở Rwanda nhận quả từ bao nhiêu ngọn đồi?**  
  *Đề xuất mới · Đọc dữ liệu · D01.07 (Atlas vùng trồng)* — Đọc trước: `B01.4.02` (Đọc nhãn Ethiopia và Kenya, đâu là tên vùng, đâu là tên trạm?).  
  **Góc viết:** Vẽ vùng thu mua qua một tuần giao quả, phân biệt vị trí trạm với phân bố các vườn thực tế.  
  **Tư liệu cần có:** Sổ giao quả đã bỏ tên hộ và dữ liệu địa hình của khu vực trạm.
- **`M01.4.01.03` · Tên hợp tác xã trên phiếu đấu giá Kenya có dẫn đến một vườn duy nhất?**  
  *Đề xuất mới · Tình huống · D01.08 (Danh mục hồ sơ vùng)* — Đọc trước: `B01.4.02` (Đọc nhãn Ethiopia và Kenya, đâu là tên vùng, đâu là tên trạm?).  
  **Góc viết:** Theo mã lô trong danh mục đấu giá về đơn vị tập hợp và các điểm nhận quả, ghi mức truy xuất sâu nhất.  
  **Tư liệu cần có:** Danh mục đấu giá cùng vụ, hồ sơ hợp tác xã và sổ nhập tại điểm nhận.

#### N01.4.02 · Những vùng cà phê khác nhau trên bản đồ Brazil

*Neo bài nền:* `B01.4.04` — Tên vùng và tên trang trại Brazil được ghi ở đâu trên phiếu lô? (*Đề xuất*)

- **`M01.4.02.01` · Espírito Santo trồng những loại cà phê nào ở từng dải địa hình?**  
  *Đề xuất mới · Hồ sơ · D01.07 (Atlas vùng trồng)* — Đọc trước: `B01.4.04` (Tên vùng và tên trang trại Brazil được ghi ở đâu trên phiếu lô?).  
  **Góc viết:** Đặt bản đồ loài cạnh độ cao để thấy mức độ chi tiết có thể đọc từ một tên bang.  
  **Tư liệu cần có:** Thống kê theo địa phương của IBGE hoặc Incaper và bản đồ địa hình cùng vùng.
- **`M01.4.02.02` · Sul de Minas và Cerrado Mineiro, hai tên vùng được vẽ theo tiêu chí nào?**  
  *Đề xuất mới · So sánh · D01.08 (Danh mục hồ sơ vùng)* — Đọc trước: `B01.4.04` (Tên vùng và tên trang trại Brazil được ghi ở đâu trên phiếu lô?).  
  **Góc viết:** So cách khoanh vùng theo sản xuất và theo hồ sơ xuất xứ trên bản đồ có ghi cơ quan phát hành.  
  **Tư liệu cần có:** Bản đồ ngành cà phê Minas Gerais và hồ sơ vùng có chú giải, mốc hiệu lực.
- **`M01.4.02.03` · Bản tin Brazil tính theo bao, báo cáo Việt Nam tính theo tấn, quy đổi ra sao?**  
  *Đề xuất mới · Đọc dữ liệu · D01.08 (Danh mục hồ sơ vùng)* — Đọc trước: `B01.4.04` (Tên vùng và tên trang trại Brazil được ghi ở đâu trên phiếu lô?).  
  **Góc viết:** Kiểm tra trọng lượng quy ước, dạng sản phẩm và năm thống kê rồi thử quy đổi cùng một dòng số liệu.  
  **Tư liệu cần có:** Chú thích đơn vị trong báo cáo Conab, ICO và bảng số liệu Việt Nam tương ứng.

#### N01.4.03 · Lịch hái và tên vụ ở châu Mỹ

*Neo bài nền:* `B01.4.05` — So lịch thu hoạch ở Colombia và Trung Mỹ cần chú ý điều gì? (*Đề xuất*)

- **`M01.4.03.01` · “Mitaca” trên phiếu cà phê Colombia chỉ vụ nào trong năm?**  
  *Đề xuất mới · Giải thích · D01.07 (Atlas vùng trồng)* — Đọc trước: `B01.4.05` (So lịch thu hoạch ở Colombia và Trung Mỹ cần chú ý điều gì?).  
  **Góc viết:** Đặt thuật ngữ địa phương lên lịch thu hái của một vùng cụ thể và đối chiếu tháng giao hàng.  
  **Tư liệu cần có:** Lịch mùa vụ của Federación Nacional de Cafeteros và phiếu lô Huila có ngày hái.
- **`M01.4.03.02` · Từ Antigua đến Cobán, dữ liệu mưa giải thích được bao nhiêu về lịch phơi?**  
  *Đề xuất mới · So sánh · D01.06 (Terroir và sinh thái)* — Đọc trước: `B01.4.05` (So lịch thu hoạch ở Colombia và Trung Mỹ cần chú ý điều gì?).  
  **Góc viết:** So số ngày mưa trong kỳ thu hoạch ở hai vùng Guatemala, tách dữ liệu trạm khỏi điều kiện tại sân phơi.  
  **Tư liệu cần có:** Hồ sơ vùng của Anacafé, chuỗi mưa và nhật ký phơi cùng kỳ.
- **`M01.4.03.03` · Trên nhãn Costa Rica, tên vùng Tarrazú và tên xưởng nhỏ dẫn về đâu?**  
  *Đề xuất mới · Hồ sơ · D01.07 (Atlas vùng trồng)* — Đọc trước: `B01.4.05` (So lịch thu hoạch ở Colombia và Trung Mỹ cần chú ý điều gì?).  
  **Góc viết:** Lần theo một lô qua đơn vị sản xuất, đơn vị sơ chế và đơn vị xuất khẩu để nhận ra tên nào chỉ địa bàn.  
  **Tư liệu cần có:** Danh mục vùng của ICAFE và hồ sơ công khai của một xưởng có mã lô.

#### N01.4.04 · Bán đảo, cao nguyên và đảo ở châu Á

*Neo bài nền:* `B01.4.06` — Trên bao cà phê Indonesia, tên đảo đã cho biết nơi trồng đến đâu? (*Đề xuất*)

- **`M01.4.04.01` · Cao nguyên Bolaven trên bản đồ cà phê Lào rộng đến đâu?**  
  *Đề xuất mới · Hồ sơ · D01.07 (Atlas vùng trồng)* — Đọc trước: `B01.4.06` (Trên bao cà phê Indonesia, tên đảo đã cho biết nơi trồng đến đâu?).  
  **Góc viết:** Ghép ranh địa hình với các điểm sản xuất có hồ sơ và chỉ ra khoảng trống khi trên bao chỉ ghi tên cao nguyên.  
  **Tư liệu cần có:** Bản đồ địa hình nam Lào, dữ liệu sản xuất địa phương và hồ sơ lô.
- **`M01.4.04.02` · Monsooned Malabar trên bao cà phê Ấn Độ nói về nơi trồng hay nơi xử lý?**  
  *Đề xuất mới · Tình huống · D01.08 (Danh mục hồ sơ vùng)* — Đọc trước: `B01.4.06` (Trên bao cà phê Indonesia, tên đảo đã cho biết nơi trồng đến đâu?).  
  **Góc viết:** Tách các địa điểm trên đường đi của hạt, đối chiếu tên sản phẩm và mô tả công đoạn sau thu hoạch.  
  **Tư liệu cần có:** Hồ sơ sản phẩm của Coffee Board of India và phiếu truy xuất của nhà xuất khẩu.
- **`M01.4.04.03` · Cùng nhãn Sumatra, Gayo và Mandheling chỉ hai vùng có ranh rõ như nhau không?**  
  *Đề xuất mới · So sánh · D01.07 (Atlas vùng trồng)* — Đọc trước: `B01.4.06` (Trên bao cà phê Indonesia, tên đảo đã cho biết nơi trồng đến đâu?).  
  **Góc viết:** Đặt tên thương mại cạnh bản đồ có căn cứ và kiểm tra thông tin còn thiếu để xác định vườn.  
  **Tư liệu cần có:** Hồ sơ xuất xứ Gayo, tài liệu thương mại và nhãn của hai lô có thể tra ngược.

*Gợi ý tra nguồn của tuyến:* `AGR038` The World Atlas of Coffee, 3rd ed; `MC01` The Coffee Guide, 4th edition.

[Xem 6 bài nền của tuyến 01.4](CAY-TUYEN-BAI.md#t01-4) · [Về chặng 01](#chang-01)

<a id="t01-5"></a>

### 01.5 · Theo dõi cây từ lúc ra hoa đến khi quả chín

**Nông hộ và kỹ thuật viên vùng trồng** — Cần có những quan sát và kết quả đo nào trước khi bàn chuyện tưới hay bón phân?

- **Đích của tuyến:** Lịch một thửa qua các mốc sinh trưởng, đính kèm kết quả đất, lá và nước.
- **Ranh giới kiểm soát:** Số liệu tại một thời điểm không đủ làm lịch chăm sóc chung. Cần người duyệt nông học.
- **Quy mô:** 7 đầu bài nền + 14 đề xuất mới trong 4 nhánh.
- **Đọc chéo sang:** [Từ ngày hái đến lúc nhận quả](#t02-1)

#### N01.5.01 · Từ mầm hoa đến quả đậu

*Neo bài nền:* `B01.5.02` — Từ một chùm hoa đến quả cà phê chín, những gì đã thay đổi? (*Đề xuất*)

- **`M01.5.01.01` · Cành cà phê vừa nhú mầm, phân biệt mầm hoa và chồi lá bằng cách nào?**  
  *Đề xuất mới · Thực hành · D01.02 (Giải phẫu thực vật)* — Đọc trước: `B01.5.02` (Từ một chùm hoa đến quả cà phê chín, những gì đã thay đổi?).  
  **Góc viết:** Làm dải ảnh cùng một đốt cành qua nhiều ngày để nhận biết giai đoạn còn khó phân biệt.  
  **Tư liệu cần có:** Ảnh có ngày chụp, mã cành và chú giải của cán bộ nông học.
- **`M01.5.01.02` · Cà phê nở hoa nhiều đợt, tính tỷ lệ đậu quả theo đợt nào?**  
  *Đề xuất mới · Đọc dữ liệu · D01.03 (Sinh lý cây)* — Đọc trước: `B01.5.02` (Từ một chùm hoa đến quả cà phê chín, những gì đã thay đổi?).  
  **Góc viết:** Theo một lứa hoa được đánh dấu riêng và chỉ ra sai lệch khi lấy tổng quả chia cho số hoa của đợt cuối.  
  **Tư liệu cần có:** Sổ đếm hoa và quả theo ngày trên cùng các cành đã đánh dấu.
- **`M01.5.01.03` · Có nhiều ong ghé hoa, liệu đã đủ để giải thích tỷ lệ đậu quả?**  
  *Đề xuất mới · Giải thích · D02.05 (Quản lý tán và năng suất)* — Đọc trước: `B01.5.02` (Từ một chùm hoa đến quả cà phê chín, những gì đã thay đổi?).  
  **Góc viết:** Phân biệt lượt thăm hoa, thụ phấn và số quả đậu trong một nghiên cứu tại vườn cà phê.  
  **Tư liệu cần có:** Bài nghiên cứu có mô tả giống, cách ghi lượt côn trùng và kết quả đậu quả.
- **`M01.5.01.04` · Trên cành còn ít quả, do đậu ít từ đầu hay rụng nhiều về sau?**  
  *Đề xuất mới · Tình huống · D01.03 (Sinh lý cây)* — Đọc trước: `B01.5.02` (Từ một chùm hoa đến quả cà phê chín, những gì đã thay đổi?).  
  **Góc viết:** So các lần đếm liên tiếp trên cùng đốt, xác định khoảng thời gian xảy ra hao hụt.  
  **Tư liệu cần có:** Nhật ký sau nở hoa, ảnh cành và ghi nhận thời tiết theo ngày.

#### N01.5.02 · Bên trong quả đang lớn

*Neo bài nền:* `B01.5.01` — Cây cà phê nuôi cành, lá và quả cùng lúc như thế nào? (*Đề xuất*)

- **`M01.5.02.01` · Khi quả cà phê lớn dần, phần nào sẽ trở thành nhân?**  
  *Đề xuất mới · Giải thích · D01.02 (Giải phẫu thực vật)* — Đọc trước: `B01.5.01` (Cây cà phê nuôi cành, lá và quả cùng lúc như thế nào?).  
  **Góc viết:** Đặt các lát cắt theo tuổi quả cạnh nhau, chú thích sự thay đổi của các mô bên trong trước khi thu hái.  
  **Tư liệu cần có:** Tư liệu giải phẫu quả theo giai đoạn và ảnh lát cắt có thước tỷ lệ.
- **`M01.5.02.02` · Quả tăng cân là do thêm nước hay thêm chất khô?**  
  *Đề xuất mới · Đọc dữ liệu · D01.03 (Sinh lý cây)* — Đọc trước: `B01.5.01` (Cây cà phê nuôi cành, lá và quả cùng lúc như thế nào?).  
  **Góc viết:** Vẽ hai đường biến đổi khối lượng tươi và khô của quả cùng tuổi, giải thích vì sao cần biết thành phần được cân.  
  **Tư liệu cần có:** Bộ số liệu sinh trưởng có ngày nở hoa, phương pháp đo và số quả mỗi mẫu.
- **`M01.5.02.03` · Cành mang nhiều quả và cành ít quả còn bao nhiêu lá khi gần thu hoạch?**  
  *Đề xuất mới · So sánh · D01.03 (Sinh lý cây)* — Đọc trước: `B01.5.01` (Cây cà phê nuôi cành, lá và quả cùng lúc như thế nào?).  
  **Góc viết:** Theo diễn biến số lá trên cành tương đương về tuổi, vị trí và ánh sáng để nhận ra yếu tố cần kiểm tra thêm.  
  **Tư liệu cần có:** Nghiên cứu về tải quả và số lá qua mùa, kèm sơ đồ vị trí lấy mẫu.

#### N01.5.03 · Giải mã phiếu đất và phiếu lá

*Neo bài nền:* `B01.5.03` — Phiếu xét nghiệm đất đại diện cho phần nào của vườn cà phê? (*Đề xuất*)

- **`M01.5.03.01` · Vì sao cùng một mẫu đất lại có hai kết quả pH?**  
  *Đề xuất mới · So sánh · D02.02 (Khoa học đất)* — Đọc trước: `B01.5.03` (Phiếu xét nghiệm đất đại diện cho phần nào của vườn cà phê?).  
  **Góc viết:** Giải thích ký hiệu dung dịch đo và cách đọc hai cột pH trên phiếu trước khi so qua nhiều năm.  
  **Tư liệu cần có:** Phiếu có cả hai phương pháp đo, hướng dẫn phòng phân tích và chú thích đơn vị.
- **`M01.5.03.02` · Đọc cột CEC và các cation trao đổi trên phiếu đất vườn cà phê**  
  *Đề xuất mới · Đọc dữ liệu · D02.02 (Khoa học đất)* — Đọc trước: `B01.5.03` (Phiếu xét nghiệm đất đại diện cho phần nào của vườn cà phê?).  
  **Góc viết:** Ghép tên chỉ tiêu với đơn vị và cách đo để phân biệt sức giữ ion của đất với lượng từng nguyên tố được báo cáo.  
  **Tư liệu cần có:** Phiếu kết quả có CEC, canxi, magiê, kali và mô tả phương pháp tương ứng.
- **`M01.5.03.03` · Kali trong đất và kali trong lá cho hai nhận xét khác nhau, đọc lại từ đâu?**  
  *Đề xuất mới · Tình huống · D02.03 (Dinh dưỡng)* — Đọc trước: `B01.5.03` (Phiếu xét nghiệm đất đại diện cho phần nào của vườn cà phê?).  
  **Góc viết:** Đặt ngày lấy, vị trí, tuổi lá và cơ sở so sánh của hai mẫu cạnh nhau trước khi diễn giải.  
  **Tư liệu cần có:** Hai phiếu cùng thửa, quy cách lấy mẫu và nhận xét của chuyên gia dinh dưỡng cây.
- **`M01.5.03.04` · Từ con số NPK trên bao đến lượng dinh dưỡng ghi trong sổ vườn**  
  *Đề xuất mới · Thực hành · D02.03 (Dinh dưỡng)* — Đọc trước: `B01.5.03` (Phiếu xét nghiệm đất đại diện cho phần nào của vườn cà phê?).  
  **Góc viết:** Thử quy đổi khối lượng một sản phẩm đã sử dụng về đúng dạng công bố để kiểm lại nhật ký cuối vụ.  
  **Tư liệu cần có:** Ảnh nhãn sản phẩm, chứng từ khối lượng và hướng dẫn về cách biểu thị hàm lượng.

#### N01.5.04 · Nước vào vườn và nước quanh rễ

*Neo bài nền:* `B01.5.07` — Tưới béc hay nhỏ giọt, hai vườn cần đo gì để so lượng nước dùng? (*Đề xuất*)

- **`M01.5.04.01` · Đồng hồ chỉ tổng lượng nước, làm sao biết hàng cuối vườn nhận được bao nhiêu?**  
  *Đề xuất mới · Thực hành · D02.04 (Tưới và quản lý nước)* — Đọc trước: `B01.5.07` (Tưới béc hay nhỏ giọt, hai vườn cần đo gì để so lượng nước dùng?).  
  **Góc viết:** Vẽ lại độ chênh giữa các điểm đầu, giữa và cuối một tuyến tưới từ số đo tại chỗ.  
  **Tư liệu cần có:** Sơ đồ đường ống, số liệu lưu lượng từng điểm và biên bản kiểm tra thiết bị.
- **`M01.5.04.02` · Hai cảm biến cùng một gốc cà phê báo độ ẩm khác nhau**  
  *Đề xuất mới · Đọc dữ liệu · D02.04 (Tưới và quản lý nước)* — Đọc trước: `B01.5.07` (Tưới béc hay nhỏ giọt, hai vườn cần đo gì để so lượng nước dùng?).  
  **Góc viết:** Đánh dấu độ sâu, khoảng cách đến đầu tưới và loại đất quanh mỗi đầu dò để đọc hai đường số liệu.  
  **Tư liệu cần có:** Nhật ký lắp đặt, thông tin hiệu chuẩn và chuỗi số đo đồng thời.
- **`M01.5.04.03` · Mưa đã lớn mà tầng đất dưới vẫn khô, nước đi đâu?**  
  *Đề xuất mới · Giải thích · D02.04 (Tưới và quản lý nước)* — Đọc trước: `B01.5.07` (Tưới béc hay nhỏ giọt, hai vườn cần đo gì để so lượng nước dùng?).  
  **Góc viết:** Dùng mặt cắt thửa dốc để phân biệt lượng nước ghi ở trạm, dòng chảy mặt và nước đến vùng rễ.  
  **Tư liệu cần có:** Quan trắc lượng mưa, độ ẩm nhiều tầng và ghi nhận dòng chảy ở cùng địa điểm.

*Gợi ý tra nguồn của tuyến:* `AGR021` Ecophysiology of coffee growth and production; `AGR027` Improving Irrigation Water Use Efficiency of Robusta Coffee Production in Lam Dong.

[Xem 7 bài nền của tuyến 01.5](CAY-TUYEN-BAI.md#t01-5) · [Về chặng 01](#chang-01)

<a id="t01-6"></a>

### 01.6 · Đọc nhật ký vườn để giải thích chênh lệch năng suất

**Chủ vườn và tổ trưởng hợp tác xã** — Hai thửa cho sản lượng khác nhau, cần kiểm tra tán cây, thời tiết, sâu bệnh và chi phí theo thứ tự nào?

- **Đích của tuyến:** Bảng chênh sản lượng đã tách diện tích, số cây cho quả và giờ công.
- **Ranh giới kiểm soát:** Đối chiếu cùng kỳ, cùng cơ sở tính trước khi quy cho cây che bóng hoặc thời tiết.
- **Quy mô:** 7 đầu bài nền + 14 đề xuất mới trong 5 nhánh.
- **Đọc chéo sang:** [Tính giá vốn từ quả tươi đến túi rang](#t06-4)

#### N01.6.01 · Tìm nguồn chênh lệch sản lượng qua nhiều vụ

*Neo bài nền:* `B01.6.01` — Hai thửa thu được lượng quả khác nhau, bắt đầu so từ đâu? (*Đề xuất*)

- **`M01.6.01.01` · Một vụ sai quả, một vụ ít quả, nhìn bao nhiêu năm mới thấy xu hướng?**  
  *Đề xuất mới · Đọc dữ liệu · D02.09 (Quản lý farm)* — Đọc trước: `B01.6.01` (Hai thửa thu được lượng quả khác nhau, bắt đầu so từ đâu?).  
  **Góc viết:** Vẽ sản lượng qua các cặp vụ liên tiếp và thử đổi năm bắt đầu để xem nhận xét có đổi không.  
  **Tư liệu cần có:** Sổ cân nhiều năm của một thửa kèm lịch trồng dặm và phục hồi tán.
- **`M01.6.01.02` · Năng suất hụt ở số cành, số đốt hay số quả trên đốt?**  
  *Đề xuất mới · Thực hành · D02.05 (Quản lý tán và năng suất)* — Đọc trước: `B01.6.01` (Hai thửa thu được lượng quả khác nhau, bắt đầu so từ đâu?).  
  **Góc viết:** Tách phép ước lượng quả trên cây thành các phần đếm được để tìm nơi chênh lớn nhất giữa hai nhóm cây.  
  **Tư liệu cần có:** Phiếu đếm có mã cây, vị trí cành và số cân từng cây khi hái.
- **`M01.6.01.03` · Sổ vườn và phiếu cân lệch nhau sau vụ hái, bắt đầu so từ đâu?**  
  *Đề xuất mới · Tình huống · D02.09 (Quản lý farm)* — Đọc trước: `B01.6.01` (Hai thửa thu được lượng quả khác nhau, bắt đầu so từ đâu?).  
  **Góc viết:** Đối soát từng lượt vận chuyển để tìm phần quả tự giữ, khoản trừ bì và chuyến ghi nhầm thửa.  
  **Tư liệu cần có:** Sổ giao nhận tại vườn, phiếu cân có khối lượng bì và nhật ký chuyến xe.

#### N01.6.02 · Tán cây xen và điều kiện dưới tán

*Neo bài nền:* `B01.6.03` — Vườn trồng xen và vườn thuần, ngoài năng suất cà phê còn gì đáng đo? (*Đề xuất*)

- **`M01.6.02.01` · Cùng một vườn xen sầu riêng, đo bóng râm ở đâu để đỡ lệch?**  
  *Đề xuất mới · Thực hành · D02.06 (Cây che bóng và nông lâm kết hợp)* — Đọc trước: `B01.6.03` (Vườn trồng xen và vườn thuần, ngoài năng suất cà phê còn gì đáng đo?).  
  **Góc viết:** Vẽ lưới điểm quan sát ở gốc, giữa hàng và rìa tán. So bản đồ bóng của các thời điểm trong ngày.  
  **Tư liệu cần có:** Sơ đồ cây xen, ảnh tán có giờ chụp và số đo ánh sáng đồng thời.
- **`M01.6.02.02` · Cà phê gần cây tiêu và xa cây tiêu có cùng nhịp khô đất không?**  
  *Đề xuất mới · Đọc dữ liệu · D02.06 (Cây che bóng và nông lâm kết hợp)* — Đọc trước: `B01.6.03` (Vườn trồng xen và vườn thuần, ngoài năng suất cà phê còn gì đáng đo?).  
  **Góc viết:** So diễn biến ẩm đất theo khoảng cách đến trụ và lịch tưới riêng của từng cây trồng.  
  **Tư liệu cần có:** Chuỗi số đo cùng độ sâu, bản đồ trụ tiêu và nhật ký tưới hai loại cây.
- **`M01.6.02.03` · Đếm loài chim ở vườn cà phê trồng xen và vườn thuần thế nào cho công bằng?**  
  *Đề xuất mới · So sánh · D02.06 (Cây che bóng và nông lâm kết hợp)* — Đọc trước: `B01.6.03` (Vườn trồng xen và vườn thuần, ngoài năng suất cà phê còn gì đáng đo?).  
  **Góc viết:** Đọc lại số giờ quan sát, thời điểm trong năm và vị trí gần rừng trước khi so số loài được ghi nhận.  
  **Tư liệu cần có:** Nghiên cứu đa dạng sinh học có nhật ký quan sát và mô tả vùng xung quanh vườn.

#### N01.6.03 · Đo thiệt hại sau một đợt thời tiết bất thường

*Neo bài nền:* `B01.6.04` — Sau một mùa hạn hoặc mưa lớn, đọc lại dự báo năng suất thế nào? (*Đề xuất*)

- **`M01.6.03.01` · Gió mạnh làm rụng quả ở hàng ngoài, có thể nhân lên cho cả vườn?**  
  *Đề xuất mới · Tình huống · D02.08 (Thời tiết và thích ứng)* — Đọc trước: `B01.6.04` (Sau một mùa hạn hoặc mưa lớn, đọc lại dự báo năng suất thế nào?).  
  **Góc viết:** Chia thửa theo khoảng cách đến mép đón gió và đối chiếu ước tính ban đầu với số cân cuối vụ.  
  **Tư liệu cần có:** Hướng gió tại vườn, sơ đồ đai chắn gió và số quả rụng theo từng hàng.
- **`M01.6.03.02` · Theo dấu đất bị cuốn sau trận mưa trên vườn cà phê dốc**  
  *Đề xuất mới · Hồ sơ · D02.02 (Khoa học đất)* — Đọc trước: `B01.6.04` (Sau một mùa hạn hoặc mưa lớn, đọc lại dự báo năng suất thế nào?).  
  **Góc viết:** Ghép ảnh chụp lại cùng góc qua nhiều trận mưa để phân biệt nơi mất đất, đường nước chảy và nơi bồi lắng.  
  **Tư liệu cần có:** Ảnh có thước chuẩn, bản đồ độ dốc, độ phủ mặt đất và mốc mưa.
- **`M01.6.03.03` · Sau đợt hạn, cây xanh lá trở lại đã đồng nghĩa năng suất phục hồi?**  
  *Đề xuất mới · Đọc dữ liệu · D02.08 (Thời tiết và thích ứng)* — Đọc trước: `B01.6.04` (Sau một mùa hạn hoặc mưa lớn, đọc lại dự báo năng suất thế nào?).  
  **Góc viết:** Đặt thời điểm phục hồi tán cạnh số cành mang quả và sản lượng vụ kế tiếp của cùng một nhóm cây.  
  **Tư liệu cần có:** Sổ theo dõi cây qua hai vụ, dữ liệu thiếu nước và ghi chép chăm sóc.

#### N01.6.04 · Kiểm tra độ tin cậy của số liệu sâu bệnh

*Neo bài nền:* `B01.6.06` — Từ vài cây có dấu hiệu sâu bệnh đến bản đồ theo dõi cả vườn (*Đề xuất*)

- **`M01.6.04.01` · Tỷ lệ cây có lá gỉ sắt khác gì mức độ tổn thương trên lá?**  
  *Đề xuất mới · Giải thích · D02.07 (Sâu bệnh và quản lý tích hợp)* — Đọc trước: `B01.6.06` (Từ vài cây có dấu hiệu sâu bệnh đến bản đồ theo dõi cả vườn).  
  **Góc viết:** Dùng một bộ ảnh đã được xác định để tính theo cây, theo lá và theo diện tích tổn thương.  
  **Tư liệu cần có:** Bộ ảnh chuyên môn có thang đánh giá và số lá khảo sát trên mỗi cây.
- **`M01.6.04.02` · Tỷ lệ quả bị mọt trên cây và tỷ lệ nhân bị hại sau xát có so trực tiếp được không?**  
  *Đề xuất mới · Đọc dữ liệu · D02.07 (Sâu bệnh và quản lý tích hợp)* — Đọc trước: `B01.6.06` (Từ vài cây có dấu hiệu sâu bệnh đến bản đồ theo dõi cả vườn).  
  **Góc viết:** Theo cùng một lô qua các bước loại quả và xát để nhận ra lúc mẫu số thay đổi.  
  **Tư liệu cần có:** Phiếu kiểm quả tại vườn, ghi nhận phần loại và phiếu lỗi nhân cùng mã lô.
- **`M01.6.04.03` · Hai người đi cùng vườn lại ghi mức hại khác nhau**  
  *Đề xuất mới · Tình huống · D02.07 (Sâu bệnh và quản lý tích hợp)* — Đọc trước: `B01.6.06` (Từ vài cây có dấu hiệu sâu bệnh đến bản đồ theo dõi cả vườn).  
  **Góc viết:** Đối chiếu cách hai người chấm độc lập trên cùng ảnh và xác định nhóm dấu hiệu dễ bị xếp lệch.  
  **Tư liệu cần có:** Bộ ảnh chuẩn của cán bộ bảo vệ thực vật và hai phiếu quan sát độc lập.

#### N01.6.05 · Năng suất lao động và dữ liệu bị bỏ quên

*Neo bài nền:* `B01.6.07` — Thửa thu nhiều quả hơn có bù được số công tăng thêm? (*Đề xuất*)

- **`M01.6.05.01` · Một ngày công hái của gia đình và một ngày công thuê có dài bằng nhau?**  
  *Đề xuất mới · Thực hành · D02.09 (Quản lý farm)* — Đọc trước: `B01.6.07` (Thửa thu nhiều quả hơn có bù được số công tăng thêm?).  
  **Góc viết:** Quy thời gian hái, di chuyển và chờ cân về giờ thực tế để so lượng quả trên giờ tại hai thửa.  
  **Tư liệu cần có:** Sổ chấm công theo giờ, nhật ký chờ và khối lượng quả từng nhóm giao.
- **`M01.6.05.02` · Cây cho ít quả bị bỏ khỏi sổ theo dõi, năng suất bình quân lệch bao nhiêu?**  
  *Đề xuất mới · Đọc dữ liệu · D02.09 (Quản lý farm)* — Đọc trước: `B01.6.07` (Thửa thu nhiều quả hơn có bù được số công tăng thêm?).  
  **Góc viết:** Lập lại phép tính với danh sách cây ban đầu, phân biệt cây mất số liệu, cây chết và cây không cho quả.  
  **Tư liệu cần có:** Danh sách cây có mã qua nhiều vụ và ghi chú lý do loại khỏi mẫu.

*Gợi ý tra nguồn của tuyến:* `AGR022` Impacts of drought and temperature stress on coffee physiology and production; `AGR034` Smallholder Coffee Production: Shade management.

[Xem 7 bài nền của tuyến 01.6](CAY-TUYEN-BAI.md#t01-6) · [Về chặng 01](#chang-01)

<a id="chang-02"></a>

## 02 · Sơ chế & Lên men

*5 tuyến · 22 nhánh · 28 bài nền + 68 đề xuất bổ sung = 96 đầu bài.*

<a id="t02-1"></a>

### 02.1 · Từ ngày hái đến lúc nhận quả

**Nông hộ và người nhận hàng tại trạm** — Làm sao biết một phiếu giao quả mô tả đúng chuyến vừa cân?

- **Đích của tuyến:** Phiếu nhập quả nối từ chuyến xe, cách lấy mẫu đến phần giữ lại.
- **Ranh giới kiểm soát:** Ghi rõ tính theo quả hay khối lượng. Không dùng một lần đo để mô tả cả vườn.
- **Quy mô:** 5 đầu bài nền + 13 đề xuất mới trong 4 nhánh.
- **Đọc chéo sang:** [Đọc tên phương pháp sơ chế trên bao cà phê](#t02-2)

#### N02.1.01 · Đọc độ chín khi màu quả dễ đánh lừa

*Neo bài nền:* `B02.1.01` — Thu hoạch cà phê, nhìn màu quả và đọc độ Brix thế nào? (*Đã có bản thảo*)

- **`M02.1.01.01` · Quả chín vàng và quả chín đỏ có dùng chung bảng màu được không?**  
  *Đề xuất mới · So sánh · D03.01 (Quá trình chín và chất lượng quả)* — Đọc trước: `B02.1.01` (Thu hoạch cà phê, nhìn màu quả và đọc độ Brix thế nào?).  
  **Góc viết:** Đặt hai dải ảnh theo giống cạnh nhau để người mua nhận ra màu cần kiểm tra tại vườn.  
  **Tư liệu cần có:** Ảnh quả qua các kỳ hái có xác nhận giống.
- **`M02.1.01.02` · Quả khô trên cây đã đi vào bao quả chín bằng đường nào?**  
  *Đề xuất mới · Hồ sơ · D03.01 (Quá trình chín và chất lượng quả)* — Đọc trước: `B02.1.01` (Thu hoạch cà phê, nhìn màu quả và đọc độ Brix thế nào?).  
  **Góc viết:** Theo một hàng cây từ trước hái đến bàn phân loại, ghi lại phần rơi rụng và phần lẫn vào bao.  
  **Tư liệu cần có:** Ảnh hiện trường, nhật ký thu hái và phân loại.
- **`M02.1.01.03` · Tỷ lệ chín tính theo số quả và theo cân nặng lệch nhau bao nhiêu?**  
  *Đề xuất mới · Đọc dữ liệu · D03.05 (Đo kiểm nguyên liệu)* — Đọc trước: `B02.1.01` (Thu hoạch cà phê, nhìn màu quả và đọc độ Brix thế nào?).  
  **Góc viết:** Dùng cùng một mẫu để tính hai tỷ lệ và phát hiện nơi mẫu số thay đổi giữa hai phiếu mua.  
  **Tư liệu cần có:** Số đếm và cân nặng từng nhóm quả.

#### N02.1.02 · Từ giọt dịch quả đến con số trên phiếu

*Neo bài nền:* `B02.1.01` — Thu hoạch cà phê, nhìn màu quả và đọc độ Brix thế nào? (*Đã có bản thảo*)

- **`M02.1.02.01` · Một vườn có hai số Brix, nên ghi số nào lên phiếu?**  
  *Đề xuất mới · Tình huống · D03.05 (Đo kiểm nguyên liệu)* — Đọc trước: `B02.1.01` (Thu hoạch cà phê, nhìn màu quả và đọc độ Brix thế nào?).  
  **Góc viết:** Đọc khoảng phân bố và số quả được đo bên cạnh số trung bình của từng khu.  
  **Tư liệu cần có:** Bảng số đo từng quả có vị trí lấy.
- **`M02.1.02.02` · Đo riêng từng quả và đo một cốc dịch gộp khác nhau thế nào?**  
  *Đề xuất mới · So sánh · D03.05 (Đo kiểm nguyên liệu)* — Đọc trước: `B02.1.01` (Thu hoạch cà phê, nhìn màu quả và đọc độ Brix thế nào?).  
  **Góc viết:** Minh họa ảnh hưởng của lượng dịch mỗi quả lên kết quả chung bằng một phép tính có thể kiểm lại.  
  **Tư liệu cần có:** Khối lượng dịch và kết quả đo riêng, đo gộp.
- **`M02.1.02.03` · Có thể đổi số Brix thành số gam đường trong quả cà phê không?**  
  *Đề xuất mới · Giải thích · D03.05 (Đo kiểm nguyên liệu)* — Đọc trước: `B02.1.01` (Thu hoạch cà phê, nhìn màu quả và đọc độ Brix thế nào?).  
  **Góc viết:** Đặt thang đo của dụng cụ cạnh kết quả phân tích đường của cùng loại dịch, nêu giới hạn quy đổi.  
  **Tư liệu cần có:** Tài liệu khúc xạ kế và nghiên cứu phân tích dịch quả.

#### N02.1.03 · Ngày cao điểm ở trạm nhận quả

*Neo bài nền:* `B02.1.03` — Hai chuyến quả nhập chung một bể, giữ dấu từng chuyến thế nào? (*Đề xuất*)

- **`M02.1.03.01` · Xe vào cùng lúc, tìm điểm ùn ở cân hay ở sân dỡ quả?**  
  *Đề xuất mới · Thực hành · D03.04 (Tiếp nhận và vận chuyển)* — Đọc trước: `B02.1.03` (Hai chuyến quả nhập chung một bể, giữ dấu từng chuyến thế nào?).  
  **Góc viết:** Vẽ đường thời gian từ cổng đến khu tập kết, tách phút chờ khỏi phút cân và dỡ.  
  **Tư liệu cần có:** Nhật ký xe, vé cân và sơ đồ trạm.
- **`M02.1.03.02` · Bao ướt sau mưa, khối lượng bì được đối chiếu ra sao?**  
  *Đề xuất mới · Tình huống · D03.04 (Tiếp nhận và vận chuyển)* — Đọc trước: `B02.1.03` (Hai chuyến quả nhập chung một bể, giữ dấu từng chuyến thế nào?).  
  **Góc viết:** Lập lại phiếu khối lượng tịnh khi lô dùng nhiều loại bao và có bao quay vòng.  
  **Tư liệu cần có:** Vé cân cả bì, sổ bì và danh sách bao.
- **`M02.1.03.03` · Từ vườn xa về trạm, quả bị dập ở đoạn nào?**  
  *Đề xuất mới · Hồ sơ · D03.04 (Tiếp nhận và vận chuyển)* — Đọc trước: `B02.1.03` (Hai chuyến quả nhập chung một bể, giữ dấu từng chuyến thế nào?).  
  **Góc viết:** Dựng chuỗi ảnh từ điểm đóng bao đến lúc dỡ để khoanh đoạn cần quan sát thêm.  
  **Tư liệu cần có:** Ảnh cùng mã bao qua các lần bàn giao.
- **`M02.1.03.04` · Tổ hái đông hơn có giao được nhiều quả đạt yêu cầu hơn?**  
  *Đề xuất mới · Đọc dữ liệu · D03.02 (Thu hái)* — Đọc trước: `B02.1.03` (Hai chuyến quả nhập chung một bể, giữ dấu từng chuyến thế nào?).  
  **Góc viết:** So lượng quả sau loại trên mỗi giờ công, giữ riêng thời gian vận chuyển.  
  **Tư liệu cần có:** Bảng chấm công, cân đầu vào và cân sau tuyển.

#### N02.1.04 · Đo hiệu quả của khâu tuyển quả

*Neo bài nền:* `B02.1.05` — Quả nổi trong bể tuyển cho biết điều gì? (*Đề xuất*)

- **`M02.1.04.01` · Mổ kiểm quả bị loại, nên ghi riêng những lỗi nào?**  
  *Đề xuất mới · Thực hành · D03.03 (Phân loại quả)* — Đọc trước: `B02.1.05` (Quả nổi trong bể tuyển cho biết điều gì?).  
  **Góc viết:** Thiết kế phiếu ảnh ghi vỏ, thịt và hai hạt của cùng quả để đối chiếu với quyết định loại ban đầu.  
  **Tư liệu cần có:** Bộ ảnh quả đã bổ và tiêu chí thu mua.
- **`M02.1.04.02` · Bàn nhặt tay và máy phân màu bỏ sót những quả nào?**  
  *Đề xuất mới · So sánh · D03.03 (Phân loại quả)* — Đọc trước: `B02.1.05` (Quả nổi trong bể tuyển cho biết điều gì?).  
  **Góc viết:** So tỷ lệ loại nhầm và giữ nhầm trên cùng bộ quả được đánh giá độc lập.  
  **Tư liệu cần có:** Bảng kiểm mù theo từng quả và ảnh hai luồng ra.
- **`M02.1.04.03` · Đổi tiêu chí tuyển, một tấn quả còn lại bao nhiêu để sơ chế?**  
  *Đề xuất mới · Đọc dữ liệu · D03.03 (Phân loại quả)* — Đọc trước: `B02.1.05` (Quả nổi trong bể tuyển cho biết điều gì?).  
  **Góc viết:** Lập bảng cân bằng khối lượng qua các lượt tuyển để tránh trừ hai lần một quả lỗi.  
  **Tư liệu cần có:** Phiếu cân từng luồng gồm cả phần đưa lại để tuyển.

*Gợi ý tra nguồn của tuyến:* `AGR037` Smallholder Coffee Production: Coffee harvesting and processing; `P06` Procedimentos de colheita do café.

[Xem 5 bài nền của tuyến 02.1](CAY-TUYEN-BAI.md#t02-1) · [Về chặng 02](#chang-02)

<a id="t02-2"></a>

### 02.2 · Đọc tên phương pháp sơ chế trên bao cà phê

**Người mua hạt và chủ xưởng** — Từ tên ghi trên bao, có thể biết phần nào của quả được giữ lại khi phơi?

- **Đích của tuyến:** Sơ đồ nhận dạng phương pháp từ trạng thái quả, thời điểm tách lớp và vật liệu đưa đi phơi.
- **Ranh giới kiểm soát:** Một quy trình có thể mang nhiều nhãn. Đọc tên gốc và hỏi lại công đoạn thiếu.
- **Quy mô:** 6 đầu bài nền + 14 đề xuất mới trong 5 nhánh.
- **Đọc chéo sang:** [Đọc nhật ký lên men và thông tin trên nhãn](#t02-3)

#### N02.2.01 · Các cách ghi Natural dễ gây nhầm

*Neo bài nền:* `B02.2.02` — Cà phê Natural là gì? Quy trình sơ chế khô nguyên quả và kiểm soát rủi ro (*Đã có bản thảo*)

- **`M02.2.01.01` · Natural và sun-dried có nói cùng một điều trên túi hạt?**  
  *Đề xuất mới · So sánh · D04.01 (Các phương pháp nền)* — Đọc trước: `B02.2.02` (Cà phê Natural là gì? Quy trình sơ chế khô nguyên quả và kiểm soát rủi ro).  
  **Góc viết:** Tách phần quả được giữ lại khỏi nguồn làm khô bằng ba nhãn có hồ sơ đối chiếu.  
  **Tư liệu cần có:** Nhãn và sơ đồ phơi sấy của từng lô.
- **`M02.2.01.02` · Lô Natural phơi trên cây được mô tả thế nào ở nơi sản xuất?**  
  *Đề xuất mới · Hồ sơ · D04.01 (Các phương pháp nền)* — Đọc trước: `B02.2.02` (Cà phê Natural là gì? Quy trình sơ chế khô nguyên quả và kiểm soát rủi ro).  
  **Góc viết:** Đọc mốc thu hái và tình trạng quả khi rời cành để xác định cách nhà sản xuất dùng tên gọi.  
  **Tư liệu cần có:** Mô tả của nông trại và ảnh giao quả.
- **`M02.2.01.03` · Hai lô cùng chữ Natural nhưng một lô có qua bể nước**  
  *Đề xuất mới · Tình huống · D04.01 (Các phương pháp nền)* — Đọc trước: `B02.2.02` (Cà phê Natural là gì? Quy trình sơ chế khô nguyên quả và kiểm soát rủi ro).  
  **Góc viết:** Xác định vai trò của nước ở khâu tuyển và khâu tách lớp trên hai sơ đồ xưởng.  
  **Tư liệu cần có:** Phiếu công đoạn của hai lô còn nguyên vỏ khi phơi.

#### N02.2.02 · Từ điển sơ chế trên nhãn xuất khẩu

*Neo bài nền:* `B02.2.03` — Cà phê Honey là gì? Quy trình sơ chế và cách đọc màu Honey (*Đã có bản thảo*)

- **`M02.2.02.01` · Cereja descascado trên bao cà phê Brazil được dịch thế nào?**  
  *Đề xuất mới · Hồ sơ · D04.01 (Các phương pháp nền)* — Đọc trước: `B02.2.03` (Cà phê Honey là gì? Quy trình sơ chế và cách đọc màu Honey).  
  **Góc viết:** Đối chiếu nguyên văn tiếng Bồ Đào Nha với tên nhà nhập khẩu ghi và hình ảnh vật liệu.  
  **Tư liệu cần có:** Bảng thuật ngữ gốc và hồ sơ một lô Brazil.
- **`M02.2.02.02` · Phiếu Honey ghi tỷ lệ lớp nhầy còn lại, tính theo diện tích hay khối lượng?**  
  *Đề xuất mới · Giải thích · D04.01 (Các phương pháp nền)* — Đọc trước: `B02.2.03` (Cà phê Honey là gì? Quy trình sơ chế và cách đọc màu Honey).  
  **Góc viết:** Đọc một công bố phần trăm nhầy, xác định người bán tính theo diện tích hay khối lượng.  
  **Tư liệu cần có:** Hồ sơ cách ước lượng nhầy và ảnh mẫu có chú giải.
- **`M02.2.02.03` · “Bán ướt” ở Việt Nam chỉ những cách làm nào?**  
  *Đề xuất mới · So sánh · D04.01 (Các phương pháp nền)* — Đọc trước: `B02.2.05` (Wet-hulled và semi-washed khác nhau ở bước nào?).  
  **Góc viết:** Đặt hai cách dùng tại hai xưởng lên cùng sơ đồ tách vỏ, nhầy và thóc, giữ tên gọi địa phương.  
  **Tư liệu cần có:** Phỏng vấn chủ xưởng và phiếu lô được phép dùng.

#### N02.2.03 · Dòng nước trong xưởng Washed

*Neo bài nền:* `B02.2.04` — Chế biến ướt cà phê (Washed) là gì? Quy trình tách nhầy và kiểm soát nước (*Đã có bản thảo*)

- **`M02.2.03.01` · Máy xát quả, máy tách nhầy và máy xát thóc nằm ở đâu trong xưởng?**  
  *Đề xuất mới · Giải thích · D03.06 (Chuẩn bị sơ chế)* — Đọc trước: `B02.2.04` (Chế biến ướt cà phê (Washed) là gì? Quy trình tách nhầy và kiểm soát nước).  
  **Góc viết:** Nhận diện theo vật liệu trước và sau máy để đọc được sơ đồ khi tên thiết bị khác nhau.  
  **Tư liệu cần có:** Ảnh cửa vào và đầu ra, sơ đồ của nhà chế tạo.
- **`M02.2.03.02` · Xưởng Washed báo dùng ít nước, con số tính trên quả hay nhân?**  
  *Đề xuất mới · Đọc dữ liệu · D04.10 (Môi trường và minh bạch)* — Đọc trước: `B02.2.04` (Chế biến ướt cà phê (Washed) là gì? Quy trình tách nhầy và kiểm soát nước).  
  **Góc viết:** Đưa hai báo cáo về cùng đơn vị và tách nước cấp mới khỏi nước tuần hoàn.  
  **Tư liệu cần có:** Chỉ số đồng hồ, sản lượng và phạm vi tính của xưởng.
- **`M02.2.03.03` · Nước và phụ phẩm của một ngày xát quả đi về đâu?**  
  *Đề xuất mới · Hồ sơ · D04.10 (Môi trường và minh bạch)* — Đọc trước: `B02.2.04` (Chế biến ướt cà phê (Washed) là gì? Quy trình tách nhầy và kiểm soát nước).  
  **Góc viết:** Lập bản đồ các điểm thu gom, ghi rõ đoạn nào chưa có số liệu hoặc chứng từ bàn giao.  
  **Tư liệu cần có:** Sơ đồ mặt bằng và sổ bàn giao phụ phẩm.

#### N02.2.04 · Chọn phương pháp cho đơn hàng cụ thể

*Neo bài nền:* `B02.2.06` — Đã có quả chín, còn thiếu gì để chọn cách sơ chế? (*Đề xuất*)

- **`M02.2.04.01` · Khách đặt Honey nhưng trạm chỉ ghi “xát dập”, hai bên cần thống nhất gì?**  
  *Đề xuất mới · Tình huống · D03.06 (Chuẩn bị sơ chế)* — Đọc trước: `B02.2.06` (Đã có quả chín, còn thiếu gì để chọn cách sơ chế?).  
  **Góc viết:** Chuyển tên đặt hàng thành các dòng mô tả vật liệu mà hai bên có thể xác nhận khi bàn giao.  
  **Tư liệu cần có:** Đơn đặt hàng ẩn danh và phiếu giao thóc.
- **`M02.2.04.02` · So Natural, Honey và Washed từ cùng một vườn như thế nào?**  
  *Đề xuất mới · So sánh · D04.01 (Các phương pháp nền)* — Đọc trước: `B02.2.06` (Đã có quả chín, còn thiếu gì để chọn cách sơ chế?).  
  **Góc viết:** Đối chiếu độ chín, cách tuyển và mã lô để chỉ ra phần khác biệt chưa thể quy cho sơ chế.  
  **Tư liệu cần có:** Hồ sơ ba lô, phiếu rang mẫu và kết quả nếm mù.
- **`M02.2.04.03` · Một đơn hàng ba kiểu sơ chế cần bao nhiêu quả đầu vào?**  
  *Đề xuất mới · Đọc dữ liệu · D03.06 (Chuẩn bị sơ chế)* — Đọc trước: `B02.2.06` (Đã có quả chín, còn thiếu gì để chọn cách sơ chế?).  
  **Góc viết:** Tính ngược từ lượng nhân giao theo tỷ lệ thu hồi đã ghi riêng cho từng phương pháp.  
  **Tư liệu cần có:** Phiếu cân đối chiếu của các vụ trước và dung sai giao hàng.

#### N02.2.05 · Hạt còn vỏ thóc ở lần bàn giao nào?

*Neo bài nền:* `B02.2.05` — Wet-hulled và semi-washed khác nhau ở bước nào? (*Đề xuất*)

- **`M02.2.05.01` · Giling basah trên phiếu Indonesia, ai nhận thóc và ai giao nhân?**  
  *Đề xuất mới · Hồ sơ · D04.01 (Các phương pháp nền)* — Đọc trước: `B02.2.05` (Wet-hulled và semi-washed khác nhau ở bước nào?).  
  **Góc viết:** Vẽ chuỗi bàn giao của một lô theo từng trạng thái vật liệu, đối chiếu ảnh trước và sau khi xát thóc.  
  **Tư liệu cần có:** Hồ sơ xưởng, nhãn và phiếu cân cùng mã lô, tư liệu FAO về xát thóc ướt.
- **`M02.2.05.02` · Thóc mua theo cân rồi giao nhân theo bao, phiếu nào cho biết phần hao ở máy xát?**  
  *Đề xuất mới · Tình huống · D05.05 (Dry mill)* — Đọc trước: `B02.2.05` (Wet-hulled và semi-washed khác nhau ở bước nào?).  
  **Góc viết:** Tách chênh lệch do vật liệu giao, độ ẩm và lượng vỏ bằng một bảng đối chiếu theo lần cân.  
  **Tư liệu cần có:** Phiếu đầu vào, đầu ra và số đo độ ẩm tương ứng của cùng một đợt xát.

*Gợi ý tra nguồn của tuyến:* `AGR001` Conilon Coffee, 3rd edition; `P04` Colheita e beneficiamento do café robusta.

[Xem 6 bài nền của tuyến 02.2](CAY-TUYEN-BAI.md#t02-2) · [Về chặng 02](#chang-02)

<a id="t02-3"></a>

### 02.3 · Đọc nhật ký lên men và thông tin trên nhãn

**Người mua lô và quản lý xưởng** — Thông tin nào do xưởng đo, thông tin nào chỉ là tên gọi?

- **Đích của tuyến:** Một dòng thời gian có nguồn cho từng mốc và phần chưa thể xác nhận trên nhãn.
- **Ranh giới kiểm soát:** Tách số đo, lời kể và suy luận. Không suy ra mốc kết thúc hay chất lượng cốc từ một chỉ số.
- **Quy mô:** 6 đầu bài nền + 15 đề xuất mới trong 5 nhánh.
- **Đọc chéo sang:** [Đọc nghiên cứu về hương vị sau sơ chế](#t02-4)

#### N02.3.01 · Những cột dễ đọc nhầm trên nhật ký

*Neo bài nền:* `B02.3.01` — Lên men cà phê: đọc pH, độ Brix và nhiệt độ khối ủ thế nào? (*Đã có bản thảo*)

- **`M02.3.01.01` · pH và độ axit chuẩn độ trên cùng báo cáo khác nhau ở đâu?**  
  *Đề xuất mới · Giải thích · D04.06 (Kiểm soát và đo lường)* — Đọc trước: `B02.3.01` (Lên men cà phê: đọc pH, độ Brix và nhiệt độ khối ủ thế nào?).  
  **Góc viết:** Chú giải đơn vị và ý nghĩa của hai cột để người đọc tránh dùng cột này thay cho cột kia.  
  **Tư liệu cần có:** Bảng kết quả công bố có mô tả phép đo.
- **`M02.3.01.02` · Vì sao số Brix đầu vào và cuối mẻ không tự cho biết lượng đường đã mất?**  
  *Đề xuất mới · Đọc dữ liệu · D04.06 (Kiểm soát và đo lường)* — Đọc trước: `B02.3.01` (Lên men cà phê: đọc pH, độ Brix và nhiệt độ khối ủ thế nào?).  
  **Góc viết:** Lần theo tên dịch, cách biểu diễn và phần nước trong báo cáo trước khi diễn giải chênh lệch.  
  **Tư liệu cần có:** Bảng kết quả dịch quả kèm phân tích thành phần.
- **`M02.3.01.03` · Biểu đồ nhiệt bị mất một đoạn, phần nào còn có thể trích dẫn?**  
  *Đề xuất mới · Tình huống · D04.06 (Kiểm soát và đo lường)* — Đọc trước: `B02.3.01` (Lên men cà phê: đọc pH, độ Brix và nhiệt độ khối ủ thế nào?).  
  **Góc viết:** Đặt dữ liệu tải từ máy cạnh sổ ghi tay và phân biệt điểm quan sát với đoạn nối do phần mềm vẽ.  
  **Tư liệu cần có:** Tệp thời gian và ảnh chụp biểu đồ tương ứng.
- **`M02.3.01.04` · Đổi đồng hồ giữa hai ca, khớp giờ trên nhật ký thế nào?**  
  *Đề xuất mới · Thực hành · D04.06 (Kiểm soát và đo lường)* — Đọc trước: `B02.3.01` (Lên men cà phê: đọc pH, độ Brix và nhiệt độ khối ủ thế nào?).  
  **Góc viết:** Dùng một sự kiện có dấu thời gian chung để chú thích hai bản ghi và giữ nguyên dữ liệu gốc.  
  **Tư liệu cần có:** Hai tệp ghi thời gian và phiếu bàn giao ca.

#### N02.3.02 · Từ lời giới thiệu đến bằng chứng trên bao

*Neo bài nền:* `B02.3.02` — Lên men yếm khí cà phê là gì? Phân biệt Anaerobic, SIAF và Carbonic Maceration (*Đã có bản thảo*)

- **`M02.3.02.01` · Một ảnh bồn kín chứng minh được gì về điều kiện khí trong mẻ?**  
  *Đề xuất mới · Đọc dữ liệu · D04.05 (Kỹ thuật có kiểm soát)* — Đọc trước: `B02.3.02` (Lên men yếm khí cà phê là gì? Phân biệt Anaerobic, SIAF và Carbonic Maceration).  
  **Góc viết:** Đối chiếu tuyên bố trên nhãn với vị trí và thời gian quan sát mà tài liệu thực sự ghi.  
  **Tư liệu cần có:** Ảnh, nhãn và bản thuyết minh công khai của cùng lô.
- **`M02.3.02.02` · Từ nhãn “double fermented” về sơ đồ của nhà sản xuất**  
  *Đề xuất mới · Hồ sơ · D04.10 (Môi trường và minh bạch)* — Đọc trước: `B02.3.04` (Đọc mô tả sơ chế nhiều giai đoạn trên một túi cà phê).  
  **Góc viết:** So hai cách nhà sản xuất đếm công đoạn và đánh dấu chỗ bản dịch bỏ mất ý.  
  **Tư liệu cần có:** Nhãn song ngữ cùng hồ sơ gốc của hai cơ sở.
- **`M02.3.02.03` · Cùng mã hàng, mô tả sơ chế ở nhà rang và nhà xuất khẩu lại khác**  
  *Đề xuất mới · Tình huống · D04.10 (Môi trường và minh bạch)* — Đọc trước: `B02.3.04` (Đọc mô tả sơ chế nhiều giai đoạn trên một túi cà phê).  
  **Góc viết:** Xếp các phiên bản theo ngày và so từng trường để soạn yêu cầu xác nhận thông tin.  
  **Tư liệu cần có:** Bản chào, phiếu xuất và nhãn bán lẻ.

#### N02.3.03 · Minh bạch về hương và nguyên liệu bổ sung

*Neo bài nền:* `B02.3.05` — Co-fermentation và infusion trên nhãn cà phê có nghĩa gì? (*Đề xuất*)

- **`M02.3.03.01` · “Hương đào” và “có dùng đào” trên nhãn khác nhau ở đâu?**  
  *Đề xuất mới · So sánh · D04.10 (Môi trường và minh bạch)* — Đọc trước: `B02.3.05` (Co-fermentation và infusion trên nhãn cà phê có nghĩa gì?).  
  **Góc viết:** Đánh dấu vị trí ghi cảm nhận, thành phần và mô tả chế biến trên các nhãn đối chứng.  
  **Tư liệu cần có:** Ảnh nhãn hai mặt và lời xác nhận của cơ sở.
- **`M02.3.03.02` · Một lô phối trộn có một thành phần đồng lên men, nên kể câu chuyện nào?**  
  *Đề xuất mới · Hồ sơ · D04.10 (Môi trường và minh bạch)* — Đọc trước: `B02.3.05` (Co-fermentation và infusion trên nhãn cà phê có nghĩa gì?).  
  **Góc viết:** Chú giải phương pháp của từng thành phần để tránh gán cùng quy trình cho toàn bộ túi.  
  **Tư liệu cần có:** Bảng phối của nhà rang và hồ sơ từng lô thành phần.
- **`M02.3.03.03` · Viết lại thẻ thông tin lô khi xưởng chưa công bố hết dữ liệu**  
  *Đề xuất mới · Thực hành · D04.10 (Môi trường và minh bạch)* — Đọc trước: `B02.3.05` (Co-fermentation và infusion trên nhãn cà phê có nghĩa gì?).  
  **Góc viết:** Biên tập một bản giới thiệu thành ba phần gồm thông tin đã xác nhận, lời mô tả của xưởng và câu hỏi còn mở.  
  **Tư liệu cần có:** Hai phiên bản thẻ lô và nguồn cho từng câu.

#### N02.3.04 · Những khoảng thời gian bị ẩn trong tên quy trình

*Neo bài nền:* `B02.3.04` — Đọc mô tả sơ chế nhiều giai đoạn trên một túi cà phê (*Đề xuất*)

- **`M02.3.04.01` · Con số nhiệt độ trên thẻ lô mô tả không khí, khối quả hay dịch?**  
  *Đề xuất mới · Đọc dữ liệu · D04.04 (Môi trường lên men)* — Đọc trước: `B02.3.04` (Đọc mô tả sơ chế nhiều giai đoạn trên một túi cà phê).  
  **Góc viết:** Lập chú giải cho từng chuỗi đo trên báo cáo đã công bố. Đánh dấu trường hợp chỉ có số cực đại và thiếu vị trí ghi.  
  **Tư liệu cần có:** Hai báo cáo có hình vị trí cảm biến và định nghĩa đại lượng.
- **`M02.3.04.02` · Hai khoảng thời gian trên thẻ lô có thể cộng lại thành tổng thời gian không?**  
  *Đề xuất mới · Tình huống · D04.04 (Môi trường lên men)* — Đọc trước: `B02.3.04` (Đọc mô tả sơ chế nhiều giai đoạn trên một túi cà phê).  
  **Góc viết:** Đặt các mốc giao nhận, xử lý và chuyển giàn lên một trục. Phân biệt thời gian trùng, thời gian trống và khoảng được nhà sản xuất công bố.  
  **Tư liệu cần có:** Phiếu công đoạn có ngày giờ và giải thích mốc của cơ sở.

#### N02.3.05 · Truy lại một ghi nhận bất thường qua hồ sơ

*Neo bài nền:* `B02.3.06` — Mùi lạ trong một lô cà phê, cần hỏi xưởng những gì? (*Đề xuất*)

- **`M02.3.05.01` · Phiếu đầu tiên ghi mùi lạ nằm ở xưởng, kho hay phòng nếm?**  
  *Đề xuất mới · Tình huống · D04.08 (Lỗi và khắc phục)* — Đọc trước: `B02.3.06` (Mùi lạ trong một lô cà phê, cần hỏi xưởng những gì?).  
  **Góc viết:** Dựng dòng thời gian từ các nhận xét độc lập. Tách lần đầu ai đó ghi nhận khỏi thời điểm lỗi có thể xuất hiện.  
  **Tư liệu cần có:** Sổ giao ca, phiếu lưu kho và báo cáo của bộ phận chất lượng, đã ẩn thông tin.
- **`M02.3.05.02` · Một lô bị trả, các lô cùng ngày có thực sự chung lịch sử xử lý?**  
  *Đề xuất mới · So sánh · D04.08 (Lỗi và khắc phục)* — Đọc trước: `B02.3.06` (Mùi lạ trong một lô cà phê, cần hỏi xưởng những gì?).  
  **Góc viết:** Nối luồng chia và nhập lô với ca làm và mã bàn giao để khoanh phạm vi cần hỏi lại. Việc đánh giá an toàn thuộc người có chuyên môn.  
  **Tư liệu cần có:** Biên bản khiếu nại, mã lô và sơ đồ truy xuất đã ẩn danh.
- **`M02.3.05.03` · Từ “quá men” trong phản hồi mua hàng có cùng nghĩa với mô tả của người nếm?**  
  *Đề xuất mới · Hồ sơ · D04.08 (Lỗi và khắc phục)* — Đọc trước: `B02.3.06` (Mùi lạ trong một lô cà phê, cần hỏi xưởng những gì?).  
  **Góc viết:** Đọc song song từ khóa khiếu nại, bảng mô tả và điều khoản chất lượng. Giữ rõ đâu là lời nhận xét và đâu là kết luận có chứng cứ.  
  **Tư liệu cần có:** Mẫu phiếu phản hồi và tiêu chí mua cùng thương vụ.

*Gợi ý tra nguồn của tuyến:* `P14` Factores, procesos y controles en la fermentación del café; `P24` Following Coffee Production from Cherries to Cup.

[Xem 6 bài nền của tuyến 02.3](CAY-TUYEN-BAI.md#t02-3) · [Về chặng 02](#chang-02)

<a id="t02-4"></a>

### 02.4 · Đọc nghiên cứu về hương vị sau sơ chế

**Người sơ chế và người thử nếm** — Từ một kết quả nghiên cứu, có thể nói gì về hương của cà phê trong cốc?

- **Đích của tuyến:** Bảng đọc nghiên cứu ghi rõ đối tượng, mẫu đối chứng, phép đo và phạm vi kết luận.
- **Ranh giới kiểm soát:** Phân biệt chứng cứ trên quả, nhân và cốc. Không lấy số liệu khác loài, tài liệu hãng hoặc một thử nghiệm làm cam kết.
- **Quy mô:** 5 đầu bài nền + 13 đề xuất mới trong 4 nhánh.
- **Đọc chéo sang:** [Kiểm tra kết quả nếm và phản hồi cho nhà vườn](#t06-2)

#### N02.4.01 · Theo dấu hương qua các phép đo

*Neo bài nền:* `B02.4.01` — Hương trái cây được ghi nhận ở quả, ở hạt hay trong cốc? (*Đề xuất*)

- **`M02.4.01.01` · Một chất xuất hiện trên sắc ký đồ có nghĩa là người uống ngửi thấy nó?**  
  *Đề xuất mới · Giải thích · D04.03 (Hóa sinh và tiền chất hương)* — Đọc trước: `B02.4.01` (Hương trái cây được ghi nhận ở quả, ở hạt hay trong cốc?).  
  **Góc viết:** Tách kết quả nhận diện chất khỏi dữ liệu cảm nhận mùi trong cùng loại mẫu.  
  **Tư liệu cần có:** Công trình công khai có bảng chất bay hơi và đánh giá mùi.
- **`M02.4.01.02` · Đỉnh cao nhất trên biểu đồ hương có phải nốt hương nổi bật nhất?**  
  *Đề xuất mới · Đọc dữ liệu · D04.03 (Hóa sinh và tiền chất hương)* — Đọc trước: `B02.4.01` (Hương trái cây được ghi nhận ở quả, ở hạt hay trong cốc?).  
  **Góc viết:** Đọc trục, cách chuẩn hóa và chú thích từng đỉnh trước khi so với thứ tự mô tả của hội đồng.  
  **Tư liệu cần có:** Đồ thị kèm thuyết minh và phiếu xếp cường độ.
- **`M02.4.01.03` · Mùi trái cây rõ ở quả khô nhưng vắng trên phiếu cốc**  
  *Đề xuất mới · Tình huống · D04.03 (Hóa sinh và tiền chất hương)* — Đọc trước: `B02.4.01` (Hương trái cây được ghi nhận ở quả, ở hạt hay trong cốc?).  
  **Góc viết:** Lần theo mã mẫu qua nhân, hạt rang và cốc, đánh dấu công đoạn nào thiếu bằng chứng.  
  **Tư liệu cần có:** Hồ sơ cùng lô ở nhiều trạng thái và phiếu nếm.

#### N02.4.02 · Độ tin cậy của một kết quả so sánh

*Neo bài nền:* `B02.4.04` — Nếm năm cốc từ một mẻ có được tính là năm lần thử? (*Đề xuất*)

- **`M02.4.02.01` · Điểm trung bình cao hơn nhưng từng lần nếm lại trái chiều**  
  *Đề xuất mới · Đọc dữ liệu · D04.09 (Nghiên cứu thực nghiệm)* — Đọc trước: `B02.4.04` (Nếm năm cốc từ một mẻ có được tính là năm lần thử?).  
  **Góc viết:** Vẽ lại các cặp điểm theo lô để nhận ra ảnh hưởng của một mẫu khác thường.  
  **Tư liệu cần có:** Bảng điểm gốc theo mã mẫu và người nếm.
- **`M02.4.02.02` · Bài báo ghi “khác biệt có ý nghĩa”, người mua có nhận ra trong cốc?**  
  *Đề xuất mới · Giải thích · D04.09 (Nghiên cứu thực nghiệm)* — Đọc trước: `B02.4.04` (Nếm năm cốc từ một mẻ có được tính là năm lần thử?).  
  **Góc viết:** Đặt độ lớn chênh lệch và độ bất định cạnh tiêu chí nhận biết được báo cáo.  
  **Tư liệu cần có:** Bài báo có ước lượng sai số và dữ liệu cảm quan.
- **`M02.4.02.03` · Có thể so hai nghiên cứu sơ chế khi một bên chỉ nếm Arabica?**  
  *Đề xuất mới · Tình huống · D04.09 (Nghiên cứu thực nghiệm)* — Đọc trước: `B02.4.04` (Nếm năm cốc từ một mẻ có được tính là năm lần thử?).  
  **Góc viết:** Lập ma trận đối tượng, địa điểm, mùa vụ, phương pháp đánh giá và phạm vi áp dụng cho Robusta Việt Nam.  
  **Tư liệu cần có:** Hai nghiên cứu gốc có mô tả mẫu đầy đủ.
- **`M02.4.02.04` · Cùng tên phương pháp, hai phòng thử rang mẫu khác nhau đến đâu?**  
  *Đề xuất mới · So sánh · D04.09 (Nghiên cứu thực nghiệm)* — Đọc trước: `B02.4.04` (Nếm năm cốc từ một mẻ có được tính là năm lần thử?).  
  **Góc viết:** Ghi lại khác biệt về mức rang và ngày nếm để xác định yếu tố có thể làm lệch phép so.  
  **Tư liệu cần có:** Phụ lục rang và phương pháp thử trong hai nghiên cứu.

#### N02.4.03 · Đọc thận trọng những tuyên bố về vi sinh

*Neo bài nền:* `B02.4.02` — Những tên vi sinh vật trong báo cáo sơ chế cho biết điều gì? (*Đề xuất*)

- **`M02.4.03.01` · Tên loài, tên chủng và nhãn thương mại khác nhau thế nào trong một bài báo?**  
  *Đề xuất mới · Giải thích · D04.02 (Vi sinh vật cà phê)* — Đọc trước: `B02.4.02` (Những tên vi sinh vật trong báo cáo sơ chế cho biết điều gì?).  
  **Góc viết:** Hướng dẫn đọc danh pháp và kiểm tra mức định danh mà tác giả thực sự công bố.  
  **Tư liệu cần có:** Bảng thuật ngữ và chú thích gốc trong nghiên cứu.
- **`M02.4.03.02` · Một nhóm vi sinh chiếm tỷ lệ cao có đồng nghĩa số lượng tăng?**  
  *Đề xuất mới · Đọc dữ liệu · D04.02 (Vi sinh vật cà phê)* — Đọc trước: `B02.4.02` (Những tên vi sinh vật trong báo cáo sơ chế cho biết điều gì?).  
  **Góc viết:** Giải thích mẫu số trong biểu đồ tỷ lệ bằng một ví dụ số học, đánh dấu phần dữ liệu còn thiếu.  
  **Tư liệu cần có:** Biểu đồ công bố và chú thích đơn vị.
- **`M02.4.03.03` · Từ dòng quảng cáo “tạo hương” lần về công trình được dẫn**  
  *Đề xuất mới · Hồ sơ · D04.09 (Nghiên cứu thực nghiệm)* — Đọc trước: `B02.4.02` (Những tên vi sinh vật trong báo cáo sơ chế cho biết điều gì?).  
  **Góc viết:** Đối chiếu câu quảng cáo với đối tượng, phép đo và kết luận thực tế của tác giả.  
  **Tư liệu cần có:** Bản giới thiệu công khai và toàn văn tài liệu được viện dẫn.

#### N02.4.04 · Đọc bằng chứng về men thương mại trước khi dẫn lại

*Neo bài nền:* `B02.4.05` — Các nghiên cứu về men bổ sung trên Robusta cho phép kết luận gì về chất lượng cốc? (*Chờ W4*)

- **`M02.4.04.01` · Hãng dẫn một nghiên cứu trên rượu vang để nói về cà phê, người đọc kiểm tra điều gì?**  
  *Phụ thuộc W4 · Hồ sơ · D04.07 (Starter và tài nguyên vi sinh)* — Đọc trước: `B02.4.05` (Các nghiên cứu về men bổ sung trên Robusta cho phép kết luận gì về chất lượng cốc?).  
  **Góc viết:** Phân cột ứng dụng gốc, vật liệu, kết quả đo và nhận định quảng cáo. Không dùng kết quả khác nguyên liệu để hứa hẹn hương vị.  
  **Tư liệu cần có:** Tài liệu hãng và toàn văn công trình gốc được viện dẫn, có năm và mã nhận diện.
- **`M02.4.04.02` · Hai bài báo về men cho Robusta có cùng định nghĩa về chất lượng tốt hơn không?**  
  *Phụ thuộc W4 · So sánh · D04.07 (Starter và tài nguyên vi sinh)* — Đọc trước: `B02.4.05` (Các nghiên cứu về men bổ sung trên Robusta cho phép kết luận gì về chất lượng cốc?).  
  **Góc viết:** So trực tiếp chỉ tiêu hóa học, mô tả cảm quan và mức ưa thích đã báo cáo. Không đổi một chỉ tiêu thành chỉ tiêu khác.  
  **Tư liệu cần có:** Hai bài nghiên cứu gốc có dữ liệu về Canephora và tiêu chí đánh giá cụ thể.
- **`M02.4.04.03` · Một điểm nếm nổi bật có đại diện cho mọi lô được nêu trong nghiên cứu?**  
  *Phụ thuộc W4 · Đọc dữ liệu · D04.07 (Starter và tài nguyên vi sinh)* — Đọc trước: `B02.4.05` (Các nghiên cứu về men bổ sung trên Robusta cho phép kết luận gì về chất lượng cốc?).  
  **Góc viết:** Lần từ số liệu trích trong thông cáo về phân bố kết quả gốc và các lô không được đưa lên tiêu đề.  
  **Tư liệu cần có:** Bài báo, bảng phụ lục, thông cáo và thông tin tài trợ.

*Gợi ý tra nguồn của tuyến:* `P24` Following Coffee Production from Cherries to Cup; `P42` Impact of SIAF on chemical and sensorial characteristics of Coffea canephora.

[Xem 5 bài nền của tuyến 02.4](CAY-TUYEN-BAI.md#t02-4) · [Về chặng 02](#chang-02)

<a id="t02-5"></a>

### 02.5 · Theo dõi một lô cà phê từ giàn phơi đến kho

**Nông hộ và người phụ trách sân phơi** — Số cân và số đo độ ẩm có đang mô tả cùng một mẫu qua các ngày?

- **Đích của tuyến:** Hồ sơ chuyển giàn, máy sấy, kho và thang đo của từng loại mẫu.
- **Ranh giới kiểm soát:** Cần phân biệt độ ẩm, hoạt độ nước và kiểm nghiệm an toàn. Không lấy mùi hay một số đo làm kết luận an toàn.
- **Quy mô:** 6 đầu bài nền + 13 đề xuất mới trong 4 nhánh.
- **Đọc chéo sang:** [Theo dấu một lô nhân qua xưởng và kho](#t03-4)

#### N02.5.01 · Khi máy đo ẩm cho những con số khác nhau

*Neo bài nền:* `B02.5.01` — Độ ẩm cà phê nhân: cách đo, hoạt độ nước và phòng ngừa OTA (*Đã có bản thảo*)

- **`M02.5.01.01` · Cùng một mẫu cà phê, vì sao có hai cách ghi phần trăm ẩm?**  
  *Đề xuất mới · Giải thích · D05.01 (Khoa học làm khô)* — Đọc trước: `B02.5.01` (Độ ẩm cà phê nhân: cách đo, hoạt độ nước và phòng ngừa OTA).  
  **Góc viết:** Tính trên khối lượng ướt rồi tính trên chất khô bằng cùng bộ số cân để xác định mẫu số.  
  **Tư liệu cần có:** Giá trị khối lượng trước và sau phép đo tham chiếu.
- **`M02.5.01.02` · Máy đo nhanh và phiếu phòng thử lệch nhau, kiểm tra gì trước?**  
  *Đề xuất mới · Tình huống · D05.04 (Kiểm định điểm kết thúc)* — Đọc trước: `B02.5.01` (Độ ẩm cà phê nhân: cách đo, hoạt độ nước và phòng ngừa OTA).  
  **Góc viết:** Đối chiếu vật liệu, cơ sở tính, thời điểm và mẫu lưu trước khi nghi thiết bị hỏng.  
  **Tư liệu cần có:** Hai phiếu của cùng mẫu và tài liệu thiết bị.
- **`M02.5.01.03` · Độ ẩm trung bình đẹp có che mất một góc giàn còn ẩm?**  
  *Đề xuất mới · Đọc dữ liệu · D05.04 (Kiểm định điểm kết thúc)* — Đọc trước: `B02.5.01` (Độ ẩm cà phê nhân: cách đo, hoạt độ nước và phòng ngừa OTA).  
  **Góc viết:** Vẽ bản đồ số đo từng ô để thấy chỗ giá trị trung bình bỏ qua.  
  **Tư liệu cần có:** Sơ đồ lấy mẫu và bảng giá trị từng vị trí.
- **`M02.5.01.04` · Sau khi xát thử, số đo ẩm của nhân có thay cho số đo của thóc?**  
  *Đề xuất mới · So sánh · D05.04 (Kiểm định điểm kết thúc)* — Đọc trước: `B02.5.01` (Độ ẩm cà phê nhân: cách đo, hoạt độ nước và phòng ngừa OTA).  
  **Góc viết:** Phân biệt đích đo, trạng thái vật liệu và thang máy trên phiếu trước và sau xát.  
  **Tư liệu cần có:** Hai mẫu có cùng mã nguồn và tài liệu thang đo.

#### N02.5.02 · Đọc tốc độ khô qua nhiều ngày

*Neo bài nền:* `B02.5.02` — Cà phê khô nhanh hay chậm? Đọc lại sổ cân từng ngày phơi (*Đề xuất*)

- **`M02.5.02.01` · Khay nhẹ đi vì mất nước hay vì đã rút quả làm mẫu?**  
  *Đề xuất mới · Đọc dữ liệu · D05.01 (Khoa học làm khô)* — Đọc trước: `B02.5.02` (Cà phê khô nhanh hay chậm? Đọc lại sổ cân từng ngày phơi).  
  **Góc viết:** Hiệu chỉnh sổ cân cho từng lần lấy mẫu và so với đường cong ban đầu.  
  **Tư liệu cần có:** Sổ cân có cả lượng quả rút khỏi khay.
- **`M02.5.02.02` · Hai lô cùng ngày bắt đầu, so tốc độ khô theo giờ nắng hay ngày lịch?**  
  *Đề xuất mới · Giải thích · D05.01 (Khoa học làm khô)* — Đọc trước: `B02.5.02` (Cà phê khô nhanh hay chậm? Đọc lại sổ cân từng ngày phơi).  
  **Góc viết:** Đặt hai cách tính thời gian cạnh nhau và chỉ ra phần thời gian phơi bị gián đoạn.  
  **Tư liệu cần có:** Nhật ký che giàn và dữ liệu thời tiết cùng ngày.
- **`M02.5.02.03` · Giàn phơi kín chỗ vào tuần nào trong vụ?**  
  *Đề xuất mới · Thực hành · D05.02 (Phơi nắng)* — Đọc trước: `B02.5.02` (Cà phê khô nhanh hay chậm? Đọc lại sổ cân từng ngày phơi).  
  **Góc viết:** Dựng lịch chiếm dụng từng ô từ ngày nhập, chuyển và dỡ lô để dự báo ngày thiếu chỗ.  
  **Tư liệu cần có:** Sơ đồ diện tích hữu dụng và lịch sử sử dụng giàn.

#### N02.5.03 · Từ sân ngoài trời đến nhà phơi

*Neo bài nền:* `B02.5.03` — Cùng một lô, vì sao hai giàn phơi có số cân khác nhau? (*Đề xuất*)

- **`M02.5.03.01` · Phơi sân và phơi giàn, nên tính diện tích thực dùng thế nào?**  
  *Đề xuất mới · So sánh · D05.02 (Phơi nắng)* — Đọc trước: `B02.5.03` (Cùng một lô, vì sao hai giàn phơi có số cân khác nhau?).  
  **Góc viết:** Trừ lối đi, vùng bóng và khu vực dành cho lô khác trên hai bản vẽ có cùng tỷ lệ.  
  **Tư liệu cần có:** Kích thước mặt bằng và ảnh hiện trường theo giờ.
- **`M02.5.03.02` · Đọc bản vẽ nhà phơi mái vòm từ cửa gió đến vị trí đặt khay**  
  *Đề xuất mới · Hồ sơ · D05.03 (Sấy cơ giới và kết hợp)* — Đọc trước: `B02.5.03` (Cùng một lô, vì sao hai giàn phơi có số cân khác nhau?).  
  **Góc viết:** Gắn từng vùng trên bản vẽ với điểm quan sát, nhận diện chỗ chưa có số liệu.  
  **Tư liệu cần có:** Bản vẽ được phép dùng và sơ đồ cảm biến.
- **`M02.5.03.03` · Khay sát mép nhà phơi và khay ở giữa cho hai đường khô**  
  *Đề xuất mới · Tình huống · D05.02 (Phơi nắng)* — Đọc trước: `B02.5.03` (Cùng một lô, vì sao hai giàn phơi có số cân khác nhau?).  
  **Góc viết:** Đối chiếu vị trí, số lần chuyển khay và lịch che trước khi so sánh hiệu quả mái.  
  **Tư liệu cần có:** Lịch di chuyển khay và số cân theo vị trí.

#### N02.5.04 · Bàn giao giữa phơi và sấy máy

*Neo bài nền:* `B02.5.05` — Từ giàn phơi sang máy sấy, nên so nhiệt độ ở đâu? (*Đề xuất*)

- **`M02.5.04.01` · Một lô phơi dở chia sang hai máy sấy, ghi sổ ra sao?**  
  *Đề xuất mới · Thực hành · D05.03 (Sấy cơ giới và kết hợp)* — Đọc trước: `B02.5.05` (Từ giàn phơi sang máy sấy, nên so nhiệt độ ở đâu?).  
  **Góc viết:** Lập phiếu liên kết từng phần với giàn nguồn và giờ giao để nối lại sổ cân khi nhập kho.  
  **Tư liệu cần có:** Vé cân chia lô và nhật ký hai máy.
- **`M02.5.04.02` · Công suất máy sấy trên catalogue áp dụng cho loại cà phê nào?**  
  *Đề xuất mới · So sánh · D05.03 (Sấy cơ giới và kết hợp)* — Đọc trước: `B02.5.05` (Từ giàn phơi sang máy sấy, nên so nhiệt độ ở đâu?).  
  **Góc viết:** Đọc điều kiện tải và độ ẩm dùng trong hai bảng thông số trước khi so sản lượng.  
  **Tư liệu cần có:** Catalogue của hai máy và phiếu vận hành có đối chiếu.
- **`M02.5.04.03` · Độ ẩm đổi sau khi nghỉ thóc, cần xem lại khâu nào?**  
  *Đề xuất mới · Tình huống · D05.04 (Kiểm định điểm kết thúc)* — Đọc trước: `B02.5.05` (Từ giàn phơi sang máy sấy, nên so nhiệt độ ở đâu?).  
  **Góc viết:** So dữ liệu cùng mẫu qua hai thời điểm, phân biệt thay đổi phân bố ẩm và việc đổi mẫu đo.  
  **Tư liệu cần có:** Phiếu đo cặp và lịch sử giữ mẫu.

*Gợi ý tra nguồn của tuyến:* `P09` Codex CXC 69-2009 OTA coffee; `P34` Effect of intermittent drying and storage on parchment coffee quality.

[Xem 6 bài nền của tuyến 02.5](CAY-TUYEN-BAI.md#t02-5) · [Về chặng 02](#chang-02)

<a id="chang-03"></a>

## 03 · Hạt & Fine Robusta

*5 tuyến · 19 nhánh · 22 bài nền + 65 đề xuất bổ sung = 87 đầu bài.*

<a id="t03-1"></a>

### 03.1 · Chọn túi hạt từ thông tin trên nhãn

**Người mua cà phê pha tại nhà** — Từ chữ in trên túi, mình chọn hạt cho kiểu pha và khẩu vị của mình thế nào?

- **Đích của tuyến:** Thẻ chọn túi hạt theo cách pha, khối lượng, thành phần và mức truy xuất.
- **Ranh giới kiểm soát:** Tách lời giới thiệu, dấu hiệu khi pha và điều có thể xác minh bằng nhãn hoặc phép thử.
- **Quy mô:** 5 đầu bài nền + 12 đề xuất mới trong 4 nhánh.
- **Đọc chéo sang:** [Pha phin từ một ly đến cả mẻ](#t05-1)

#### N03.1.01 · Mua túi đầu tiên về pha phin

*Neo bài nền:* `B03.1.01` — Cách đọc nhãn túi cà phê hạt nguyên chất để chọn đúng túi hợp kiểu pha (*Đã có bản thảo*)

- **`M03.1.01.01` · Mua cà phê xay sẵn, nói gì với người bán để hợp chiếc phin ở nhà?**  
  *Đề xuất mới · Thực hành · D10.07 (Cà phê và người tiêu dùng)* — Đọc trước: `B03.1.01` (Cách đọc nhãn túi cà phê hạt nguyên chất để chọn đúng túi hợp kiểu pha).  
  **Góc viết:** Lập thẻ đặt hàng từ cỡ phin, loại nắp và lượng cà phê thường pha.  
  **Tư liệu cần có:** Ảnh phin và quy ước cỡ xay của vài nhà rang.
- **`M03.1.01.02` · Quán pha ngon nhưng mang hạt về nhà lại khác, nên hỏi quán điều gì?**  
  *Đề xuất mới · Tình huống · D10.07 (Cà phê và người tiêu dùng)* — Đọc trước: `B03.1.01` (Cách đọc nhãn túi cà phê hạt nguyên chất để chọn đúng túi hợp kiểu pha).  
  **Góc viết:** Đối chiếu đúng sản phẩm, lô rang, cỡ xay và cách phục vụ trước khi đổi hạt.  
  **Tư liệu cần có:** Nhãn túi bán lẻ, nhãn túi dùng tại quầy và công thức được chia sẻ.
- **`M03.1.01.03` · Một túi lớn hay nhiều túi nhỏ hợp với nhịp uống của gia đình?**  
  *Đề xuất mới · Đọc dữ liệu · D10.07 (Cà phê và người tiêu dùng)* — Đọc trước: `B03.1.01` (Cách đọc nhãn túi cà phê hạt nguyên chất để chọn đúng túi hợp kiểu pha).  
  **Góc viết:** Tính số lần mở túi và thời gian dùng hết theo lượng pha thực tế, giữ phần bảo quản ở tuyến rang.  
  **Tư liệu cần có:** Khối lượng tịnh và nhật ký pha trong gia đình.

#### N03.1.02 · Tên loài và tỷ lệ trong túi phối

*Neo bài nền:* `B03.1.03` — So sánh Arabica và Robusta: Khác ở loài, hay khác ở cách rang? (*Đã có bản thảo*)

- **`M03.1.02.01` · Túi ghi “100% cà phê” đã cho biết tỷ lệ Arabica và Robusta chưa?**  
  *Đề xuất mới · Giải thích · D10.07 (Cà phê và người tiêu dùng)* — Đọc trước: `B03.1.03` (So sánh Arabica và Robusta: Khác ở loài, hay khác ở cách rang?).  
  **Góc viết:** Tách ba dòng công bố về thành phần, loài và tỷ lệ phối trên bao thật.  
  **Tư liệu cần có:** Ảnh nhãn có đủ mặt trước và bảng thành phần.
- **`M03.1.02.02` · Single origin, single estate và microlot cho biết mức độ truy xuất nào?**  
  *Đề xuất mới · So sánh · D10.07 (Cà phê và người tiêu dùng)* — Đọc trước: `B03.1.03` (So sánh Arabica và Robusta: Khác ở loài, hay khác ở cách rang?).  
  **Góc viết:** Dùng sơ đồ một vùng, nhiều vườn và nhiều lượt hái để xác định đơn vị mà từng nhãn mô tả.  
  **Tư liệu cần có:** Thẻ lô và định nghĩa của nhà sản xuất trên từng sản phẩm.
- **`M03.1.02.03` · Vẫn tên blend cũ, vì sao thành phần thay đổi theo mùa?**  
  *Đề xuất mới · Tình huống · D10.07 (Cà phê và người tiêu dùng)* — Đọc trước: `B03.1.03` (So sánh Arabica và Robusta: Khác ở loài, hay khác ở cách rang?).  
  **Góc viết:** Đọc hai phiên bản cùng dòng sản phẩm để nhận ra phần cố định và phần thay thế theo vụ.  
  **Tư liệu cần có:** Thẻ phối của hai thời điểm và mục tiêu hương vị.

#### N03.1.03 · Những phép thử truyền miệng về cà phê mộc

*Neo bài nền:* `B03.1.02` — Cà phê mộc là gì? Hạt bóng dầu có phải đã tẩm bơ? (*Đã có bản thảo*)

- **`M03.1.03.01` · Thả bột cà phê vào nước có nhận ra bột pha trộn?**  
  *Đề xuất mới · Giải thích · D10.07 (Cà phê và người tiêu dùng)* — Đọc trước: `B03.1.02` (Cà phê mộc là gì? Hạt bóng dầu có phải đã tẩm bơ?).  
  **Góc viết:** Liệt kê những yếu tố ảnh hưởng hiện tượng nổi chìm và loại bằng chứng cần có để xác định thành phần.  
  **Tư liệu cần có:** Tài liệu về tính thấm ướt và mẫu đối chiếu có nguồn gốc.
- **`M03.1.03.02` · Phòng thử có thể xác minh “100% Arabica” bằng cách nào?**  
  *Đề xuất mới · Hồ sơ · D10.07 (Cà phê và người tiêu dùng)* — Đọc trước: `B03.1.02` (Cà phê mộc là gì? Hạt bóng dầu có phải đã tẩm bơ?).  
  **Góc viết:** So loại câu hỏi mà từng báo cáo nhận diện loài trả lời được và giới hạn trên hạt rang.  
  **Tư liệu cần có:** Bài tổng quan phương pháp và báo cáo xác thực đã ẩn danh.
- **`M03.1.03.03` · Lớp bọt dày trên phin cho biết được gì về thành phần cà phê?**  
  *Đề xuất mới · Tình huống · D10.07 (Cà phê và người tiêu dùng)* — Đọc trước: `B03.1.02` (Cà phê mộc là gì? Hạt bóng dầu có phải đã tẩm bơ?).  
  **Góc viết:** So những lượt pha cùng hạt nhưng khác thời gian sau rang và dụng cụ. Đối chiếu với bằng chứng cần để xác nhận thành phần.  
  **Tư liệu cần có:** Nhật ký rang, video pha và hồ sơ thành phần của cùng lô.

#### N03.1.04 · Truy về nguồn của một túi decaf

*Neo bài nền:* `B03.1.04` — Decaf là gì? Bốn cách khử caffeine và giới hạn cần biết (*Đã có bản thảo*)

- **`M03.1.04.01` · Chữ “sugarcane” trên túi decaf Colombia mô tả điều gì?**  
  *Đề xuất mới · Hồ sơ · D05.09 (Khử caffeine và chế biến nhân)* — Đọc trước: `B03.1.04` (Decaf là gì? Bốn cách khử caffeine và giới hạn cần biết).  
  **Góc viết:** Theo cách cơ sở khử caffeine giải thích tên gọi và tách nó khỏi mô tả vị ngọt.  
  **Tư liệu cần có:** Hồ sơ cơ sở xử lý và nhãn nhà rang.
- **`M03.1.04.02` · Tỷ lệ caffeine đã tách và lượng còn lại trên nhãn khác nhau ra sao?**  
  *Đề xuất mới · Đọc dữ liệu · D05.09 (Khử caffeine và chế biến nhân)* — Đọc trước: `B03.1.04` (Decaf là gì? Bốn cách khử caffeine và giới hạn cần biết).  
  **Góc viết:** Dùng cùng mẫu trước và sau xử lý để xác định mẫu số của hai cách công bố.  
  **Tư liệu cần có:** Báo cáo định lượng cặp và cách tính của nhà cung cấp.
- **`M03.1.04.03` · Half-caf là loại nhân hay công thức phối hạt?**  
  *Đề xuất mới · So sánh · D05.09 (Khử caffeine và chế biến nhân)* — Đọc trước: `B03.1.04` (Decaf là gì? Bốn cách khử caffeine và giới hạn cần biết).  
  **Góc viết:** So cách ghi nguyên liệu, tỷ lệ phối và dữ liệu đo của hai sản phẩm, tránh suy hàm lượng từ tên gọi.  
  **Tư liệu cần có:** Hai phiếu thành phần và kết quả phân tích nếu có.

*Gợi ý tra nguồn của tuyến:* `MC01` The Coffee Guide, 4th edition; `BS005` SCA-105 Extrinsic Assessment.

[Xem 5 bài nền của tuyến 03.1](CAY-TUYEN-BAI.md#t03-1) · [Về chặng 03](#chang-03)

<a id="t03-2"></a>

### 03.2 · Kiểm tra lời giới thiệu về chất lượng lô

**Người mua hạt và chủ quán** — Cần xem tài liệu nào khi một túi hạt được giới thiệu là cà phê đặc sản?

- **Đích của tuyến:** Một hồ sơ thẩm tra điểm, mẫu và phần hàng được bán.
- **Ranh giới kiểm soát:** Tên người chấm, chương trình, niên vụ và mã mẫu cần được giữ riêng. So đúng phiên bản phiếu.
- **Quy mô:** 3 đầu bài nền + 10 đề xuất mới trong 3 nhánh.
- **Đọc chéo sang:** [Kiểm phẩm nhân xanh trước khi nhận hàng](#t03-5)

#### N03.2.01 · Lần theo một điểm số Fine Robusta

*Neo bài nền:* `B03.2.01` — Fine Robusta là gì? Đọc một hồ sơ lô trước khi nhìn điểm (*Đã có bản thảo*)

- **`M03.2.01.01` · Một lô Robusta có hai điểm số, nên đặt câu hỏi nào cho bên bán?**  
  *Đề xuất mới · Tình huống · D09.04 (Hệ thống đánh giá)* — Đọc trước: `B03.2.01` (Fine Robusta là gì? Đọc một hồ sơ lô trước khi nhìn điểm).  
  **Góc viết:** Đặt hai phiếu cạnh nhau, tìm lần nếm, mẫu chuẩn bị và cách tổng hợp khiến chúng chưa thể so trực tiếp.  
  **Tư liệu cần có:** Hai phiếu có cùng mã lô, khác ngày hoặc hội đồng.
- **`M03.2.01.02` · Điểm ghi trên bao là điểm một người chấm hay điểm hội đồng?**  
  *Đề xuất mới · Đọc dữ liệu · D09.04 (Hệ thống đánh giá)* — Đọc trước: `B03.2.01` (Fine Robusta là gì? Đọc một hồ sơ lô trước khi nhìn điểm).  
  **Góc viết:** Tính lại kết quả từ phiếu thành viên theo quy tắc của kỳ đánh giá, ghi rõ phần thiếu.  
  **Tư liệu cần có:** Bảng thành phần ẩn danh và cách tổng hợp chính thức.
- **`M03.2.01.03` · Người nếm có chứng chỉ thì lô hạt có được chứng nhận theo không?**  
  *Đề xuất mới · Giải thích · D09.04 (Hệ thống đánh giá)* — Đọc trước: `B03.2.01` (Fine Robusta là gì? Đọc một hồ sơ lô trước khi nhìn điểm).  
  **Góc viết:** Phân biệt chủ thể, phạm vi và đối tượng của từng loại giấy tờ qua một bộ hồ sơ mẫu.  
  **Tư liệu cần có:** Mẫu chứng từ công khai và quy định của đơn vị cấp.
- **`M03.2.01.04` · Huy chương in trên bao thuộc về lô hàng, nhà rang hay dòng sản phẩm?**  
  *Đề xuất mới · Hồ sơ · D09.04 (Hệ thống đánh giá)* — Đọc trước: `B03.2.01` (Fine Robusta là gì? Đọc một hồ sơ lô trước khi nhìn điểm).  
  **Góc viết:** Tra riêng đối tượng dự thi, hạng mục và năm trao giải rồi đối chiếu từng chi tiết trên bao.  
  **Tư liệu cần có:** Thể lệ, bảng kết quả có tên hạng mục và ảnh bao bì được phép dùng.

#### N03.2.02 · Đọc lời hứa về chất lượng trên chào hàng

*Neo bài nền:* `B03.2.02` — Specialty Coffee là gì? Đọc chuẩn SCA, CVA và chữ trên bao bì (*Đã có bản thảo*)

- **`M03.2.02.01` · “Specialty grade” trên chào hàng nhân và “specialty” trên menu**  
  *Đề xuất mới · So sánh · D09.04 (Hệ thống đánh giá)* — Đọc trước: `B03.2.02` (Specialty Coffee là gì? Đọc chuẩn SCA, CVA và chữ trên bao bì).  
  **Góc viết:** Đặt tiêu chí nhà cung cấp cạnh lời giới thiệu của quán để phân loại chứng cứ đứng sau từng cách gọi.  
  **Tư liệu cần có:** Chào hàng, thực đơn và tài liệu giải thích của hai bên.
- **`M03.2.02.02` · Túi ghi hương trái cây, còn phiếu nếm chỉ ghi ngọt**  
  *Đề xuất mới · Tình huống · D09.07 (Dữ liệu chất lượng và phản hồi)* — Đọc trước: `B03.2.02` (Specialty Coffee là gì? Đọc chuẩn SCA, CVA và chữ trên bao bì).  
  **Góc viết:** Truy về bản dịch và việc biên tập ghi chú giữa người nếm, nhà xuất khẩu và nhà rang.  
  **Tư liệu cần có:** Phiếu gốc, thẻ lô xuất khẩu và nội dung bao bì.
- **`M03.2.02.03` · Chọn mẫu Fine Robusta để làm cà phê sữa đá cần phiếu thử nào?**  
  *Đề xuất mới · Thực hành · D09.07 (Dữ liệu chất lượng và phản hồi)* — Đọc trước: `B03.2.02` (Specialty Coffee là gì? Đọc chuẩn SCA, CVA và chữ trên bao bì).  
  **Góc viết:** Thiết kế phần đánh giá theo mục đích sử dụng, tách khỏi kết quả nếm cà phê đen ở bàn chấm.  
  **Tư liệu cần có:** Yêu cầu của quán và phiếu đánh giá thử có cùng công thức.

#### N03.2.03 · Đọc kết quả đấu giá cà phê

*Neo bài nền:* `B03.2.03` — Một lô đạt giải Cup of Excellence được nhận diện bằng những thông tin nào? (*Đề xuất*)

- **`M03.2.03.01` · Tên lô đổi từ bảng kết quả cuộc thi sang danh mục đấu giá, lần theo mã nào?**  
  *Đề xuất mới · Hồ sơ · D10.01 (Chuỗi giá trị)* — Đọc trước: `B03.2.03` (Một lô đạt giải Cup of Excellence được nhận diện bằng những thông tin nào?).  
  **Góc viết:** Nối mã mẫu chấm mù, tên lô công bố và mã đấu giá trước khi đối chiếu lời giới thiệu của người bán.  
  **Tư liệu cần có:** Bảng kết quả, danh mục đấu giá cùng mùa và xác nhận đổi mã của ban tổ chức.
- **`M03.2.03.02` · Cùng tên trang trại, lô đạt giải năm trước và lô mới khác nhau ở đâu?**  
  *Đề xuất mới · Hồ sơ · D09.04 (Hệ thống đánh giá)* — Đọc trước: `B03.2.03` (Một lô đạt giải Cup of Excellence được nhận diện bằng những thông tin nào?).  
  **Góc viết:** Đánh dấu thông tin được phép kế thừa về vườn và những trường phải kiểm lại theo từng vụ.  
  **Tư liệu cần có:** Hồ sơ hai vụ và kết quả cuộc thi đúng năm.
- **`M03.2.03.03` · Khi nhiều nhà rang cùng mua một lô trúng đấu giá**  
  *Đề xuất mới · Tình huống · D10.01 (Chuỗi giá trị)* — Đọc trước: `B03.2.03` (Một lô đạt giải Cup of Excellence được nhận diện bằng những thông tin nào?).  
  **Góc viết:** Dựng sơ đồ chia phần và theo dấu mã phụ trên từng túi thay vì chỉ dựa vào tên bên trúng.  
  **Tư liệu cần có:** Bảng phân chia lô và thẻ truy xuất của các nhà rang.

*Gợi ý tra nguồn của tuyến:* `BS005` SCA-105 Extrinsic Assessment; `BS006` Robusta Cupping Protocols / Adding value.

[Xem 3 bài nền của tuyến 03.2](CAY-TUYEN-BAI.md#t03-2) · [Về chặng 03](#chang-03)

<a id="t03-3"></a>

### 03.3 · Bên trong hạt cà phê trước khi rang

**Người rang và người mua nhân** — Trước khi rang, hạt chứa những gì và điều đó giải thích được bao nhiêu về cốc cà phê?

- **Đích của tuyến:** Hình cắt hạt đi kèm phiếu thành phần với nền mẫu và đơn vị rõ ràng.
- **Ranh giới kiểm soát:** Hàm lượng chất trong nhân chỉ là một lớp dữ liệu khi giải thích hương vị sau rang.
- **Quy mô:** 4 đầu bài nền + 14 đề xuất mới trong 4 nhánh.
- **Đọc chéo sang:** [Theo dõi hạt từ lúc rang đến khi mở túi](#t04-1)

#### N03.3.01 · Cắt ngang một hạt nhân xanh

*Neo bài nền:* `B03.3.01` — Bên trong một hạt cà phê nhân xanh có gì? (*Đề xuất*)

- **`M03.3.01.01` · Vỏ lụa, rãnh giữa và nội nhũ nằm ở đâu trên hạt cà phê?**  
  *Đề xuất mới · Giải thích · D05.10 (Hóa học & cấu trúc nhân xanh)* — Đọc trước: `B03.3.01` (Bên trong một hạt cà phê nhân xanh có gì?).  
  **Góc viết:** Dùng ảnh cắt dọc và cắt ngang để giúp người đọc nhận diện phần còn lại sau xát.  
  **Tư liệu cần có:** Ảnh hiển vi hoặc ảnh macro có chú thích giải phẫu.
- **`M03.3.01.02` · Thành tế bào hạt cà phê được tạo từ những gì?**  
  *Đề xuất mới · Hồ sơ · D05.10 (Hóa học & cấu trúc nhân xanh)* — Đọc trước: `B03.3.01` (Bên trong một hạt cà phê nhân xanh có gì?).  
  **Góc viết:** Đi từ hình thành tế bào đến tên các polysaccharide trong bảng phân tích, phân biệt với đường tự do.  
  **Tư liệu cần có:** Tài liệu mô học và phân tích carbohydrate trên nhân xanh.
- **`M03.3.01.03` · Độ xốp bên trong hạt và khoảng trống giữa các hạt khác nhau thế nào?**  
  *Đề xuất mới · So sánh · D05.10 (Hóa học & cấu trúc nhân xanh)* — Đọc trước: `B03.3.01` (Bên trong một hạt cà phê nhân xanh có gì?).  
  **Góc viết:** Đặt ảnh mặt cắt cạnh phép đo thể tích một khối nhân để phân biệt hai thang quan sát.  
  **Tư liệu cần có:** Hình cấu trúc lỗ rỗng và tài liệu về khối lượng riêng.
- **`M03.3.01.04` · Một vết nứt nhỏ ngoài nhân ăn sâu đến đâu?**  
  *Đề xuất mới · Tình huống · D05.10 (Hóa học & cấu trúc nhân xanh)* — Đọc trước: `B03.3.01` (Bên trong một hạt cà phê nhân xanh có gì?).  
  **Góc viết:** Theo cùng hạt qua nhiều góc chụp và mặt cắt, ghi phần không thể suy từ ảnh bề mặt.  
  **Tư liệu cần có:** Bộ ảnh định vị từng hạt trước và sau khi cắt.

#### N03.3.02 · Đọc bảng thành phần nhân xanh

*Neo bài nền:* `B03.3.04` — Một bảng phân tích đường trong nhân có dự đoán được vị ngọt của cốc? (*Đề xuất*)

- **`M03.3.02.01` · Đường tổng, đường khử và sucrose có cộng với nhau được không?**  
  *Đề xuất mới · So sánh · D05.10 (Hóa học & cấu trúc nhân xanh)* — Đọc trước: `B03.3.04` (Một bảng phân tích đường trong nhân có dự đoán được vị ngọt của cốc?).  
  **Góc viết:** Nhận diện các chỉ tiêu bao hàm nhau trước khi cộng các cột trong cùng báo cáo.  
  **Tư liệu cần có:** Bảng carbohydrate có định nghĩa từng chỉ tiêu.
- **`M03.3.02.02` · Protein thô và axit amin tự do kể hai câu chuyện gì về hạt?**  
  *Đề xuất mới · Giải thích · D05.10 (Hóa học & cấu trúc nhân xanh)* — Đọc trước: `B03.3.04` (Một bảng phân tích đường trong nhân có dự đoán được vị ngọt của cốc?).  
  **Góc viết:** Đặt cách ước tính từ nitơ cạnh phép phân tích từng axit amin để đọc đúng hai dòng kết quả.  
  **Tư liệu cần có:** Phương pháp và đơn vị của hai phép phân tích.
- **`M03.3.02.03` · Dầu cà phê nằm ở đâu trước khi rang?**  
  *Đề xuất mới · Hồ sơ · D05.10 (Hóa học & cấu trúc nhân xanh)* — Đọc trước: `B03.3.04` (Một bảng phân tích đường trong nhân có dự đoán được vị ngọt của cốc?).  
  **Góc viết:** Gắn vị trí lipid trong mô hạt với số liệu chất béo của mẫu nhân, dừng trước hiện tượng dầu trên hạt rang.  
  **Tư liệu cần có:** Ảnh mô học và phân tích lipid của cùng loài.
- **`M03.3.02.04` · Tổng các thành phần trên phiếu nhân xanh vì sao không bằng 100%?**  
  *Đề xuất mới · Đọc dữ liệu · D05.10 (Hóa học & cấu trúc nhân xanh)* — Đọc trước: `B03.3.04` (Một bảng phân tích đường trong nhân có dự đoán được vị ngọt của cốc?).  
  **Góc viết:** Lập bảng khối lượng theo cùng cơ sở ẩm và phát hiện thành phần tính bằng hiệu số.  
  **Tư liệu cần có:** Phiếu đầy đủ kèm định nghĩa chất khô và sai số làm tròn.

#### N03.3.03 · Những tên hóa học dễ bỏ qua

*Neo bài nền:* `B03.3.02` — Caffeine và axit chlorogenic trên phiếu phân tích nhân xanh (*Đề xuất*)

- **`M03.3.03.01` · CGA trên hai bài báo có cùng chỉ một chất?**  
  *Đề xuất mới · Giải thích · D05.10 (Hóa học & cấu trúc nhân xanh)* — Đọc trước: `B03.3.02` (Caffeine và axit chlorogenic trên phiếu phân tích nhân xanh).  
  **Góc viết:** Tách cột tổng axit chlorogenic khỏi từng đồng phân khi đối chiếu công bố.  
  **Tư liệu cần có:** Bảng hợp chất và danh mục chữ viết tắt trong hai nghiên cứu.
- **`M03.3.03.02` · Trigonelline xuất hiện ở đâu trong hồ sơ hóa học của hạt?**  
  *Đề xuất mới · Hồ sơ · D05.10 (Hóa học & cấu trúc nhân xanh)* — Đọc trước: `B03.3.02` (Caffeine và axit chlorogenic trên phiếu phân tích nhân xanh).  
  **Góc viết:** Đọc cách định danh, đơn vị và phạm vi biến thiên đã công bố cho nhân chưa rang.  
  **Tư liệu cần có:** Bảng định lượng trigonelline có mã mẫu và giống.
- **`M03.3.03.03` · Có thể đoán vùng trồng từ bảng khoáng chất trong nhân xanh?**  
  *Đề xuất mới · Đọc dữ liệu · D05.10 (Hóa học & cấu trúc nhân xanh)* — Đọc trước: `B03.3.02` (Caffeine và axit chlorogenic trên phiếu phân tích nhân xanh).  
  **Góc viết:** Xem cách chọn mẫu tham chiếu và kiểm tra trên vùng chưa tham gia xây dựng mô hình.  
  **Tư liệu cần có:** Nghiên cứu xác thực xuất xứ có tập kiểm tra độc lập.

#### N03.3.04 · Đâu là khác biệt thật giữa hai mẫu?

*Neo bài nền:* `B03.3.03` — Hai lô cùng giống, khác sơ chế, so thành phần thế nào? (*Đề xuất*)

- **`M03.3.04.01` · Hai phòng thử báo hai hàm lượng caffeine cho một lô**  
  *Đề xuất mới · Tình huống · D05.10 (Hóa học & cấu trúc nhân xanh)* — Đọc trước: `B03.3.03` (Hai lô cùng giống, khác sơ chế, so thành phần thế nào?).  
  **Góc viết:** So mã mẫu chia, cách biểu diễn và độ không đảm bảo để xác định câu hỏi gửi lại phòng thử.  
  **Tư liệu cần có:** Hai báo cáo cùng lô và sổ chia mẫu.
- **`M03.3.04.02` · Một con số trên máy đo quang phổ dựa vào những mẫu nào?**  
  *Đề xuất mới · Đọc dữ liệu · D05.10 (Hóa học & cấu trúc nhân xanh)* — Đọc trước: `B03.3.03` (Hai lô cùng giống, khác sơ chế, so thành phần thế nào?).  
  **Góc viết:** Đọc tập hiệu chuẩn, sai số dự báo và phạm vi giống trước khi dùng số cho một lô mới.  
  **Tư liệu cần có:** Báo cáo hiệu chuẩn quang phổ cận hồng ngoại.
- **`M03.3.04.03` · Nhân cùng một vụ đổi thành phần ra sao trong thời gian lưu kho?**  
  *Đề xuất mới · So sánh · D05.10 (Hóa học & cấu trúc nhân xanh)* — Đọc trước: `B03.3.03` (Hai lô cùng giống, khác sơ chế, so thành phần thế nào?).  
  **Góc viết:** Theo dõi chỉ tiêu hóa học theo tuổi mẫu, tách khác biệt giữa bao khỏi khác biệt theo tháng.  
  **Tư liệu cần có:** Nghiên cứu theo thời gian có mẫu đối chiếu và điều kiện kho.

*Gợi ý tra nguồn của tuyến:* `R02` A Detail Chemistry of Coffee and Its Analysis; `R20` From Plantation to Cup: Changes in Bioactive Compounds.

[Xem 4 bài nền của tuyến 03.3](CAY-TUYEN-BAI.md#t03-3) · [Về chặng 03](#chang-03)

<a id="t03-4"></a>

### 03.4 · Theo dấu một lô nhân qua xưởng và kho

**Xưởng xay xát và người quản lý kho** — Sau khi xát và phân loại, khối lượng và mã lô thay đổi ra sao?

- **Đích của tuyến:** Sơ đồ chia và nhập lô nối phiếu kho với mẫu lưu.
- **Ranh giới kiểm soát:** Tách tên lô thương mại khỏi mã bao và mã mẫu. Cảnh báo chất lượng cần hồ sơ kiểm nghiệm phù hợp.
- **Quy mô:** 4 đầu bài nền + 14 đề xuất mới trong 4 nhánh.
- **Đọc chéo sang:** [Kiểm phẩm nhân xanh trước khi nhận hàng](#t03-5)

#### N03.4.01 · Một hạt đi qua dây chuyền xát khô

*Neo bài nền:* `B03.4.01` — Từ cà phê khô đến bao nhân xanh, hạt đi qua những máy nào? (*Đề xuất*)

- **`M03.4.01.01` · Hạt vỡ sẵn hay vỡ khi qua máy xát?**  
  *Đề xuất mới · Tình huống · D05.05 (Dry mill)* — Đọc trước: `B03.4.01` (Từ cà phê khô đến bao nhân xanh, hạt đi qua những máy nào?).  
  **Góc viết:** So mẫu trước và sau cùng công đoạn để khoanh vị trí phát sinh mảnh vỡ.  
  **Tư liệu cần có:** Ảnh và khối lượng mẫu theo cửa máy.
- **`M03.4.01.02` · Bàn tỷ trọng và sàng cỡ hạt tách cùng một lô ra sao?**  
  *Đề xuất mới · So sánh · D05.05 (Dry mill)* — Đọc trước: `B03.4.01` (Từ cà phê khô đến bao nhân xanh, hạt đi qua những máy nào?).  
  **Góc viết:** Theo dấu phần cùng cỡ đi sang các cửa tỷ trọng khác nhau trên sơ đồ dòng hạt.  
  **Tư liệu cần có:** Sơ đồ hai thiết bị và mẫu thu tại từng cửa.
- **`M03.4.01.03` · Máy tách màu đã loại nhầm bao nhiêu nhân đạt yêu cầu?**  
  *Đề xuất mới · Đọc dữ liệu · D05.05 (Dry mill)* — Đọc trước: `B03.4.01` (Từ cà phê khô đến bao nhân xanh, hạt đi qua những máy nào?).  
  **Góc viết:** Đọc tỷ lệ bỏ sót và loại nhầm qua mẫu kiểm tay ở cả hai đầu ra.  
  **Tư liệu cần có:** Phiếu kiểm tay, ảnh phân hạng và khối lượng từng luồng.
- **`M03.4.01.04` · Vỏ lụa còn lại sau đánh bóng được ghi nhận thế nào?**  
  *Đề xuất mới · Hồ sơ · D05.05 (Dry mill)* — Đọc trước: `B03.4.01` (Từ cà phê khô đến bao nhân xanh, hạt đi qua những máy nào?).  
  **Góc viết:** Đối chiếu ảnh hạt, phần phụ phẩm và tiêu chí ngoại quan của bên mua.  
  **Tư liệu cần có:** Phiếu trước sau đánh bóng và mẫu quy cách.

#### N03.4.02 · Những lần đổi mã trong xưởng

*Neo bài nền:* `B03.4.02` — Một lô tách thành ba cỡ sàng, khối lượng còn lại nằm ở đâu? (*Đề xuất*)

- **`M03.4.02.01` · Hàng loại đi qua máy lần hai, ghi sao để khỏi tính trùng?**  
  *Đề xuất mới · Thực hành · D05.05 (Dry mill)* — Đọc trước: `B03.4.02` (Một lô tách thành ba cỡ sàng, khối lượng còn lại nằm ở đâu?).  
  **Góc viết:** Lần theo một phiếu tái tuyển, tách lượng chạy qua máy khỏi lượng hàng nhập ban đầu.  
  **Tư liệu cần có:** Nhật ký máy và cân phần hoàn lưu.
- **`M03.4.02.02` · Một ca xát kéo qua hai ngày, chốt tồn dở dang ở đâu?**  
  *Đề xuất mới · Tình huống · D05.05 (Dry mill)* — Đọc trước: `B03.4.02` (Một lô tách thành ba cỡ sàng, khối lượng còn lại nằm ở đâu?).  
  **Góc viết:** Vẽ ranh giới giữa nhân trong máy, hàng chờ phân loại và bao đã nhập kho.  
  **Tư liệu cần có:** Sổ bàn giao hai ca và biên bản kiểm hàng cuối ngày.
- **`M03.4.02.03` · Xưởng gia công trả hàng cho nhiều chủ vườn trong một ngày**  
  *Đề xuất mới · Hồ sơ · D10.01 (Chuỗi giá trị)* — Đọc trước: `B03.4.02` (Một lô tách thành ba cỡ sàng, khối lượng còn lại nằm ở đâu?).  
  **Góc viết:** Đánh dấu điểm đổi chủ hàng và cách tra ngược một bao thành phẩm về phiếu gửi xát.  
  **Tư liệu cần có:** Phiếu nhận gia công, mã ca và sổ trả hàng ẩn danh.

#### N03.4.03 · Kho nhân xanh và hành trình vận chuyển

*Neo bài nền:* `B03.4.03` — Theo dõi tuổi nhân xanh từ ngày nhập kho đến lúc xuất hàng (*Đề xuất*)

- **`M03.4.03.01` · Bao đay, túi lót và bao kín khác nhau ở lớp nào?**  
  *Đề xuất mới · So sánh · D05.07 (Bảo quản và logistics)* — Đọc trước: `B03.4.03` (Theo dõi tuổi nhân xanh từ ngày nhập kho đến lúc xuất hàng).  
  **Góc viết:** Vẽ mặt cắt ba kiểu bao và đọc phạm vi của các chỉ số cản ẩm, cản khí.  
  **Tư liệu cần có:** Tờ đặc tính vật liệu và ảnh cấu tạo bao.
- **`M03.4.03.02` · Đặt máy ghi ẩm ở cửa kho có đại diện cho dãy bao sát tường?**  
  *Đề xuất mới · Đọc dữ liệu · D05.07 (Bảo quản và logistics)* — Đọc trước: `B03.4.03` (Theo dõi tuổi nhân xanh từ ngày nhập kho đến lúc xuất hàng).  
  **Góc viết:** So chuỗi đo cùng giờ trên bản đồ kho, nhận diện điểm chưa được quan sát.  
  **Tư liệu cần có:** Mặt bằng kho và dữ liệu từ nhiều vị trí.
- **`M03.4.03.03` · Container tới nơi có giọt nước trên trần, đọc lại hành trình thế nào?**  
  *Đề xuất mới · Tình huống · D05.07 (Bảo quản và logistics)* — Đọc trước: `B03.4.03` (Theo dõi tuổi nhân xanh từ ngày nhập kho đến lúc xuất hàng).  
  **Góc viết:** Khớp giờ thiết bị, nhật ký vận chuyển và ảnh lúc mở cửa để xác định khoảng còn thiếu chứng cứ.  
  **Tư liệu cần có:** Nhật ký hành trình, dữ liệu nhiệt ẩm và ảnh dỡ hàng.
- **`M03.4.03.04` · Bao nhân bị rách và được sang lại, mã cũ đi đâu?**  
  *Đề xuất mới · Hồ sơ · D05.07 (Bảo quản và logistics)* — Đọc trước: `B03.4.03` (Theo dõi tuổi nhân xanh từ ngày nhập kho đến lúc xuất hàng).  
  **Góc viết:** Tạo một biên bản nối số bao cũ, khối lượng chuyển, số bao mới và mẫu còn giữ.  
  **Tư liệu cần có:** Biên bản sang bao và sổ tồn trước sau.

#### N03.4.04 · Hồ sơ kiểm nghiệm và truy xuất sự cố

*Neo bài nền:* `B03.4.04` — Phiếu kiểm nghiệm này áp dụng cho lô nhân nào? (*Đề xuất*)

- **`M03.4.04.01` · “Không phát hiện” trên phiếu kiểm nghiệm nghĩa là gì?**  
  *Đề xuất mới · Giải thích · D05.08 (An toàn thực phẩm)* — Đọc trước: `B03.4.04` (Phiếu kiểm nghiệm này áp dụng cho lô nhân nào?).  
  **Góc viết:** Chỉ ra vị trí giới hạn phát hiện, giới hạn định lượng và phạm vi phép thử, để kết luận an toàn cho người có thẩm quyền.  
  **Tư liệu cần có:** Phiếu có chú thích phương pháp và người duyệt an toàn thực phẩm.
- **`M03.4.04.02` · Một cảnh báo theo mã lô liên quan đến những bao nào?**  
  *Đề xuất mới · Thực hành · D05.08 (An toàn thực phẩm)* — Đọc trước: `B03.4.04` (Phiếu kiểm nghiệm này áp dụng cho lô nhân nào?).  
  **Góc viết:** Diễn tập đọc sổ nhập, tách, gộp và xuất để tìm các dòng cần xác minh, giữ tách biệt với quyết định xử lý hàng.  
  **Tư liệu cần có:** Sơ đồ giao dịch giả định được chuyên gia truy xuất rà soát.
- **`M03.4.04.03` · Dị vật được tìm thấy ở đâu trên đường từ xưởng đến kho?**  
  *Đề xuất mới · Hồ sơ · D05.08 (An toàn thực phẩm)* — Đọc trước: `B03.4.04` (Phiếu kiểm nghiệm này áp dụng cho lô nhân nào?).  
  **Góc viết:** Gắn ảnh và mã vật chứng vào từng lần chuyển giao để xác định phần đường chưa đủ dữ kiện.  
  **Tư liệu cần có:** Sổ sự cố, chứng từ niêm phong và người rà soát chất lượng.

*Gợi ý tra nguồn của tuyến:* `P33` Quality of specialty natural coffee stored in different packages; `MC01` The Coffee Guide, 4th edition.

[Xem 4 bài nền của tuyến 03.4](CAY-TUYEN-BAI.md#t03-4) · [Về chặng 03](#chang-03)

<a id="t03-5"></a>

### 03.5 · Kiểm phẩm nhân xanh trước khi nhận hàng

**Người mua nhân và nhà rang** — Mẫu chào, phiếu phân tích và bao hàng nhận về có cùng mô tả một lô?

- **Đích của tuyến:** Bộ chứng từ từ mẫu chào, phiếu kiểm đến nhận hàng với một lần đổi mã có thể truy lại.
- **Ranh giới kiểm soát:** Chỉ kết luận cho mẫu có dữ liệu. Ghi đúng phiên bản quy cách mua và nguồn ảnh mẫu.
- **Quy mô:** 6 đầu bài nền + 15 đề xuất mới trong 4 nhánh.
- **Đọc chéo sang:** [Lần theo một lô cà phê và đọc báo giá](#t06-3)

#### N03.5.01 · Giải mã bảng cỡ sàng

*Neo bài nền:* `B03.5.01` — Cà phê nhân xanh và cách đọc phiếu lỗi của một lô Robusta (*Đã có bản thảo*)

- **`M03.5.01.01` · “Sàng 18” là cỡ lỗ hay tỷ lệ hạt nằm trên sàng?**  
  *Đề xuất mới · Đọc dữ liệu · D05.11 (Đánh giá vật lý, phân hạng & hồ sơ chất lượng nhân xanh)* — Đọc trước: `B03.5.01` (Cà phê nhân xanh và cách đọc phiếu lỗi của một lô Robusta).  
  **Góc viết:** Đọc hai cách chào hàng cạnh bảng phân bố đầy đủ và viết lại câu hỏi về tỷ lệ giữ lại.  
  **Tư liệu cần có:** Hai quy cách mua và một phiếu sàng có số cân.
- **`M03.5.01.02` · Từ khối lượng từng tầng sàng đến tỷ lệ tích lũy**  
  *Đề xuất mới · Thực hành · D05.11 (Đánh giá vật lý, phân hạng & hồ sơ chất lượng nhân xanh)* — Đọc trước: `B03.5.01` (Cà phê nhân xanh và cách đọc phiếu lỗi của một lô Robusta).  
  **Góc viết:** Tự dựng bảng tính từ một mẫu, gồm cả phần lọt đáy và chênh lệch khi làm tròn.  
  **Tư liệu cần có:** Số cân từng tầng, cân đầu vào và cách ghi thứ tự sàng.
- **`M03.5.01.03` · Cùng số sàng nhưng một bên dùng lỗ tròn, bên kia dùng lỗ dài**  
  *Đề xuất mới · So sánh · D05.11 (Đánh giá vật lý, phân hạng & hồ sơ chất lượng nhân xanh)* — Đọc trước: `B03.5.01` (Cà phê nhân xanh và cách đọc phiếu lỗi của một lô Robusta).  
  **Góc viết:** So hình học lỗ sàng và hình dạng hạt trước khi đọc chênh lệch kết quả.  
  **Tư liệu cần có:** Bản vẽ sàng, ảnh mẫu và phiên bản phương pháp thử.
- **`M03.5.01.04` · Một phiếu ghi cả “trên sàng” và “lọt sàng”, có cộng trực tiếp được không?**  
  *Đề xuất mới · Tình huống · D05.11 (Đánh giá vật lý, phân hạng & hồ sơ chất lượng nhân xanh)* — Đọc trước: `B03.5.01` (Cà phê nhân xanh và cách đọc phiếu lỗi của một lô Robusta).  
  **Góc viết:** Phát hiện khoảng cỡ bị đếm chồng khi ghép báo cáo của hai nhà cung cấp.  
  **Tư liệu cần có:** Hai phiếu phân bố và chú thích từng khoảng cỡ.

#### N03.5.02 · Khi hai người phân lỗi khác nhau

*Neo bài nền:* `B03.5.01` — Cà phê nhân xanh và cách đọc phiếu lỗi của một lô Robusta (*Đã có bản thảo*)

- **`M03.5.02.01` · Cùng một hạt vừa vỡ vừa sâu, ghi vào dòng lỗi nào?**  
  *Đề xuất mới · Tình huống · D05.06 (Khuyết tật nhân xanh)* — Đọc trước: `B03.5.01` (Cà phê nhân xanh và cách đọc phiếu lỗi của một lô Robusta).  
  **Góc viết:** Đọc quy tắc xử lý nhiều dấu hiệu trên một hạt theo đúng bộ tài liệu bên mua viện dẫn.  
  **Tư liệu cần có:** Ảnh mẫu đánh số và hai hướng dẫn đếm có phiên bản.
- **`M03.5.02.02` · Hạt nâu sẫm hay hạt đen một phần, người chấm thống nhất bằng gì?**  
  *Đề xuất mới · So sánh · D05.06 (Khuyết tật nhân xanh)* — Đọc trước: `B03.5.01` (Cà phê nhân xanh và cách đọc phiếu lỗi của một lô Robusta).  
  **Góc viết:** Đặt ảnh tham chiếu và điều kiện chiếu sáng cạnh ghi nhận độc lập, tách màu khỏi nguyên nhân.  
  **Tư liệu cần có:** Bộ ảnh đã được người phân loại chuyên môn duyệt.
- **`M03.5.02.03` · Hai người cùng chấm một khay, bất đồng tập trung ở loại lỗi nào?**  
  *Đề xuất mới · Thực hành · D05.11 (Đánh giá vật lý, phân hạng & hồ sơ chất lượng nhân xanh)* — Đọc trước: `B03.5.01` (Cà phê nhân xanh và cách đọc phiếu lỗi của một lô Robusta).  
  **Góc viết:** Lập bảng đối chiếu theo từng hạt, chỉ ra nơi cần thống nhất cách gọi trước lần chấm sau.  
  **Tư liệu cần có:** Phiếu chấm độc lập và ảnh đánh số từng hạt.
- **`M03.5.02.04` · Cùng một khay nhân, hai quy cách mua có xếp lô vào cùng hạng?**  
  *Đề xuất mới · Đọc dữ liệu · D05.11 (Đánh giá vật lý, phân hạng & hồ sơ chất lượng nhân xanh)* — Đọc trước: `B03.5.01` (Cà phê nhân xanh và cách đọc phiếu lỗi của một lô Robusta).  
  **Góc viết:** Giữ nguyên bộ ảnh và kết quả phân lỗi. So cách mỗi quy cách xử lý các chỉ tiêu, tránh trộn hệ trong cùng một kết luận.  
  **Tư liệu cần có:** Hai bộ tiêu chí có tên và phiên bản, kèm phiếu cùng mẫu.

#### N03.5.03 · Tính đại diện và sự toàn vẹn của mẫu

*Neo bài nền:* `B03.5.02` — Mẫu chào hàng, mẫu giao và mẫu lưu khác nhau ở đâu? (*Đề xuất*)

- **`M03.5.03.01` · Chỉ lấy mẫu ở các bao ngoài cùng, phần nào của lô chưa có mặt?**  
  *Đề xuất mới · Hồ sơ · D05.11 (Đánh giá vật lý, phân hạng & hồ sơ chất lượng nhân xanh)* — Đọc trước: `B03.5.02` (Mẫu chào hàng, mẫu giao và mẫu lưu khác nhau ở đâu?).  
  **Góc viết:** Tô sơ đồ chồng bao theo vị trí đã tiếp cận và phạm vi được mô tả trên phiếu.  
  **Tư liệu cần có:** Sơ đồ kho, danh sách bao và biên bản lấy mẫu.
- **`M03.5.03.02` · Gộp mẫu của nhiều bao có làm mất dấu một bao khác thường?**  
  *Đề xuất mới · So sánh · D05.11 (Đánh giá vật lý, phân hạng & hồ sơ chất lượng nhân xanh)* — Đọc trước: `B03.5.02` (Mẫu chào hàng, mẫu giao và mẫu lưu khác nhau ở đâu?).  
  **Góc viết:** Đặt kết quả riêng từng bao cạnh kết quả mẫu gộp và nêu câu hỏi chỉ một trong hai cách trả lời được.  
  **Tư liệu cần có:** Bảng kết quả theo bao, tỷ lệ đóng góp vào mẫu gộp.
- **`M03.5.03.03` · Một túi mẫu chia cho ba nơi, làm sao giữ được lịch sử từng phần?**  
  *Đề xuất mới · Thực hành · D05.11 (Đánh giá vật lý, phân hạng & hồ sơ chất lượng nhân xanh)* — Đọc trước: `B03.5.02` (Mẫu chào hàng, mẫu giao và mẫu lưu khác nhau ở đâu?).  
  **Góc viết:** Lập cây mã con từ mẫu gốc tới phần rang thử, phần kiểm nghiệm và phần lưu.  
  **Tư liệu cần có:** Sổ bàn giao, khối lượng và niêm phong từng phần.
- **`M03.5.03.04` · Túi mẫu lưu mất niêm phong, còn đối chiếu được gì?**  
  *Đề xuất mới · Tình huống · D05.11 (Đánh giá vật lý, phân hạng & hồ sơ chất lượng nhân xanh)* — Đọc trước: `B03.5.02` (Mẫu chào hàng, mẫu giao và mẫu lưu khác nhau ở đâu?).  
  **Góc viết:** Tách thông tin còn kiểm được trên hồ sơ khỏi điều không còn xác minh được trên chính túi mẫu.  
  **Tư liệu cần có:** Biên bản nhận mẫu và nhật ký mở túi được phép dùng.

#### N03.5.04 · Đo đặc tính vật lý của nhân

*Neo bài nền:* `B03.5.05` — Hai lô cùng cỡ sàng có thể khác nhau ở những chỉ tiêu nào? (*Đề xuất*)

- **`M03.5.04.01` · Cân một lít nhân hai lần ra hai khối lượng, sai khác ở đâu?**  
  *Đề xuất mới · Thực hành · D05.11 (Đánh giá vật lý, phân hạng & hồ sơ chất lượng nhân xanh)* — Đọc trước: `B03.5.05` (Hai lô cùng cỡ sàng có thể khác nhau ở những chỉ tiêu nào?).  
  **Góc viết:** Kiểm tra dung tích hữu dụng, cách đổ đầy và độ lặp của phép cân trước khi so lô.  
  **Tư liệu cần có:** Bộ số đo lặp, hình dụng cụ và quy trình tham chiếu.
- **`M03.5.04.02` · Khối lượng một trăm hạt bổ sung gì cho cỡ sàng?**  
  *Đề xuất mới · Đọc dữ liệu · D05.11 (Đánh giá vật lý, phân hạng & hồ sơ chất lượng nhân xanh)* — Đọc trước: `B03.5.05` (Hai lô cùng cỡ sàng có thể khác nhau ở những chỉ tiêu nào?).  
  **Góc viết:** Đặt phân bố khối lượng hạt bên cạnh kích thước để nhận ra hai lô có cùng cỡ nhưng khác độ đồng đều.  
  **Tư liệu cần có:** Mẫu có số đếm, khối lượng từng phần và kết quả sàng.
- **`M03.5.04.03` · Ảnh nhân xanh dưới đèn và ngoài trời có so được màu không?**  
  *Đề xuất mới · So sánh · D05.11 (Đánh giá vật lý, phân hạng & hồ sơ chất lượng nhân xanh)* — Đọc trước: `B03.5.05` (Hai lô cùng cỡ sàng có thể khác nhau ở những chỉ tiêu nào?).  
  **Góc viết:** Dùng thẻ màu theo hai điều kiện sáng để phân biệt lệch ảnh với thay đổi của mẫu.  
  **Tư liệu cần có:** Ảnh gốc, thẻ tham chiếu và thông tin ánh sáng.

*Gợi ý tra nguồn của tuyến:* `P02` Quality and Classification of Conilon Coffee, chapter 23; `MC01` The Coffee Guide, 4th edition.

[Xem 6 bài nền của tuyến 03.5](CAY-TUYEN-BAI.md#t03-5) · [Về chặng 03](#chang-03)

<a id="chang-04"></a>

## 04 · Khoa học Rang

*3 tuyến · 16 nhánh · 15 bài nền + 54 đề xuất bổ sung = 69 đầu bài.*

<a id="t04-1"></a>

### 04.1 · Theo dõi hạt từ lúc rang đến khi mở túi

**Người rang mới và người chọn hạt** — Màu, mùi, tiếng nổ và ngày rang cho biết những gì về hạt?

- **Đích của tuyến:** Bộ ảnh màu, biểu đồ hao khối lượng và nhật ký tuổi hạt của một lô.
- **Ranh giới kiểm soát:** Đặt màu cuối mẻ cạnh diễn biến nhiệt và nếm. Không chốt một số ngày nghỉ cho mọi túi.
- **Quy mô:** 5 đầu bài nền + 17 đề xuất mới trong 5 nhánh.
- **Đọc chéo sang:** [Tìm nguyên nhân khi cùng túi hạt lại pha ra hai vị](#t05-3)

#### N04.1.01 · Từ hạt đổi màu đến mùi hương trên khay

*Neo bài nền:* `B04.1.01` — Hóa học rang cà phê qua màu hạt, mùi thơm và tiếng nổ đầu (*Đã có bản thảo*)

- **`M04.1.01.01` · Hạt vừa ngả vàng, phản ứng Maillard đã bắt đầu từ lúc nào?**  
  *Đề xuất mới · Giải thích · D06.03 (Hóa học rang)* — Đọc trước: `B04.1.01` (Hóa học rang cà phê qua màu hạt, mùi thơm và tiếng nổ đầu).  
  **Góc viết:** Đặt mốc đổi màu do người rang ghi cạnh những chất được đo ở các lần lấy mẫu để phân biệt dấu hiệu nhìn thấy với bằng chứng phản ứng.  
  **Tư liệu cần có:** Nghiên cứu có chuỗi mẫu theo thời gian và ảnh ghi mốc đổi màu.
- **`M04.1.01.02` · Mùi caramel có đủ để kết luận đường trong hạt đã caramel hóa?**  
  *Đề xuất mới · So sánh · D06.03 (Hóa học rang)* — Đọc trước: `B04.1.01` (Hóa học rang cà phê qua màu hạt, mùi thơm và tiếng nổ đầu).  
  **Góc viết:** Đặt các con đường tạo mùi cạnh nhau và xem giới hạn của việc gọi tên phản ứng chỉ bằng mũi.  
  **Tư liệu cần có:** Tài liệu hóa học thực phẩm và phân tích chất tạo mùi trong cà phê rang.
- **`M04.1.01.03` · Chất thơm đo được trong khí thoát khi rang còn lại bao nhiêu trong hạt?**  
  *Đề xuất mới · Đọc dữ liệu · D06.03 (Hóa học rang)* — Đọc trước: `B04.1.01` (Hóa học rang cà phê qua màu hạt, mùi thơm và tiếng nổ đầu).  
  **Góc viết:** Đặt chuỗi số đo ở đường khí cạnh phân tích hạt sau xả, chỉ ra lúc nào hai bảng khác đơn vị hoặc thiếu dữ liệu để tính lượng còn lại.  
  **Tư liệu cần có:** Nghiên cứu ghép mẫu khí thoát và hạt rang, kèm cách định lượng từng chất.

#### N04.1.02 · Những phần khối lượng thay đổi trong mẻ rang

*Neo bài nền:* `B04.1.02` — Vì sao hạt cà phê nở to mà lại nhẹ đi sau rang? (*Đề xuất*)

- **`M04.1.02.01` · Hao hụt khi rang gồm bao nhiêu nước và bao nhiêu chất khô?**  
  *Đề xuất mới · Thực hành · D06.02 (Vật lý rang)* — Đọc trước: `B04.1.02` (Vì sao hạt cà phê nở to mà lại nhẹ đi sau rang?).  
  **Góc viết:** Lập bảng khối lượng trước và sau rang, đưa các số đo ẩm về cùng cơ sở rồi ghi rõ phần chưa giải thích được.  
  **Tư liệu cần có:** Phiếu cân nhân và hạt rang cùng mẻ, số đo ẩm phù hợp từng dạng hạt.
- **`M04.1.02.02` · Cân nhân lúc nạp và cân hạt khi đóng túi có đo đúng hao hụt rang không?**  
  *Đề xuất mới · Tình huống · D06.02 (Vật lý rang)* — Đọc trước: `B04.1.02` (Vì sao hạt cà phê nở to mà lại nhẹ đi sau rang?).  
  **Góc viết:** Lần theo phần mẫu rút giữa mẻ, vỏ lụa và hạt bị loại sau khi xả để đặt đúng mốc cân.  
  **Tư liệu cần có:** Nhật ký lấy mẫu, phiếu cân ở khay nguội và sổ phân loại trước đóng gói.
- **`M04.1.02.03` · Hai mẻ hao khối lượng ngang nhau có nở xốp như nhau?**  
  *Đề xuất mới · So sánh · D06.02 (Vật lý rang)* — Đọc trước: `B04.1.02` (Vì sao hạt cà phê nở to mà lại nhẹ đi sau rang?).  
  **Góc viết:** So mức tăng thể tích và thay đổi lỗ rỗng bên trong hạt qua hai lịch rang khác nhau trên cùng lô, đối chiếu với lượng hao thực đo.  
  **Tư liệu cần có:** Mẫu trước và sau mỗi lịch rang, bảng cân và ảnh cấu trúc hạt có cùng tỷ lệ.

#### N04.1.03 · Độ tin cậy của con số đo màu

*Neo bài nền:* `B04.1.03` — Các mức độ rang cà phê: phân biệt Light, Medium và Dark (*Đã có bản thảo*)

- **`M04.1.03.01` · Cùng một mẫu rang, đổi cỡ xay làm số đo màu chênh bao nhiêu?**  
  *Đề xuất mới · Thực hành · D06.05 (Hồ sơ rang)* — Đọc trước: `B04.1.03` (Các mức độ rang cà phê: phân biệt Light, Medium và Dark).  
  **Góc viết:** Chia một mẫu thành các phần xay khác nhau, giữ nguyên cách dàn bột và đo lặp trên cùng thiết bị.  
  **Tư liệu cần có:** Quy trình chuẩn bị mẫu của hãng, ảnh bột và dãy số đo lặp.
- **`M04.1.03.02` · Phiếu chỉ ghi một số Agtron, còn thiếu thông tin gì để xưởng khác đọc được?**  
  *Đề xuất mới · Hồ sơ · D06.05 (Hồ sơ rang)* — Đọc trước: `B04.1.03` (Các mức độ rang cà phê: phân biệt Light, Medium và Dark).  
  **Góc viết:** Lần về thang đo, thiết bị, mẫu nguyên hay xay và lần kiểm tra bằng chuẩn màu. Đánh dấu các ô chưa có căn cứ quy đổi.  
  **Tư liệu cần có:** Hai phiếu đo màu và tài liệu của đúng dòng máy.
- **`M04.1.03.03` · Màu trung bình đạt yêu cầu nhưng trong khay vẫn lẫn nhiều hạt sáng**  
  *Đề xuất mới · Đọc dữ liệu · D06.05 (Hồ sơ rang)* — Đọc trước: `B04.1.03` (Các mức độ rang cà phê: phân biệt Light, Medium và Dark).  
  **Góc viết:** So phân bố màu từng hạt với số đo của cả khay, rồi xem hai mẻ cùng trung bình khác nhau ở đâu.  
  **Tư liệu cần có:** Ảnh kiểm soát ánh sáng và bảng phân bố màu của từng mẻ.
- **`M04.1.03.04` · Ảnh cà phê khách gửi trông đậm hơn mẫu xưởng giữ, có nên đổi mức rang?**  
  *Đề xuất mới · Tình huống · D06.05 (Hồ sơ rang)* — Đọc trước: `B04.1.03` (Các mức độ rang cà phê: phân biệt Light, Medium và Dark).  
  **Góc viết:** Đặt một mẫu dưới các nguồn sáng và chế độ cân bằng trắng khác nhau, xác định lúc cần xin lại hạt thật.  
  **Tư liệu cần có:** Ảnh gốc có thẻ xám, thông tin nguồn sáng và mẫu lưu cùng mã rang.

#### N04.1.04 · Theo dấu thành phần hóa học qua các mức rang

*Neo bài nền:* `B04.1.04` — Rang đậm có nhiều caffeine hơn? Đọc kỹ đơn vị trên bảng phân tích (*Đề xuất*)

- **`M04.1.04.01` · Khi rang sâu hơn, từng nhóm axit chlorogenic thay đổi ra sao?**  
  *Đề xuất mới · Đọc dữ liệu · D06.03 (Hóa học rang)* — Đọc trước: `B04.1.04` (Rang đậm có nhiều caffeine hơn? Đọc kỹ đơn vị trên bảng phân tích).  
  **Góc viết:** Theo dõi riêng từng hợp chất và tổng lượng trong cùng một nghiên cứu, ghi rõ nền mẫu để tránh suy thẳng ra độ chua khi uống.  
  **Tư liệu cần có:** Bảng phân tích theo mức rang, mã lô và cơ sở khối lượng.
- **`M04.1.04.02` · Cùng lượng caffeine, vì sao hai mẫu cà phê rang vẫn có thể đắng khác nhau?**  
  *Đề xuất mới · Giải thích · D06.03 (Hóa học rang)* — Đọc trước: `B04.1.04` (Rang đậm có nhiều caffeine hơn? Đọc kỹ đơn vị trên bảng phân tích).  
  **Góc viết:** Đặt điểm đắng của từng cốc cạnh dữ liệu về caffeine và những chất đắng khác, xác định bằng chứng còn thiếu để gán nguyên nhân.  
  **Tư liệu cần có:** Nghiên cứu kết hợp phép thử cảm quan và định lượng chất đắng trong cùng mẫu pha.
- **`M04.1.04.03` · Hạt rang xuất hiện dầu vài ngày sau khi mở túi, lượng dầu trong hạt có tăng không?**  
  *Đề xuất mới · Hồ sơ · D06.03 (Hóa học rang)* — Đọc trước: `B04.1.04` (Rang đậm có nhiều caffeine hơn? Đọc kỹ đơn vị trên bảng phân tích).  
  **Góc viết:** So ảnh bề mặt theo thời gian với phép đo lipid toàn hạt. Ghi riêng các điều kiện bảo quản thay vì dùng độ bóng để kết luận về thành phần.  
  **Tư liệu cần có:** Chuỗi ảnh cùng mẻ, kết quả phân tích lipid và nhật ký mở túi.

#### N04.1.05 · Theo dõi độ tươi từ lúc đóng gói đến lần pha cuối

*Neo bài nền:* `B04.1.05` — Degas cà phê là gì? Nghỉ hạt và bảo quản sau khi rang (*Đã có bản thảo*)

- **`M04.1.05.01` · Van một chiều và lớp màng của túi cà phê có cùng nhiệm vụ không?**  
  *Đề xuất mới · Giải thích · D06.09 (Sau rang)* — Đọc trước: `B04.1.05` (Degas cà phê là gì? Nghỉ hạt và bảo quản sau khi rang).  
  **Góc viết:** Vẽ đường đi của khí qua van, thân túi và mép hàn. Chỉ ra phần nào của bao bì được từng phép thử đánh giá.  
  **Tư liệu cần có:** Bản vẽ van, thông số màng và biên bản thử độ kín túi hoàn chỉnh.
- **`M04.1.05.02` · Làm lịch nếm để chọn ngày bắt đầu dùng một mẻ rang mới**  
  *Đề xuất mới · Thực hành · D06.09 (Sau rang)* — Đọc trước: `B04.1.05` (Degas cà phê là gì? Nghỉ hạt và bảo quản sau khi rang).  
  **Góc viết:** Chia sẵn các phần cùng mẻ, theo dõi cả khả năng pha ổn định và vị trong cốc ở từng lần mở mẫu.  
  **Tư liệu cần có:** Sổ ngày rang, mã túi, kết quả pha và phiếu nếm theo ngày.
- **`M04.1.05.03` · Xay trước khi gửi đi và xay ngay trước lúc pha, hương thay đổi thế nào?**  
  *Đề xuất mới · So sánh · D06.09 (Sau rang)* — Đọc trước: `B04.1.05` (Degas cà phê là gì? Nghỉ hạt và bảo quản sau khi rang).  
  **Góc viết:** So các cặp mẫu có cùng ngày rang và cùng lịch giao nhận. Tách ảnh hưởng của ngày xay khỏi tuổi hạt.  
  **Tư liệu cần có:** Mẫu ghép cặp, nhật ký xay, quy cách đóng gói và phiếu nếm mù.
- **`M04.1.05.04` · Túi chia liều để đông và túi mở hằng ngày, nên so lần pha nào?**  
  *Đề xuất mới · Tình huống · D06.09 (Sau rang)* — Đọc trước: `B04.1.05` (Degas cà phê là gì? Nghỉ hạt và bảo quản sau khi rang).  
  **Góc viết:** Lập lịch đối chiếu cùng ngày uống, số lần mở và tình trạng bao gói để nhận ra các yếu tố thay đổi cùng nhiệt độ.  
  **Tư liệu cần có:** Sơ đồ chia mẫu, sổ bảo quản, thời điểm mở và dữ liệu pha theo cùng công thức.

*Gợi ý tra nguồn của tuyến:* `R14` Roasting Conditions and Coffee Flavor: Multi-Study Empirical Investigation; `R23` Time-Resolved Gravimetric Method To Assess Degassing of Roasted Coffee.

[Xem 5 bài nền của tuyến 04.1](CAY-TUYEN-BAI.md#t04-1) · [Về chặng 04](#chang-04)

<a id="t04-2"></a>

### 04.2 · Đọc hồ sơ rang để tìm chỗ hai mẻ bắt đầu khác nhau

**Thợ rang và người phụ trách chất lượng xưởng** — Khi mẻ sau cho vị khác, nên đối chiếu dữ liệu máy, thao tác và mẫu hạt theo thứ tự nào?

- **Đích của tuyến:** Hai hồ sơ rang trên cùng trục thời gian có chú thích máy, đầu dò và sự kiện.
- **Ranh giới kiểm soát:** Phân biệt tín hiệu lỗi với khác biệt thực trong mẻ, cần dữ liệu gốc và kết quả nếm.
- **Quy mô:** 5 đầu bài nền + 18 đề xuất mới trong 5 nhánh.
- **Đọc chéo sang:** [Kiểm tra kết quả nếm và phản hồi cho nhà vườn](#t06-2)

#### N04.2.01 · Mốc nổ đầu và cách đọc thời gian phát triển

*Neo bài nền:* `B04.2.01` — Đọc một biểu đồ rang từ lúc nạp hạt đến khi xả mẻ (*Đề xuất*)

- **`M04.2.01.01` · Robusta nổ thưa, hai người cùng nghe sẽ đánh dấu tiếng nổ đầu ở đâu?**  
  *Đề xuất mới · Thực hành · D06.05 (Hồ sơ rang)* — Đọc trước: `B04.2.01` (Đọc một biểu đồ rang từ lúc nạp hạt đến khi xả mẻ).  
  **Góc viết:** Đặt hai lần đánh dấu độc lập lên bản ghi âm, ghi khoảng chưa chắc chắn khi tiếng nổ lẫn tiếng máy.  
  **Tư liệu cần có:** Âm thanh gốc đồng bộ với nhật ký mẻ và quy ước đánh dấu của từng người.
- **`M04.2.01.02` · Hai mẻ cùng tỷ lệ thời gian phát triển DTR có thể lệch nhau bao nhiêu giây?**  
  *Đề xuất mới · Đọc dữ liệu · D06.05 (Hồ sơ rang)* — Đọc trước: `B04.2.01` (Đọc một biểu đồ rang từ lúc nạp hạt đến khi xả mẻ).  
  **Góc viết:** Tính lại thời gian sau tiếng nổ đầu từ hai hồ sơ có tổng thời gian khác nhau. Xem tỷ lệ đổi thế nào nếu dịch mốc đánh dấu.  
  **Tư liệu cần có:** Hai nhật ký có giờ nạp, mốc nổ, giờ xả và bảng tính kiểm tra.
- **`M04.2.01.03` · Hai mẻ cùng màu cuối nhưng đến tiếng nổ đầu sớm muộn khác nhau, nếm thấy gì?**  
  *Đề xuất mới · So sánh · D06.05 (Hồ sơ rang)* — Đọc trước: `B04.2.01` (Đọc một biểu đồ rang từ lúc nạp hạt đến khi xả mẻ).  
  **Góc viết:** So một cặp cùng lô và cùng cách đo màu, ghi riêng thời gian trước và sau mốc nổ cùng kết quả nếm mù.  
  **Tư liệu cần có:** Hồ sơ các mẻ lặp, số đo màu và phiếu nếm ở cùng số ngày sau rang.
- **`M04.2.01.04` · Nhật ký kết thúc khi xả hạt, khác biệt trên khay nguội có bị bỏ sót?**  
  *Đề xuất mới · Tình huống · D06.06 (Vận hành lặp lại)* — Đọc trước: `B04.2.01` (Đọc một biểu đồ rang từ lúc nạp hạt đến khi xả mẻ).  
  **Góc viết:** Nối thời điểm xả với diễn biến nhiệt trên khay và mốc lấy mẫu để xem hai mẻ còn so được đến đâu.  
  **Tư liệu cần có:** Bản ghi làm nguội, vị trí đo, lượng hạt trên khay và mẫu đối chiếu.

#### N04.2.02 · Đọc đường khí và chuyển động của hạt trong máy rang

*Neo bài nền:* `B04.2.02` — Máy rang trống và máy rang tầng sôi đưa nhiệt đến hạt thế nào? (*Chờ W4*)

- **`M04.2.02.01` · Khí vào, khí ra và nhiệt khối hạt nằm ở đâu trên sơ đồ máy?**  
  *Phụ thuộc W4 · Hồ sơ · D06.04 (Thiết bị rang)* — Đọc trước: `B04.2.02` (Máy rang trống và máy rang tầng sôi đưa nhiệt đến hạt thế nào?).  
  **Góc viết:** Gắn tên từng kênh hiển thị với vị trí cảm biến thực tế, nhận diện các đường có tên giống nhau nhưng đo khác chỗ.  
  **Tư liệu cần có:** Bản vẽ của hãng, ảnh vị trí đầu dò và tên kênh trong tệp xuất.
- **`M04.2.02.02` · Hai máy cùng đặt quạt ở 50% có tạo cùng lưu lượng gió?**  
  *Phụ thuộc W4 · So sánh · D06.04 (Thiết bị rang)* — Đọc trước: `B04.2.02` (Máy rang trống và máy rang tầng sôi đưa nhiệt đến hạt thế nào?).  
  **Góc viết:** Tách lệnh điều khiển khỏi tốc độ quạt, chênh áp và lưu lượng đo được của từng hệ đường ống.  
  **Tư liệu cần có:** Đường đặc tính quạt, sơ đồ đường ống và biên bản đo tại xưởng.
- **`M04.2.02.03` · Hạt đi qua những vùng nào trong một vòng quay của trống rang?**  
  *Phụ thuộc W4 · Giải thích · D06.02 (Vật lý rang)* — Đọc trước: `B04.2.02` (Máy rang trống và máy rang tầng sôi đưa nhiệt đến hạt thế nào?).  
  **Góc viết:** Dùng hình cắt và hình ảnh chuyển động để phân tích thời gian tiếp xúc thành trống và luồng khí, ghi rõ phần chỉ quan sát được qua mô hình.  
  **Tư liệu cần có:** Sơ đồ cánh đảo, kích thước trống và nghiên cứu chuyển động hạt ở các mức tải.

#### N04.2.03 · Kiểm tra tín hiệu nhiệt trước khi kết luận mẻ bị lỗi

*Neo bài nền:* `B04.2.03` — Đường RoR đột ngột gãy khúc, mẻ rang có thực sự đổi nhịp? (*Đề xuất*)

- **`M04.2.03.01` · Cùng một tệp nhiệt độ, vì sao hai phần mềm vẽ đường RoR khác nhau?**  
  *Đề xuất mới · Đọc dữ liệu · D06.05 (Hồ sơ rang)* — Đọc trước: `B04.2.03` (Đường RoR đột ngột gãy khúc, mẻ rang có thực sự đổi nhịp?).  
  **Góc viết:** Tính lại tốc độ tăng nhiệt với từng khoảng lấy mẫu và cách làm mượt. Đối chiếu đoạn khác biệt với chuỗi số gốc.  
  **Tư liệu cần có:** Một tệp nhiệt thô, cài đặt hai phần mềm và bảng tính từng khoảng.
- **`M04.2.03.02` · Thay đầu dò xong, mốc nhiệt khi xả mẻ thay đổi dù màu và vị gần như cũ**  
  *Đề xuất mới · Tình huống · D06.04 (Thiết bị rang)* — Đọc trước: `B04.2.03` (Đường RoR đột ngột gãy khúc, mẻ rang có thực sự đổi nhịp?).  
  **Góc viết:** So vị trí, đường kính, độ đáp ứng và lịch kiểm tra đầu dò trước và sau khi thay để xác định phần hồ sơ cũ còn dùng được.  
  **Tư liệu cần có:** Thông số hai đầu dò, biên bản kỹ thuật và kết quả các mẻ đối chiếu.
- **`M04.2.03.03` · Điểm đổi chiều đầu mẻ có cho biết lúc lõi hạt bắt đầu nóng lên?**  
  *Đề xuất mới · Giải thích · D06.05 (Hồ sơ rang)* — Đọc trước: `B04.2.03` (Đường RoR đột ngột gãy khúc, mẻ rang có thực sự đổi nhịp?).  
  **Góc viết:** Đọc tín hiệu đầu dò khi nạp nhân và đối chiếu với nghiên cứu đo nhiệt trong hạt. Khoanh vùng điều đồ thị máy không trực tiếp thể hiện.  
  **Tư liệu cần có:** Đồ thị nhiệt đầu mẻ, sơ đồ cảm biến và nghiên cứu có phép đo độc lập.

#### N04.2.04 · Giữ chất lượng khi đổi ca và thay cỡ mẻ

*Neo bài nền:* `B04.2.04` — Mẻ đầu và mẻ thứ hai trong ca rang nên ghi gì để so được với nhau? (*Đề xuất*)

- **`M04.2.04.01` · Xưởng nên đặt khoảng theo dõi màu và hao hụt từ những mẻ nào?**  
  *Đề xuất mới · Đọc dữ liệu · D06.06 (Vận hành lặp lại)* — Đọc trước: `B04.2.04` (Mẻ đầu và mẻ thứ hai trong ca rang nên ghi gì để so được với nhau?).  
  **Góc viết:** Chọn chuỗi mẻ cùng lô đã được nếm đạt, tách sai số đo lặp khỏi độ dao động giữa mẻ trước khi lập bảng theo dõi.  
  **Tư liệu cần có:** Lịch sử các mẻ đã duyệt, số đo lặp trên cùng mẫu và tiêu chí sản phẩm.
- **`M04.2.04.02` · Mẻ sau giờ nghỉ trưa thường khác vị, nên so với mẻ nào trong ca?**  
  *Đề xuất mới · Tình huống · D06.06 (Vận hành lặp lại)* — Đọc trước: `B04.2.04` (Mẻ đầu và mẻ thứ hai trong ca rang nên ghi gì để so được với nhau?).  
  **Góc viết:** Ghép mẻ sau quãng nghỉ với mẻ chạy liên tiếp cùng lô và cỡ nạp, so trạng thái máy trước nạp qua nhiều ngày.  
  **Tư liệu cần có:** Lịch nghỉ, nhiệt ghi lúc chờ, thứ tự mẻ và kết quả nếm mù.
- **`M04.2.04.03` · Bàn giao một hồ sơ rang để người khác có thể làm lại**  
  *Đề xuất mới · Thực hành · D06.06 (Vận hành lặp lại)* — Đọc trước: `B04.2.04` (Mẻ đầu và mẻ thứ hai trong ca rang nên ghi gì để so được với nhau?).  
  **Góc viết:** Soạn phiếu có tên kênh đo, phiên bản cài đặt, mốc thao tác và mẫu đã duyệt. Nhờ người nhận thực hiện độc lập để phát hiện chỗ thiếu.  
  **Tư liệu cần có:** Tệp rang tham chiếu, phiếu bàn giao và ghi chú lần chạy của người nhận.
- **`M04.2.04.04` · Giảm một nửa khối lượng nạp, chỉ số nào còn so được với mẻ đầy?**  
  *Đề xuất mới · So sánh · D06.06 (Vận hành lặp lại)* — Đọc trước: `B04.2.04` (Mẻ đầu và mẻ thứ hai trong ca rang nên ghi gì để so được với nhau?).  
  **Góc viết:** Đặt độ ngập đầu dò, diễn biến nhiệt và kết quả trên hạt trong cùng bảng. Xác định phép đo phải thiết lập lại cho cỡ mẻ nhỏ.  
  **Tư liệu cần có:** Hai mức tải của cùng máy, vị trí đầu dò, dãy số đo màu và phiếu nếm.

#### N04.2.05 · Kiểm lại một nhận định về lỗi rang bằng mẫu đối chiếu

*Neo bài nền:* `B04.2.05` — Kỹ thuật rang Fine Robusta và cách nhận diện bốn lỗi rang phổ biến (*Đã có bản thảo*)

- **`M04.2.05.01` · Chấm đen ở đầu hạt và vệt sẫm trên mặt phẳng của hạt rang khác nhau thế nào?**  
  *Đề xuất mới · Hồ sơ · D06.07 (Lỗi rang)* — Đọc trước: `B04.2.05` (Kỹ thuật rang Fine Robusta và cách nhận diện bốn lỗi rang phổ biến).  
  **Góc viết:** Dựng bộ ảnh nhiều góc có vị trí vết sẫm và tỷ lệ gặp trong mẫu. Tách mô tả hình dạng khỏi giả thuyết về nguồn nhiệt.  
  **Tư liệu cần có:** Ảnh phóng đại có thước tỷ lệ, phiếu đếm và mẫu từ các mẻ khác nhau.
- **`M04.2.05.02` · Một ít hạt nhạt màu lẫn trong mẻ Robusta, có nên đổi cách rang cả lô?**  
  *Đề xuất mới · Tình huống · D06.07 (Lỗi rang)* — Đọc trước: `B04.2.05` (Kỹ thuật rang Fine Robusta và cách nhận diện bốn lỗi rang phổ biến).  
  **Góc viết:** So phần hạt nhạt với phần còn lại qua màu mặt cắt và cốc đối chiếu, quay về phiếu nhân nếu sai khác chỉ tập trung ở một nhóm hạt.  
  **Tư liệu cần có:** Mẫu tách theo màu, số cân từng phần, ảnh nhân gốc và kết quả nếm.
- **`M04.2.05.03` · Cốc có mùi đậu sống, làm sao kiểm tra giả thuyết rang thiếu phát triển?**  
  *Đề xuất mới · Thực hành · D06.07 (Lỗi rang)* — Đọc trước: `B04.2.05` (Kỹ thuật rang Fine Robusta và cách nhận diện bốn lỗi rang phổ biến).  
  **Góc viết:** Bố trí so sánh hai mẻ của cùng lô và hai cách pha, ghi trường hợp mùi chỉ xuất hiện ở một cách pha.  
  **Tư liệu cần có:** Mẫu rang đối chứng, dữ liệu chiết xuất và phiếu mô tả từng cốc được mã hóa.
- **`M04.2.05.04` · Một cốc bị chê “baked” có khác cốc để lâu mất hương không?**  
  *Đề xuất mới · So sánh · D06.07 (Lỗi rang)* — Đọc trước: `B04.2.05` (Kỹ thuật rang Fine Robusta và cách nhận diện bốn lỗi rang phổ biến).  
  **Góc viết:** So mẫu lưu mới mở và mẫu đã mở của từng mẻ, thử xem nhận xét nhạt hương đi cùng lịch rang hay điều kiện giữ hạt.  
  **Tư liệu cần có:** Các túi cùng mẻ có lịch mở khác nhau, nhật ký rang và phiếu nếm độc lập.

*Gợi ý tra nguồn của tuyến:* `R07` Heat and mass transfer model for a coffee roasting process; `R41` Consistency in Roasting.

[Xem 5 bài nền của tuyến 04.2](CAY-TUYEN-BAI.md#t04-2) · [Về chặng 04](#chang-04)

<a id="t04-3"></a>

### 04.3 · Chọn mục tiêu rang cho từng lô hạt

**Nhà rang thử mẫu và phát triển sản phẩm** — Từ một mẫu nhân, cần thử những gì trước khi chọn cách rang cho khách hàng?

- **Đích của tuyến:** Phiếu chọn mẻ theo mục đích rang mẫu, bán hạt hoặc pha tại quầy.
- **Ranh giới kiểm soát:** Tách mục tiêu đánh giá lô khỏi mục tiêu sản phẩm. Không sao chép thông số giữa hai máy.
- **Quy mô:** 5 đầu bài nền + 19 đề xuất mới trong 6 nhánh.
- **Đọc chéo sang:** [Pha phin từ một ly đến cả mẻ](#t05-1)

#### N04.3.01 · Đặt câu hỏi cho mẻ thử từ đặc tính nhân

*Neo bài nền:* `B04.3.01` — Nhận một lô nhân mới, nhà rang cần đọc gì trước mẻ thử? (*Đề xuất*)

- **`M04.3.01.01` · Chọn mẻ rang tham chiếu theo mật độ nhân, số trên phiếu nào so được với dữ liệu xưởng?**  
  *Đề xuất mới · Đọc dữ liệu · D06.01 (Nguyên liệu rang)* — Đọc trước: `B04.3.01` (Nhận một lô nhân mới, nhà rang cần đọc gì trước mẻ thử?).  
  **Góc viết:** Lọc kho hồ sơ cũ theo cách đo mật độ, cỡ hạt và độ ẩm để chọn mẻ gần nhất có thể dùng làm mốc thử.  
  **Tư liệu cần có:** Phương pháp đo của nhà cung cấp, dữ liệu nhận nhân và hồ sơ rang các lô trước.
- **`M04.3.01.02` · Một lô Robusta lẫn nhiều cỡ hạt, có đáng tách sàng trước khi rang?**  
  *Đề xuất mới · Thực hành · D06.01 (Nguyên liệu rang)* — Đọc trước: `B04.3.01` (Nhận một lô nhân mới, nhà rang cần đọc gì trước mẻ thử?).  
  **Góc viết:** So mẫu rang nguyên lô với phần tách theo cỡ, theo dõi độ phân tán màu và kết quả trong cốc để cân nhắc việc tách.  
  **Tư liệu cần có:** Tỷ lệ theo sàng, dữ liệu các lần rang thử cùng cỡ nạp và phiếu nếm.
- **`M04.3.01.03` · Mở bao cuối vụ, có dùng tiếp hồ sơ rang từ ngày nhận lô?**  
  *Đề xuất mới · Tình huống · D06.01 (Nguyên liệu rang)* — Đọc trước: `B04.3.01` (Nhận một lô nhân mới, nhà rang cần đọc gì trước mẻ thử?).  
  **Góc viết:** So những đặc tính nhân đo lại được với dữ liệu nhập kho và rang thử cạnh mẫu chuẩn của sản phẩm.  
  **Tư liệu cần có:** Phiếu nhân lúc nhận và lúc mở bao, lịch sử kho, hồ sơ mẻ và mẫu đích.

#### N04.3.02 · Giữ phép so lô công bằng khi rang mẫu

*Neo bài nền:* `B04.3.02` — Rang để chấm mẫu và rang để bán khác nhau ở điểm nào? (*Đề xuất*)

- **`M04.3.02.01` · Chỉ có một túi nhân nhỏ, nên dành bao nhiêu cho lần rang lại?**  
  *Đề xuất mới · Thực hành · D06.08 (Rang theo mục tiêu)* — Đọc trước: `B04.3.02` (Rang để chấm mẫu và rang để bán khác nhau ở điểm nào?).  
  **Góc viết:** Lập bảng phân bổ từ dung lượng máy, lượng cần nếm, phần hao dự kiến và mẫu dự phòng. Đánh dấu phép so không đủ nguyên liệu.  
  **Tư liệu cần có:** Khối lượng thực nhận, mức tải máy thử, quy định chuẩn bị mẫu và lịch sử hao hụt.
- **`M04.3.02.02` · Hai mẫu Fine Robusta có cần rang tới cùng màu hay chạy cùng chương trình?**  
  *Đề xuất mới · So sánh · D06.08 (Rang theo mục tiêu)* — Đọc trước: `B04.3.02` (Rang để chấm mẫu và rang để bán khác nhau ở điểm nào?).  
  **Góc viết:** Đặt hai mục tiêu kiểm tra cạnh nhau, một bên so đáp ứng của hạt với cùng cách rang, một bên so cốc ở mức màu gần nhau.  
  **Tư liệu cần có:** Cặp lô có hồ sơ nhân, hai cách bố trí thử, số đo màu và kết quả nếm.
- **`M04.3.02.03` · Mẫu được nếm tốt nhất luôn là mẫu rang cuối buổi, có nên đổi thứ tự?**  
  *Đề xuất mới · Tình huống · D06.08 (Rang theo mục tiêu)* — Đọc trước: `B04.3.02` (Rang để chấm mẫu và rang để bán khác nhau ở điểm nào?).  
  **Góc viết:** Đảo thứ tự ở lần đánh giá sau và giữ mã mẫu kín để xem thứ hạng còn đi cùng lô hay đi cùng vị trí trong phiên rang.  
  **Tư liệu cần có:** Lịch rang ít nhất hai thứ tự, mã đối chiếu và phiếu nếm độc lập.

#### N04.3.03 · Chuyển từ máy rang mẫu sang máy sản xuất

*Neo bài nền:* `B04.3.02` — Rang để chấm mẫu và rang để bán khác nhau ở điểm nào? (*Đề xuất*)

- **`M04.3.03.01` · Máy mẫu đo khí vào, máy xưởng đo nhiệt khối hạt, chuyển dữ liệu nào sang được?**  
  *Đề xuất mới · Hồ sơ · D06.04 (Thiết bị rang)* — Đọc trước: `B04.3.02` (Rang để chấm mẫu và rang để bán khác nhau ở điểm nào?).  
  **Góc viết:** Lập bảng đối chiếu các kênh đo và những mốc có thể quan sát trên cả hai máy. Để trống các giá trị chưa có cách đối chiếu.  
  **Tư liệu cần có:** Sơ đồ đo trên hai máy, bản ghi đã chú giải và mẫu hạt ở các mốc chung.
- **`M04.3.03.02` · Làm sao chuyển hương vị của một mẻ mẫu được chọn thành yêu cầu cho xưởng?**  
  *Đề xuất mới · Thực hành · D06.08 (Rang theo mục tiêu)* — Đọc trước: `B04.3.02` (Rang để chấm mẫu và rang để bán khác nhau ở điểm nào?).  
  **Góc viết:** Từ cốc đã duyệt, viết phiếu nêu hương cần giữ, dấu hiệu không chấp nhận, cách pha đối chiếu và tiêu chí thử lại.  
  **Tư liệu cần có:** Mẫu được bên mua duyệt, ghi chú cảm quan và cách phục vụ dự kiến.
- **`M04.3.03.03` · Mẻ sản xuất đầu tiên giống mẫu, xưởng đã có thể chốt hồ sơ chưa?**  
  *Đề xuất mới · Tình huống · D06.06 (Vận hành lặp lại)* — Đọc trước: `B04.3.02` (Rang để chấm mẫu và rang để bán khác nhau ở điểm nào?).  
  **Góc viết:** Đánh giá riêng độ gần với mẫu duyệt và độ dao động của những lần làm lại ở quy mô sản xuất.  
  **Tư liệu cần có:** Chuỗi mẻ sản xuất cùng lô, mẫu duyệt và kết quả kiểm tra qua các ca.

#### N04.3.04 · Thiết kế vị Robusta cho từng cách uống

*Neo bài nền:* `B04.3.03` — Cùng một lô hạt cho phin, espresso và pha lọc, thử vị ra sao? (*Đề xuất*)

- **`M04.3.04.01` · Chọn mẻ Robusta cho phin đen đá, nếm cốt hay nếm ly đã tan đá?**  
  *Đề xuất mới · Thực hành · D06.08 (Rang theo mục tiêu)* — Đọc trước: `B04.3.03` (Cùng một lô hạt cho phin, espresso và pha lọc, thử vị ra sao?).  
  **Góc viết:** Chấm cùng các mẻ ở dạng cốt và khi phục vụ theo một mức pha loãng đã cân. Tìm lúc thứ tự ưa thích thay đổi.  
  **Tư liệu cần có:** Mã mẻ, khối lượng cốt và lượng nước đá đã tan, phiếu nếm ở hai thời điểm.
- **`M04.3.04.02` · Quán muốn một loại hạt cho cả espresso đen lẫn pha sữa, chọn mẻ nào?**  
  *Đề xuất mới · So sánh · D06.08 (Rang theo mục tiêu)* — Đọc trước: `B04.3.03` (Cùng một lô hạt cho phin, espresso và pha lọc, thử vị ra sao?).  
  **Góc viết:** Đặt kết quả hai cách phục vụ trên cùng phiếu. Xác định phẩm chất nào cần giữ cho cả hai và mức đánh đổi quán chấp nhận.  
  **Tư liệu cần có:** Dãy mẫu rang cùng lô, hai công thức chuẩn của quán và phiếu nếm theo món.
- **`M04.3.04.03` · Đổi mức rang khi pha lọc, nên giữ cỡ xay hay giữ nồng độ cốc?**  
  *Đề xuất mới · Đọc dữ liệu · D06.08 (Rang theo mục tiêu)* — Đọc trước: `B04.3.03` (Cùng một lô hạt cho phin, espresso và pha lọc, thử vị ra sao?).  
  **Góc viết:** So kết quả khi giữ nguyên công thức với khi điều chỉnh để gần cùng nồng độ. Ghi các biến khác đã đổi theo ở từng lượt.  
  **Tư liệu cần có:** Phiếu mẻ, khối lượng đồ uống, số đo TDS và nhận xét nếm theo từng cách thử.
- **`M04.3.04.04` · Một lô Robusta có hương trái cây, rang thế nào để biết hương còn nhận ra trong ly?**  
  *Đề xuất mới · Tình huống · D06.08 (Rang theo mục tiêu)* — Đọc trước: `B04.3.03` (Cùng một lô hạt cho phin, espresso và pha lọc, thử vị ra sao?).  
  **Góc viết:** Đặt trước mô tả cần kiểm, nếm mù các phiên bản rang và xem mô tả nào lặp lại khi pha theo công thức bán.  
  **Tư liệu cần có:** Mẫu cùng lô, biểu đồ rang, số đo màu và ghi nhận độc lập trước khi mở mã.

#### N04.3.05 · Kiểm tra độ đồng đều của cà phê phối trộn

*Neo bài nền:* `B04.3.04` — Một mẻ phối trộn nên rang chung hay rang từng thành phần? (*Đề xuất*)

- **`M04.3.05.01` · Phối 70% Robusta trước rang, sau rang tỷ lệ còn bao nhiêu?**  
  *Đề xuất mới · Đọc dữ liệu · D06.08 (Rang theo mục tiêu)* — Đọc trước: `B04.3.04` (Một mẻ phối trộn nên rang chung hay rang từng thành phần?).  
  **Góc viết:** Tính tỷ lệ thành phẩm bằng số cân của từng thành phần rang riêng. Nêu giới hạn khi dùng phép tính này để ước lượng cho mẻ rang chung.  
  **Tư liệu cần có:** Khối lượng nạp và xả từng thành phần, tỷ lệ phối và sai số cân.
- **`M04.3.05.02` · Những túi đầu và cuối một mẻ phối sau rang có giống nhau không?**  
  *Đề xuất mới · Thực hành · D06.08 (Rang theo mục tiêu)* — Đọc trước: `B04.3.04` (Một mẻ phối trộn nên rang chung hay rang từng thành phần?).  
  **Góc viết:** Theo thứ tự đóng gói, so tỷ lệ thành phần khi có cách nhận diện đáng tin và đối chiếu vị từng phần.  
  **Tư liệu cần có:** Mẫu theo vị trí đóng gói, cách nhận diện đã kiểm chứng và kết quả nếm mã hóa.
- **`M04.3.05.03` · Thay một thành phần hết vụ, cần rang thử riêng hay nếm cả hỗn hợp trước?**  
  *Đề xuất mới · Tình huống · D06.08 (Rang theo mục tiêu)* — Đọc trước: `B04.3.04` (Một mẻ phối trộn nên rang chung hay rang từng thành phần?).  
  **Góc viết:** Giữ các thành phần còn lại và tỷ lệ phối, so mẫu thay thế ở dạng riêng rồi đặt lại vào hỗn hợp để quyết định nhận lô.  
  **Tư liệu cần có:** Mẫu của vụ cũ và mới, công thức phối, hồ sơ rang và tiêu chí hương của sản phẩm.

#### N04.3.06 · Đối chiếu mẻ rang decaf với đúng mẫu

*Neo bài nền:* `B04.3.05` — Màu nhân decaf ban đầu có làm lệch cách đọc màu rang? (*Đề xuất*)

- **`M04.3.06.01` · Cùng tên vùng và giống, hai mẫu trước và sau khử caffeine có thực sự cùng nguồn?**  
  *Đề xuất mới · Hồ sơ · D06.01 (Nguyên liệu rang)* — Đọc trước: `B04.3.05` (Màu nhân decaf ban đầu có làm lệch cách đọc màu rang?).  
  **Góc viết:** Truy mã chia lô, thời điểm xử lý và điều kiện lưu kho để biết có thể dùng mẫu nào làm đối chứng khi rang.  
  **Tư liệu cần có:** Biên bản tách lô, thẻ mẫu từ cơ sở khử caffeine và số đo nhân trước rang.
- **`M04.3.06.02` · Cùng màu bột, decaf và mẫu chưa khử caffeine có hao khối lượng như nhau không?**  
  *Đề xuất mới · So sánh · D06.08 (Rang theo mục tiêu)* — Đọc trước: `B04.3.05` (Màu nhân decaf ban đầu có làm lệch cách đọc màu rang?).  
  **Góc viết:** So số cân và độ ẩm ban đầu của cặp mẫu chung nguồn, ghi rõ những thay đổi trong cách rang để đạt mức màu tương đương.  
  **Tư liệu cần có:** Hai phiếu nhân, số đo màu cùng thang và bảng cân các lần rang thử.
- **`M04.3.06.03` · Cốc decaf bị chê nhạt, khi nào nhà rang nên thử lại mẻ thay vì đổi công thức pha?**  
  *Đề xuất mới · Tình huống · D06.08 (Rang theo mục tiêu)* — Đọc trước: `B04.3.05` (Màu nhân decaf ban đầu có làm lệch cách đọc màu rang?).  
  **Góc viết:** Kiểm tra nồng độ và cách pha trên cùng mẻ trước, sau đó đối chiếu một phiên bản rang khác của chính lô decaf ấy.  
  **Tư liệu cần có:** Nhật ký pha có đo nồng độ, các mẻ decaf cùng lô và phiếu nếm theo mã.

*Gợi ý tra nguồn của tuyến:* `R14` Roasting Conditions and Coffee Flavor: Multi-Study Empirical Investigation; `R15` Common roasting defects in coffee.

[Xem 5 bài nền của tuyến 04.3](CAY-TUYEN-BAI.md#t04-3) · [Về chặng 04](#chang-04)

<a id="chang-05"></a>

## 05 · Pha chế & Chiết xuất

*8 tuyến · 30 nhánh · 38 bài nền + 99 đề xuất bổ sung = 137 đầu bài.*

<a id="t05-1"></a>

### 05.1 · Pha phin từ một ly đến cả mẻ

**Người pha tại nhà và quán phin** — Làm sao giữ được độ đậm mong muốn khi đổi cỡ phin hoặc thêm sữa và đá?

- **Đích của tuyến:** Thẻ pha phin ghi lượng cốt, nước, đá và số phần phục vụ.
- **Ranh giới kiểm soát:** Tách lượng nước vào với lượng cốt ra. Phân biệt thử trên một loại phin với công thức dùng chung.
- **Quy mô:** 4 đầu bài nền + 13 đề xuất mới trong 4 nhánh.
- **Đọc chéo sang:** [Giữ vị cà phê trong những ly có sữa và kem](#t05-2)

#### N05.1.01 · Chuyện gì xảy ra dưới nắp gài?

*Neo bài nền:* `B05.1.02` — Cách pha cà phê phin và chỉnh khi nước chảy nhanh hoặc bị tắc (*Đã có bản thảo*)

- **`M05.1.01.01` · Hứng riêng đầu, giữa và cuối dòng cà phê phin**  
  *Đề xuất mới · Thực hành · D08.05 (Phin Việt Nam)* — Đọc trước: `B05.1.02` (Cách pha cà phê phin và chỉnh khi nước chảy nhanh hoặc bị tắc).  
  **Góc viết:** Cho người đọc ghép lại các phần cốt để thử xem phần nào làm đổi vị cả ly.  
  **Tư liệu cần có:** Sổ cân từng phần, mẫu nguyên ly đối chiếu và ghi chú nếm giấu tên.
- **`M05.1.01.02` · Nắp gài nổi lên giữa chừng, dòng phin thay đổi lúc nào?**  
  *Đề xuất mới · Tình huống · D08.05 (Phin Việt Nam)* — Đọc trước: `B05.1.02` (Cách pha cà phê phin và chỉnh khi nước chảy nhanh hoặc bị tắc).  
  **Góc viết:** Đánh dấu lúc nắp dịch chuyển trên đồ thị lượng cốt thu được. Tách dấu hiệu nhìn thấy khỏi giả thuyết về nguyên nhân.  
  **Tư liệu cần có:** Video nhìn ngang phin, số cân theo thời gian và lần pha nắp đứng yên.
- **`M05.1.01.03` · Ủ bột từ đáy hay rót nước từ trên mặt phin?**  
  *Đề xuất mới · So sánh · D08.05 (Phin Việt Nam)* — Đọc trước: `B05.1.02` (Cách pha cà phê phin và chỉnh khi nước chảy nhanh hoặc bị tắc).  
  **Góc viết:** So độ ướt của lớp bột và lượng nước còn ở đĩa sau khi ủ. Tính cả phần nước chưa đi vào phin.  
  **Tư liệu cần có:** Ảnh mặt cắt hai mẫu thử, cân nước trước và sau ủ, phiếu nếm.
- **`M05.1.01.04` · Làm sao biết phin chảy đều suốt mẻ hay chỉ đều lúc đầu?**  
  *Đề xuất mới · Đọc dữ liệu · D08.05 (Phin Việt Nam)* — Đọc trước: `B05.1.02` (Cách pha cà phê phin và chỉnh khi nước chảy nhanh hoặc bị tắc).  
  **Góc viết:** Vẽ đường khối lượng theo thời gian của nhiều lần pha. Tìm đoạn làm các lần pha tách xa nhau nhất.  
  **Tư liệu cần có:** Bản ghi từ cân, cùng một phin và một lô bột qua nhiều lần lặp.

#### N05.1.02 · Chọn và kiểm tra chiếc phin đang dùng

*Neo bài nền:* `B05.1.02` — Cách pha cà phê phin và chỉnh khi nước chảy nhanh hoặc bị tắc (*Đã có bản thảo*)

- **`M05.1.02.01` · Đọc chiếc phin qua lỗ đáy, đĩa lọc và vành đỡ**  
  *Đề xuất mới · Hồ sơ · D08.07 (Thiết bị pha)* — Đọc trước: `B05.1.02` (Cách pha cà phê phin và chỉnh khi nước chảy nhanh hoặc bị tắc).  
  **Góc viết:** Vẽ mặt cắt từ vật thật. Chỉ chỗ cần đo khi mua đĩa lọc hoặc nắp gài thay thế.  
  **Tư liệu cần có:** Ảnh tháo rời có thước tỷ lệ và bản kích thước từ nhà sản xuất.
- **`M05.1.02.02` · Phin nhôm và phin inox giữ nhiệt ra sao khi pha?**  
  *Đề xuất mới · So sánh · D08.05 (Phin Việt Nam)* — Đọc trước: `B05.1.02` (Cách pha cà phê phin và chỉnh khi nước chảy nhanh hoặc bị tắc).  
  **Góc viết:** So đường nhiệt ở cùng vị trí trong hai phin. Ghi rõ độ dày và hình dáng nếu không tìm được cặp tương đương.  
  **Tư liệu cần có:** Thông tin vật liệu, kích thước, khối lượng phin và nhật ký nhiệt.
- **`M05.1.02.03` · Cà phê rỉ ra ngoài miệng ly khi đặt phin lên trên**  
  *Đề xuất mới · Tình huống · D08.05 (Phin Việt Nam)* — Đọc trước: `B05.1.02` (Cách pha cà phê phin và chỉnh khi nước chảy nhanh hoặc bị tắc).  
  **Góc viết:** Dùng ảnh nhìn từ đáy để nhận diện đường nước đi qua mép đĩa, khe lắp hay thành ly.  
  **Tư liệu cần có:** Ảnh vệt nước, số đo miệng ly và thử chéo cùng phin trên các loại ly.

#### N05.1.03 · Chia một mẻ cốt thành nhiều ly

*Neo bài nền:* `B05.1.03` — Đổi từ phin nhỏ sang phin lớn, có thể nhân thẳng công thức? (*Đề xuất*)

- **`M05.1.03.01` · Pha cả khay bằng phin nhỏ hay dùng chung một phin lớn?**  
  *Đề xuất mới · So sánh · D08.05 (Phin Việt Nam)* — Đọc trước: `B05.1.03` (Đổi từ phin nhỏ sang phin lớn, có thể nhân thẳng công thức?).  
  **Góc viết:** Lập bảng so thời gian phục vụ và độ khác biệt giữa các ly trong cùng lượt khách.  
  **Tư liệu cần có:** Sơ đồ bố trí quầy, giờ hoàn tất từng ly, cân và phiếu nếm từng phần.
- **`M05.1.03.02` · Chia bình cốt phin sao cho ly đầu và ly cuối giống nhau?**  
  *Đề xuất mới · Thực hành · D08.05 (Phin Việt Nam)* — Đọc trước: `B05.1.03` (Đổi từ phin nhỏ sang phin lớn, có thể nhân thẳng công thức?).  
  **Góc viết:** Đối chiếu hai cách chia bình qua thứ tự rót, khối lượng và vị của từng phần.  
  **Tư liệu cần có:** Hai mẻ tương ứng, cốc có mã và kết quả đo nồng độ từng ly.
- **`M05.1.03.03` · Một mẻ phin phải pha cả đen nóng lẫn đen đá**  
  *Đề xuất mới · Tình huống · D08.05 (Phin Việt Nam)* — Đọc trước: `B05.1.03` (Đổi từ phin nhỏ sang phin lớn, có thể nhân thẳng công thức?).  
  **Góc viết:** Tính ngược lượng cốt cần dành cho từng loại ly trước khi chia phần và thêm nước.  
  **Tư liệu cần có:** Phiếu gọi món, số cân cốt thực thu và thử nếm theo cách phục vụ.

#### N05.1.04 · Từ cốt phin đến ly đá mang đi

*Neo bài nền:* `B05.1.02` — Cách pha cà phê phin và chỉnh khi nước chảy nhanh hoặc bị tắc (*Đã có bản thảo*)

- **`M05.1.04.01` · Đen đá lắc và đen đá khuấy khác nhau ở ngụm đầu thế nào?**  
  *Đề xuất mới · So sánh · D08.05 (Phin Việt Nam)* — Đọc trước: `B05.1.02` (Cách pha cà phê phin và chỉnh khi nước chảy nhanh hoặc bị tắc).  
  **Góc viết:** Đặt lớp bọt, độ lạnh và mức pha loãng ngay sau khi pha bên cạnh cảm giác của người uống.  
  **Tư liệu cần có:** Cùng mẻ cốt và loại đá, ảnh mặt ly, nhiệt kế và số cân phần đá còn lại.
- **`M05.1.04.02` · Pha đen đá bằng cách cho phin nhỏ giọt thẳng lên đá**  
  *Đề xuất mới · Thực hành · D08.05 (Phin Việt Nam)* — Đọc trước: `B05.1.02` (Cách pha cà phê phin và chỉnh khi nước chảy nhanh hoặc bị tắc).  
  **Góc viết:** Đối chiếu với cách chờ phin chảy xong mới thêm đá. Theo dõi diễn biến nhiệt trong lúc hứng cốt.  
  **Tư liệu cần có:** Hai ly có cùng khối lượng đầu vào, nhật ký nhiệt và lượng dịch lúc phục vụ.
- **`M05.1.04.03` · Cà phê sữa mang đi thay đổi thế nào trên đường giao?**  
  *Đề xuất mới · Tình huống · D08.06 (Sữa và đồ uống)* — Đọc trước: `B05.1.04` (Tỷ lệ pha cà phê sữa đá theo khối lượng cốt, sữa đặc và đá).  
  **Góc viết:** So một ly để tại quán với ly đi cùng người giao. Tách tác động của thời gian khỏi chuyển động và bao gói.  
  **Tư liệu cần có:** Lịch giao thử, loại ly, nắp, ảnh trước và sau chuyến đi, mẫu đối chiếu.

*Gợi ý tra nguồn của tuyến:* `BS035` How to Make Vietnamese Coffee with a Phin Filter; `BS036` Cách pha cà phê phin nguyên chất đậm vị.

[Xem 4 bài nền của tuyến 05.1](CAY-TUYEN-BAI.md#t05-1) · [Về chặng 05](#chang-05)

<a id="t05-2"></a>

### 05.2 · Giữ vị cà phê trong những ly có sữa và kem

**Người pha đồ uống có sữa** — Khi nào phần sữa hoặc kem làm thay đổi vị và kết cấu của cả ly?

- **Đích của tuyến:** Phiếu thử cùng cốt với nhiều nền sữa và cách phục vụ.
- **Ranh giới kiểm soát:** Ghi định lượng cùng diễn biến kết cấu. Điều kiện vệ sinh và an toàn đồ uống cần người duyệt riêng.
- **Quy mô:** 5 đầu bài nền + 12 đề xuất mới trong 4 nhánh.
- **Đọc chéo sang:** [Giữ chất lượng đồ uống qua từng ca làm](#t05-7)

#### N05.2.01 · Khi kem mặn gặp cà phê

*Neo bài nền:* `B05.2.02` — Cách pha cà phê muối với phin nhỏ và lớp kem mặn vừa (*Đã có bản thảo*)

- **`M05.2.01.01` · Cà phê muối uống qua nắp, ống hút hay trực tiếp từ miệng ly?**  
  *Đề xuất mới · So sánh · D08.06 (Sữa và đồ uống)* — Đọc trước: `B05.2.02` (Cách pha cà phê muối với phin nhỏ và lớp kem mặn vừa).  
  **Góc viết:** Xem người uống lấy được bao nhiêu kem và cốt trong từng ngụm khi đổi cách uống.  
  **Tư liệu cần có:** Ly trong suốt, video ngang mặt ly, phiếu nếm theo thứ tự ngụm.
- **`M05.2.01.02` · Một ca kem mặn đánh bông chia được bao nhiêu ly?**  
  *Đề xuất mới · Đọc dữ liệu · D08.06 (Sữa và đồ uống)* — Đọc trước: `B05.2.02` (Cách pha cà phê muối với phin nhỏ và lớp kem mặn vừa).  
  **Góc viết:** Đối chiếu khối lượng và thể tích trước và sau đánh. Dùng kết quả để kiểm tra cách chia kem bằng muỗng.  
  **Tư liệu cần có:** Ca đong, cân, phiếu chia phần của nhiều mẻ kem.
- **`M05.2.01.03` · Kem mặn vừa rót đã loang xuống lớp cà phê đá**  
  *Đề xuất mới · Tình huống · D08.06 (Sữa và đồ uống)* — Đọc trước: `B05.2.02` (Cách pha cà phê muối với phin nhỏ và lớp kem mặn vừa).  
  **Góc viết:** Đọc ảnh mặt phân lớp khi thay vị trí rót và cách xếp đá, giữ cùng mẻ kem.  
  **Tư liệu cần có:** Chuỗi ảnh theo thời gian, nhiệt độ hai phần và lượng kem mỗi ly.

#### N05.2.02 · Bạc xỉu và những ly lấy sữa làm chủ vị

*Neo bài nền:* `B05.2.01` — Cùng một cốt cà phê, đổi sữa hay thêm kem làm ly khác đi thế nào? (*Đề xuất*)

- **`M05.2.02.01` · Pha bạc xỉu từ phần sữa rồi tìm lượng cà phê vừa miệng**  
  *Đề xuất mới · Thực hành · D08.06 (Sữa và đồ uống)* — Đọc trước: `B05.2.01` (Cùng một cốt cà phê, đổi sữa hay thêm kem làm ly khác đi thế nào?).  
  **Góc viết:** Dùng một nền sữa cố định để thử các lượng cốt. Kết thúc bằng phiếu công thức riêng cho bạc xỉu.  
  **Tư liệu cần có:** Công thức có xuất xứ, các ly thử có mã, cân từng nguyên liệu.
- **`M05.2.02.02` · Sữa đặc, sữa tươi và sữa cô đặc khác nhau ở đâu trên nhãn?**  
  *Đề xuất mới · So sánh · D08.06 (Sữa và đồ uống)* — Đọc trước: `B05.2.01` (Cùng một cốt cà phê, đổi sữa hay thêm kem làm ly khác đi thế nào?).  
  **Góc viết:** Chú giải tên sản phẩm và thành phần của từng hộp. Tách loại sữa khỏi lượng đường do người pha thêm.  
  **Tư liệu cần có:** Nhãn nguyên vẹn của từng mẫu và tài liệu thành phần từ nhà sản xuất.
- **`M05.2.02.03` · Sữa đặc còn đọng dưới đáy mà ly cà phê đã quá ngọt**  
  *Đề xuất mới · Tình huống · D08.06 (Sữa và đồ uống)* — Đọc trước: `B05.2.01` (Cùng một cốt cà phê, đổi sữa hay thêm kem làm ly khác đi thế nào?).  
  **Góc viết:** Theo vệt sữa trong ly khi thay thứ tự pha và khuấy. So các ngụm lúc đầu và gần cuối ly.  
  **Tư liệu cần có:** Video thao tác, ảnh đáy ly, cùng công thức thử theo các thứ tự khác nhau.
- **`M05.2.02.04` · Đổi cốt phin sang espresso trong bạc xỉu, nên giữ gì giống nhau?**  
  *Đề xuất mới · So sánh · D08.06 (Sữa và đồ uống)* — Đọc trước: `B05.2.01` (Cùng một cốt cà phê, đổi sữa hay thêm kem làm ly khác đi thế nào?).  
  **Góc viết:** So hai cặp ly, một cặp giữ lượng cốt và một cặp giữ lượng chất hòa tan ước tính. Đặt tên rõ từng phép so.  
  **Tư liệu cần có:** Số cân, số đo nồng độ cốt trước khi pha sữa và phiếu nếm giấu tên.

#### N05.2.03 · Đọc kết cấu sữa qua ca đánh và mặt tách

*Neo bài nền:* `B05.2.04` — Vì sao bọt sữa nổi thành mảng khi rót latte? (*Đề xuất*)

- **`M05.2.03.01` · Đo độ nở của sữa bằng vạch ca có đáng tin?**  
  *Đề xuất mới · Thực hành · D08.06 (Sữa và đồ uống)* — Đọc trước: `B05.2.04` (Vì sao bọt sữa nổi thành mảng khi rót latte?).  
  **Góc viết:** Đánh dấu mực sữa ở các thời điểm và kiểm tra sai khác khi ca có thành loe.  
  **Tư liệu cần có:** Ca đã kiểm dung tích từng vạch, ảnh ngang ca, cân trước và sau đánh.
- **`M05.2.03.02` · Rót hai ly latte từ một ca, vì sao ly sau nhiều bọt hơn?**  
  *Đề xuất mới · Tình huống · D08.06 (Sữa và đồ uống)* — Đọc trước: `B05.2.04` (Vì sao bọt sữa nổi thành mảng khi rót latte?).  
  **Góc viết:** Theo đường đi của sữa và bọt khi chia ca. So thứ tự rót với chiều dày bọt từng tách.  
  **Tư liệu cần có:** Video chia ca, ảnh mặt cắt của tách trong và khối lượng từng phần.
- **`M05.2.03.03` · Cùng một lượng sữa, lòng tách rộng hay hẹp làm hình latte đổi ra sao?**  
  *Đề xuất mới · So sánh · D08.06 (Sữa và đồ uống)* — Đọc trước: `B05.2.04` (Vì sao bọt sữa nổi thành mảng khi rót latte?).  
  **Góc viết:** Thử một mẫu hình đơn giản trên các tách cùng dung tích. Phân biệt kích thước hình với lượng sữa đã rót.  
  **Tư liệu cần có:** Kích thước trong lòng tách, ảnh từ trên xuống và video cùng người rót.

#### N05.2.04 · Khi nền sữa và cốt cà phê không hòa vào nhau

*Neo bài nền:* `B05.2.05` — Đổi sang sữa thực vật, nên so vị và bọt thế nào? (*Đề xuất*)

- **`M05.2.04.01` · Sữa yến mạch lợn cợn khi thêm cà phê, ghi nhận gì trước khi đổi hộp?**  
  *Đề xuất mới · Tình huống · D08.06 (Sữa và đồ uống)* — Đọc trước: `B05.2.05` (Đổi sang sữa thực vật, nên so vị và bọt thế nào?).  
  **Góc viết:** Dùng ảnh để mô tả mức tách lớp theo nhiệt độ và thứ tự phối. Giữ kết luận trong phạm vi cặp sản phẩm được thử.  
  **Tư liệu cần có:** Nhãn lô, tài liệu ứng dụng của hãng và ảnh các ly đối chiếu.
- **`M05.2.04.02` · Chữ “barista” trên hộp sữa hạt hứa hẹn điều gì?**  
  *Đề xuất mới · Hồ sơ · D08.06 (Sữa và đồ uống)* — Đọc trước: `B05.2.05` (Đổi sang sữa thực vật, nên so vị và bọt thế nào?).  
  **Góc viết:** Đặt từng tuyên bố về pha chế cạnh phép thử phù hợp. Phân biệt mô tả trên bao bì với kết quả thử độc lập.  
  **Tư liệu cần có:** Hai phiên bản cùng dòng sản phẩm, bản công bố và thử rót giấu nhãn.

*Gợi ý tra nguồn của tuyến:* `BS042` Production of milk foams by steam injection; `BS043` Effects of steam injection conditions on cappuccino nutritional profile.

[Xem 5 bài nền của tuyến 05.2](CAY-TUYEN-BAI.md#t05-2) · [Về chặng 05](#chang-05)

<a id="t05-3"></a>

### 05.3 · Tìm nguyên nhân khi cùng túi hạt lại pha ra hai vị

**Người pha muốn kiểm tra bằng phép đo** — Nên kiểm tra nước, bột xay và dịch pha ra sao để giải thích khác biệt giữa hai ly?

- **Đích của tuyến:** Cây chẩn đoán từ nước và bột đến phép đo trong cốc.
- **Ranh giới kiểm soát:** Tách khoáng của nước, nồng độ đồ uống, hiệu suất và cường độ cảm nhận.
- **Quy mô:** 7 đầu bài nền + 19 đề xuất mới trong 6 nhánh.
- **Đọc chéo sang:** [Gọi tên điều mình nếm thấy](#t06-1)

#### N05.3.01 · Từ nguồn nước đến vị trong cốc

*Neo bài nền:* `B05.3.01` — Nước pha cà phê: phân biệt TDS, độ cứng, độ kiềm và cách đọc nhãn (*Đã có bản thảo*)

- **`M05.3.01.01` · Thử mù hai nguồn nước cùng TDS, kết quả có lặp lại khi đổi thứ tự?**  
  *Đề xuất mới · So sánh · D07.02 (Nước pha)* — Đọc trước: `B05.3.01` (Nước pha cà phê: phân biệt TDS, độ cứng, độ kiềm và cách đọc nhãn).  
  **Góc viết:** Đảo thứ tự phục vụ, giấu tên nguồn nước rồi so mức nhất quán của từng người qua các lượt đánh giá.  
  **Tư liệu cần có:** Hai phiếu nước, nhật ký pha và phiếu nếm mã hóa qua các lượt.
- **`M05.3.01.02` · Độ cứng ghi theo CaCO₃, còn nhãn chỉ có canxi và magiê**  
  *Đề xuất mới · Đọc dữ liệu · D07.02 (Nước pha)* — Đọc trước: `B05.3.01` (Nước pha cà phê: phân biệt TDS, độ cứng, độ kiềm và cách đọc nhãn).  
  **Góc viết:** Dẫn người đọc qua phép quy đổi đơn vị và thử đối chiếu kết quả tính với phép đo trực tiếp.  
  **Tư liệu cần có:** Tài liệu phương pháp tính độ cứng, nhãn nguồn nước và phiếu đo cùng mẫu.
- **`M05.3.01.03` · Pha cà phê khi đi xa, làm sao tìm được nước gần giống ở nhà?**  
  *Đề xuất mới · Tình huống · D07.02 (Nước pha)* — Đọc trước: `B05.3.01` (Nước pha cà phê: phân biệt TDS, độ cứng, độ kiềm và cách đọc nhãn).  
  **Góc viết:** Lập phiếu đối chiếu nguồn nước theo các chỉ tiêu có thể tra ở cả hai nơi. Ghi lại khác biệt còn bỏ ngỏ.  
  **Tư liệu cần có:** Hồ sơ nước tại nhà và điểm đến, mẫu thử cùng hạt và dụng cụ.

#### N05.3.02 · Cùng một nấc xay, bột trong cối có giống nhau?

*Neo bài nền:* `B05.3.03` — Chỉnh cỡ xay cà phê thế nào cho phin, Cold Brew và Espresso? (*Đã có bản thảo*)

- **`M05.3.02.01` · Trải bột lên giấy hay dùng rây để so hai lần xay?**  
  *Đề xuất mới · Thực hành · D07.01 (Vật lý xay)* — Đọc trước: `B05.3.03` (Chỉnh cỡ xay cà phê thế nào cho phin, Cold Brew và Espresso?).  
  **Góc viết:** Đối chiếu điều nhìn thấy trên ảnh với tỷ lệ khối lượng qua từng rây. Nêu giới hạn của cách đo hạt không đều hình.  
  **Tư liệu cần có:** Bộ rây có cỡ lỗ xác định, thước chuẩn ảnh và mẫu chia từ cùng mẻ xay.
- **`M05.3.02.02` · Đọc biểu đồ phân bố cỡ bột có hai đỉnh**  
  *Đề xuất mới · Đọc dữ liệu · D07.01 (Vật lý xay)* — Đọc trước: `B05.3.03` (Chỉnh cỡ xay cà phê thế nào cho phin, Cold Brew và Espresso?).  
  **Góc viết:** Giải thích trục ngang, trục dọc và cách tính tỷ lệ theo số hạt hay thể tích trước khi so hai biểu đồ.  
  **Tư liệu cần có:** Dữ liệu phân bố gốc, thuyết minh phương pháp đo và thông số mẫu.
- **`M05.3.02.03` · Chỉnh cối xay rồi trả về nấc cũ, ly cà phê có trở lại như trước?**  
  *Đề xuất mới · Tình huống · D07.01 (Vật lý xay)* — Đọc trước: `B05.3.03` (Chỉnh cỡ xay cà phê thế nào cho phin, Cold Brew và Espresso?).  
  **Góc viết:** So kết quả khi đi đến cùng một nấc từ hai chiều. Kiểm tra phần bột của lượt trước còn sót.  
  **Tư liệu cần có:** Nhật ký vị trí chỉnh, lượng bột lưu và các lần pha lặp trên cùng cối.
- **`M05.3.02.04` · Xay liên tục và xay từng lượt nghỉ, bột thay đổi thế nào?**  
  *Đề xuất mới · So sánh · D07.01 (Vật lý xay)* — Đọc trước: `B05.3.03` (Chỉnh cỡ xay cà phê thế nào cho phin, Cold Brew và Espresso?).  
  **Góc viết:** Đối chiếu nhiệt độ bột và phân bố kích thước trong hai lịch xay. Ghi riêng thứ tự mẻ và tình trạng cối.  
  **Tư liệu cần có:** Nhiệt kế, mẫu bột từng lượt, dữ liệu rây và nhật ký tải máy.

#### N05.3.03 · Hiểu phép tính trước khi chỉnh công thức

*Neo bài nền:* `B05.3.06` — Extraction Yield cà phê là gì? Cách phân biệt EY% với TDS và đọc biểu đồ chiết xuất (*Đã có bản thảo*)

- **`M05.3.03.01` · Vì sao tính lại hiệu suất sau pha loãng lại ra số khác?**  
  *Đề xuất mới · Đọc dữ liệu · D07.06 (Định lượng và đo lường)* — Đọc trước: `B05.3.06` (Extraction Yield cà phê là gì? Cách phân biệt EY% với TDS và đọc biểu đồ chiết xuất).  
  **Góc viết:** Lập bảng cân đối trước và sau khi pha loãng, tách lượng lấy mẫu, sai số cân và làm tròn TDS khỏi thay đổi thực.  
  **Tư liệu cần có:** Dữ liệu cân và TDS gốc trước và sau pha loãng, lượng mẫu bị lấy đi.
- **`M05.3.03.02` · Dịch còn trong bã làm phép tính hiệu suất pha ngâm khác pha lọc ra sao?**  
  *Đề xuất mới · Giải thích · D07.06 (Định lượng và đo lường)* — Đọc trước: `B05.3.06` (Extraction Yield cà phê là gì? Cách phân biệt EY% với TDS và đọc biểu đồ chiết xuất).  
  **Góc viết:** Đặt hai sơ đồ cân bằng vật chất cạnh nhau. Chỉ ra phần nào đo được và phần nào phải giả định.  
  **Tư liệu cần có:** Phương pháp tính cho từng kiểu pha, số cân bã và dịch, số đo nồng độ.
- **`M05.3.03.03` · Hai ly có cùng TDS và hiệu suất mà hương vị vẫn khác**  
  *Đề xuất mới · Tình huống · D07.06 (Định lượng và đo lường)* — Đọc trước: `B05.3.06` (Extraction Yield cà phê là gì? Cách phân biệt EY% với TDS và đọc biểu đồ chiết xuất).  
  **Góc viết:** Tìm những biến nằm ngoài hai trục biểu đồ qua một cặp công thức được đo và nếm lại.  
  **Tư liệu cần có:** Cặp nhật ký pha cùng lô, độ không đảm bảo của thiết bị và biên bản nếm.

#### N05.3.04 · Tách từng thay đổi trong một lần pha thử

*Neo bài nền:* `B05.3.05` — Từ lúc nước chạm bột, chất hòa tan đi vào ly như thế nào? (*Đề xuất*)

- **`M05.3.04.01` · Đổi nhiệt nước mà vẫn giữ được một phép so công bằng**  
  *Đề xuất mới · Thực hành · D07.04 (Các biến chiết xuất)* — Đọc trước: `B05.3.05` (Từ lúc nước chạm bột, chất hòa tan đi vào ly như thế nào?).  
  **Góc viết:** Ghi nhiệt ở ấm và trong lớp bột, kiểm lại thời gian tiếp xúc lẫn lượng nước thực rót.  
  **Tư liệu cần có:** Sơ đồ vị trí đo, dữ liệu nhiệt theo thời gian và các mẻ pha xen kẽ.
- **`M05.3.04.02` · Khuấy lúc đầu hay lúc cuối, so hai ly pha ngâm thế nào?**  
  *Đề xuất mới · So sánh · D07.04 (Các biến chiết xuất)* — Đọc trước: `B05.3.05` (Từ lúc nước chạm bột, chất hòa tan đi vào ly như thế nào?).  
  **Góc viết:** Cố định dụng cụ và số lượt khuấy. Đọc kết quả nếm cạnh lượng dịch thu về và cặn.  
  **Tư liệu cần có:** Mẫu đối chiếu không khuấy, video thao tác, phiếu nếm theo mã.
- **`M05.3.04.03` · Muốn thử cùng lúc cỡ xay và nhiệt nước, sắp các mẻ pha ra sao?**  
  *Đề xuất mới · Thực hành · D07.06 (Định lượng và đo lường)* — Đọc trước: `B05.3.05` (Từ lúc nước chạm bột, chất hòa tan đi vào ly như thế nào?).  
  **Góc viết:** Dựng bảng thử chéo để nhận ra khi tác động của một thay đổi phụ thuộc vào thay đổi còn lại.  
  **Tư liệu cần có:** Sổ pha có đủ tổ hợp, thứ tự thử và kết quả lặp cho từng tổ hợp.

#### N05.3.05 · Từ trong hạt bột ra phần nước quanh nó

*Neo bài nền:* `B05.3.05` — Từ lúc nước chạm bột, chất hòa tan đi vào ly như thế nào? (*Đề xuất*)

- **`M05.3.05.01` · Hòa tan và khuếch tán khác nhau ở chỗ nào trong hạt bột cà phê?**  
  *Đề xuất mới · Giải thích · D07.03 (Cơ chế chiết xuất)* — Đọc trước: `B05.3.05` (Từ lúc nước chạm bột, chất hòa tan đi vào ly như thế nào?).  
  **Góc viết:** Theo một chất từ bề mặt đến phần nước xung quanh bằng hai hình cắt có thang đo, phân biệt cơ chế với quan sát trong ly.  
  **Tư liệu cần có:** Giáo trình truyền khối và công trình mô hình hóa chiết xuất có giả thiết rõ ràng.
- **`M05.3.05.02` · Đường nồng độ đã gần nằm ngang có nghĩa là bã hết chất tan?**  
  *Đề xuất mới · Đọc dữ liệu · D07.03 (Cơ chế chiết xuất)* — Đọc trước: `B05.3.05` (Từ lúc nước chạm bột, chất hòa tan đi vào ly như thế nào?).  
  **Góc viết:** Đối chiếu nồng độ trong dịch với lượng chất còn lại ở bã trong dữ liệu chiết xuất ngâm. Chỉ ra điều biểu đồ chưa đo.  
  **Tư liệu cần có:** Bộ số liệu có cả pha lỏng và mẫu chất rắn, ghi rõ cơ sở khối lượng.
- **`M05.3.05.03` · Một hạt bột trong phễu và một hạt trong bình ngâm tiếp xúc với nước khác nhau thế nào?**  
  *Đề xuất mới · So sánh · D07.03 (Cơ chế chiết xuất)* — Đọc trước: `B05.3.05` (Từ lúc nước chạm bột, chất hòa tan đi vào ly như thế nào?).  
  **Góc viết:** Dùng hai lát cắt dòng nước để đọc các giả định về thay nước xung quanh hạt. Tách mô hình khỏi số liệu quan sát.  
  **Tư liệu cần có:** Mô hình pha thấm và pha ngâm cùng định nghĩa về nồng độ.

#### N05.3.06 · Khi số đo của cốc không giải thích được vị

*Neo bài nền:* `B05.3.07` — Đo cùng một ly hai lần ra hai số TDS, nên tin số nào? (*Đề xuất*)

- **`M05.3.06.01` · Một ly cà phê vừa loãng vừa đắng, nên tách hai nhận xét này như thế nào?**  
  *Đề xuất mới · Tình huống · D07.07 (Động học hương vị và lỗi)* — Đọc trước: `B05.3.07` (Đo cùng một ly hai lần ra hai số TDS, nên tin số nào?).  
  **Góc viết:** Đặt đánh giá cường độ tổng thể và độ đắng cạnh lượng nước pha loãng. Chỉ ra dòng thông tin cần bổ sung trước khi quy cho cỡ xay.  
  **Tư liệu cần có:** Phiếu nếm theo thuộc tính, số đo cốc và công thức thực tế.
- **`M05.3.06.02` · Vị chua nổi lên khi cốc nguội, nên ghi vào phiếu pha ở mốc nào?**  
  *Đề xuất mới · Thực hành · D07.07 (Động học hương vị và lỗi)* — Đọc trước: `B05.3.07` (Đo cùng một ly hai lần ra hai số TDS, nên tin số nào?).  
  **Góc viết:** So diễn biến vị theo nhiệt độ khi uống của cùng lượt pha. Không nhầm nhiệt độ phục vụ với nhiệt độ nước rót.  
  **Tư liệu cần có:** Nhật ký nhiệt độ phục vụ và nhận xét theo thời điểm, lặp lại ở nhiều lượt pha.
- **`M05.3.06.03` · Đổi giấy lọc, cảm giác khô miệng và độ trong có cùng thay đổi không?**  
  *Đề xuất mới · So sánh · D07.07 (Động học hương vị và lỗi)* — Đọc trước: `B05.3.07` (Đo cùng một ly hai lần ra hai số TDS, nên tin số nào?).  
  **Góc viết:** Đặt độ đục, mô tả khô miệng và độ sánh vào các cột riêng. Đối chiếu các lần nếm thay vì kết luận bằng ảnh ly.  
  **Tư liệu cần có:** Phiếu nếm mã hóa, ảnh cùng điều kiện sáng và dữ liệu hai loại lọc.

*Gợi ý tra nguồn của tuyến:* `BS016` Impact of Water Composition on Coffee Sensory Properties; `BS025` New Coffee Brewing Control Chart.

[Xem 7 bài nền của tuyến 05.3](CAY-TUYEN-BAI.md#t05-3) · [Về chặng 05](#chang-05)

<a id="t05-4"></a>

### 05.4 · Chọn cách pha ngâm và pha lạnh

**Người pha tại nhà thích uống lạnh** — Cách nước tiếp xúc với bột, nhiệt độ pha và cách phục vụ khác nhau ra sao?

- **Đích của tuyến:** Bảng đối chiếu pha ngâm, pha lạnh, làm lạnh nhanh và hao hụt do bã.
- **Ranh giới kiểm soát:** Đưa các mẫu về cùng cách phục vụ. Cảm quan không dùng để suy hạn bảo quản.
- **Quy mô:** 4 đầu bài nền + 11 đề xuất mới trong 3 nhánh.
- **Đọc chéo sang:** [Đọc dòng nước khi pha lọc thủ công](#t05-5)

#### N05.4.01 · Theo dấu nước và bột trong bình Cold Brew

*Neo bài nền:* `B05.4.02` — Cách pha Cold Brew tại nhà với 50 g cà phê (*Đã có bản thảo*)

- **`M05.4.01.01` · Bên trong túi lọc Cold Brew có chỗ bột còn khô?**  
  *Đề xuất mới · Tình huống · D08.04 (Pha ngâm và kết hợp)* — Đọc trước: `B05.4.02` (Cách pha Cold Brew tại nhà với 50 g cà phê).  
  **Góc viết:** Mở các túi thử để quan sát lõi bột. So túi rộng và túi bó sát ở cùng lượng cà phê.  
  **Tư liệu cần có:** Ảnh mặt cắt túi bột, kích thước túi và phiếu cân trước, sau ngâm.
- **`M05.4.01.02` · Ngâm Cold Brew trong túi lọc hay thả bột trực tiếp?**  
  *Đề xuất mới · So sánh · D08.04 (Pha ngâm và kết hợp)* — Đọc trước: `B05.4.02` (Cách pha Cold Brew tại nhà với 50 g cà phê).  
  **Góc viết:** Đặt lượng dịch thu về, thời gian lọc và cặn đáy ly cạnh nhau khi thay cách giữ bột.  
  **Tư liệu cần có:** Bột cùng mẻ xay, bình cùng cỡ, số cân từng phần và ảnh cặn.
- **`M05.4.01.03` · Mẫu lấy trên mặt bình Cold Brew có đại diện cho cả bình?**  
  *Đề xuất mới · Đọc dữ liệu · D07.06 (Định lượng và đo lường)* — Đọc trước: `B05.4.02` (Cách pha Cold Brew tại nhà với 50 g cà phê).  
  **Góc viết:** So nồng độ ở các độ sâu với mẫu đã trộn. Xem vị trí lấy mẫu làm thay đổi kết luận ra sao.  
  **Tư liệu cần có:** Sơ đồ lấy mẫu, nhiệt độ mẫu và kết quả đo lặp bằng khúc xạ kế.
- **`M05.4.01.04` · Cold Brew trong lúc vừa lọc nhưng đục khi thêm đá**  
  *Đề xuất mới · Tình huống · D08.04 (Pha ngâm và kết hợp)* — Đọc trước: `B05.4.02` (Cách pha Cold Brew tại nhà với 50 g cà phê).  
  **Góc viết:** Dùng loạt ly đối chiếu để tách thay đổi do nhiệt độ, lượng nước pha loãng và nguồn đá.  
  **Tư liệu cần có:** Ảnh cùng ánh sáng, mẫu nước làm đá, số đo nhiệt và ghi chép độ trong.

#### N05.4.02 · Chọn đường pha cho một ly cà phê lạnh

*Neo bài nền:* `B05.4.01` — Cold Brew là gì? Phân biệt cà phê ủ lạnh với cà phê đá (*Đã có bản thảo*)

- **`M05.4.02.01` · Cà phê nhỏ giọt lạnh và ngâm lạnh thay đổi thế nào suốt mẻ?**  
  *Đề xuất mới · So sánh · D08.04 (Pha ngâm và kết hợp)* — Đọc trước: `B05.4.01` (Cold Brew là gì? Phân biệt cà phê ủ lạnh với cà phê đá).  
  **Góc viết:** So các phần hứng nối tiếp với mẫu lấy từ bình ngâm, rồi nếm hai ly thành phẩm ở cùng độ đậm.  
  **Tư liệu cần có:** Sổ hứng dịch, lịch lấy mẫu, số đo nồng độ và phiếu nếm.
- **`M05.4.02.02` · Pha lọc bằng phễu trực tiếp lên đá, cần rót bao nhiêu nước?**  
  *Đề xuất mới · Thực hành · D07.04 (Các biến chiết xuất)* — Đọc trước: `B05.4.01` (Cold Brew là gì? Phân biệt cà phê ủ lạnh với cà phê đá).  
  **Góc viết:** Làm một bảng tính riêng cho pha lọc lạnh nhanh. Tính cả lượng đá chưa tan khi nhấc phễu.  
  **Tư liệu cần có:** Cân đá trước và sau pha, lượng nước rót và khối lượng ly hoàn tất.
- **`M05.4.02.03` · Làm lạnh nhanh cà phê pha nóng và ủ lạnh, người uống nhận ra gì?**  
  *Đề xuất mới · So sánh · D08.04 (Pha ngâm và kết hợp)* — Đọc trước: `B05.4.01` (Cold Brew là gì? Phân biệt cà phê ủ lạnh với cà phê đá).  
  **Góc viết:** So hai ly khi nhiệt độ phục vụ và nồng độ gần nhau. Rà lại kỳ vọng về độ chua bằng ghi chú giấu tên.  
  **Tư liệu cần có:** Cùng lô hạt, dữ liệu nhiệt và nồng độ, thứ tự thử đã đảo.

#### N05.4.03 · Từ bình ép đến phễu có van

*Neo bài nền:* `B05.4.03` — French press, AeroPress, Clever và siphon giữ rồi tách bã thế nào? (*Đề xuất*)

- **`M05.4.03.01` · Dùng French press, rót đến đâu để bớt cặn trong ly cuối?**  
  *Đề xuất mới · Thực hành · D08.04 (Pha ngâm và kết hợp)* — Đọc trước: `B05.4.03` (French press, AeroPress, Clever và siphon giữ rồi tách bã thế nào?).  
  **Góc viết:** Hứng từng phần và đánh dấu đoạn cặn tăng lên. So lượng bỏ lại với phần cà phê uống được.  
  **Tư liệu cần có:** Ảnh cặn dưới đáy từng ly cùng thời điểm, cân các phần dịch.
- **`M05.4.03.02` · AeroPress nhỏ giọt trước khi ép, lượng dịch ấy có đáng kể?**  
  *Đề xuất mới · Tình huống · D08.04 (Pha ngâm và kết hợp)* — Đọc trước: `B05.4.03` (French press, AeroPress, Clever và siphon giữ rồi tách bã thế nào?).  
  **Góc viết:** Hứng riêng phần tự chảy và phần ép, thử nếm khi ghép lại theo lượng thực thu.  
  **Tư liệu cần có:** Cân hai phần, loại giấy lọc và video mốc bắt đầu ép.
- **`M05.4.03.03` · Cho nước vào Clever trước hay cho bột trước?**  
  *Đề xuất mới · So sánh · D08.04 (Pha ngâm và kết hợp)* — Đọc trước: `B05.4.03` (French press, AeroPress, Clever và siphon giữ rồi tách bã thế nào?).  
  **Góc viết:** Đọc thời gian thoát nước riêng với thời gian ngâm. Kiểm tra trạng thái lớp bột ngay khi mở van.  
  **Tư liệu cần có:** Hai chuỗi pha đổi thứ tự, nhật ký lúc mở van và đường khối lượng dịch.
- **`M05.4.03.04` · Ở bình siphon, lúc nào nước thực sự tiếp xúc với bột?**  
  *Đề xuất mới · Hồ sơ · D08.04 (Pha ngâm và kết hợp)* — Đọc trước: `B05.4.03` (French press, AeroPress, Clever và siphon giữ rồi tách bã thế nào?).  
  **Góc viết:** Chú giải từng mốc trong video pha để người đọc đối chiếu cách bấm giờ giữa các công thức.  
  **Tư liệu cần có:** Video được phép dùng, tài liệu thiết bị và công thức có định nghĩa thời gian.

*Gợi ý tra nguồn của tuyến:* `BS026` Equilibrium desorption model: full immersion brew; `BS031` Physiochemical Characteristics of Hot and Cold Brew Coffee Chemistry.

[Xem 4 bài nền của tuyến 05.4](CAY-TUYEN-BAI.md#t05-4) · [Về chặng 05](#chang-05)

<a id="t05-5"></a>

### 05.5 · Đọc dòng nước khi pha lọc thủ công

**Người tập pha lọc** — Hình dáng phễu, vật liệu lọc và cách rót thay đổi đường đi của nước thế nào?

- **Đích của tuyến:** Bản ghi nhịp rót, dòng chảy và lượng nước qua giấy ở từng giai đoạn.
- **Ranh giới kiểm soát:** Ngoại hình lớp bột cuối mẻ không đủ xác nhận độ đồng đều chiết xuất.
- **Quy mô:** 5 đầu bài nền + 10 đề xuất mới trong 3 nhánh.
- **Đọc chéo sang:** [Tìm nguyên nhân khi cùng túi hạt lại pha ra hai vị](#t05-3)

#### N05.5.01 · Nhìn đường nước qua phễu

*Neo bài nền:* `B05.5.01` — Nước đi qua lớp bột trong phễu lọc như thế nào? (*Đề xuất*)

- **`M05.5.01.01` · Nước men theo thành phễu có đi qua lớp cà phê?**  
  *Đề xuất mới · Giải thích · D07.05 (Nguyên lý percolation và immersion)* — Đọc trước: `B05.5.01` (Nước đi qua lớp bột trong phễu lọc như thế nào?).  
  **Góc viết:** Vẽ các đường nước có thể đi trong và ngoài lớp bột. Phân biệt nước đi vòng với nước thêm vào bình sau pha.  
  **Tư liệu cần có:** Ảnh phễu trong, sơ đồ cấu tạo và nghiên cứu về dòng đi vòng.
- **`M05.5.01.02` · Giấy lọc ép sát thành khiến phễu chảy ngắt quãng?**  
  *Đề xuất mới · Tình huống · D08.03 (Pha lọc thủ công)* — Đọc trước: `B05.5.01` (Nước đi qua lớp bột trong phễu lọc như thế nào?).  
  **Góc viết:** Đối chiếu vị trí giấy, đường thoát khí và nhịp chảy. Kiểm tra hiện tượng khi đổi bình hứng.  
  **Tư liệu cần có:** Video cận cảnh lúc xuất hiện bọt khí, ảnh miệng bình và đáy phễu.
- **`M05.5.01.03` · Lớp bột cuối mẻ phẳng đẹp có nói được nước đã đi đều?**  
  *Đề xuất mới · Tình huống · D07.05 (Nguyên lý percolation và immersion)* — Đọc trước: `B05.5.01` (Nước đi qua lớp bột trong phễu lọc như thế nào?).  
  **Góc viết:** Đặt ảnh cuối mẻ cạnh video trong lúc rót. Chỉ rõ dấu vết nào đã biến mất khi nước rút hết.  
  **Tư liệu cần có:** Ảnh các mốc trong cùng mẻ, nhật ký dòng chảy và tài liệu quan sát lớp bột.

#### N05.5.02 · Giấy lọc cũng là một biến pha

*Neo bài nền:* `B05.5.02` — Lọc giấy và lưới kim loại cho hai ly khác nhau thế nào? (*Đề xuất*)

- **`M05.5.02.01` · Nước tráng giấy lọc có mùi, còn ly cà phê thì sao?**  
  *Đề xuất mới · Thực hành · D08.03 (Pha lọc thủ công)* — Đọc trước: `B05.5.02` (Lọc giấy và lưới kim loại cho hai ly khác nhau thế nào?).  
  **Góc viết:** So mẫu nước qua giấy với mẫu nước gốc, sau đó thử riêng hai cốc cà phê có và không tráng giấy.  
  **Tư liệu cần có:** Giấy cùng lô, ly đánh mã và phiếu mô tả mùi ở hai vòng thử.
- **`M05.5.02.02` · Cùng một phễu, đổi giấy lọc có phải chỉnh lại cỡ xay?**  
  *Đề xuất mới · So sánh · D08.03 (Pha lọc thủ công)* — Đọc trước: `B05.5.02` (Lọc giấy và lưới kim loại cho hai ly khác nhau thế nào?).  
  **Góc viết:** Đo thời gian thoát của nước sạch rồi pha với bột trên từng loại giấy. Nhận diện lúc thứ tự nhanh chậm thay đổi.  
  **Tư liệu cần có:** Bảng thông số giấy, các mẻ thử lặp và dữ liệu thời gian thoát.
- **`M05.5.02.03` · Gấp mép giấy sai vị trí có làm phễu lọc bị lệch?**  
  *Đề xuất mới · Tình huống · D08.03 (Pha lọc thủ công)* — Đọc trước: `B05.5.02` (Lọc giấy và lưới kim loại cho hai ly khác nhau thế nào?).  
  **Góc viết:** Dùng hình nhìn từ trên xuống để so độ khít của nếp gấp và vị trí đường nối với các rãnh phễu.  
  **Tư liệu cần có:** Chỉ dẫn gấp của nhà sản xuất và ảnh giấy trước, sau khi làm ướt.

#### N05.5.03 · Đo nhịp rót thay vì chỉ bấm giờ

*Neo bài nền:* `B05.5.05` — Hai lần pha lọc kết thúc cùng lúc, vì sao vị vẫn khác? (*Đề xuất*)

- **`M05.5.03.01` · Tập rót đều bằng cân và ấm đang có ở nhà**  
  *Đề xuất mới · Thực hành · D08.07 (Thiết bị pha)* — Đọc trước: `B05.5.05` (Hai lần pha lọc kết thúc cùng lúc, vì sao vị vẫn khác?).  
  **Góc viết:** Đổi video số cân thành đồ thị lượng nước mỗi giây. Đánh dấu lúc bắt đầu, dừng và đổi hướng rót.  
  **Tư liệu cần có:** Video cân có mốc thời gian, độ trễ hiển thị và khối lượng kiểm tra.
- **`M05.5.03.02` · Rót từ cao và rót sát mặt nước tạo vệt khuấy khác nhau thế nào?**  
  *Đề xuất mới · So sánh · D08.03 (Pha lọc thủ công)* — Đọc trước: `B05.5.05` (Hai lần pha lọc kết thúc cùng lúc, vì sao vị vẫn khác?).  
  **Góc viết:** Giữ cùng lưu lượng, chụp điểm tia nước chạm mặt phễu và theo dõi hố lõm do dòng rót.  
  **Tư liệu cần có:** Ảnh ngang có thước, video chuyển động chậm và đường khối lượng nước rót.
- **`M05.5.03.03` · Rót liền mạch và chia nhịp, nhiệt trong phễu đổi ra sao?**  
  *Đề xuất mới · Đọc dữ liệu · D08.03 (Pha lọc thủ công)* — Đọc trước: `B05.5.05` (Hai lần pha lọc kết thúc cùng lúc, vì sao vị vẫn khác?).  
  **Góc viết:** Đặt các khoảng nghỉ lên đường nhiệt, tách ảnh hưởng của thời gian ngắt khỏi lượng nước mỗi lượt.  
  **Tư liệu cần có:** Dữ liệu đầu dò cố định, thời gian rót và mức nước từng nhịp.
- **`M05.5.03.04` · Cặn bột bám cao trên thành giấy, có nên rót nước kéo xuống?**  
  *Đề xuất mới · Tình huống · D08.03 (Pha lọc thủ công)* — Đọc trước: `B05.5.05` (Hai lần pha lọc kết thúc cùng lúc, vì sao vị vẫn khác?).  
  **Góc viết:** So hai mẻ có cùng tổng lượng nước, một mẻ dành riêng phần rót cuối để rửa thành. Xem lại độ đậm và vị.  
  **Tư liệu cần có:** Ảnh vành bột, lượng nước từng lần rót, kết quả đo và nếm hai mẻ.

*Gợi ý tra nguồn của tuyến:* `BS032` Effect of different manual brewing techniques to sensory profile Indonesian Arabica and Robusta; `BS033` Impact of Various Manual Brewing Techniques on Physicochemical and Sensory Characteristics.

[Xem 5 bài nền của tuyến 05.5](CAY-TUYEN-BAI.md#t05-5) · [Về chặng 05](#chang-05)

<a id="t05-6"></a>

### 05.6 · Đọc và chỉnh một ly espresso

**Người dùng máy espresso** — Từ khối lượng bột và dịch trong ly, cần quan sát thêm gì để hiểu một lần chiết xuất?

- **Đích của tuyến:** Hồ sơ một lượt espresso ghi giỏ, máy, cỡ xay và lượng dịch thực thu.
- **Ranh giới kiểm soát:** Ghi vị trí cảm biến và mục tiêu đồ uống trước khi so hai đồ thị.
- **Quy mô:** 5 đầu bài nền + 10 đề xuất mới trong 3 nhánh.
- **Đọc chéo sang:** [Giữ chất lượng đồ uống qua từng ca làm](#t05-7)

#### N05.6.01 · Từng phần của một ly espresso

*Neo bài nền:* `B05.6.01` — Espresso là gì? Nguyên lý chiết xuất, tỷ lệ và lớp crema (*Đã có bản thảo*)

- **`M05.6.01.01` · Nếm espresso theo từng đoạn dòng chảy**  
  *Đề xuất mới · Thực hành · D08.02 (Espresso)* — Đọc trước: `B05.6.01` (Espresso là gì? Nguyên lý chiết xuất, tỷ lệ và lớp crema).  
  **Góc viết:** Hứng nối tiếp các phần rồi nếm lại khi ghép chúng. Tìm đoạn làm thay đổi cân bằng của ly với đúng hạt đang thử.  
  **Tư liệu cần có:** Cốc có mã, thời gian đổi cốc, cân từng phần và mẫu espresso nguyên vẹn.
- **`M05.6.01.02` · Khuấy espresso trước khi uống có làm ngụm đầu khác đi?**  
  *Đề xuất mới · So sánh · D08.02 (Espresso)* — Đọc trước: `B05.6.01` (Espresso là gì? Nguyên lý chiết xuất, tỷ lệ và lớp crema).  
  **Góc viết:** Đặt cảm nhận từng ngụm cạnh cách lớp crema phân bố trong hai tách. Giữ câu hỏi ở cách uống.  
  **Tư liệu cần có:** Các cặp tách pha lặp, ảnh mặt tách và phiếu nếm theo thứ tự ngụm.
- **`M05.6.01.03` · Tắt bơm rồi, cân vẫn nhảy thêm bao nhiêu?**  
  *Đề xuất mới · Đọc dữ liệu · D08.02 (Espresso)* — Đọc trước: `B05.6.01` (Espresso là gì? Nguyên lý chiết xuất, tỷ lệ và lớp crema).  
  **Góc viết:** Đo phần dịch còn rơi sau khi dừng trên một bộ thiết bị. Phân biệt mốc tắt bơm và mốc nhấc ly khi ghi công thức.  
  **Tư liệu cần có:** Video đồng bộ nút bấm và màn hình cân, các lần pha cùng mức dừng.

#### N05.6.02 · Kiểm tra giỏ lọc và tay pha

*Neo bài nền:* `B05.6.02` — Espresso chảy lệch, kiểm tra bánh bột trước hay chỉnh cỡ xay? (*Đề xuất*)

- **`M05.6.02.01` · Giỏ đơn và giỏ đôi khác nhau dưới lớp bột thế nào?**  
  *Đề xuất mới · Hồ sơ · D08.02 (Espresso)* — Đọc trước: `B05.6.02` (Espresso chảy lệch, kiểm tra bánh bột trước hay chỉnh cỡ xay?).  
  **Góc viết:** So hình dáng lòng giỏ, vùng đục lỗ và độ dày lớp bột thực tế. Giải thích giới hạn khi chia đôi công thức.  
  **Tư liệu cần có:** Bản vẽ hai giỏ, ảnh mặt cắt và thông số khối lượng từ hãng.
- **`M05.6.02.02` · Một bên vòi tay pha ra nhiều hơn, bắt đầu kiểm tra ở đâu?**  
  *Đề xuất mới · Tình huống · D08.02 (Espresso)* — Đọc trước: `B05.6.02` (Espresso chảy lệch, kiểm tra bánh bột trước hay chỉnh cỡ xay?).  
  **Góc viết:** Cân riêng từng tách và đổi vị trí các tách. Đối chiếu độ cân bằng mặt đặt máy và tình trạng vòi trước khi suy về bánh bột.  
  **Tư liệu cần có:** Kết quả hứng riêng hai vòi qua nhiều lần, ảnh tay pha và phép kiểm mặt phẳng.
- **`M05.6.02.03` · Đổi hạt nhưng giữ nguyên khối lượng, còn bao nhiêu chỗ trống trong giỏ?**  
  *Đề xuất mới · Đọc dữ liệu · D08.02 (Espresso)* — Đọc trước: `B05.6.02` (Espresso chảy lệch, kiểm tra bánh bột trước hay chỉnh cỡ xay?).  
  **Góc viết:** Đánh dấu chiều cao bánh bột khô so với mép giỏ. Tách thay đổi thể tích khỏi khối lượng cân vào.  
  **Tư liệu cần có:** Ảnh đo chiều sâu, cùng giỏ và danh sách hạt có mức rang khác nhau.
- **`M05.6.02.04` · Bánh bột ướt và bánh bột khô có dự báo được vị espresso?**  
  *Đề xuất mới · So sánh · D08.02 (Espresso)* — Đọc trước: `B05.6.02` (Espresso chảy lệch, kiểm tra bánh bột trước hay chỉnh cỡ xay?).  
  **Góc viết:** Ghép ảnh bã với kết quả nếm giấu tên, xem khi nào dự đoán từ ngoại hình sai.  
  **Tư liệu cần có:** Ảnh bã theo cùng mốc tháo tay pha, nhật ký ly và mã nếm tương ứng.

#### N05.6.03 · Đọc công thức espresso giữa hai quầy

*Neo bài nền:* `B05.6.03` — Ristretto và lungo khác nhau ở lượng dịch hay cách máy đưa nước qua bột? (*Đề xuất*)

- **`M05.6.03.01` · Bấm giờ espresso từ lúc bật bơm hay từ giọt đầu?**  
  *Đề xuất mới · Giải thích · D08.02 (Espresso)* — Đọc trước: `B05.6.03` (Ristretto và lungo khác nhau ở lượng dịch hay cách máy đưa nước qua bột?).  
  **Góc viết:** Chú giải hai cách ghi thời gian trên một video. Xác định đoạn làm ướt được tính vào đâu trong từng công thức.  
  **Tư liệu cần có:** Video có đồng hồ, bản ghi máy và phiếu công thức của hai quầy.
- **`M05.6.03.02` · Áp suất trên màn hình máy được đo ở vị trí nào?**  
  *Đề xuất mới · Đọc dữ liệu · D08.07 (Thiết bị pha)* — Đọc trước: `B05.6.03` (Ristretto và lungo khác nhau ở lượng dịch hay cách máy đưa nước qua bột?).  
  **Góc viết:** Lần từ đồ thị về vị trí cảm biến. Ghi lại điều còn thiếu trước khi đặt hai biểu đồ máy cạnh nhau.  
  **Tư liệu cần có:** Sơ đồ thủy lực, tài liệu vị trí cảm biến và đồ thị xuất từ từng máy.
- **`M05.6.03.03` · Cùng tổng lượng nước, pha Americano khác kéo dài espresso ra sao?**  
  *Đề xuất mới · So sánh · D08.02 (Espresso)* — Đọc trước: `B05.6.03` (Ristretto và lungo khác nhau ở lượng dịch hay cách máy đưa nước qua bột?).  
  **Góc viết:** Tách phần nước đi qua bột khỏi phần thêm thẳng vào tách. So hai ly cùng khối lượng phục vụ.  
  **Tư liệu cần có:** Cân phần chiết, phần nước thêm, nồng độ thành phẩm và phiếu nếm.

*Gợi ý tra nguồn của tuyến:* `BS021` Systematically Improving Espresso; `BS011` The role of fines in espresso extraction dynamics.

[Xem 5 bài nền của tuyến 05.6](CAY-TUYEN-BAI.md#t05-6) · [Về chặng 05](#chang-05)

<a id="t05-7"></a>

### 05.7 · Giữ chất lượng đồ uống qua từng ca làm

**Trưởng ca và barista** — Khi đổi người đứng quầy, những thông tin nào giúp ca sau làm lại đúng ly khách đã gọi?

- **Đích của tuyến:** Phiếu bàn giao có công thức, điều chỉnh trong ca và phản hồi khách.
- **Ranh giới kiểm soát:** Tách đánh giá chất lượng phục vụ khỏi chi phí bán hàng. Dùng dữ liệu quầy đã ẩn danh.
- **Quy mô:** 4 đầu bài nền + 10 đề xuất mới trong 3 nhánh.
- **Đọc chéo sang:** [Đọc chi phí và doanh số của quán](#t06-5)

#### N05.7.01 · Để người khác pha lại đúng món

*Neo bài nền:* `B05.7.01` — Một phiếu công thức cần ghi gì để ca sau pha lại được? (*Đề xuất*)

- **`M05.7.01.01` · Đưa công thức cho người chưa từng pha món ấy**  
  *Đề xuất mới · Thực hành · D08.08 (Chẩn đoán và chuẩn hóa quầy)* — Đọc trước: `B05.7.01` (Một phiếu công thức cần ghi gì để ca sau pha lại được?).  
  **Góc viết:** Tổ chức một lần pha chỉ dựa vào phiếu viết. Khoanh chỗ người nhận phải hỏi lại để sửa chính dòng chỉ dẫn gây vướng.  
  **Tư liệu cần có:** Phiếu gốc, ghi chú quan sát, bản sửa và lần thử với người khác.
- **`M05.7.01.02` · Mỗi quầy dùng một loại bơm siro, giữ công thức chung thế nào?**  
  *Đề xuất mới · Tình huống · D08.08 (Chẩn đoán và chuẩn hóa quầy)* — Đọc trước: `B05.7.01` (Một phiếu công thức cần ghi gì để ca sau pha lại được?).  
  **Góc viết:** Chuyển từ số lần nhấn sang khối lượng thực nhận và ghi rõ cách xử lý khi đổi đầu bơm.  
  **Tư liệu cần có:** Kết quả cân từng lần nhấn, loại bơm và từng chai nguyên liệu thử.
- **`M05.7.01.03` · Làm sao biết cả hai ca đang dùng cùng một phiên bản công thức?**  
  *Đề xuất mới · Hồ sơ · D08.08 (Chẩn đoán và chuẩn hóa quầy)* — Đọc trước: `B05.7.01` (Một phiếu công thức cần ghi gì để ca sau pha lại được?).  
  **Góc viết:** Tạo mẫu ghi ngày áp dụng, người sửa, nguyên liệu đổi và cách thu hồi bản in cũ sau một lần thay món.  
  **Tư liệu cần có:** Hai phiên bản phiếu của một món và nhật ký xác nhận tại từng quầy.

#### N05.7.02 · Biến lời khách thành yêu cầu pha rõ ràng

*Neo bài nền:* `B05.7.02` — Khách bảo ly quá đậm, barista nên hỏi thêm điều gì? (*Đề xuất*)

- **`M05.7.02.01` · Khách dặn ít đá, có cần rót đầy phần ly còn lại?**  
  *Đề xuất mới · Tình huống · D08.01 (Barista nền)* — Đọc trước: `B05.7.02` (Khách bảo ly quá đậm, barista nên hỏi thêm điều gì?).  
  **Góc viết:** Viết các cách xác nhận lại dung tích và độ đậm trước khi pha. Đối chiếu ly mẫu cho từng lựa chọn.  
  **Tư liệu cần có:** Phiếu gọi món ẩn danh, quy ước của quán và số cân các ly minh họa.
- **`M05.7.02.02` · Ghi yêu cầu bớt ngọt thế nào khi món có cả sữa đặc lẫn siro?**  
  *Đề xuất mới · Thực hành · D08.01 (Barista nền)* — Đọc trước: `B05.7.02` (Khách bảo ly quá đậm, barista nên hỏi thêm điều gì?).  
  **Góc viết:** Phân tách các nguồn vị ngọt trong một món và thử cách ghi ngắn để người pha biết cần đổi thành phần nào.  
  **Tư liệu cần có:** Công thức gốc, nhãn nguyên liệu và thử đọc phiếu chéo giữa nhân viên.
- **`M05.7.02.03` · Ly bị trả lại có thật sự lệch công thức?**  
  *Đề xuất mới · Đọc dữ liệu · D08.08 (Chẩn đoán và chuẩn hóa quầy)* — Đọc trước: `B05.7.02` (Khách bảo ly quá đậm, barista nên hỏi thêm điều gì?).  
  **Góc viết:** Đặt phản hồi của khách cạnh lịch sử pha, phiếu yêu cầu và mẫu kiểm tra của ca. Phân loại lý do cần làm lại.  
  **Tư liệu cần có:** Nhật ký xử lý phản hồi đã ẩn thông tin và phiếu kiểm tra cùng ca.

#### N05.7.03 · Thử cách tổ chức quầy trong giờ đông

*Neo bài nền:* `B05.7.03` — Giờ cao điểm, quầy đang mất thời gian và hao cà phê ở đâu? (*Đề xuất*)

- **`M05.7.03.01` · Vẽ lại đường đi của một đơn có cả món nóng lẫn món đá**  
  *Đề xuất mới · Hồ sơ · D08.01 (Barista nền)* — Đọc trước: `B05.7.03` (Giờ cao điểm, quầy đang mất thời gian và hao cà phê ở đâu?).  
  **Góc viết:** Đánh dấu nơi nhân viên phải quay lại hoặc chờ nhau. Đề xuất sơ đồ quầy để thử trong ca kế tiếp.  
  **Tư liệu cần có:** Sơ đồ mặt bằng, ghi nhận chuyển động có đồng ý và thời gian từng thao tác.
- **`M05.7.03.02` · Pha theo từng đơn hay gom các món giống nhau?**  
  *Đề xuất mới · So sánh · D08.01 (Barista nền)* — Đọc trước: `B05.7.03` (Giờ cao điểm, quầy đang mất thời gian và hao cà phê ở đâu?).  
  **Góc viết:** So thời gian khách cuối đơn nhận đủ đồ với thời gian từng món phải đứng chờ. Giữ nguyên tập đơn thử.  
  **Tư liệu cần có:** Danh sách đơn mô phỏng, thời điểm bắt đầu, làm xong và giao từng ly.
- **`M05.7.03.03` · Đổi người đứng máy giữa hàng đơn dở dang**  
  *Đề xuất mới · Tình huống · D08.08 (Chẩn đoán và chuẩn hóa quầy)* — Đọc trước: `B05.7.03` (Giờ cao điểm, quầy đang mất thời gian và hao cà phê ở đâu?).  
  **Góc viết:** Thiết kế phiếu bàn giao ngắn chỉ rõ phần đã làm, phần chờ và món có yêu cầu riêng. Thử lại bằng một ca giả lập.  
  **Tư liệu cần có:** Phiếu đơn nhiều món, sơ đồ trạng thái tại lúc đổi người và lỗi ghi nhận sau thử.
- **`M05.7.03.04` · Chọn ly nào để kiểm tra chất lượng trong một ca đông?**  
  *Đề xuất mới · Thực hành · D08.08 (Chẩn đoán và chuẩn hóa quầy)* — Đọc trước: `B05.7.03` (Giờ cao điểm, quầy đang mất thời gian và hao cà phê ở đâu?).  
  **Góc viết:** Xây dựng lịch lấy ly mẫu theo giờ, theo lượt đổi nguyên liệu và theo người pha. Nêu điểm mù của từng cách.  
  **Tư liệu cần có:** Dòng đơn theo thời gian, nhật ký thay nguyên liệu và mẫu biên bản kiểm tra.

*Gợi ý tra nguồn của tuyến:* `R29` SCA Coffee Skills Program Course Catalog; `BS047` Coffee Evaluator Professional Competencies SCA-710.

[Xem 4 bài nền của tuyến 05.7](CAY-TUYEN-BAI.md#t05-7) · [Về chặng 05](#chang-05)

<a id="t05-8"></a>

### 05.8 · Từ dịch chiết công nghiệp đến gói hòa tan và chai uống liền

**Người mua hàng và người phát triển sản phẩm** — Một gói hòa tan và một chai cà phê uống liền đi qua những công đoạn nào khác nhau?

- **Đích của tuyến:** Sơ đồ từ dịch chiết đến gói hòa tan hoặc chai uống liền, kèm cách đọc hồ sơ bao bì.
- **Ranh giới kiểm soát:** Không lấy thử vị, bao bì hay mã in để suy hạn dùng. Hồ sơ có yếu tố an toàn cần duyệt chuyên môn.
- **Quy mô:** 4 đầu bài nền + 14 đề xuất mới trong 4 nhánh.
- **Đọc chéo sang:** [Chọn túi hạt từ thông tin trên nhãn](#t03-1)

#### N05.8.01 · Đọc nhãn đồ uống cà phê đóng gói

*Neo bài nền:* `B05.8.03` — Cà phê đóng chai nào uống liền, loại nào cần pha loãng? (*Đề xuất*)

- **`M05.8.01.01` · Cà phê lon ghi “đen” có thêm đường không?**  
  *Đề xuất mới · So sánh · D08.09 (Cà phê chế biến quy mô công nghiệp)* — Đọc trước: `B05.8.03` (Cà phê đóng chai nào uống liền, loại nào cần pha loãng?).  
  **Góc viết:** Đặt tên món cạnh danh sách nguyên liệu và phần công bố đường. Xác định dữ kiện nào trả lời được câu hỏi của người mua.  
  **Tư liệu cần có:** Ảnh nguyên lon, bảng thành phần và thông tin khẩu phần của từng mẫu.
- **`M05.8.01.02` · Tỷ lệ cà phê trên hai chai có tính cùng một thứ?**  
  *Đề xuất mới · Đọc dữ liệu · D08.09 (Cà phê chế biến quy mô công nghiệp)* — Đọc trước: `B05.8.03` (Cà phê đóng chai nào uống liền, loại nào cần pha loãng?).  
  **Góc viết:** Tìm mẫu số và dạng nguyên liệu của từng tỷ lệ. Nhận diện trường hợp chưa đủ thông tin để quy đổi.  
  **Tư liệu cần có:** Nhãn có ghi tỷ lệ, định nghĩa thành phần và giải thích của nhà sản xuất.
- **`M05.8.01.03` · Cà phê sữa lon có những thành phần nào ngoài cà phê và sữa?**  
  *Đề xuất mới · Hồ sơ · D08.09 (Cà phê chế biến quy mô công nghiệp)* — Đọc trước: `B05.8.03` (Cà phê đóng chai nào uống liền, loại nào cần pha loãng?).  
  **Góc viết:** Lập sơ đồ thành phần theo chức năng được công bố. Để ngỏ chức năng khi hãng chỉ ghi tên nguyên liệu.  
  **Tư liệu cần có:** Danh sách thành phần của một dòng sản phẩm và tài liệu kỹ thuật từng nguyên liệu.
- **`M05.8.01.04` · Một tên sản phẩm, hai thị trường, có cùng công thức?**  
  *Đề xuất mới · Tình huống · D08.09 (Cà phê chế biến quy mô công nghiệp)* — Đọc trước: `B05.8.03` (Cà phê đóng chai nào uống liền, loại nào cần pha loãng?).  
  **Góc viết:** Đối chiếu đúng mã hàng, nước sản xuất và thời điểm ghi nhãn. Phân biệt thay đổi cách dịch với thay đổi thành phần.  
  **Tư liệu cần có:** Ảnh bao bì gốc, mã sản phẩm, bản dịch rà soát và xác nhận từ hãng.

#### N05.8.02 · Dịch chiết được tính và mô tả thế nào?

*Neo bài nền:* `B05.8.01` — Từ hạt rang đến cà phê hòa tan và cà phê uống liền (*Đề xuất*)

- **`M05.8.02.01` · Dịch chiết, chất khô cà phê và bột hòa tan được cân ở đâu?**  
  *Đề xuất mới · Giải thích · D08.09 (Cà phê chế biến quy mô công nghiệp)* — Đọc trước: `B05.8.01` (Từ hạt rang đến cà phê hòa tan và cà phê uống liền).  
  **Góc viết:** Vẽ một sơ đồ các điểm cân theo trạng thái sản phẩm, giúp đọc báo cáo sản lượng mà không cộng lặp.  
  **Tư liệu cần có:** Sơ đồ khối công khai, bảng thuật ngữ và ví dụ báo cáo cân bằng vật chất.
- **`M05.8.02.02` · Cùng ghi hiệu suất chiết, xưởng và quầy pha đang so chỉ tiêu nào?**  
  *Đề xuất mới · Đọc dữ liệu · D08.09 (Cà phê chế biến quy mô công nghiệp)* — Đọc trước: `B05.8.01` (Từ hạt rang đến cà phê hòa tan và cà phê uống liền).  
  **Góc viết:** Đối chiếu tử số, mẫu số và ranh giới công đoạn. Đánh dấu số liệu còn thiếu trước khi so hai báo cáo.  
  **Tư liệu cần có:** Định nghĩa chỉ tiêu trong tài liệu công nghiệp và phương pháp tính ở quầy.
- **`M05.8.02.03` · Cụm từ “thu hồi hương” trên gói hòa tan nói về giai đoạn nào?**  
  *Đề xuất mới · Hồ sơ · D08.09 (Cà phê chế biến quy mô công nghiệp)* — Đọc trước: `B05.8.01` (Từ hạt rang đến cà phê hòa tan và cà phê uống liền).  
  **Góc viết:** Lần tuyên bố trên bao bì về sơ đồ công nghệ mà hãng công bố. Tách mô tả công đoạn khỏi kết quả nếm.  
  **Tư liệu cần có:** Hồ sơ công nghệ công khai và nghiên cứu so sánh hương có mẫu đối chiếu.

#### N05.8.03 · Nhìn kỹ hạt cà phê hòa tan

*Neo bài nền:* `B05.8.02` — Cà phê hòa tan sấy phun và sấy đông khô khác nhau ở đâu? (*Đề xuất*)

- **`M05.8.03.01` · Bột mịn và hạt kết tụ có cùng cách gọi công nghệ sấy không?**  
  *Đề xuất mới · Giải thích · D08.09 (Cà phê chế biến quy mô công nghiệp)* — Đọc trước: `B05.8.02` (Cà phê hòa tan sấy phun và sấy đông khô khác nhau ở đâu?).  
  **Góc viết:** Đặt công đoạn tạo hạt lên sơ đồ sau chiết xuất, tách mô tả hình dạng khỏi tên phương pháp sấy.  
  **Tư liệu cần có:** Ảnh phóng đại mẫu có nguồn và tài liệu về tạo hạt cà phê hòa tan.
- **`M05.8.03.02` · Gói cà phê hòa tan đen và gói pha sẵn khác nhau ở phần bột nào?**  
  *Đề xuất mới · So sánh · D08.09 (Cà phê chế biến quy mô công nghiệp)* — Đọc trước: `B05.8.02` (Cà phê hòa tan sấy phun và sấy đông khô khác nhau ở đâu?).  
  **Góc viết:** Tách phần cà phê, đường và thành phần tạo vị béo theo nhãn. Nêu giới hạn khi hãng chỉ công bố tổng khối lượng.  
  **Tư liệu cần có:** Vỏ gói, bảng thành phần và phiếu thông tin sản phẩm của từng mẫu.
- **`M05.8.03.03` · So độ tan của hai gói cà phê bằng cách nào?**  
  *Đề xuất mới · Thực hành · D08.09 (Cà phê chế biến quy mô công nghiệp)* — Đọc trước: `B05.8.02` (Cà phê hòa tan sấy phun và sấy đông khô khác nhau ở đâu?).  
  **Góc viết:** Làm phiếu quan sát tách thời điểm bột thấm nước, vỡ cụm và cặn còn lại. Phân biệt độ tan với điểm ưa thích.  
  **Tư liệu cần có:** Mẫu có mô tả thành phần, video thử cùng điều kiện và tài liệu phương pháp đo độ tan.
- **`M05.8.03.04` · Gói ghi có cà phê rang xay, vì sao cần đọc lại phần cặn?**  
  *Đề xuất mới · Tình huống · D08.09 (Cà phê chế biến quy mô công nghiệp)* — Đọc trước: `B05.8.02` (Cà phê hòa tan sấy phun và sấy đông khô khác nhau ở đâu?).  
  **Góc viết:** Đối chiếu tuyên bố về bột rang xay bổ sung với đặc tả sản phẩm, phân biệt cặn dự kiến và hiện tượng chưa rõ nguyên nhân.  
  **Tư liệu cần có:** Nhãn ghi rõ loại bột, tài liệu hãng và ảnh so mẫu cùng cách pha.

#### N05.8.04 · Đọc hồ sơ bao gói và chất lượng

*Neo bài nền:* `B05.8.04` — Dựa vào đâu để kiểm tra hạn dùng của một chai cà phê? (*Đề xuất*)

- **`M05.8.04.01` · Gói đơn và lọ nhiều lần mở được đánh giá bao bì ra sao?**  
  *Đề xuất mới · Hồ sơ · D08.09 (Cà phê chế biến quy mô công nghiệp)* — Đọc trước: `B05.8.04` (Dựa vào đâu để kiểm tra hạn dùng của một chai cà phê?).  
  **Góc viết:** So chỉ tiêu cản ẩm của vật liệu với thử nghiệm trên bao bì hoàn chỉnh. Ghi tình trạng đóng mở trong từng báo cáo.  
  **Tư liệu cần có:** Bản đặc tính vật liệu, kết cấu nắp và hồ sơ thử trên bao gói thành phẩm.
- **`M05.8.04.02` · Một biểu đồ hương giảm theo thời gian có đủ để so hai loại bao bì?**  
  *Đề xuất mới · Đọc dữ liệu · D08.09 (Cà phê chế biến quy mô công nghiệp)* — Đọc trước: `B05.8.04` (Dựa vào đâu để kiểm tra hạn dùng của một chai cà phê?).  
  **Góc viết:** Kiểm tra mốc lấy mẫu, lô sản xuất và cách ghi nhận hương. Giữ kết luận ở chỉ tiêu cảm quan được đo.  
  **Tư liệu cần có:** Bộ dữ liệu theo nhiều mốc, phiếu nếm và mô tả điều kiện lưu mẫu.
- **`M05.8.04.03` · Từ mã dưới đáy lon, lần lại được hồ sơ nào của lô đồ uống?**  
  *Đề xuất mới · Tình huống · D08.09 (Cà phê chế biến quy mô công nghiệp)* — Đọc trước: `B05.8.04` (Dựa vào đâu để kiểm tra hạn dùng của một chai cà phê?).  
  **Góc viết:** Nối mã thành phẩm với nguyên liệu, bao bì và phiếu kiểm tra xuất xưởng. Chỉ rõ nơi cần dữ liệu do hãng cung cấp.  
  **Tư liệu cần có:** Ví dụ mã được phép dùng, tài liệu giải mã và hồ sơ truy xuất đã ẩn thông tin.

*Gợi ý tra nguồn của tuyến:* `R03` Best Available Techniques Reference Document for Food, Drink and Milk Industries; `BS054` The Craft and Science of Coffee.

[Xem 4 bài nền của tuyến 05.8](CAY-TUYEN-BAI.md#t05-8) · [Về chặng 05](#chang-05)

<a id="chang-06"></a>

## 06 · Cảm quan & Thị trường

*8 tuyến · 28 nhánh · 32 bài nền + 87 đề xuất bổ sung = 119 đầu bài.*

<a id="t06-1"></a>

### 06.1 · Gọi tên điều mình nếm thấy

**Người mới tập thử nếm** — Làm sao diễn tả một tách cà phê để người khác hiểu và nếm lại được?

- **Đích của tuyến:** Bộ từ hương vị tiếng Việt kèm ví dụ và mẫu tham chiếu có quyền dùng.
- **Ranh giới kiểm soát:** Tách cách người uống gọi tên khỏi mức độ thích và thông tin nhãn.
- **Quy mô:** 5 đầu bài nền + 12 đề xuất mới trong 4 nhánh.
- **Đọc chéo sang:** [Kiểm tra kết quả nếm và phản hồi cho nhà vườn](#t06-2)

#### N06.1.01 · Nếm lại điều ghi trên bao hạt

*Neo bài nền:* `B06.1.01` — Cupping cà phê là gì? Tập nếm hai mẫu và ghi lại khác biệt (*Đã có bản thảo*)

- **`M06.1.01.01` · Trên túi ghi hương mít chín, còn bạn nếm thấy gì?**  
  *Đề xuất mới · Thực hành · D09.02 (Ngôn ngữ cảm quan)* — Đọc trước: `B06.1.01` (Cupping cà phê là gì? Tập nếm hai mẫu và ghi lại khác biệt).  
  **Góc viết:** Nếm trước khi mở nhãn, ghi lại từ đầu tiên nghĩ đến rồi mới đối chiếu mô tả của nhà rang.  
  **Tư liệu cần có:** Một túi hạt có ghi chú hương, các phiếu nếm trước và sau khi xem nhãn.
- **`M06.1.01.02` · Bột khô thơm mùi hoa, vì sao pha xong lại khó nhận ra?**  
  *Đề xuất mới · Tình huống · D09.01 (Sinh lý cảm giác)* — Đọc trước: `B06.1.01` (Cupping cà phê là gì? Tập nếm hai mẫu và ghi lại khác biệt).  
  **Góc viết:** Theo một mẫu từ lúc xay, rót nước đến lúc nếm. Đánh dấu giai đoạn người nếm còn nhận ra mùi.  
  **Tư liệu cần có:** Ghi chép theo thời điểm của cùng nhóm nếm, tài liệu về cách đánh giá hương khô và ướt.
- **`M06.1.01.03` · “Ngọt như mật ong” là tả mùi hay tả vị?**  
  *Đề xuất mới · Giải thích · D09.02 (Ngôn ngữ cảm quan)* — Đọc trước: `B06.1.01` (Cupping cà phê là gì? Tập nếm hai mẫu và ghi lại khác biệt).  
  **Góc viết:** Đặt hai cách dùng từ mật ong cạnh nhau trên phiếu, thử viết lại để người đọc biết cần chú ý điều gì.  
  **Tư liệu cần có:** Từ điển cảm quan, ghi chú gốc của người nếm và mẫu hương tham chiếu.

#### N06.1.02 · Vị đầu và cảm giác còn lại

*Neo bài nền:* `B06.1.03` — Đậm, sánh hay chát? Tập mô tả cảm giác trong miệng (*Đề xuất*)

- **`M06.1.02.01` · Vị đắng của một ngụm Robusta kéo dài đến lúc nào?**  
  *Đề xuất mới · Thực hành · D09.01 (Sinh lý cảm giác)* — Đọc trước: `B06.1.03` (Đậm, sánh hay chát? Tập mô tả cảm giác trong miệng).  
  **Góc viết:** Vẽ đường thay đổi cường độ theo thời gian từ ngụm đầu đến dư vị. Đánh dấu lúc cường độ cao nhất và lúc mất dấu.  
  **Tư liệu cần có:** Phiếu theo dõi cường độ theo thời gian, ghi chép các lần thử kín mã.
- **`M06.1.02.02` · Chua thanh và chua gắt khác nhau ở cường độ hay ở cảm tình?**  
  *Đề xuất mới · So sánh · D09.02 (Ngôn ngữ cảm quan)* — Đọc trước: `B06.1.03` (Đậm, sánh hay chát? Tập mô tả cảm giác trong miệng).  
  **Góc viết:** Tách hai trục mạnh nhẹ và dễ chịu, đặt một số nhận xét quen thuộc vào đúng ô.  
  **Tư liệu cần có:** Phiếu mô tả và phiếu đánh giá mức yêu thích của cùng nhóm mẫu.
- **`M06.1.02.03` · Cảm giác khô miệng xuất hiện muộn, nên ghi vào lần nếm nào?**  
  *Đề xuất mới · Tình huống · D09.01 (Sinh lý cảm giác)* — Đọc trước: `B06.1.03` (Đậm, sánh hay chát? Tập mô tả cảm giác trong miệng).  
  **Góc viết:** Vẽ lại khoảng nghỉ giữa các ngụm để phát hiện cảm giác còn lưu từ cốc trước.  
  **Tư liệu cần có:** Nhật ký nếm đổi thứ tự và tài liệu cảm quan về cảm giác se kéo dài.

#### N06.1.03 · Xây bộ từ hương vị bằng tiếng Việt

*Neo bài nền:* `B06.1.05` — Từ chữ “trái cây” đến một mô tả cụ thể trên bánh xe hương (*Đề xuất*)

- **`M06.1.03.01` · Ca cao, sô-cô-la đen và bột ca cao có cùng một mùi?**  
  *Đề xuất mới · Hồ sơ · D09.02 (Ngôn ngữ cảm quan)* — Đọc trước: `B06.1.05` (Từ chữ “trái cây” đến một mô tả cụ thể trên bánh xe hương).  
  **Góc viết:** Chú giải ba vật mẫu cụ thể, ghi thành phần và cách nhóm dùng từng từ khi mô tả cà phê.  
  **Tư liệu cần có:** Nhãn thành phần, bộ mẫu đối chiếu và nhật ký thảo luận của nhóm nếm.
- **`M06.1.03.02` · Làm thẻ hương từ quả quen thuộc ở chợ Việt**  
  *Đề xuất mới · Thực hành · D09.02 (Ngôn ngữ cảm quan)* — Đọc trước: `B06.1.05` (Từ chữ “trái cây” đến một mô tả cụ thể trên bánh xe hương).  
  **Góc viết:** Thiết kế thẻ ghi giống quả, độ chín, phần vỏ hay ruột và ngày đối chiếu để người khác tìm lại đúng mẫu.  
  **Tư liệu cần có:** Ảnh và tên quả tại điểm mua, bộ thẻ thử của hai người chọn mẫu độc lập.
- **`M06.1.03.03` · “Nutty” trên phiếu nếm nên dịch sao cho người mua hình dung được?**  
  *Đề xuất mới · So sánh · D09.02 (Ngôn ngữ cảm quan)* — Đọc trước: `B06.1.05` (Từ chữ “trái cây” đến một mô tả cụ thể trên bánh xe hương).  
  **Góc viết:** So các bản dịch trên bao Việt với từ gốc và mùi hạt mà người viết thực sự muốn diễn tả.  
  **Tư liệu cần có:** Nhãn song ngữ có phép sử dụng, chú giải từ người viết và từ điển cảm quan.
- **`M06.1.03.04` · Từ nào đáng giữ trong sổ tay hương vị của một quán?**  
  *Đề xuất mới · Đọc dữ liệu · D09.07 (Dữ liệu chất lượng và phản hồi)* — Đọc trước: `B06.1.05` (Từ chữ “trái cây” đến một mô tả cụ thể trên bánh xe hương).  
  **Góc viết:** Đếm số người tự dùng từng từ qua nhiều buổi và phân biệt từ tự nhớ với từ được gợi ý.  
  **Tư liệu cần có:** Phiếu ghi tự do, danh sách từ gợi ý và bảng mã mẫu của quán.

#### N06.1.04 · Từ bàn cupping đến ly khách uống

*Neo bài nền:* `B06.1.01` — Cupping cà phê là gì? Tập nếm hai mẫu và ghi lại khác biệt (*Đã có bản thảo*)

- **`M06.1.04.01` · Hương nào còn nhận ra khi chuyển từ cốc cupping sang ly phin?**  
  *Đề xuất mới · So sánh · D09.03 (Cupping và chuẩn bị mẫu)* — Đọc trước: `B06.1.01` (Cupping cà phê là gì? Tập nếm hai mẫu và ghi lại khác biệt).  
  **Góc viết:** Đặt mô tả hai kiểu pha cạnh nhau cho cùng một lô. Khoanh những từ còn được nhận ra qua cả hai cách uống.  
  **Tư liệu cần có:** Hồ sơ mẫu, thông tin hai cách pha và phiếu mô tả ẩn danh.
- **`M06.1.04.02` · Viết lời giới thiệu hương vị cho khách uống cà phê sữa đá**  
  *Đề xuất mới · Thực hành · D09.07 (Dữ liệu chất lượng và phản hồi)* — Đọc trước: `B06.1.01` (Cupping cà phê là gì? Tập nếm hai mẫu và ghi lại khác biệt).  
  **Góc viết:** Chuyển ghi chú nếm đen sang mô tả đã kiểm lại trong ly có sữa và đá. Gạch bỏ những từ chưa ai nhận ra trong món hoàn chỉnh.  
  **Tư liệu cần có:** Bản mô tả ban đầu, công thức quán và phản hồi giấu tên của người uống.

*Gợi ý tra nguồn của tuyến:* `BS001` WCR Sensory Lexicon v2 unabridged; `BS003` SCA-103 Descriptive Assessment.

[Xem 5 bài nền của tuyến 06.1](CAY-TUYEN-BAI.md#t06-1) · [Về chặng 06](#chang-06)

<a id="t06-2"></a>

### 06.2 · Kiểm tra kết quả nếm và phản hồi cho nhà vườn

**Nhà rang và người phụ trách chất lượng** — Trước khi phản hồi về một lô, cần kiểm tra điều gì trên phiếu và trong lần nếm lại?

- **Đích của tuyến:** Một báo cáo nếm có độ lặp, điểm bất đồng và câu hỏi gửi lại nhà vườn.
- **Ranh giới kiểm soát:** Nêu rõ đơn vị độc lập và phiên bản biểu mẫu. Mùi lạ chưa định danh được công đoạn gây lỗi.
- **Quy mô:** 6 đầu bài nền + 12 đề xuất mới trong 4 nhánh.
- **Đọc chéo sang:** [Đọc nghiên cứu về hương vị sau sơ chế](#t02-4)

#### N06.2.01 · Từ phiếu cá nhân đến kết quả cả bàn

*Neo bài nền:* `B06.2.01` — Đọc phiếu SCA CVA 2024 và CQI Fine Robusta: khác nhau ở đâu? (*Đã có bản thảo*)

- **`M06.2.01.01` · Nhiều người đánh dấu “trái cây” có nghĩa là hương ấy rất mạnh?**  
  *Đề xuất mới · Đọc dữ liệu · D09.04 (Hệ thống đánh giá)* — Đọc trước: `B06.2.01` (Đọc phiếu SCA CVA 2024 và CQI Fine Robusta: khác nhau ở đâu?).  
  **Góc viết:** Tách số người chọn một từ khỏi mức cường độ họ ghi. Minh họa bằng hai biểu đồ của cùng một mẫu.  
  **Tư liệu cần có:** Phiếu mô tả gốc có cả lựa chọn thuộc tính và cường độ, hướng dẫn đúng phiên bản.
- **`M06.2.01.02` · Ô trống trên phiếu cupping là không có mùi hay chưa nếm?**  
  *Đề xuất mới · Tình huống · D09.07 (Dữ liệu chất lượng và phản hồi)* — Đọc trước: `B06.2.01` (Đọc phiếu SCA CVA 2024 và CQI Fine Robusta: khác nhau ở đâu?).  
  **Góc viết:** Phân biệt các nguyên nhân bỏ trống và thử tính lại tỷ lệ đồng thuận khi đổi mẫu số.  
  **Tư liệu cần có:** Phiếu có chú thích của người nếm, quy tắc nhập liệu và bản tổng hợp trước khi sửa.
- **`M06.2.01.03` · Điểm trung bình bằng nhau có che mất hai nhóm khẩu vị?**  
  *Đề xuất mới · Đọc dữ liệu · D09.06 (Thí nghiệm cảm quan)* — Đọc trước: `B06.2.01` (Đọc phiếu SCA CVA 2024 và CQI Fine Robusta: khác nhau ở đâu?).  
  **Góc viết:** Vẽ từng điểm riêng theo mẫu để phân biệt đồng thuận với phân cực, ghi rõ số người nếm.  
  **Tư liệu cần có:** Bảng điểm cá nhân đã ẩn danh và thông tin cách tuyển người nếm.

#### N06.2.02 · Khoanh vùng lỗi bằng mẫu đối chiếu

*Neo bài nền:* `B06.2.02` — Các lỗi hương vị cà phê khi cupping và cách kiểm tra chéo (*Đã có bản thảo*)

- **`M06.2.02.01` · Cả bàn cà phê cùng thoảng mùi thuốc, kiểm tra gì ở phòng nếm?**  
  *Đề xuất mới · Tình huống · D09.05 (Phân tích lỗi cốc)* — Đọc trước: `B06.2.02` (Các lỗi hương vị cà phê khi cupping và cách kiểm tra chéo).  
  **Góc viết:** Dựng sơ đồ bàn và các vật dụng dùng chung, xếp bằng chứng theo nơi mùi được ghi nhận trước khi quy về lô.  
  **Tư liệu cần có:** Biên bản sự cố đã ẩn danh, sơ đồ phòng và hồ sơ kiểm tra nước, cốc, môi trường.
- **`M06.2.02.02` · Một hạt quaker trong bát cupping được ghi nhận ra sao?**  
  *Đề xuất mới · Hồ sơ · D09.05 (Phân tích lỗi cốc)* — Đọc trước: `B06.2.02` (Các lỗi hương vị cà phê khi cupping và cách kiểm tra chéo).  
  **Góc viết:** Nối ảnh hạt nhạt màu với mã bát và ghi chú đã lập trước khi xem hạt. Chỉ rõ giới hạn của suy luận từ ngoại quan.  
  **Tư liệu cần có:** Ảnh có mã mẫu, biên bản chọn hạt và phiếu nếm kín mã.
- **`M06.2.02.03` · Mùi đất và mùi ẩm mốc trên phiếu Robusta khác nhau thế nào?**  
  *Đề xuất mới · So sánh · D09.05 (Phân tích lỗi cốc)* — Đọc trước: `B06.2.02` (Các lỗi hương vị cà phê khi cupping và cách kiểm tra chéo).  
  **Góc viết:** Đặt thuật ngữ gốc cạnh ví dụ mô tả và câu hỏi gửi lại người chấm. Để riêng việc kiểm nghiệm an toàn.  
  **Tư liệu cần có:** Từ điển lỗi cảm quan, biểu mẫu đúng phiên bản và ghi chú của chuyên gia.

#### N06.2.03 · Tổ chức buổi nếm ít thiên kiến

*Neo bài nền:* `B06.2.03` — Hai người nếm cùng lô nhưng chấm khác nhau, bắt đầu kiểm tra từ đâu? (*Đề xuất*)

- **`M06.2.03.01` · Chia thứ tự nếm thế nào để một lô không luôn đứng cuối bàn?**  
  *Đề xuất mới · Thực hành · D09.06 (Thí nghiệm cảm quan)* — Đọc trước: `B06.2.03` (Hai người nếm cùng lô nhưng chấm khác nhau, bắt đầu kiểm tra từ đâu?).  
  **Góc viết:** Dựng sơ đồ đổi vị trí giữa các lượt, kiểm số lần mỗi mẫu đứng đầu và cuối.  
  **Tư liệu cần có:** Danh sách mẫu, chỗ ngồi và phương án phân thứ tự của một buổi thử.
- **`M06.2.03.02` · Một mẫu mang hai mã, người nếm có nhận xét nhất quán?**  
  *Đề xuất mới · Tình huống · D09.06 (Thí nghiệm cảm quan)* — Đọc trước: `B06.2.03` (Hai người nếm cùng lô nhưng chấm khác nhau, bắt đầu kiểm tra từ đâu?).  
  **Góc viết:** Đối chiếu cặp ghi chú của từng người trước khi xem điểm chung của cả bàn.  
  **Tư liệu cần có:** Bảng mã được cất riêng đến cuối buổi và phiếu nếm lặp của cùng người.
- **`M06.2.03.03` · Nhóm chuyên gia và khách quen thích cùng một lô đến đâu?**  
  *Đề xuất mới · So sánh · D09.06 (Thí nghiệm cảm quan)* — Đọc trước: `B06.2.03` (Hai người nếm cùng lô nhưng chấm khác nhau, bắt đầu kiểm tra từ đâu?).  
  **Góc viết:** Phân tích hai nhóm người nếm riêng, chỉ ra giới hạn khi dùng ý kiến khách quen để dự đoán thị hiếu rộng hơn.  
  **Tư liệu cần có:** Cách tuyển từng nhóm, phiếu sở thích cùng thang đo và số phản hồi.

#### N06.2.04 · Phản hồi có thể theo dõi tới vụ sau

*Neo bài nền:* `B06.2.06` — Viết phản hồi cho nhà vườn sau buổi nếm như thế nào? (*Đề xuất*)

- **`M06.2.04.01` · Làm bản đồ nhận xét cupping theo từng ngày hái**  
  *Đề xuất mới · Thực hành · D09.07 (Dữ liệu chất lượng và phản hồi)* — Đọc trước: `B06.2.06` (Viết phản hồi cho nhà vườn sau buổi nếm như thế nào?).  
  **Góc viết:** Ghép phản hồi với ngày thu quả và mã mẻ, giữ riêng lô gộp khi không thể lần về một ngày.  
  **Tư liệu cần có:** Sổ nhận quả, bảng chuyển mã và các phiếu trả về từ nhà rang.
- **`M06.2.04.02` · Nhà vườn nhận hai nhận xét trái chiều từ hai khách mua**  
  *Đề xuất mới · Tình huống · D09.07 (Dữ liệu chất lượng và phản hồi)* — Đọc trước: `B06.2.06` (Viết phản hồi cho nhà vườn sau buổi nếm như thế nào?).  
  **Góc viết:** So mục đích sử dụng, cách gọi thuộc tính và bằng chứng từng khách gửi để soạn câu hỏi phản hồi riêng.  
  **Tư liệu cần có:** Hai thư góp ý đã ẩn danh, mã mẫu giao và thông tin mục đích mua.
- **`M06.2.04.03` · Lời hẹn “vụ sau bớt chát” được kiểm lại ra sao?**  
  *Đề xuất mới · Hồ sơ · D09.07 (Dữ liệu chất lượng và phản hồi)* — Đọc trước: `B06.2.06` (Viết phản hồi cho nhà vườn sau buổi nếm như thế nào?).  
  **Góc viết:** Theo một yêu cầu từ cuối vụ cũ đến buổi nếm vụ mới, ghi phần đã kiểm và các điều kiện thay đổi giữa hai vụ.  
  **Tư liệu cần có:** Biên bản thống nhất tiêu chí, phiếu nếm hai vụ và hồ sơ nguồn mẫu.

*Gợi ý tra nguồn của tuyến:* `BS002` SCA-102 Sample Preparation and Tasting Mechanics; `BS004` SCA-104 Affective Assessment.

[Xem 6 bài nền của tuyến 06.2](CAY-TUYEN-BAI.md#t06-2) · [Về chặng 06](#chang-06)

<a id="t06-3"></a>

### 06.3 · Lần theo một lô cà phê và đọc báo giá

**Người thu mua và nhà rang** — Hai bên đang báo giá cho cùng loại hàng, ở cùng điểm giao và cùng thời điểm chưa?

- **Đích của tuyến:** Bảng đối chiếu báo giá theo đơn vị, địa điểm giao và kỳ báo cáo.
- **Ranh giới kiểm soát:** Không dùng giá kỷ lục thay giá phổ biến hay báo giá tại vườn. Hợp đồng cần rà soát đúng thị trường.
- **Quy mô:** 4 đầu bài nền + 11 đề xuất mới trong 4 nhánh.
- **Đọc chéo sang:** [Tính giá vốn từ quả tươi đến túi rang](#t06-4)

#### N06.3.01 · Giá cà phê Việt Nam qua từng nguồn tin

*Neo bài nền:* `B06.3.02` — Bản tin giá cà phê đang nói đến loại hàng nào? (*Đề xuất*)

- **`M06.3.01.01` · Giá Robusta trên bản tin Tây Nguyên khác giá tại điểm cân ở đâu?**  
  *Đề xuất mới · So sánh · D10.02 (Thị trường và thương mại)* — Đọc trước: `B06.3.02` (Bản tin giá cà phê đang nói đến loại hàng nào?).  
  **Góc viết:** Đặt bản tin và phiếu mua cùng ngày cạnh nhau để nhận ra khác biệt về địa bàn, thời điểm và loại hàng.  
  **Tư liệu cần có:** Bản tin lưu ngày giờ và phiếu mua đã ẩn danh có ghi quy cách.
- **`M06.3.01.02` · Vì sao hai bản tin cùng ngày lại ghi hai mức giá London?**  
  *Đề xuất mới · Đọc dữ liệu · D10.02 (Thị trường và thương mại)* — Đọc trước: `B06.3.02` (Bản tin giá cà phê đang nói đến loại hàng nào?).  
  **Góc viết:** Lần theo tháng giao hàng, thời điểm chốt và múi giờ của mỗi nguồn. Chú thích dòng cần so cho đúng phiên.  
  **Tư liệu cần có:** Bản tin có dấu thời gian, bảng giá theo kỳ giao hàng và lịch giao dịch tương ứng.
- **`M06.3.01.03` · Đồ thị giá Robusta bỗng nhảy bậc khi đổi tháng hợp đồng**  
  *Đề xuất mới · Tình huống · D10.02 (Thị trường và thương mại)* — Đọc trước: `B06.3.02` (Bản tin giá cà phê đang nói đến loại hàng nào?).  
  **Góc viết:** Đối chiếu chuỗi ghép với hai chuỗi riêng tại ngày chuyển để giải thích cách dựng đồ thị.  
  **Tư liệu cần có:** Dữ liệu lịch sử được phép sử dụng và quy tắc ghép chuỗi của nhà cung cấp.

#### N06.3.02 · Hồ sơ thương mại đi cùng bao hàng

*Neo bài nền:* `B06.3.01` — Một lô cà phê đổi tay thế nào từ vườn đến quán? (*Đề xuất*)

- **`M06.3.02.01` · Một lô hàng đi qua hợp tác xã, ai giữ chứng từ ở mỗi bước?**  
  *Đề xuất mới · Hồ sơ · D10.01 (Chuỗi giá trị)* — Đọc trước: `B06.3.01` (Một lô cà phê đổi tay thế nào từ vườn đến quán?).  
  **Góc viết:** Vẽ sơ đồ người giao hàng, người phát hành chứng từ và người mua trong một đợt bán chung.  
  **Tư liệu cần có:** Phiếu nhập kho, sổ thành viên và bảng kê giao hàng đã ẩn thông tin cá nhân.
- **`M06.3.02.02` · Lần từ mã in trên bao xuất khẩu về phiếu đóng hàng**  
  *Đề xuất mới · Thực hành · D10.01 (Chuỗi giá trị)* — Đọc trước: `B06.3.01` (Một lô cà phê đổi tay thế nào từ vườn đến quán?).  
  **Góc viết:** Đối chiếu ký hiệu bao, số kiện và mã lô giữa ảnh thực tế với danh sách đóng gói. Khoanh phần còn thiếu liên kết.  
  **Tư liệu cần có:** Ảnh bao được phép dùng và danh sách đóng gói che tên khách.
- **`M06.3.02.03` · Giao một đơn cà phê thành nhiều chuyến, theo dõi lượng còn thiếu thế nào?**  
  *Đề xuất mới · Tình huống · D10.02 (Thị trường và thương mại)* — Đọc trước: `B06.3.01` (Một lô cà phê đổi tay thế nào từ vườn đến quán?).  
  **Góc viết:** Dựng bảng nối từng lần giao với đơn đặt hàng và biên nhận, tách chuyến chưa xác nhận khỏi hàng thực thiếu.  
  **Tư liệu cần có:** Đơn hàng mẫu, phiếu giao từng đợt và biên nhận của bên mua.

#### N06.3.03 · Đọc kết quả mua bán cà phê đặc sản

*Neo bài nền:* `B06.3.03` — Cùng ghi Robusta, vì sao hai chào giá chưa thể so ngay? (*Đề xuất*)

- **`M06.3.03.01` · Giá cao nhất phiên đấu giá đại diện cho bao nhiêu cà phê?**  
  *Đề xuất mới · Đọc dữ liệu · D10.02 (Thị trường và thương mại)* — Đọc trước: `B06.3.03` (Cùng ghi Robusta, vì sao hai chào giá chưa thể so ngay?).  
  **Góc viết:** Tính phần khối lượng của lô dẫn đầu rồi đặt cạnh phân bố giá và lượng của cả phiên.  
  **Tư liệu cần có:** Kết quả từng lô, quy đổi đơn vị và danh sách lô không bán được nếu công bố.
- **`M06.3.03.02` · Giá mỗi pound tại đấu giá và giá mỗi ký giao tận xưởng**  
  *Đề xuất mới · So sánh · D10.02 (Thị trường và thương mại)* — Đọc trước: `B06.3.03` (Cùng ghi Robusta, vì sao hai chào giá chưa thể so ngay?).  
  **Góc viết:** Lập bảng quy đổi khối lượng, tách giá ghi nhận tại phiên khỏi phí và cước đến xưởng.  
  **Tư liệu cần có:** Thể lệ phiên, bảng phí và báo cước có cùng mốc thời gian.

#### N06.3.04 · Đọc số liệu xuất khẩu

*Neo bài nền:* `B06.3.02` — Bản tin giá cà phê đang nói đến loại hàng nào? (*Đề xuất*)

- **`M06.3.04.01` · Niên vụ và năm dương lịch làm thay đổi cách đọc số liệu ra sao?**  
  *Đề xuất mới · Giải thích · D10.02 (Thị trường và thương mại)* — Đọc trước: `B06.3.02` (Bản tin giá cà phê đang nói đến loại hàng nào?).  
  **Góc viết:** Xếp từng tháng xuất hàng lên hai trục thời gian để thấy phần giao nhau và phần bị bỏ sót.  
  **Tư liệu cần có:** Số liệu theo tháng, định nghĩa kỳ báo cáo của hai cơ quan.
- **`M06.3.04.02` · Gộp cà phê nhân, rang và hòa tan trong một bảng sản lượng**  
  *Đề xuất mới · Thực hành · D10.02 (Thị trường và thương mại)* — Đọc trước: `B06.3.02` (Bản tin giá cà phê đang nói đến loại hàng nào?).  
  **Góc viết:** Chú giải trọng lượng sản phẩm và lượng quy đổi về nhân xanh. Đánh dấu dòng thiếu hệ số để cộng chung.  
  **Tư liệu cần có:** Danh mục sản phẩm, chú giải thống kê và quy tắc quy đổi của bộ số liệu.
- **`M06.3.04.03` · Đơn giá xuất khẩu bình quân đổi vì giá hay vì cơ cấu hàng?**  
  *Đề xuất mới · Đọc dữ liệu · D10.02 (Thị trường và thương mại)* — Đọc trước: `B06.3.02` (Bản tin giá cà phê đang nói đến loại hàng nào?).  
  **Góc viết:** Giữ cố định tỷ trọng từng mặt hàng trong một phép tính đối chiếu rồi so với bình quân thực tế.  
  **Tư liệu cần có:** Khối lượng và trị giá xuất khẩu theo mặt hàng của hai kỳ có cùng phạm vi.

*Gợi ý tra nguồn của tuyến:* `MC01` The Coffee Guide, 4th edition; `MC13` Coffee Market Report.

[Xem 4 bài nền của tuyến 06.3](CAY-TUYEN-BAI.md#t06-3) · [Về chặng 06](#chang-06)

<a id="t06-4"></a>

### 06.4 · Tính giá vốn từ quả tươi đến túi rang

**Chủ xưởng sơ chế và xưởng rang** — Chi phí nào làm thay đổi giá vốn của một kilôgam cà phê bán được?

- **Đích của tuyến:** Sổ chi phí từ quả nhập, qua nhân đạt quy cách, tới đơn hàng rang.
- **Ranh giới kiểm soát:** Chỉ so trên cùng cơ sở khối lượng. Tách khoản đã thu và khoản tạm ước, không dùng làm dự báo lãi.
- **Quy mô:** 3 đầu bài nền + 12 đề xuất mới trong 4 nhánh.
- **Đọc chéo sang:** [Đọc chi phí và doanh số của quán](#t06-5)

#### N06.4.01 · Chi phí ẩn trong một vụ Fine Robusta

*Neo bài nền:* `B06.4.01` — Chi phí sản xuất Fine Robusta và bài toán tỷ lệ thu hồi tươi – nhân (*Đã có bản thảo*)

- **`M06.4.01.01` · Công nhà trong mùa hái nên ghi ở đâu trên sổ chi phí?**  
  *Đề xuất mới · Thực hành · D10.03 (Chi phí và hiệu quả farm/xưởng)* — Đọc trước: `B06.4.01` (Chi phí sản xuất Fine Robusta và bài toán tỷ lệ thu hồi tươi – nhân).  
  **Góc viết:** Lập hai cột tiền đã chi và thời gian gia đình đóng góp, trình bày riêng căn cứ quy đổi nếu có.  
  **Tư liệu cần có:** Sổ ngày công từng việc và mức công đối chiếu cùng địa bàn, cùng vụ.
- **`M06.4.01.02` · Một chuyến xe chở quả của nhiều vườn, chia tiền xe thế nào?**  
  *Đề xuất mới · Tình huống · D10.03 (Chi phí và hiệu quả farm/xưởng)* — Đọc trước: `B06.4.01` (Chi phí sản xuất Fine Robusta và bài toán tỷ lệ thu hồi tươi – nhân).  
  **Góc viết:** So cách phân bổ theo khối lượng và theo quãng đường, xác định lô chịu phần chênh lớn nhất.  
  **Tư liệu cần có:** Phiếu cân từng điểm đón, hành trình xe và hóa đơn vận chuyển.
- **`M06.4.01.03` · Giàn phơi dùng nhiều vụ, tính chi phí cho một mẻ ra sao?**  
  *Đề xuất mới · Đọc dữ liệu · D10.03 (Chi phí và hiệu quả farm/xưởng)* — Đọc trước: `B06.4.01` (Chi phí sản xuất Fine Robusta và bài toán tỷ lệ thu hồi tươi – nhân).  
  **Góc viết:** So số ngày chiếm giàn với diện tích sử dụng và phần thời gian bỏ trống giữa hai vụ.  
  **Tư liệu cần có:** Sổ đầu tư, nhật ký dùng giàn và diện tích của từng lô.
- **`M06.4.01.04` · Thuê xưởng sơ chế và tự làm, hai bảng chi phí có cùng phạm vi?**  
  *Đề xuất mới · So sánh · D10.03 (Chi phí và hiệu quả farm/xưởng)* — Đọc trước: `B06.4.01` (Chi phí sản xuất Fine Robusta và bài toán tỷ lệ thu hồi tươi – nhân).  
  **Góc viết:** Đánh dấu từng khoản đã gồm trong giá gia công và việc hộ vẫn phải tự lo trước khi so trên cùng đầu ra.  
  **Tư liệu cần có:** Báo giá gia công, phiếu bàn giao và nhật ký chi phí của hộ.

#### N06.4.02 · Một lô có nhiều đầu ra

*Neo bài nền:* `B06.4.01` — Chi phí sản xuất Fine Robusta và bài toán tỷ lệ thu hồi tươi – nhân (*Đã có bản thảo*)

- **`M06.4.02.01` · Nhân phụ bán sau ngày chốt sổ, ghi lại giá vốn lô bằng dữ liệu nào?**  
  *Đề xuất mới · Giải thích · D10.03 (Chi phí và hiệu quả farm/xưởng)* — Đọc trước: `B06.4.01` (Chi phí sản xuất Fine Robusta và bài toán tỷ lệ thu hồi tươi – nhân).  
  **Góc viết:** Đối chiếu hai thời điểm tạm tính và đã thu, đánh dấu giá trị hàng còn tồn để không ghi trùng.  
  **Tư liệu cần có:** Hai phiên bản bảng giá vốn, phiếu kho và chứng từ có ngày.
- **`M06.4.02.02` · Giá vốn lệch dự toán từ lúc xát hay lúc loại hạt sau sàng?**  
  *Đề xuất mới · Đọc dữ liệu · D10.03 (Chi phí và hiệu quả farm/xưởng)* — Đọc trước: `B06.4.01` (Chi phí sản xuất Fine Robusta và bài toán tỷ lệ thu hồi tươi – nhân).  
  **Góc viết:** Tách sai lệch ở từng lần cân khi tính số kg nhân đạt yêu cầu. Không dùng một tỷ lệ thu hồi gộp cho cả hai bước.  
  **Tư liệu cần có:** Cân đầu vào, phiếu sau xát, phần bị loại khi sàng và dự toán ban đầu.
- **`M06.4.02.03` · Chia chi phí cho hai lô thử nghiệm dùng chung một xưởng**  
  *Đề xuất mới · Tình huống · D10.03 (Chi phí và hiệu quả farm/xưởng)* — Đọc trước: `B06.4.01` (Chi phí sản xuất Fine Robusta và bài toán tỷ lệ thu hồi tươi – nhân).  
  **Góc viết:** Tách khoản riêng từng lô khỏi công chuẩn bị, vệ sinh và thời gian máy dùng chung. Nêu phần chưa đo được.  
  **Tư liệu cần có:** Bảng chấm công, nhật ký máy và phiếu vật tư theo lô.

#### N06.4.03 · Từ một mẻ rang đến cả đơn hàng

*Neo bài nền:* `B06.4.02` — Từ phiếu mẻ rang đến giá vốn một túi cà phê (*Đề xuất*)

- **`M06.4.03.01` · Tính chi phí một túi phối trộn từ nhiều lô nhân**  
  *Đề xuất mới · Thực hành · D10.03 (Chi phí và hiệu quả farm/xưởng)* — Đọc trước: `B06.4.02` (Từ phiếu mẻ rang đến giá vốn một túi cà phê).  
  **Góc viết:** Lần theo lượng thực dùng của từng thành phần và giá vốn riêng trước khi quy về một đơn vị đóng gói.  
  **Tư liệu cần có:** Phiếu xuất theo lô, công thức phối và bảng cân thành phẩm.
- **`M06.4.03.02` · Cùng một mẻ cà phê, đóng túi nhỏ hay túi lớn tốn gì thêm?**  
  *Đề xuất mới · So sánh · D10.03 (Chi phí và hiệu quả farm/xưởng)* — Đọc trước: `B06.4.02` (Từ phiếu mẻ rang đến giá vốn một túi cà phê).  
  **Góc viết:** So bao bì, tem, số lần cân và công đóng trên cùng khối lượng thành phẩm.  
  **Tư liệu cần có:** Hóa đơn vật tư của hai quy cách, sổ đóng gói và thời gian thao tác.
- **`M06.4.03.03` · Gửi mẫu thử cho nhiều quán, xưởng theo dõi chi phí ở đâu?**  
  *Đề xuất mới · Tình huống · D10.03 (Chi phí và hiệu quả farm/xưởng)* — Đọc trước: `B06.4.02` (Từ phiếu mẻ rang đến giá vốn một túi cà phê).  
  **Góc viết:** Nối từng túi mẫu với đơn gửi, vận chuyển và phản hồi để tách chi phí tìm khách khỏi giá thành đóng túi.  
  **Tư liệu cần có:** Sổ xuất mẫu, vận đơn và nhật ký chăm sóc khách hàng đã ẩn danh.

#### N06.4.04 · Đối soát hàng bán qua nhiều kênh

*Neo bài nền:* `B06.4.03` — Hàng còn trong kho ảnh hưởng thế nào đến kết quả bán một lô rang? (*Đề xuất*)

- **`M06.4.04.01` · Túi cà phê ký gửi đang ở quầy hay đã bán?**  
  *Đề xuất mới · Hồ sơ · D10.03 (Chi phí và hiệu quả farm/xưởng)* — Đọc trước: `B06.4.03` (Hàng còn trong kho ảnh hưởng thế nào đến kết quả bán một lô rang?).  
  **Góc viết:** Đối chiếu lượng chuyển đi, bán lẻ, trả lại và số túi tại điểm ký gửi theo một ngày chốt.  
  **Tư liệu cần có:** Phiếu xuất ký gửi, bảng kê bán và biên bản kiểm đếm.
- **`M06.4.04.02` · Từ giá niêm yết túi cà phê đến số tiền xưởng thực nhận**  
  *Đề xuất mới · Đọc dữ liệu · D10.03 (Chi phí và hiệu quả farm/xưởng)* — Đọc trước: `B06.4.03` (Hàng còn trong kho ảnh hưởng thế nào đến kết quả bán một lô rang?).  
  **Góc viết:** Dò từng dòng giảm giá, phí nền tảng và giao hàng của một đơn trực tuyến, phân biệt khoản nào do bên bán chịu.  
  **Tư liệu cần có:** Chi tiết đơn đã ẩn danh, bảng đối soát và thể lệ ưu đãi đúng thời điểm.

*Gợi ý tra nguồn của tuyến:* `MC01` The Coffee Guide, 4th edition; `MC21` The Grounds for Sharing: value distribution.

[Xem 3 bài nền của tuyến 06.4](CAY-TUYEN-BAI.md#t06-4) · [Về chặng 06](#chang-06)

<a id="t06-5"></a>

### 06.5 · Đọc chi phí và doanh số của quán

**Chủ quán và quản lý ca** — Từ một ly pha thử đến cuối ca bán, khoản chênh xuất hiện ở đâu?

- **Đích của tuyến:** Bảng ghép món, mã hủy, chiết khấu và tiền thực nhận theo ca.
- **Ranh giới kiểm soát:** Dùng chứng từ quán đã ẩn danh. Chờ dữ liệu định lượng trước khi tính giá vốn thực.
- **Quy mô:** 3 đầu bài nền + 10 đề xuất mới trong 3 nhánh.
- **Đọc chéo sang:** [Giữ chất lượng đồ uống qua từng ca làm](#t05-7)

#### N06.5.01 · Từ hóa đơn đến hành vi gọi món

*Neo bài nền:* `B06.5.03` — Món bán chạy có nên giữ trên thực đơn? (*Đề xuất*)

- **`M06.5.01.01` · Quán đông hơn hay mỗi bàn gọi thêm món?**  
  *Đề xuất mới · Đọc dữ liệu · D10.04 (Vận hành quán và kinh doanh)* — Đọc trước: `B06.5.03` (Món bán chạy có nên giữ trên thực đơn?).  
  **Góc viết:** Tách lượt hóa đơn, số món mỗi đơn và giá trị bình quân. Kiểm tra trường hợp gộp bàn hoặc tách hóa đơn.  
  **Tư liệu cần có:** Dữ liệu bán hàng theo giờ và quy tắc mở, gộp, tách đơn của quán.
- **`M06.5.01.02` · Khách thường gọi món nào cùng cà phê đen?**  
  *Đề xuất mới · Thực hành · D10.04 (Vận hành quán và kinh doanh)* — Đọc trước: `B06.5.03` (Món bán chạy có nên giữ trên thực đơn?).  
  **Góc viết:** Lập bảng cặp món trên cùng hóa đơn và kiểm lại tần suất bán riêng của từng món trước khi diễn giải.  
  **Tư liệu cần có:** Danh sách món từng đơn, mã combo và các lần đổi tên món.
- **`M06.5.01.03` · Món ít bán vì ít khách chọn hay vì thường hết sớm?**  
  *Đề xuất mới · Tình huống · D10.04 (Vận hành quán và kinh doanh)* — Đọc trước: `B06.5.03` (Món bán chạy có nên giữ trên thực đơn?).  
  **Góc viết:** Đếm số giờ món thực sự có thể đặt rồi đối chiếu với khung giờ khách hỏi mua.  
  **Tư liệu cần có:** Lịch mở bán, nhật ký hết nguyên liệu và lịch sử tắt món trên ứng dụng.

#### N06.5.02 · Soi chênh lệch trong sổ ca

*Neo bài nền:* `B06.5.02` — Cuối ca hụt sữa và cốt cà phê, nên đối chiếu sổ nào? (*Đề xuất*)

- **`M06.5.02.01` · Ly pha lại, ly mời và ly nhân viên uống đi vào sổ nào?**  
  *Đề xuất mới · Hồ sơ · D10.04 (Vận hành quán và kinh doanh)* — Đọc trước: `B06.5.02` (Cuối ca hụt sữa và cốt cà phê, nên đối chiếu sổ nào?).  
  **Góc viết:** Thiết kế mẫu ghi món đã làm nhưng không thu tiền để đối chiếu lượng dùng với số ly thanh toán.  
  **Tư liệu cần có:** Mã lý do hủy món, phiếu pha lại và quy định nội bộ được phép trích.
- **`M06.5.02.02` · Ca sáng pha cốt cho cả ngày, hao hụt thuộc ca nào?**  
  *Đề xuất mới · Tình huống · D10.04 (Vận hành quán và kinh doanh)* — Đọc trước: `B06.5.02` (Cuối ca hụt sữa và cốt cà phê, nên đối chiếu sổ nào?).  
  **Góc viết:** Theo dấu một mẻ qua phiếu giao cốt và lượng tồn cuối mỗi ca, xác định thời điểm bắt đầu lệch.  
  **Tư liệu cần có:** Phiếu ghi sản lượng mẻ và biên bản bàn giao cốt giữa các ca.
- **`M06.5.02.03` · Hoàn tiền sau ngày bán, đối soát đơn hủy vào kỳ nào?**  
  *Đề xuất mới · Đọc dữ liệu · D10.04 (Vận hành quán và kinh doanh)* — Đọc trước: `B06.5.02` (Cuối ca hụt sữa và cốt cà phê, nên đối chiếu sổ nào?).  
  **Góc viết:** Đặt ngày bán, ngày hủy và ngày hoàn tiền ở ba cột, so doanh thu ghi nhận với tiền thực nhận.  
  **Tư liệu cần có:** Nhật ký thao tác máy bán hàng và hóa đơn điều chỉnh đã ẩn danh.

#### N06.5.03 · Doanh số theo kênh và khung giờ

*Neo bài nền:* `B06.5.03` — Món bán chạy có nên giữ trên thực đơn? (*Đề xuất*)

- **`M06.5.03.01` · Cùng một ly sữa đá, bán tại quầy và giao tận nơi khác khoản nào?**  
  *Đề xuất mới · So sánh · D10.04 (Vận hành quán và kinh doanh)* — Đọc trước: `B06.5.03` (Món bán chạy có nên giữ trên thực đơn?).  
  **Góc viết:** So bao bì, phụ phí, phần khuyến mãi quán chịu và số tiền về trên hai đơn cùng món.  
  **Tư liệu cần có:** Hóa đơn quầy, đối soát ứng dụng và phiếu xuất bao bì.
- **`M06.5.03.02` · Ưu đãi buổi chiều có kéo thêm khách hay chỉ đổi giờ mua?**  
  *Đề xuất mới · Đọc dữ liệu · D10.04 (Vận hành quán và kinh doanh)* — Đọc trước: `B06.5.03` (Món bán chạy có nên giữ trên thực đơn?).  
  **Góc viết:** Vẽ lại phân bố hóa đơn cả ngày trước và trong chương trình. Đánh dấu ảnh hưởng của ngày nghỉ và thời tiết.  
  **Tư liệu cần có:** Mốc áp dụng ưu đãi, số đơn từng giờ và thông tin các ngày đối chiếu.
- **`M06.5.03.03` · Khách ngồi lâu, đo mức sử dụng chỗ ngồi thế nào?**  
  *Đề xuất mới · Tình huống · D10.04 (Vận hành quán và kinh doanh)* — Đọc trước: `B06.5.03` (Món bán chạy có nên giữ trên thực đơn?).  
  **Góc viết:** Kết hợp số ghế có khách theo từng khung giờ với doanh số tại chỗ. Ghi giới hạn khi một bàn dùng nhiều hóa đơn.  
  **Tư liệu cần có:** Sơ đồ ghế, lượt đếm ẩn danh và dữ liệu tách đơn mang đi.
- **`M06.5.03.04` · Đọc tỷ lệ khách quay lại từ thẻ tích điểm**  
  *Đề xuất mới · Thực hành · D10.04 (Vận hành quán và kinh doanh)* — Đọc trước: `B06.5.03` (Món bán chạy có nên giữ trên thực đơn?).  
  **Góc viết:** Theo một nhóm mở thẻ cùng kỳ, tách thẻ dùng chung và khách không tham gia khỏi phạm vi thống kê.  
  **Tư liệu cần có:** Lịch sử tích điểm đã ẩn danh và thể lệ chương trình theo kỳ.

*Gợi ý tra nguồn của tuyến:* `MC01` The Coffee Guide, 4th edition.

[Xem 3 bài nền của tuyến 06.5](CAY-TUYEN-BAI.md#t06-5) · [Về chặng 06](#chang-06)

<a id="t06-6"></a>

### 06.6 · Kiểm chứng lời giới thiệu về cà phê bền vững

**Hợp tác xã và người mua cà phê** — Cần xem hồ sơ nào trước khi tin một tuyên bố về môi trường hoặc thu nhập?

- **Đích của tuyến:** Bảng kiểm tuyên bố trên nhãn theo chứng từ, phạm vi, ngày và người xác nhận.
- **Ranh giới kiểm soát:** Phân biệt tiêu chuẩn tự nguyện, chứng nhận và quy định. Kiểm tra lại phiên bản khi giao bài.
- **Quy mô:** 4 đầu bài nền + 10 đề xuất mới trong 3 nhánh.
- **Đọc chéo sang:** [Đọc hồ sơ vùng trồng Việt Nam](#t01-3)

#### N06.6.01 · Từ dấu chứng nhận đến chứng từ giao dịch

*Neo bài nền:* `B06.6.01` — Một chứng nhận cà phê cho biết gì về lô đang mua? (*Đề xuất*)

- **`M06.6.01.01` · Tên hợp tác xã có trên chứng nhận, thửa vườn của mình có trong phạm vi nào?**  
  *Đề xuất mới · Thực hành · D10.05 (Bền vững và trách nhiệm)* — Đọc trước: `B06.6.01` (Một chứng nhận cà phê cho biết gì về lô đang mua?).  
  **Góc viết:** Lần từ tên đơn vị tới phụ lục thành viên và kỳ vụ, ghi phần hồ sơ người mua chưa được xem.  
  **Tư liệu cần có:** Mẫu chứng nhận nhóm, phụ lục đã ẩn danh và quy tắc phạm vi của chương trình.
- **`M06.6.01.02` · Cân bằng khối lượng trong chứng nhận cà phê có nghĩa gì?**  
  *Đề xuất mới · Giải thích · D10.05 (Bền vững và trách nhiệm)* — Đọc trước: `B06.6.01` (Một chứng nhận cà phê cho biết gì về lô đang mua?).  
  **Góc viết:** Minh họa dòng hàng và dòng ghi sổ trong một chương trình cụ thể để đọc đúng mức truy xuất được công bố.  
  **Tư liệu cần có:** Hướng dẫn truy xuất của chương trình theo phiên bản và bảng giao dịch minh họa.
- **`M06.6.01.03` · Tiền thưởng chứng nhận đã đi tới đâu trong hợp tác xã?**  
  *Đề xuất mới · Hồ sơ · D10.05 (Bền vững và trách nhiệm)* — Đọc trước: `B06.6.01` (Một chứng nhận cà phê cho biết gì về lô đang mua?).  
  **Góc viết:** Vẽ dòng tiền từ phiếu thu đến khoản phân bổ cho thành viên và quỹ chung. Tách khoản đã chi khỏi khoản mới dự kiến.  
  **Tư liệu cần có:** Bảng kê tiền thưởng, biên bản họp và chứng từ chi đã được đồng ý cho sử dụng.

#### N06.6.02 · Kiểm lại lời hứa về môi trường

*Neo bài nền:* `B06.6.02` — Hai báo cáo về nước và phát thải có đang tính cùng một đơn vị? (*Đề xuất*)

- **`M06.6.02.01` · Một báo cáo tính cả nước mưa, báo cáo kia chỉ tính nước tưới**  
  *Đề xuất mới · So sánh · D10.05 (Bền vững và trách nhiệm)* — Đọc trước: `B06.6.02` (Hai báo cáo về nước và phát thải có đang tính cùng một đơn vị?).  
  **Góc viết:** Tách nguồn nước, lượng lấy vào và cách tính phần tiêu thụ trước khi so hai công bố về cà phê.  
  **Tư liệu cần có:** Thuyết minh phương pháp của hai báo cáo, dữ liệu mưa và sổ tưới có năm đối chiếu.
- **`M06.6.02.02` · Vườn cà phê trồng xen sầu riêng, phát thải được chia cho bên nào?**  
  *Đề xuất mới · Đọc dữ liệu · D10.05 (Bền vững và trách nhiệm)* — Đọc trước: `B06.6.02` (Hai báo cáo về nước và phát thải có đang tính cùng một đơn vị?).  
  **Góc viết:** So kết quả khi phân bổ đầu vào chung theo diện tích hoặc sản lượng, chỉ ra dữ liệu còn thiếu.  
  **Tư liệu cần có:** Hồ sơ sử dụng vật tư theo cây và nghiên cứu vòng đời có quy tắc phân bổ rõ.
- **`M06.6.02.03` · Từ bao cà phê ghi “có thể tái chế” đến điểm thu gom ở địa phương**  
  *Đề xuất mới · Hồ sơ · D10.05 (Bền vững và trách nhiệm)* — Đọc trước: `B06.6.02` (Hai báo cáo về nước và phát thải có đang tính cùng một đơn vị?).  
  **Góc viết:** Vẽ hành trình của một mẫu bao sau sử dụng, kiểm từng bộ phận với tiêu chí tiếp nhận tại nơi bán.  
  **Tư liệu cần có:** Cấu tạo bao, tiêu chí của điểm thu gom và phỏng vấn đơn vị phân loại.
- **`M06.6.02.04` · Đổi cốc dùng một lần sang cốc hoàn trả, quán phải ghi thêm gì?**  
  *Đề xuất mới · Tình huống · D10.05 (Bền vững và trách nhiệm)* — Đọc trước: `B06.6.02` (Hai báo cáo về nước và phát thải có đang tính cùng một đơn vị?).  
  **Góc viết:** Theo số vòng dùng thực tế, cốc thất lạc, vận chuyển và rửa. Chỉ rõ phần chưa đủ dữ liệu để so tác động.  
  **Tư liệu cần có:** Sổ luân chuyển cốc, số liệu rửa và phạm vi của nghiên cứu đối chiếu.

#### N06.6.03 · Đọc số liệu sinh kế của người trồng

*Neo bài nền:* `B06.6.03` — Giá mua tăng có đủ để kết luận thu nhập nhà vườn tăng? (*Đề xuất*)

- **`M06.6.03.01` · Thu nhập bình quân có đại diện cho hộ trồng ít cà phê?**  
  *Đề xuất mới · Đọc dữ liệu · D10.05 (Bền vững và trách nhiệm)* — Đọc trước: `B06.6.03` (Giá mua tăng có đủ để kết luận thu nhập nhà vườn tăng?).  
  **Góc viết:** So trung vị và phân bố theo quy mô vườn. Kiểm xem hộ nhỏ có đủ mặt trong mẫu khảo sát.  
  **Tư liệu cần có:** Bảng phân nhóm diện tích, mô tả lấy mẫu và dữ liệu khảo sát đã ẩn danh.
- **`M06.6.03.02` · Tiền công hái tính theo ký và theo ngày có so được với nhau?**  
  *Đề xuất mới · So sánh · D10.05 (Bền vững và trách nhiệm)* — Đọc trước: `B06.6.03` (Giá mua tăng có đủ để kết luận thu nhập nhà vườn tăng?).  
  **Góc viết:** Đặt số giờ, khối lượng thực hái, chi phí đi lại và phần ăn ở cạnh cách trả công của từng nhóm.  
  **Tư liệu cần có:** Sổ công cùng vụ và phỏng vấn người lao động có đồng thuận.
- **`M06.6.03.03` · Cà phê đóng góp bao nhiêu vào thu nhập cả năm của một hộ?**  
  *Đề xuất mới · Hồ sơ · D10.05 (Bền vững và trách nhiệm)* — Đọc trước: `B06.6.03` (Giá mua tăng có đủ để kết luận thu nhập nhà vườn tăng?).  
  **Góc viết:** Lập lịch nguồn thu theo tháng, tách cà phê, cây trồng xen và công việc ngoài vườn để đọc đúng báo cáo sinh kế.  
  **Tư liệu cần có:** Khảo sát thu nhập hộ có giải thích kỳ ghi nhận và dữ liệu đã ẩn danh.

*Gợi ý tra nguồn của tuyến:* `MC22` Coffee Sustainability Reference Code; `MC26` Fairtrade Standard for Coffee Small-scale Producers.

[Xem 4 bài nền của tuyến 06.6](CAY-TUYEN-BAI.md#t06-6) · [Về chặng 06](#chang-06)

<a id="t06-7"></a>

### 06.7 · Tìm dấu vết văn hóa qua cách uống cà phê

**Người yêu cà phê và người kể chuyện ở quán** — Một món uống kể được gì về nơi chốn và thời kỳ nó xuất hiện?

- **Đích của tuyến:** Dòng thời gian một món uống qua thực đơn, ảnh gốc và lời kể có niên đại.
- **Ranh giới kiểm soát:** Tách lần xuất hiện sớm nhất tìm thấy khỏi tuyên bố ai phát minh ra món.
- **Quy mô:** 3 đầu bài nền + 10 đề xuất mới trong 3 nhánh.
- **Đọc chéo sang:** [Giữ vị cà phê trong những ly có sữa và kem](#t05-2)

#### N06.7.01 · Những không gian cà phê của một thành phố

*Neo bài nền:* `B06.7.01` — Người Việt uống cà phê phin thế nào qua ảnh và thực đơn cũ? (*Đề xuất*)

- **`M06.7.01.01` · Cà phê vợt Sài Gòn qua câu chuyện của người đứng bếp**  
  *Đề xuất mới · Hồ sơ · D10.06 (Văn hóa và lịch sử uống)* — Đọc trước: `B06.7.01` (Người Việt uống cà phê phin thế nào qua ảnh và thực đơn cũ?).  
  **Góc viết:** Lần theo quầy pha của một gia đình qua hai thế hệ, ghi phần thay đổi về dụng cụ và nhịp phục vụ.  
  **Tư liệu cần có:** Phỏng vấn có đồng thuận, ảnh quán có niên đại và hiện vật được phép chụp.
- **`M06.7.01.02` · Một quán cóc Hà Nội thay đổi thế nào từ sáng đến tối?**  
  *Đề xuất mới · Tình huống · D10.06 (Văn hóa và lịch sử uống)* — Đọc trước: `B06.7.01` (Người Việt uống cà phê phin thế nào qua ảnh và thực đơn cũ?).  
  **Góc viết:** Ký họa cách kê ghế, gọi món và nhường chỗ trong một ngày, giữ phạm vi ở đúng góc phố quan sát.  
  **Tư liệu cần có:** Nhật ký điền dã theo giờ và lời kể đã được phép sử dụng.
- **`M06.7.01.03` · Đi nghe nhạc ở quán cà phê Đà Lạt qua những tờ chương trình cũ**  
  *Đề xuất mới · Hồ sơ · D10.06 (Văn hóa và lịch sử uống)* — Đọc trước: `B06.7.01` (Người Việt uống cà phê phin thế nào qua ảnh và thực đơn cũ?).  
  **Góc viết:** Ghép tên quán, đêm diễn và ký ức người nghe, chú thích chỗ tư liệu in khác lời kể.  
  **Tư liệu cần có:** Vé hoặc tờ chương trình có ngày, tin báo địa phương và phỏng vấn khách cũ.
- **`M06.7.01.04` · Quán gần bến xe và quán trong hẻm đón khách buổi sớm ra sao?**  
  *Đề xuất mới · So sánh · D10.06 (Văn hóa và lịch sử uống)* — Đọc trước: `B06.7.01` (Người Việt uống cà phê phin thế nào qua ảnh và thực đơn cũ?).  
  **Góc viết:** Đọc mối liên hệ giữa thời gian chờ, nhịp gọi món và cách bố trí chỗ ngồi trong hai trường hợp cùng thành phố.  
  **Tư liệu cần có:** Ghi chép cùng khung giờ, bản vẽ mặt bằng và phỏng vấn chủ quán.

#### N06.7.02 · Từ ngữ trên thực đơn Việt

*Neo bài nền:* `B06.7.02` — Cà phê sữa, cà phê trứng, cà phê muối đi vào thực đơn từ khi nào? (*Đề xuất*)

- **`M06.7.02.01` · “Nâu đá” và “sữa đá” được gọi thế nào ở từng quán?**  
  *Đề xuất mới · Giải thích · D10.06 (Văn hóa và lịch sử uống)* — Đọc trước: `B06.7.02` (Cà phê sữa, cà phê trứng, cà phê muối đi vào thực đơn từ khi nào?).  
  **Góc viết:** Đặt cách gọi của khách cạnh tên in trên thực đơn và lời xác nhận của người pha, ghi rõ địa điểm và thời kỳ.  
  **Tư liệu cần có:** Thực đơn có xuất xứ ở Hà Nội và TP.HCM, phỏng vấn tại quầy.
- **`M06.7.02.02` · Theo dấu cách viết “bạc xỉu” trên bảng hiệu và báo cũ**  
  *Đề xuất mới · Hồ sơ · D10.06 (Văn hóa và lịch sử uống)* — Đọc trước: `B06.7.02` (Cà phê sữa, cà phê trứng, cà phê muối đi vào thực đơn từ khi nào?).  
  **Góc viết:** Lập bộ ảnh các cách viết có mốc thời gian, tách tư liệu chữ viết khỏi các giả thuyết truyền miệng về nguồn gốc.  
  **Tư liệu cần có:** Báo lưu trữ, bảng hiệu có thể xác định niên đại và tư liệu ngôn ngữ.
- **`M06.7.02.03` · Khi nào tên vùng trồng bắt đầu xuất hiện trên thực đơn của một quán?**  
  *Đề xuất mới · Đọc dữ liệu · D10.06 (Văn hóa và lịch sử uống)* — Đọc trước: `B06.7.02` (Cà phê sữa, cà phê trứng, cà phê muối đi vào thực đơn từ khi nào?).  
  **Góc viết:** Theo dõi các lần đổi thực đơn để xem người bán giới thiệu xuất xứ hạt ra sao qua từng thời kỳ.  
  **Tư liệu cần có:** Các bản thực đơn liên tiếp của cùng quán, lời kể của người biên soạn.

#### N06.7.03 · Một lời mời cà phê qua nhiều thế hệ

*Neo bài nền:* `B06.7.03` — Một lần uống cà phê ở Việt Nam, Ý và Ethiopia có gì khác? (*Đề xuất*)

- **`M06.7.03.01` · “Đi cà phê” có nhất thiết là gọi một ly cà phê?**  
  *Đề xuất mới · Tình huống · D10.06 (Văn hóa và lịch sử uống)* — Đọc trước: `B06.7.03` (Một lần uống cà phê ở Việt Nam, Ý và Ethiopia có gì khác?).  
  **Góc viết:** So lời mời với món thực gọi và mục đích gặp mặt qua câu chuyện của vài nhóm bạn.  
  **Tư liệu cần có:** Phỏng vấn theo nhóm tuổi có đồng thuận, nhật ký gặp gỡ tự nguyện.
- **`M06.7.03.02` · Phin cà phê trong hành lý của người Việt xa quê**  
  *Đề xuất mới · Hồ sơ · D10.06 (Văn hóa và lịch sử uống)* — Đọc trước: `B06.7.03` (Một lần uống cà phê ở Việt Nam, Ý và Ethiopia có gì khác?).  
  **Góc viết:** Theo một chiếc phin từ lúc mang đi đến cách chủ nhân dùng khi tiếp khách và kể lại cho con cháu.  
  **Tư liệu cần có:** Ảnh hiện vật, lịch sử gia đình và phỏng vấn hai thế hệ được phép trích.
- **`M06.7.03.03` · Từ bàn cà phê đọc báo đến bàn làm việc có máy tính**  
  *Đề xuất mới · So sánh · D10.06 (Văn hóa và lịch sử uống)* — Đọc trước: `B06.7.03` (Một lần uống cà phê ở Việt Nam, Ý và Ethiopia có gì khác?).  
  **Góc viết:** Đối chiếu ảnh và nội quy của hai không gian quán để kể sự thay đổi trong cách khách dùng thời gian.  
  **Tư liệu cần có:** Ảnh có niên đại, nội quy và lời kể của người quản lý ở từng thời kỳ.

*Gợi ý tra nguồn của tuyến:* `MC27` Nghệ thuật bí ẩn của cà phê Việt Nam; `MC29` Hương vị Việt Nam: câu chuyện văn hóa cà phê.

[Xem 3 bài nền của tuyến 06.7](CAY-TUYEN-BAI.md#t06-7) · [Về chặng 06](#chang-06)

<a id="t06-8"></a>

### 06.8 · Đọc nghiên cứu về cà phê, dinh dưỡng và sức khỏe

**Người uống muốn kiểm tra thông tin sức khỏe** — Một nghiên cứu thực sự đo điều gì và kết quả có thể áp dụng cho ai?

- **Đích của tuyến:** Phiếu đọc nghiên cứu theo khẩu phần, quần thể, loại bằng chứng và kết quả thực đo.
- **Ranh giới kiểm soát:** Giữ toàn tuyến chờ nguồn y khoa cập nhật và người duyệt. Không đưa lời khuyên điều trị hay liều cá nhân.
- **Quy mô:** 4 đầu bài nền + 10 đề xuất mới trong 3 nhánh.
- **Đọc chéo sang:** [Gọi tên điều mình nếm thấy](#t06-1)

#### N06.8.01 · Đọc cách nghiên cứu xác định lượng cà phê

*Neo bài nền:* `B06.8.01` — Một “tách cà phê” trong nghiên cứu được tính thế nào? (*Chờ y khoa*)

- **`M06.8.01.01` · Nhật ký uống và bảng hỏi nhớ lại cho hai con số khác nhau, đọc số nào?**  
  *Chờ y khoa · So sánh · D10.08 (Cà phê, dinh dưỡng & sức khỏe)* — Đọc trước: `B06.8.01` (Một “tách cà phê” trong nghiên cứu được tính thế nào?).  
  **Góc viết:** Đối chiếu kỳ ghi nhận, số ngày quan sát và cách tác giả xử lý sai lệch nhớ lại.  
  **Tư liệu cần có:** Nghiên cứu y khoa so hai phương pháp, mẫu bảng hỏi và người duyệt chuyên môn.
- **`M06.8.01.02` · Nghiên cứu theo dõi nhiều năm có ghi nhận lúc người tham gia đổi thói quen?**  
  *Chờ y khoa · Đọc dữ liệu · D10.08 (Cà phê, dinh dưỡng & sức khỏe)* — Đọc trước: `B06.8.01` (Một “tách cà phê” trong nghiên cứu được tính thế nào?).  
  **Góc viết:** Vẽ các lần hỏi lại lượng uống trên trục thời gian và đánh dấu khoảng chỉ có số đo ban đầu.  
  **Tư liệu cần có:** Bài báo y khoa theo dõi dọc, lịch khảo sát trong phụ lục và chuyên gia dịch tễ rà soát.
- **`M06.8.01.03` · Caffeine từ trà và nước tăng lực nằm ở đâu trong bảng kết quả?**  
  *Chờ y khoa · Giải thích · D10.08 (Cà phê, dinh dưỡng & sức khỏe)* — Đọc trước: `B06.8.01` (Một “tách cà phê” trong nghiên cứu được tính thế nào?).  
  **Góc viết:** Tách biến tổng lượng caffeine khỏi biến lượng cà phê để đọc đúng phạm vi kết luận của tác giả.  
  **Tư liệu cần có:** Bảng mã đồ uống và phương pháp của nghiên cứu dinh dưỡng có người duyệt y khoa.

#### N06.8.02 · Từ cách đo giấc ngủ đến cách đọc kết quả

*Neo bài nền:* `B06.8.03` — Nghiên cứu về caffeine và giấc ngủ đã quan sát hay thử nghiệm điều gì? (*Chờ y khoa*)

- **`M06.8.02.01` · “Ngủ kém” được người tham gia kể lại hay thiết bị ghi nhận?**  
  *Chờ y khoa · So sánh · D10.08 (Cà phê, dinh dưỡng & sức khỏe)* — Đọc trước: `B06.8.03` (Nghiên cứu về caffeine và giấc ngủ đã quan sát hay thử nghiệm điều gì?).  
  **Góc viết:** Đặt thang tự chấm cạnh chỉ số đo bằng thiết bị, xác định kết quả nào thực sự xuất hiện trong tiêu đề nghiên cứu.  
  **Tư liệu cần có:** Nghiên cứu y khoa có hai cách đo, mô tả thiết bị và chuyên gia giấc ngủ thẩm định.
- **`M06.8.02.02` · Giờ uống cà phê được tính theo đồng hồ hay theo giờ đi ngủ?**  
  *Chờ y khoa · Đọc dữ liệu · D10.08 (Cà phê, dinh dưỡng & sức khỏe)* — Đọc trước: `B06.8.03` (Nghiên cứu về caffeine và giấc ngủ đã quan sát hay thử nghiệm điều gì?).  
  **Góc viết:** So cách tác giả ghi thời điểm uống với lịch ngủ riêng của người tham gia, lưu ý trường hợp làm ca.  
  **Tư liệu cần có:** Đề cương và phụ lục nghiên cứu y khoa có nhật ký thời điểm, người duyệt chuyên môn.
- **`M06.8.02.03` · Một người tham gia cả hai giai đoạn thử nghiệm, nên đọc bảng kết quả thế nào?**  
  *Chờ y khoa · Tình huống · D10.08 (Cà phê, dinh dưỡng & sức khỏe)* — Đọc trước: `B06.8.03` (Nghiên cứu về caffeine và giấc ngủ đã quan sát hay thử nghiệm điều gì?).  
  **Góc viết:** Lần theo dữ liệu ghép cặp để phân biệt số người và số lượt đo trong báo cáo đã công bố.  
  **Tư liệu cần có:** Bài báo y khoa có thiết kế bắt chéo, bảng phân tích và người duyệt thống kê y học.

#### N06.8.03 · Kiểm tra một tiêu đề tin sức khỏe

*Neo bài nền:* `B06.8.04` — Tổng quan về cà phê và sức khỏe có bao gồm nhóm người mình quan tâm? (*Chờ y khoa*)

- **`M06.8.03.01` · Bản tin về cà phê nói “giảm nguy cơ”, con số ấy được tính từ đâu?**  
  *Chờ y khoa · Thực hành · D10.08 (Cà phê, dinh dưỡng & sức khỏe)* — Đọc trước: `B06.8.04` (Tổng quan về cà phê và sức khỏe có bao gồm nhóm người mình quan tâm?).  
  **Góc viết:** Tìm nhóm đối chiếu, số trường hợp và thời gian theo dõi trong bài gốc. Đánh dấu khi thiếu dữ liệu để diễn giải mức tuyệt đối.  
  **Tư liệu cần có:** Tin có dẫn nguồn, bảng kết quả gốc và chuyên gia dịch tễ thẩm định.
- **`M06.8.03.02` · Nhóm “không uống cà phê” gồm cả người từng uống hay chỉ người chưa uống?**  
  *Chờ y khoa · Tình huống · D10.08 (Cà phê, dinh dưỡng & sức khỏe)* — Đọc trước: `B06.8.04` (Tổng quan về cà phê và sức khỏe có bao gồm nhóm người mình quan tâm?).  
  **Góc viết:** Tra tiêu chí chia nhóm và xem tác giả có báo cáo riêng người đã thay đổi thói quen hay không.  
  **Tư liệu cần có:** Định nghĩa nhóm trong bài báo y khoa, phân tích bổ sung và người duyệt chuyên môn.
- **`M06.8.03.03` · Kết quả riêng cho một nhóm tuổi đã được dự kiến từ đầu chưa?**  
  *Chờ y khoa · Đọc dữ liệu · D10.08 (Cà phê, dinh dưỡng & sức khỏe)* — Đọc trước: `B06.8.04` (Tổng quan về cà phê và sức khỏe có bao gồm nhóm người mình quan tâm?).  
  **Góc viết:** Đối chiếu câu hỏi đăng ký trước với phân tích nhóm nhỏ và cách báo chí chọn kết quả để đưa tin.  
  **Tư liệu cần có:** Đề cương đăng ký, báo cáo y khoa đầy đủ và chuyên gia thống kê y học rà soát.
- **`M06.8.03.04` · Nhiều bài báo về cà phê có đang dùng chung một nhóm người tham gia?**  
  *Chờ y khoa · Hồ sơ · D10.08 (Cà phê, dinh dưỡng & sức khỏe)* — Đọc trước: `B06.8.04` (Tổng quan về cà phê và sức khỏe có bao gồm nhóm người mình quan tâm?).  
  **Góc viết:** Lập bảng tên đoàn hệ, địa điểm và thời gian tuyển để nhận ra dữ liệu có thể trùng giữa các báo cáo.  
  **Tư liệu cần có:** Danh sách nghiên cứu trong tổng quan y khoa, hồ sơ đoàn hệ và người duyệt chuyên môn.

*Gợi ý tra nguồn của tuyến:* `R38` Coffee and Caffeine Consumption for Human Health.

[Xem 4 bài nền của tuyến 06.8](CAY-TUYEN-BAI.md#t06-8) · [Về chặng 06](#chang-06)
