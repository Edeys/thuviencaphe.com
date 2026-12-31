export interface GlossaryTerm {
  id: string;
  term: string;
  en: string;
  category: "Giải phẫu" | "Sơ chế" | "Hóa học & Rang" | "Chiết xuất" | "Tiêu chuẩn";
  formula?: string;
  short: string;
  detail: string;
  articleSlug?: string;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: "fine-robusta",
    term: "Fine Robusta",
    en: "Fine Robusta",
    category: "Tiêu chuẩn",
    short: "Cà phê vối chất lượng cao. Căn cứ đánh giá cần được ghi rõ cho từng lô.",
    detail: "Mốc 80 điểm xuất hiện trong tài liệu chương trình Q của CQI năm 2024 cùng các điều kiện về nhân xanh và mẫu nếm. Khi đọc hồ sơ, đối chiếu tên hệ, phiên bản, người đánh giá và mã mẫu.",
    articleSlug: "fine-robusta-la-gi",
  },
  {
    id: "ca-phe-moc",
    term: "Cà phê mộc",
    en: "Pure / Unadulterated Roasted Coffee",
    category: "Hóa học & Rang",
    short: "Cà phê rang thuần nhân hạt, không tẩm bơ, hương liệu, đường caramel, muối hay rượu trong lúc rang.",
    detail: "Dầu tự nhiên của nhân có thể di chuyển ra bề mặt khi rang. Độ bóng, độ sánh hay lượng bọt đều chưa đủ để phân biệt hạt có thêm phụ gia. Hãy đọc thành phần và hỏi nhà rang.",
    articleSlug: "ca-phe-moc-va-cach-phan-biet",
  },
  {
    id: "exocarp",
    term: "Vỏ quả",
    en: "Exocarp / Outer Skin",
    category: "Giải phẫu",
    short: "Lớp vỏ ngoài cùng đổi từ xanh sang đỏ hoặc vàng khi quả cà phê chín sinh lý.",
    detail: "Quan sát màu chín đặc trưng của giống rồi kiểm tra nhiều vị trí trong vườn. Đếm tỷ lệ chín trên toàn mẫu, tránh chỉ chọn những quả đẹp nhất.",
    articleSlug: "thu-hoach-ca-phe-do-chin-va-brix",
  },
  {
    id: "mucilage",
    term: "Lớp nhầy",
    en: "Mucilage (Pectin Layer)",
    category: "Giải phẫu",
    short: "Lớp gel giàu pectin và đường nằm sát vỏ trấu, là cơ chất chính cho vi sinh vật trong quá trình lên men.",
    detail: "Độ dày và hàm lượng đường của lớp nhầy thay đổi mạnh theo giống, độ chín và loài (Arabica thường có lớp nhầy giàu đường dễ nhận diện hơn một số dòng Canephora thương mại). Trong chế biến ướt, mục tiêu lên men truyền thống là phân giải sạch lớp này.",
    articleSlug: "giai-phau-qua-ca-phe-va-co-che-so-che",
  },
  {
    id: "natural",
    term: "Chế biến khô (Natural)",
    en: "Natural / Dry Process",
    category: "Sơ chế",
    short: "Phơi nguyên quả cà phê đủ cả 6 lớp cho tới khi nhân đạt ẩm mục tiêu rồi mới xát vỏ.",
    detail: "Quả được làm khô trước khi xát bỏ vỏ quả và vỏ trấu. Khi ghi khối lượng, cần phân biệt quả khô với cà phê thóc và nhân xanh.",
    articleSlug: "giai-phau-qua-ca-phe-va-co-che-so-che",
  },
  {
    id: "honey",
    term: "Chế biến mật ong (Honey)",
    en: "Honey / Pulped Natural",
    category: "Sơ chế",
    short: "Xát bỏ vỏ ngoài và phần lớn thịt quả, giữ lại một phần lớp nhầy bám quanh vỏ trấu khi phơi.",
    detail: "Tên gọi gợi độ dính của lớp nhầy trên thóc khi phơi. Quy ước đặt tên màu có thể khác nhau giữa các xưởng. Hãy hỏi cách xát và phơi cụ thể.",
    articleSlug: "giai-phau-qua-ca-phe-va-co-che-so-che",
  },
  {
    id: "washed",
    term: "Chế biến ướt (Washed)",
    en: "Washed / Wet Process",
    category: "Sơ chế",
    short: "Xát vỏ quả, tách sạch lớp nhầy (bằng lên men hoặc chà cơ học), rửa nước sạch rồi phơi ở dạng thóc.",
    detail: "Lớp nhầy có thể được tách bằng cơ học hoặc nhờ lên men rồi rửa. Tên phương pháp chưa cho biết chính xác hương vị trong cốc.",
    articleSlug: "giai-phau-qua-ca-phe-va-co-che-so-che",
  },
  {
    id: "ph-len-men",
    term: "pH dịch lên men",
    en: "Fermentation Juice pH",
    category: "Sơ chế",
    short: "Thước đo mức axit tức thời của dịch nhầy trong bồn hoặc thùng ủ; giảm dần khi vi sinh sinh axit hữu cơ.",
    detail: "Không nên dùng một mốc pH cố định cho mọi giống, nhiệt độ hay phương pháp. Luôn ghi ghép đồng thời nhiệt độ khối ủ, thời gian, điều kiện oxy và tình trạng vật lý của lớp nhầy.",
    articleSlug: "giai-phau-qua-ca-phe-va-co-che-so-che",
  },
  {
    id: "brix",
    term: "Độ Brix",
    en: "Brix (°Bx)",
    category: "Sơ chế",
    short: "Thang đo dựa trên dung dịch sucrose trong nước. Số đọc °Bx trên dịch quả cà phê ước lượng lượng chất hòa tan.",
    detail: "Brix của một quả không đại diện cho toàn lô và không phải phần trăm đường trong nhân. Nên lưu nhóm độ chín, cách lấy dịch và từng kết quả để so các lần đo.",
    articleSlug: "thu-hoach-ca-phe-do-chin-va-brix",
  },
  {
    id: "ota",
    term: "Ochratoxin A (OTA)",
    en: "Ochratoxin A",
    category: "Tiêu chuẩn",
    short: "Độc tố vi nấm sinh ra bởi một số loài Aspergillus và Penicillium khi cà phê bị ẩm, hư hoặc bảo quản kém.",
    detail: "Bảo quản ẩm có thể làm tăng rủi ro. Cần theo quy phạm an toàn thực phẩm áp dụng cho lô. Không dùng mùi vị hay mức rang để kết luận lô đạt giới hạn an toàn.",
    articleSlug: "giai-phau-qua-ca-phe-va-co-che-so-che",
  },
  {
    id: "maillard",
    term: "Phản ứng Maillard",
    en: "Maillard Reaction",
    category: "Hóa học & Rang",
    formula: "R–NH₂ + Đường khử → Melanoidins + Hương bay hơi",
    short: "Nhóm phản ứng giữa đường khử và các nhóm amin khi rang, góp phần tạo màu nâu và hương thơm.",
    detail: "Maillard vừa tạo sắc tố nâu (melanoidin) góp phần tạo thể chất (body) và màu hạt, vừa sinh ra hàng trăm hợp chất hương rang bùi như pyrazine (hạt rang, socola) và pyrrole.",
    articleSlug: "hoa-hoc-rang-ca-phe-maillard-va-first-crack",
  },
  {
    id: "caramelization",
    term: "Caramel hóa (Caramelization)",
    en: "Caramelization",
    category: "Hóa học & Rang",
    short: "Các biến đổi của đường dưới tác dụng của nhiệt, có thể diễn ra mà không cần axit amin.",
    detail: "Caramelization tạo hương ngọt caramel, furan và maltol đồng thời sinh thêm vị đắng nhẹ và axit hữu cơ nếu kéo dài sâu quá mức vào dải nhiệt cao.",
    articleSlug: "hoa-hoc-rang-ca-phe-maillard-va-first-crack",
  },
  {
    id: "cga",
    term: "Axit Chlorogenic (CGA)",
    en: "Chlorogenic Acids (5-CQA)",
    category: "Hóa học & Rang",
    formula: "C₁₆H₁₈O₉",
    short: "Nhóm polyphenol chiếm tỷ trọng cao trong nhân xanh, góp phần tạo vị chua, chát và tiền chất vị đắng khi rang.",
    detail: "Nhân xanh Canephora (Robusta) thường chứa lượng CGA cao hơn đáng kể so với Arabica. Khi rang càng đậm, CGA càng phân hủy mạnh thành axit quinic, axit caffeic và lactone mang vị đắng sâu.",
    articleSlug: "hoa-hoc-rang-ca-phe-maillard-va-first-crack",
  },
  {
    id: "first-crack",
    term: "First Crack (Nổ lần 1)",
    en: "First Crack",
    category: "Hóa học & Rang",
    short: "Đợt tiếng nứt đầu tiên khi cấu trúc hạt thay đổi dưới áp suất khí và hơi nước trong lúc rang.",
    detail: "Hãy ghi mốc âm thanh theo cùng một quy ước. Nhiệt độ hiển thị còn phụ thuộc đầu dò, luồng khí và khối lượng nạp. Khi so hai mẻ, đối chiếu cả màu cuối và kết quả nếm.",
    articleSlug: "hoa-hoc-rang-ca-phe-maillard-va-first-crack",
  },
  {
    id: "tds",
    term: "TDS (Cà phê)",
    en: "Total Dissolved Solids",
    category: "Chiết xuất",
    short: "Tỷ lệ phần trăm chất rắn hòa tan trong tách cà phê (hoặc mg/L đối với nước pha).",
    detail: "Đo bằng khúc xạ kế (refractometer) để biết tách cà phê đậm hay loãng. Muốn biết chiết ít hay nhiều chất từ bột, cần kết hợp TDS với tỷ lệ pha để tính Extraction Yield (EY%).",
    articleSlug: "cach-pha-ca-phe-phin-va-cold-brew-chuan-ty-le",
  },
  {
    id: "do-kiem",
    term: "Độ kiềm nước pha",
    en: "Alkalinity / Buffer Capacity",
    category: "Chiết xuất",
    formula: "HCO₃⁻ (mg/L CaCO₃)",
    short: "Khả năng trung hòa axit của nước pha, chủ yếu đến từ ion bicarbonate (HCO₃⁻).",
    detail: "Hai nguồn nước có pH 7,0 gần giống nhau vẫn có thể khác hẳn về độ kiềm. Nước kiềm quá cao làm phẳng vị chua sáng của cà phê; nước kiềm quá thấp khiến tách trở nên gắt và thiếu cân bằng.",
    articleSlug: "cach-pha-ca-phe-phin-va-cold-brew-chuan-ty-le",
  },
];

export const GLOSSARY_MAP: Record<string, GlossaryTerm> = Object.fromEntries(
  GLOSSARY_TERMS.map((item) => [item.id, item])
);
