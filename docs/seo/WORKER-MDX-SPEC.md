# QUY CHUẨN SOẠN THẢO MDX CHUẨN `CLAUDE-SEO` CHO WORKER (`THUVIENCAPHE.COM`)

Đọc kỹ toàn bộ tài liệu này trước khi tạo hoặc nâng cấp bất kỳ file `.mdx` nào trong `F:\Thuviencaphe.com\web\src\content\articles\`.

## 1. Giới hạn phạm vi bắt buộc
- **CHỈ** tạo/sửa đúng danh sách file `.mdx` được giao trong prompt.
- **TUYỆT ĐỐI CẤM** sửa `llms.txt`, `glossary.ts`, `clusters.ts`, `pillars.ts`, `CoffeeDiagrams.tsx`, `page.tsx`, `LO-TRINH-*.csv`, `verify-site.mjs`, `seo-check.mjs`, `site.ts`, `prototype/`, `scripts/deploy*.py`.
- **TUYỆT ĐỐI CẤM** chạy `npm run build`, `npm run check`, `next build`, hay `git commit`/`git push`. (Lead Orchestrator sẽ chạy kiểm định sau khi cả Wave hoàn thành.)

## 2. Tra cứu kho tư liệu gốc trước khi viết (Chống AI Slop)
Trước khi viết, dùng lệnh PowerShell sau để đối chiếu số liệu từ kho 2.159 tài liệu nội bộ:
```powershell
python "F:\Thuviencaphe.com\private\Kho-tu-lieu\cong-cu\tim_kho.py" "<tu khoa>" --domain <D01..D10> --limit 8
```
- Phân biệt rõ tiêu chuẩn quốc tế (`SCA CVA 2024`, `CQI`, `ISO`, `Codex CXC 69-2009`, `WCR`), tiêu chuẩn Việt Nam (`TCVN 4193:2014`, `WASI`, `Sổ tay cà phê vối bền vững 2022`, `CDĐL Cục SHTT`), nghiên cứu học thuật và ví dụ tính toán minh họa.
- **KHÔNG** bịa mốc giờ lên men, nhiệt độ rang hay liều lượng phân bón cố định áp dụng cho mọi vườn/máy/lô.
- **KHÔNG** bịa tên chuyên gia duyệt (`reviewer` phải ghi trung thực `"Chờ rà soát ..."`, ví dụ `"Chờ rà soát chuyên gia nông học"`).
- **KHÔNG** chèn thông tin riêng tư xưởng (như kết quả nội bộ S-33 chưa công bố hay nhật ký riêng).

## 3. Quy chuẩn Frontmatter (Sai 1 ký tự/từ là FAIL build!)
```yaml
---
title: "Tiêu đề H1 tiếng Việt tự nhiên (42–85 ký tự), rõ câu hỏi/vấn đề"
seoTitle: "Tiêu đề SEO dài CHÍNH XÁC 18–42 ký tự"
kicker: "CHẶNG XX · TÊN CHẶNG IN HOA"
category: "Tên chuyên mục ngắn"
pillarSlug: "<chính xác từ bảng giao bài>"
stage: "<01..06>"
clusterId: "<chính xác từ bảng giao bài>"
primaryTopic: "<Dxx.yy chính xác từ bảng giao bài>"
primaryKeyword: "<chính xác nguyên văn từ bảng giao bài>"
searchIntent: "<definition|informational|how-to|comparison|troubleshooting|commercial-investigation>"
articleRole: "<hub|spoke>"
level: "<basic|intermediate|advanced>"
species: ["robusta"] # hoặc ["arabica"], ["robusta","arabica"], ["liberica"]
methods: [] # ví dụ ["natural","honey","washed"], ["phin"], ["espresso"], ["v60"]
excerpt: "Meta description chủ động dài CHÍNH XÁC 120–160 ký tự, KHÔNG lặp nguyên văn title, KHÔNG chứa dấu ngoặc kép."
quickAnswer: "Đoạn trả lời trực diện dài CHÍNH XÁC 46–58 từ (đếm theo khoảng trắng). Câu đầu tiên định nghĩa hoặc giải quyết ngay câu hỏi chính của người đọc."
date: "2027-01-02"
updatedAt: "2027-01-02"
readTime: "7 phút đọc"
coverImage: "/images/<file-ton-tai>.webp"
coverAlt: "Mô tả cụ thể cảnh vật/đối tượng bằng tiếng Việt (25–120 ký tự)."
author: "Ban biên tập Thư Viện Cà Phê"
reviewer: "Chờ rà soát <lĩnh vực tương ứng>"
featured: false
relatedSlugs: ["slug-1", "slug-2", "slug-3"]
takeaways:
  - "Ý chính 1 ngắn gọn, có cơ chế/dữ liệu cốt lõi."
  - "Ý chính 2 hướng dẫn ứng dụng thực tế tại Việt Nam."
  - "Ý chính 3 nêu rõ giới hạn áp dụng hoặc sai lầm cần tránh."
