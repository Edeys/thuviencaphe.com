# Những đầu vào cần xác nhận trước khi công khai

Mặc định biên tập theo [định hướng thư viện thực hành](KIEN-TRUC-DANH-MUC-VA-CHIEN-LUOC-SEO.md). Các lựa chọn bên dưới chỉ thay đổi ưu tiên sau khi có xác nhận.

---

## 1. Mục tiêu chuyển đổi chính của `thuviencaphe.com` *(chọn 1 ưu tiên chính + 1 ưu tiên phụ)*
- [ ] **Kéo uy tín & khách hàng B2C/B2B sang `6thocoffee.com`** (mua hạt rang mộc, Fine Robusta, nhân xanh)
- [ ] **Thu lead B2B / Hợp tác gia công sơ chế & bao tiêu lô Fine Robusta**
- [ ] **Bán khóa học / sổ tay / tư vấn kỹ thuật sơ chế – rang**
- [ ] **Thu nhập nội dung (Affiliate máy pha/máy xay/dụng cụ, tài trợ sạch)**

**Ghi chú của anh:** `___________________________________________________________`

---

## 2. Kho ảnh thật & số liệu thực địa được phép công khai *(Vũ khí Information Gain)*
Đổ ảnh gốc (JPG/PNG/HEIC/WebP) vào thư mục riêng **`F:\Thuviencaphe.com\private\media-inbox\`** *(đã tách khỏi build công khai)* kèm file `notes.txt` ghi ngắn 1 dòng/ảnh:
- [ ] Ảnh vườn cà phê Tây Nguyên (giống TR, xanh lùn, quả chín trên cành)
- [ ] Ảnh xưởng sơ chế Gia Nghĩa (xát vỏ, phuy 120L, đo pH Hanna, đo Brix quang học, giàn phơi, bao GrainPro)
- [ ] Ảnh hạt nhân xanh, hạt rang mộc vừa vs đậm, mẫu lỗi hạt
- [ ] Ảnh pha phin, Cold Brew, Espresso, bàn cupping
- [ ] Bảng số liệu thực nghiệm vụ mùa 2026 được phép trích công khai *(ẩn thông tin nội bộ/bí mật công thức nếu muốn)*

---

## 3. Bộ Thực thể Tác giả & Thương hiệu (`Entity Pack` cho E-E-A-T & Schema `sameAs`)
Hiện file [authors.ts](../../web/src/data/authors.ts) đã tạo sẵn hồ sơ `ban-bien-tap` và `xuan-loi`. Anh xác nhận/bổ sung:
- **Tên tác giả hiển thị công khai trên bài thực địa:** `Xuân Lợi` *(hay tên/bút danh khác?)*
- **Ảnh chân dung tác giả (nếu muốn hiện):** `Chưa / Có`
- **Email biên tập chính thức muốn hiển thị:** hiện đang để `bientap@thuviencaphe.com` *(đổi nếu anh dùng Gmail/domain khác)*
- **Danh sách link chính thức gắn vào Schema `sameAs`:**
  - Website thương hiệu liên kết: `https://6thocoffee.com/` *(có muốn liên kết công khai không?)*
  - Facebook Page / Group: `__________________________`
  - YouTube Channel: `__________________________`
  - LinkedIn / TikTok: `__________________________`
- **Cố vấn rà soát chuyên môn (R Grader / Q Grader / Kỹ sư nông học nếu có):** `__________________________`

---

## 4. Ngân sách dữ liệu

Đã dùng phê duyệt một lần ngày 31/12/2026 cho 240 truy vấn, phí thực tế 0,02268 USD. Không có quyền chi định kỳ. Đọc dữ liệu đã lưu trước khi đề xuất một lần tra mới.

## 5. Giá cà phê hằng ngày

- [ ] Xác nhận nguồn có quyền sử dụng, người trực cập nhật và cách báo lỗi khi dữ liệu trễ. Giữ ngoài đợt một khi chưa có các điều kiện này.

## 6. Đo lường khi chủ website duyệt công khai

- [ ] **Cloudflare CDN (Free)** bật trước DNCloud (hoặc chuyển thẳng static `web/out/` lên Cloudflare Workers Static Assets / Pages)
- [ ] **Google Search Console** xác minh dạng **Domain Property** qua DNS TXT + cấp quyền đọc API cho agent tự tối ưu hàng tuần
- [ ] **Bing Webmaster Tools** + tạo 1 chuỗi hex 32 ký tự làm `INDEXNOW_KEY` (dùng với `scripts/ping-indexnow.mjs`)
- [ ] **Analytics nhẹ:** chọn `GA4` / `Cloudflare Web Analytics` / `Supabase Analytics` (tương tự `6thocoffee.com`)
