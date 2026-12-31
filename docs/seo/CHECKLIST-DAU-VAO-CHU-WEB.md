# CHECKLIST 6 ĐẦU VÀO TỪ CHỦ WEBSITE ĐỂ TỐI ĐA HÓA HIỆU QUẢ SEO

> Bảng chốt nhanh dành cho anh **Xuân Lợi**. Điền hoặc trả lời từng mục khi anh tiện — càng đủ sớm, các bài viết và tự động hóa SEO càng sát thực tế và khác biệt hoàn toàn với đối thủ Việt Nam.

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

## 4. Quyền chạy dữ liệu SERP trực tiếp bằng DataForSEO (`treg`)
- [ ] Đồng ý cho agent chi quỹ nhỏ (~`$0.01–$0.03`/cụm từ số dư `treg`) để kéo **Top 10 Google VN + People Also Ask** trước khi viết mỗi bài Pillar/Spoke quan trọng.
- [ ] Giới hạn mức chi mỗi đợt: ví dụ tối đa `$0.50` / đợt 15 bài.

---

## 5. Quyết định cho Phase 2: Trang `/gia-ca-phe/` (2,7 triệu lượt tìm/tháng)
- [ ] **Giữ thuần thư viện tri thức trong 6 tháng đầu**, chỉ làm `/gia-ca-phe/` ở Phase 2 khi có API tự động cập nhật mỗi sáng.
- [ ] **Triển khai sớm** (nếu anh đã có nguồn dữ liệu giá tin cậy để tự động cập nhật).

---

## 6. Bộ kết nối đo lường ngay trước ngày Go-Live *(chỉ làm khi đủ 15–20 bài & anh ra lệnh mở index)*
- [ ] **Cloudflare CDN (Free)** bật trước DNCloud (hoặc chuyển thẳng static `web/out/` lên Cloudflare Workers Static Assets / Pages)
- [ ] **Google Search Console** xác minh dạng **Domain Property** qua DNS TXT + cấp quyền đọc API cho agent tự tối ưu hàng tuần
- [ ] **Bing Webmaster Tools** + tạo 1 chuỗi hex 32 ký tự làm `INDEXNOW_KEY` (dùng với `scripts/ping-indexnow.mjs`)
- [ ] **Analytics nhẹ:** chọn `GA4` / `Cloudflare Web Analytics` / `Supabase Analytics` (tương tự `6thocoffee.com`)