faq:
  - q: "Câu hỏi thường gặp 1 sát truy vấn người Việt?"
    a: "Trả lời độc lập 35–80 từ, rõ ràng, không vòng vo."
  - q: "Câu hỏi thường gặp 2?"
    a: "Trả lời độc lập 35–80 từ."
  - q: "Câu hỏi thường gặp 3?"
    a: "Trả lời độc lập 35–80 từ."
references:
  - title: "Tên tiêu chuẩn / báo cáo / sách chính thống"
    source: "Tổ chức / tác giả, năm"
    url: "https://..."
  - title: "Nguồn tham chiếu thứ 2 có thật"
    source: "Tổ chức / tác giả, năm"
    url: "https://..."
---
```
*(Nếu dùng `author: "Xuân Lợi"` cho bài thực địa Tây Nguyên/sơ chế/Fine Robusta, thêm `authorId: "xuan-loi"`. Các bài khác dùng `author: "Ban biên tập Thư Viện Cà Phê"` và không đặt `authorId`.)*

## 4. Quy chuẩn Thân bài MDX & Luật Chống Lỗi
- **Độ dài thực chất (không bôi chữ rỗng):**
  - Bài `hub` / Mở tuyến: **1.350–1.950 từ**.
  - Bài `spoke`: **1.050–1.550 từ**.
- **Cấu trúc heading:** **4–6 thẻ `## H2`** rõ nghĩa (+ `### H3` nếu cần). **KHÔNG** dùng `# H1` trong thân bài. **KHÔNG** nhảy cấp `H2 → H4`. Mở đầu ngay dưới mỗi H2 bằng câu kết luận/trả lời trực diện (Purpose-First, ~120–170 từ dễ trích dẫn AI Overviews).
- **Bảng đối chiếu bắt buộc (≥ 1 bảng/bài):** **CHỈ** dùng HTML/JSX:
  ```jsx
  <div className="table-wrap">
    <table>
      <thead>
        <tr><th>Tiêu chí</th><th>Chi tiết</th><th>Ghi chú áp dụng</th></tr>
      </thead>
      <tbody>
        <tr><td>Mẫu</td><td>Dữ liệu</td><td>Giới hạn</td></tr>
      </tbody>
    </table>
  </div>
  ```
  **TUYỆT ĐỐI CẤM** bảng Markdown pipe (`| :--- |`).
- **Sơ đồ SVG 0-JS (khi được chỉ định):** Nhúng đúng thẻ tự đóng `<CoffeeSpeciesTreeDiagram />`, `<CoffeeAnatomyDiagram />`, `<FermentationControlDiagram />`, `<DryingAndAwDiagram />`, `<GreenGradingSieveDiagram />`, `<RoastStagesDiagram />`, `<BrewExtractionChartDiagram />`, hoặc `<CoffeeValueChainCostDiagram />`.
- **Thuật ngữ tại chỗ (`<Term>`):** Nhúng **2–5 thẻ** `<Term id="...">Tên hiển thị</Term>` từ đúng danh sách 67 ID hợp lệ:
  `fine-robusta`, `dong-vo-tinh`, `chi-dan-dia-ly`, `cva`, `ca-phe-moc`, `exocarp`, `mucilage`, `natural`, `honey`, `washed`, `siaf`, `carbonic-maceration`, `ph-len-men`, `brix`, `hoat-do-nuoc`, `ota`, `maillard`, `caramelization`, `cga`, `first-crack`, `agtron`, `degas`, `quaker`, `tds`, `extraction-yield`, `channeling`, `do-kiem`, `arabica`, `canephora`, `liberica`, `peaberry-culi`, `catimor`, `tha1`, `conilon`, `ghep-cai-tao`, `ipm`, `dat-bazan`, `tuyen-noi`, `fermaestro`, `vi-khuan-lactic`, `vi-khuan-acetic`, `wet-hulled`, `case-hardening`, `grainpro`, `coa`, `sang-18`, `swiss-water`, `turning-point`, `ror`, `dtr`, `scorching`, `tipping`, `baked`, `caffeine`, `crema`, `turbo-shot`, `burr-phang-non`, `fines`, `percolation`, `immersion`, `do-cung-gh`, `spray-drying`, `freeze-drying`, `q-grader`, `phenolic`, `ty-le-thu-hoi`, `eudr`, `cogs`.
