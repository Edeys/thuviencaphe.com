import type { ValueChainPillar } from "@/data/pillars";

export type ClusterRole = "traffic" | "authority" | "hybrid";

export interface SeoTopicCluster {
  id: string;
  pillarSlug: ValueChainPillar["slug"];
  stage: ValueChainPillar["stage"];
  domains: string[];
  name: string;
  description: string;
  role: ClusterRole;
  primaryKeyword: string;
  estimatedMonthlyVolumeVn: string;
  hubSlug?: string;
  /**
   * Anti-bloat rule: only promote a cluster into a dedicated indexable
   * `/chu-de/<id>/` sub-hub once it reaches at least this many published articles.
   */
  minArticlesForSubHub: number;
}

/**
 * 18 canonical SEO Topic Clusters uniting:
 * - 6 frozen Value Chain Pillars (`/chuyen-muc/<slug>/`)
 * - 10 academic knowledge domains (`D01`–`D10` from BAN-DO-TRI-THUC.md)
 * - Live DataForSEO VN search demand (`THI-TRUONG-TU-KHOA-VN-2026.md`)
 */
export const SEO_CLUSTERS: SeoTopicCluster[] = [
  // Chặng 01 — Cây & Vùng trồng (D01 + D02)
  {
    id: "giong-ca-phe-vn",
    pillarSlug: "cay-va-vung-trong",
    stage: "01",
    domains: ["D01"],
    name: "Giống cà phê Việt Nam",
    description:
      "Hệ thống hóa giống cà phê vối (TR4, TR9, TRS1, Xanh lùn TS5), Arabica và cơ chế nhân giống vô tính.",
    role: "traffic",
    primaryKeyword: "giống cà phê",
    estimatedMonthlyVolumeVn: "26.000+ / tháng",
    hubSlug: "giong-ca-phe-robusta-va-vung-trong-tay-nguyen",
    minArticlesForSubHub: 5,
  },
  {
    id: "canh-tac-tay-nguyen",
    pillarSlug: "cay-va-vung-trong",
    stage: "01",
    domains: ["D02"],
    name: "Canh tác Tây Nguyên thực chiến",
    description:
      "Kỹ thuật bón phân theo mùa, trồng đa thân thả đọt, tưới tiết kiệm, quản lý tán và sâu bệnh IPM.",
    role: "hybrid",
    primaryKeyword: "kỹ thuật trồng cà phê",
    estimatedMonthlyVolumeVn: "2.400+ / tháng",
    minArticlesForSubHub: 5,
  },
  {
    id: "atlas-vung-trong",
    pillarSlug: "cay-va-vung-trong",
    stage: "01",
    domains: ["D01"],
    name: "Atlas vùng trồng & Terroir",
    description:
      "Hồ sơ thổ nhưỡng bazan, độ cao và khí hậu của Tây Nguyên (Đắk Lắk, Đắk Nông, Lâm Đồng), Cầu Đất và Sơn La.",
    role: "traffic",
    primaryKeyword: "vùng trồng cà phê Việt Nam",
    estimatedMonthlyVolumeVn: "6.000+ / tháng",
    minArticlesForSubHub: 5,
  },

  // Chặng 02 — Sơ chế & Lên men (D03 + D04 + D05)
  {
    id: "so-che-natural-honey-washed",
    pillarSlug: "so-che-va-len-men",
    stage: "02",
    domains: ["D03", "D04"],
    name: "Giải phẫu quả & Natural · Honey · Washed",
    description:
      "Cấu trúc 6 lớp quả cà phê, khác biệt vật lý của 3 phương pháp sơ chế và cách chọn quy trình theo lô.",
    role: "hybrid",
    primaryKeyword: "sơ chế cà phê",
    estimatedMonthlyVolumeVn: "1.100+ / tháng (đỉnh vụ +467%)",
    hubSlug: "giai-phau-qua-ca-phe-va-co-che-so-che",
    minArticlesForSubHub: 5,
  },
  {
    id: "khoa-hoc-len-men-vi-sinh",
    pillarSlug: "so-che-va-len-men",
    stage: "02",
    domains: ["D04"],
    name: "Khoa học lên men & Vi sinh kiểm soát",
    description:
      "Động học nhiệt độ khối ủ, pH, Brix, lên men ít oxy (SIAF), cấy men đối chứng và xử lý lỗi lên men.",
    role: "authority",
    primaryKeyword: "lên men cà phê",
    estimatedMonthlyVolumeVn: "Tầng chiều sâu E-E-A-T",
    minArticlesForSubHub: 6,
  },
  {
    id: "phoi-say-bao-quan-ota",
    pillarSlug: "so-che-va-len-men",
    stage: "02",
    domains: ["D05"],
    name: "Phơi sấy, Dry Mill & An toàn OTA",
    description:
      "Kiểm soát độ ẩm, hoạt độ nước (aw), giàn phơi, bảo quản bao cản ẩm và phòng ngừa độc tố nấm mốc OTA.",
    role: "authority",
    primaryKeyword: "phơi sấy bảo quản cà phê",
    estimatedMonthlyVolumeVn: "Tầng chiều sâu E-E-A-T",
    minArticlesForSubHub: 5,
  },

  // Chặng 03 — Hạt & Fine Robusta (D01 + D05 + D09)
  {
    id: "ca-phe-moc-nguyen-chat",
    pillarSlug: "hat-va-fine-robusta",
    stage: "03",
    domains: ["D06", "D10"],
    name: "Cà phê mộc & Minh bạch nguyên chất",
    description:
      "Phân biệt hạt rang mộc và tẩm phụ gia bằng cơ sở vật lý – hóa học, cách đọc nhãn và chọn mua nguyên hạt.",
    role: "traffic",
    primaryKeyword: "cà phê mộc",
    estimatedMonthlyVolumeVn: "47.900+ / tháng (KD 0)",
    hubSlug: "ca-phe-moc-va-cach-phan-biet",
    minArticlesForSubHub: 5,
  },
  {
    id: "fine-robusta-specialty",
    pillarSlug: "hat-va-fine-robusta",
    stage: "03",
    domains: ["D09", "D05"],
    name: "Fine Robusta & Specialty Coffee",
    description:
      "Tiêu chuẩn CQI ≥ 80 điểm, hóa học caffeine/CGA/sucrose của Robusta chất lượng cao và chuẩn SCA Arabica.",
    role: "traffic",
    primaryKeyword: "fine robusta",
    estimatedMonthlyVolumeVn: "19.300+ / tháng (KD 0–10)",
    hubSlug: "fine-robusta-la-gi",
    minArticlesForSubHub: 5,
  },
  {
    id: "hat-nhan-xanh-decaf",
    pillarSlug: "hat-va-fine-robusta",
    stage: "03",
    domains: ["D05"],
    name: "Hạt nhân xanh, Lỗi hạt & Decaf",
    description:
      "Phân loại lỗi nhân xanh TCVN/CQI, quy trình khử caffeine (Decaf), phân biệt Culi, Arabica, Robusta và Moka.",
    role: "traffic",
    primaryKeyword: "cà phê hạt nguyên chất",
    estimatedMonthlyVolumeVn: "9.500+ / tháng (KD 0)",
    minArticlesForSubHub: 5,
  },

  // Chặng 04 — Khoa học Rang (D06)
  {
    id: "hoa-hoc-muc-do-rang",
    pillarSlug: "khoa-hoc-rang",
    stage: "04",
    domains: ["D06"],
    name: "Hóa học & Các mức độ rang",
    description:
      "Biến đổi nhiệt từ nhân xanh qua Maillard, Caramel hóa, First Crack, phân cấp Light–Medium–Dark và degassing.",
    role: "hybrid",
    primaryKeyword: "hóa học rang cà phê",
    estimatedMonthlyVolumeVn: "Tầng chiều sâu + Rang mộc",
    hubSlug: "hoa-hoc-rang-ca-phe-maillard-va-first-crack",
    minArticlesForSubHub: 5,
  },
  {
    id: "ky-thuat-loi-rang",
    pillarSlug: "khoa-hoc-rang",
    stage: "04",
    domains: ["D06"],
    name: "Hồ sơ rang, RoR & Chẩn đoán lỗi rang",
    description:
      "Đọc đường cong RoR, Development Time, màu Agtron, xử lý scorching/baked/tipping và profile rang Robusta.",
    role: "authority",
    primaryKeyword: "kỹ thuật rang cà phê",
    estimatedMonthlyVolumeVn: "Tầng chiều sâu Thợ rang",
    minArticlesForSubHub: 5,
  },
  {
    id: "may-rang-ca-phe-moc",
    pillarSlug: "khoa-hoc-rang",
    stage: "04",
    domains: ["D06"],
    name: "Thiết bị rang & Rang mẫu",
    description:
      "Nguyên lý trống rang drum, khí nóng fluid bed, lựa chọn máy rang mini/xưởng và quy trình sample roasting.",
    role: "hybrid",
    primaryKeyword: "máy rang cà phê",
    estimatedMonthlyVolumeVn: "2.200+ / tháng",
    minArticlesForSubHub: 5,
  },

  // Chặng 05 — Pha chế & Chiết xuất (D07 + D08)
  {
    id: "ca-phe-phin-do-uong-viet",
    pillarSlug: "pha-che-va-chiet-xuat",
    stage: "05",
    domains: ["D08"],
    name: "Cà phê Phin & Đồ uống Việt Nam",
    description:
      "Chuẩn hóa tỷ lệ khối lượng pha phin, cà phê sữa đá, cà phê muối, bạc xỉu và cà phê trứng theo nguyên lý chiết xuất.",
    role: "traffic",
    primaryKeyword: "cách pha cà phê phin",
    estimatedMonthlyVolumeVn: "42.000+ / tháng (KD 0)",
    hubSlug: "cach-pha-ca-phe-phin-va-cold-brew-chuan-ty-le",
    minArticlesForSubHub: 5,
  },
  {
    id: "cold-brew-pha-thu-cong",
    pillarSlug: "pha-che-va-chiet-xuat",
    stage: "05",
    domains: ["D08"],
    name: "Cold Brew & Pha lọc thủ công",
    description:
      "Công thức ủ lạnh Cold Brew (đậm đặc & uống thẳng), Pour-over V60, French Press, Moka Pot và AeroPress.",
    role: "traffic",
    primaryKeyword: "cold brew",
    estimatedMonthlyVolumeVn: "22.600+ / tháng (KD 0)",
    minArticlesForSubHub: 5,
  },
  {
    id: "espresso-thiet-bi",
    pillarSlug: "pha-che-va-chiet-xuat",
    stage: "05",
    domains: ["D08", "D07"],
    name: "Espresso, Máy pha & Máy xay",
    description:
      "Dial-in Espresso cho Robusta & Blend, Turbo Shot, vật lý cối xay phẳng/nón và chọn máy pha gia đình – quán.",
    role: "traffic",
    primaryKeyword: "máy pha cà phê",
    estimatedMonthlyVolumeVn: "39.300+ / tháng",
    minArticlesForSubHub: 5,
  },
  {
    id: "nuoc-pha-chiet-xuat",
    pillarSlug: "pha-che-va-chiet-xuat",
    stage: "05",
    domains: ["D07"],
    name: "Khoa học Nước pha & Chiết xuất",
    description:
      "TDS, Extraction Yield (EY%), độ cứng GH, độ kiềm KH (bicarbonate) và chẩn đoán chiết xuất thiếu/quá mức.",
    role: "authority",
    primaryKeyword: "nước pha cà phê",
    estimatedMonthlyVolumeVn: "Tầng chiều sâu Barista",
    minArticlesForSubHub: 5,
  },

  // Chặng 06 — Cảm quan & Thị trường (D09 + D10)
  {
    id: "caffeine-suc-khoe",
    pillarSlug: "cam-quan-va-thi-truong",
    stage: "06",
    domains: ["D10"],
    name: "Caffeine, Thành phần & Sức khỏe",
    description:
      "Hàm lượng caffeine theo loài & kiểu pha, cơ chế sinh học, ngưỡng khuyến nghị theo nguồn y khoa và câu hỏi phổ biến.",
    role: "traffic",
    primaryKeyword: "caffeine",
    estimatedMonthlyVolumeVn: "32.100+ / tháng (KD 1)",
    minArticlesForSubHub: 5,
  },
  {
    id: "cupping-kinh-te-chuoi",
    pillarSlug: "cam-quan-va-thi-truong",
    stage: "06",
    domains: ["D09", "D10"],
    name: "Cupping, Hương vị & Kinh tế chuỗi",
    description:
      "Thử nếm mù SCA CVA 2024 vs CQI Fine Robusta, bản đồ 8 nhóm hương, giá vốn farm/xưởng, EUDR và vận hành quán.",
    role: "hybrid",
    primaryKeyword: "cupping cà phê",
    estimatedMonthlyVolumeVn: "2.200+ / tháng + B2B",
    hubSlug: "cupping-va-ban-do-huong-vi-ca-phe",
    minArticlesForSubHub: 5,
  },
];

export const CLUSTER_MAP: Record<string, SeoTopicCluster> = Object.fromEntries(
  SEO_CLUSTERS.map((c) => [c.id, c])
);

export function getClusterById(id?: string): SeoTopicCluster | undefined {
  if (!id) return undefined;
  return Object.hasOwn(CLUSTER_MAP, id) ? CLUSTER_MAP[id] : undefined;
}

export function getClustersByPillar(pillarSlug: string): SeoTopicCluster[] {
  return SEO_CLUSTERS.filter((c) => c.pillarSlug === pillarSlug);
}
