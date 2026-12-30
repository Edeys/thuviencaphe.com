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
    en: "Fine Robusta (CQI)",
    category: "Tiêu chuẩn",
    short: "Cà phê vối (Coffea canephora) đạt từ 80 điểm cupping trở lên theo quy trình của CQI, do R Grader chấm.",
    detail: "Fine Robusta không đơn thuần là Robusta hái chín. Theo khung CQI, nhân xanh không được có lỗi sơ cấp (primary defects) quá giới hạn nghiêm ngặt và điểm cảm quan phải đạt ≥ 80/100 qua quy trình thử nếm mù của chuyên gia được chứng nhận.",
    articleSlug: "fine-robusta-la-gi",
  },
  {
    id: "ca-phe-moc",
    term: "Cà phê mộc",
    en: "Pure / Unadulterated Roasted Coffee",
    category: "Hóa học & Rang",
    short: "Cà phê rang thuần nhân hạt, không tẩm bơ, hương liệu, đường caramel, muối hay rượu trong lúc rang.",
    detail: "Lớp dầu bóng trên mặt hạt rang mộc chỉ xuất hiện tự nhiên khi rang đủ đậm (đặc biệt ở cà phê rang lâu, sau First Crack). Dầu bóng từ bơ hoặc phụ gia thường có mùi béo ngậy giả, để lại cặn dính dày trên cối xay và phin.",
    articleSlug: "ca-phe-moc-va-cach-phan-biet",
  },
  {
    id: "exocarp",
    term: "Vỏ quả",
    en: "Exocarp / Outer Skin",
    category: "Giải phẫu",
    short: "Lớp vỏ ngoài cùng đổi từ xanh sang đỏ hoặc vàng khi quả cà phê chín sinh lý.",
    detail: "Màu vỏ là chỉ báo trực quan ban đầu khi hái chọn tại vườn, nhưng cần kết hợp đo Brix và kiểm tra tỷ lệ quả chín trong lô vì một số giống vàng chín không chuyển đỏ.",
    articleSlug: "giai-phau-qua-ca-phe-va-co-che-so-che",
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
    detail: "Vì nhân khô chậm bên trong lớp thịt quả và vỏ, quá trình trao đổi chất sinh học và nguy cơ nấm mốc nếu gặp ẩm/mưa rất nhạy cảm. Kiểm soát độ dày giàn phơi, đảo đều và theo dõi hoạt độ nước (aw) là yếu tố sống còn.",
    articleSlug: "giai-phau-qua-ca-phe-va-co-che-so-che",
  },
  {
    id: "honey",
    term: "Chế biến mật ong (Honey)",
    en: "Honey / Pulped Natural",
    category: "Sơ chế",
    short: "Xát bỏ vỏ ngoài và phần lớn thịt quả, giữ lại một phần lớp nhầy bám quanh vỏ trấu khi phơi.",
    detail: "Tên gọi mật ong mô tả độ dính như mật của lớp nhầy trên thóc khi phơi, hoàn toàn không phải pha thêm mật ong. Màu vàng/đỏ/đen phản ánh tỷ lệ nhầy giữ lại cùng tốc độ phơi và mức oxy hóa bề mặt.",
    articleSlug: "giai-phau-qua-ca-phe-va-co-che-so-che",
  },
  {
    id: "washed",
    term: "Chế biến ướt (Washed)",
    en: "Washed / Wet Process",
    category: "Sơ chế",
    short: "Xát vỏ quả, tách sạch lớp nhầy (bằng lên men hoặc chà cơ học), rửa nước sạch rồi phơi ở dạng thóc.",
    detail: "Vì lớp thịt và nhầy đã rời khỏi nhân sớm, hồ sơ hương vị thường sạch, rõ đặc tính giống và vùng trồng hơn, đồng thời rút ngắn thời gian làm khô so với phơi nguyên quả.",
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
    short: "Chỉ số đọc từ khúc xạ kế quang học phản ánh phần trăm chất rắn hòa tan (phần lớn là đường) trong dịch quả.",
    detail: "Brix quả chín giúp đánh giá tương đối độ chín nguyên liệu trước hái, nhưng chỉ số Brix cao tự nó không bảo đảm điểm cupping cao vì chất lượng cốc còn phụ thuộc tiền chất khác và cả chuỗi sơ chế – rang.",
    articleSlug: "giai-phau-qua-ca-phe-va-co-che-so-che",
  },
  {
    id: "ota",
    term: "Ochratoxin A (OTA)",
    en: "Ochratoxin A",
    category: "Tiêu chuẩn",
    short: "Độc tố vi nấm sinh ra bởi một số loài Aspergillus và Penicillium khi cà phê bị ẩm, hư hoặc bảo quản kém.",
    detail: "OTA bền nhiệt nên rang không loại bỏ được hoàn toàn. Phòng ngừa luôn bắt đầu từ việc tách quả hư/mốc, phơi sấy liên tục về ngưỡng an toàn (aw thấp) và lưu kho thoáng ẩm theo quy phạm Codex.",
    articleSlug: "giai-phau-qua-ca-phe-va-co-che-so-che",
  },
  {
    id: "maillard",
    term: "Phản ứng Maillard",
    en: "Maillard Reaction",
    category: "Hóa học & Rang",
    formula: "R–NH₂ + Đường khử → Melanoidins + Hương bay hơi",
    short: "Chuỗi phản ứng giữa đường khử và axit amin khi gia nhiệt, bắt đầu rõ rệt khoảng 140–170 °C trong trống rang.",
    detail: "Maillard vừa tạo sắc tố nâu (melanoidin) góp phần tạo thể chất (body) và màu hạt, vừa sinh ra hàng trăm hợp chất hương rang bùi như pyrazine (hạt rang, socola) và pyrrole.",
    articleSlug: "hoa-hoc-rang-ca-phe-maillard-va-first-crack",
  },
  {
    id: "caramelization",
    term: "Caramel hóa (Caramelization)",
    en: "Caramelization",
    category: "Hóa học & Rang",
    short: "Quá trình nhiệt phân đường (chủ yếu sucrose) khi vượt khoảng 170–180 °C mà không cần axit amin.",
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
    short: "Khoảnh khắc áp suất hơi nước và khí CO₂ bên trong hạt vượt ngưỡng bền thành tế bào, tạo tiếng nổ lách tách quanh ~194–200 °C.",
    detail: "First Crack đánh dấu bước chuyển vật lý mạnh: hạt phồng thể tích rõ rệt, rãnh giữa mở rộng, mật độ giảm và phản ứng tỏa nhiệt nội tại bắt đầu diễn ra ngắn hạn. Thời gian sau mốc này (development time) quyết định cấu trúc chua – ngọt – đắng của tách cà phê.",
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