- **Liên kết nội bộ ngữ cảnh (`3–6` link/bài):** Viết `[anchor text mô tả tự nhiên](/bai-viet/<slug>/)` rải đều trong thân bài. **KHÔNG** tự trỏ chính mình. **KHÔNG** lặp lại cùng 1 URL đích 2 lần trong thân bài. **CHỈ** trỏ tới các slug đã tồn tại thật hoặc được liệt kê trong danh sách slug hợp lệ của Wave.
- **TỪ CẤM (vi phạm là FAIL):** Tuyệt đối KHÔNG viết `lượt tìm`, `lượt tra cứu`, `lượt/tháng`, `KD 0`, `KD 10`, hay ký tự ẩn zero-width (`\u200b`, `\ufeff`...).
- **Cú pháp MDX an toàn:** Không viết dấu `<` hoặc `>` trần liền trước chữ/số trong văn xuôi (ví dụ viết `dưới 12%`, `trên 80 điểm`, `lớn hơn 0,60` thay vì `<12%`, `>80`, `>0.60`). Không dùng dấu ngoặc nhọn `{ }` trần trong văn xuôi.

## 5. Tự kiểm tra bằng Python trước khi báo hoàn thành
Worker chạy lệnh kiểm tra nhanh sau trên các file vừa viết/sửa để chắc chắn không lệch dù 1 từ/ký tự:
```powershell
python -c "
import re
from pathlib import Path
slugs = ['<slug-1>', '<slug-2>']
for s in slugs:
    raw = Path(rf'F:\Thuviencaphe.com\web\src\content\articles\{s}.mdx').read_text(encoding='utf-8')
    _, fm, body = raw.split('---', 2)
    def g(k):
        m = re.search(rf'^{k}:\s*\"([^\"]*)\"', fm, re.M)
        return m.group(1) if m else ''
    st, ex, qa = g('seoTitle'), g('excerpt'), g('quickAnswer')
    words = len(re.sub(r'<[^>]+>', ' ', body).split())
    links = set(re.findall(r'\]\(/bai-viet/([^/)?#]+)', body))
    terms = re.findall(r'<Term\s+[^>]*id=\"([^\"]+)\"', body)
    pipe = bool(re.search(r'\|\s*:?-{3,}', body))
    print(f'{s}: seoTitle={len(st)} (+18={len(st)+18}), excerpt={len(ex)}, qa_words={len(qa.split())}, body_words={words}, links={len(links)}, terms={len(terms)}, pipe={pipe}')
"
```
Mục tiêu đạt: `seoTitle` trong `18–42`, `excerpt` trong `120–160`, `qa_words` trong `46–58`, `body_words >= 1050` (`hub >= 1350`), `links >= 3`, `terms >= 2`, `pipe == False`.

## 6. Danh sách 40 slug đã tồn tại (luôn hợp lệ để trỏ link)
`arabica-cau-dat`, `ca-phe-honey-la-gi-quy-trinh-so-che`, `ca-phe-moc-va-cach-phan-biet`, `ca-phe-son-la-va-tay-bac`, `ca-phe-trung-ha-noi-va-van-hoa-ca-phe-viet`, `cac-muc-do-rang-ca-phe-light-medium-dark`, `cach-pha-ca-phe-muoi`, `cach-pha-ca-phe-phin-ngon-chuan-ty-le`, `cach-pha-ca-phe-phin-va-cold-brew-chuan-ty-le`, `cach-pha-cold-brew-tai-nha`, `chan-doan-loi-vi-ca-phe-cupping`, `chi-phi-san-xuat-fine-robusta-va-ty-le-thu-hoi`, `chinh-co-xay-ca-phe`, `cold-brew-la-gi`, `cupping-va-ban-do-huong-vi-ca-phe`, `decaf-la-gi-quy-trinh-khu-caffeine`, `degas-va-bao-quan-ca-phe-sau-rang`, `do-am-ca-phe-nhan`, `doc-nhan-tui-ca-phe-hat`, `doc-phieu-cva-va-cqi-robusta`, `espresso-la-gi-va-nguyen-ly-chiet-xuat`, `fine-robusta-la-gi`, `giai-phau-qua-ca-phe-va-co-che-so-che`, `giong-ca-phe-robusta-va-vung-trong-tay-nguyen`, `giong-ca-phe-tr4-tr9-trs1-wasi`, `giong-ca-phe-xanh-lun`, `hieu-suat-chiet-xuat-ca-phe`, `hoa-hoc-rang-ca-phe-maillard-va-first-crack`, `len-men-ca-phe-ph-brix-nhiet-do`, `len-men-yem-khi-siaf-va-carbonic-maceration`, `loi-rang-fine-robusta`, `nuoc-pha-ca-phe-tds-do-cung-do-kiem`, `phan-loai-loi-nhan-xanh-tcvn-va-cqi`, `so-che-natural-ca-phe-kho-nguyen-qua`, `so-che-washed-che-bien-uot-ca-phe`, `so-sanh-arabica-va-robusta`, `specialty-coffee-la-gi-chuan-sca`, `thu-hoach-ca-phe-do-chin-va-brix`, `ty-le-pha-ca-phe-sua-da`, `vung-ca-phe-dak-nong`.
