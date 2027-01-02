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

  hubSlug?: string;
  /**
   * Anti-bloat rule: consider a cluster for a dedicated indexable
   * `/chu-de/<id>/` sub-hub once it reaches at least this many published articles.
   */
  minArticlesForSubHub: number;
}

/**
 * 18 canonical SEO Topic Clusters uniting:
 * - 6 frozen Value Chain Pillars (`/chuyen-muc/<slug>/`)
 * - 10 academic knowledge domains (`D01`–`D10` from BAN-DO-TRI-THUC.md)
 * - Editorial topics independent of dated keyword metrics in docs/seo.
 */
export const SEO_CLUSTERS: SeoTopicCluster[] = [
  {
    id: "giong-ca-phe-vn",
    pillarSlug: "cay-va-vung-trong",
    stage: "01",
    domains: ["D01"],
    name: "Giống cà phê Việt Nam",
    description:
      "Phân biệt loài, giống và tên địa phương. Cách tra nguồn chồi ghép, hạt giống và thông tin về TR4, TR9, TRS1.",
    role: "traffic",
    primaryKeyword: "giống cà phê",

    hubSlug: "giong-ca-phe-robusta-va-vung-trong-tay-nguyen",
    minArticlesForSubHub: 5,
  },
  {
    id: "canh-tac-tay-nguyen",
    pillarSlug: "cay-va-vung-trong",
    stage: "01",
    domains: ["D01", "D02"],
    name: "Canh tác Tây Nguyên thực chiến",
    description:
      "Kỹ thuật bón phân theo mùa, trồng đa thân thả đọt, tưới tiết kiệm, quản lý tán và sâu bệnh IPM.",
    role: "hybrid",
    primaryKeyword: "kỹ thuật trồng cà phê",
    hubSlug: "cay-ca-phe-nuoi-canh-la-va-qua-cung-luc",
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
    hubSlug: "ho-so-vung-trong-ca-phe-can-thong-tin-gi",
    minArticlesForSubHub: 5,
  },

  {
    id: "so-che-natural-honey-washed",
    pillarSlug: "so-che-va-len-men",
    stage: "02",
    domains: ["D03", "D04"],
    name: "Thu hoạch quả và cách sơ chế",
    description:
      "Đánh giá độ chín của lô, hiểu giới hạn của Brix và phân biệt Natural, Honey, Washed qua lớp quả còn lại khi phơi.",
    role: "hybrid",
    primaryKeyword: "sơ chế cà phê",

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

    hubSlug: "len-men-ca-phe-ph-brix-nhiet-do",
    minArticlesForSubHub: 6,
  },
  {
    id: "phoi-say-bao-quan-ota",
    pillarSlug: "so-che-va-len-men",
    stage: "02",
    domains: ["D04", "D05"],
    name: "Phơi sấy, Dry Mill & An toàn OTA",
    description:
      "Kiểm soát độ ẩm, hoạt độ nước (aw), giàn phơi, bảo quản bao cản ẩm và phòng ngừa độc tố nấm mốc OTA.",
    role: "authority",
    primaryKeyword: "phơi sấy bảo quản cà phê",

    hubSlug: "do-am-ca-phe-nhan",
    minArticlesForSubHub: 5,
  },

  {
    id: "ca-phe-moc-nguyen-chat",
    pillarSlug: "hat-va-fine-robusta",
    stage: "03",
    domains: ["D05", "D06", "D10"],
    name: "Cà phê mộc & Minh bạch nguyên chất",
    description:
      "Phân biệt hạt rang mộc và tẩm phụ gia bằng cơ sở vật lý – hóa học, cách đọc nhãn và chọn mua nguyên hạt.",
    role: "traffic",
    primaryKeyword: "cà phê mộc",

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
      "Đọc hồ sơ lô, kiểm tra phạm vi của điểm nếm và phân biệt cách đánh giá trước đây của CQI với CVA của SCA.",
    role: "traffic",
    primaryKeyword: "fine robusta",

    hubSlug: "fine-robusta-la-gi",
    minArticlesForSubHub: 5,
  },
  {
    id: "hat-nhan-xanh-decaf",
    pillarSlug: "hat-va-fine-robusta",
    stage: "03",
    domains: ["D01", "D05", "D09"],
    name: "Hạt nhân xanh, Lỗi hạt & Decaf",
    description:
      "Phân loại lỗi nhân xanh TCVN/CQI, quy trình khử caffeine (Decaf), phân biệt Culi, Arabica, Robusta và Moka.",
    role: "traffic",
    primaryKeyword: "cà phê nhân xanh",
    hubSlug: "phan-loai-loi-nhan-xanh-tcvn-va-cqi",

    minArticlesForSubHub: 5,
  },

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
    hubSlug: "cach-doc-bieu-do-va-ho-so-rang-ca-phe",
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
    hubSlug: "nguyen-ly-may-rang-ca-phe",
    minArticlesForSubHub: 5,
  },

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

    hubSlug: "cach-pha-ca-phe-phin-ngon-chuan-ty-le",
    minArticlesForSubHub: 5,
  },
  {
    id: "cold-brew-pha-thu-cong",
    pillarSlug: "pha-che-va-chiet-xuat",
    stage: "05",
    domains: ["D07", "D08"],
    name: "Cold Brew & Pha lọc thủ công",
    description:
      "Công thức ủ lạnh Cold Brew (đậm đặc & uống thẳng), Pour-over V60, French Press, Moka Pot và AeroPress.",
    role: "traffic",
    primaryKeyword: "cold brew là gì",
    hubSlug: "cold-brew-la-gi",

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

    hubSlug: "espresso-la-gi-va-nguyen-ly-chiet-xuat",
    minArticlesForSubHub: 5,
  },
  {
    id: "nuoc-pha-chiet-xuat",
    pillarSlug: "pha-che-va-chiet-xuat",
    stage: "05",
    domains: ["D07", "D08"],
    name: "Khoa học Nước pha & Chiết xuất",
    description:
      "TDS, Extraction Yield (EY%), độ cứng GH, độ kiềm KH (bicarbonate) và chẩn đoán chiết xuất thiếu/quá mức.",
    role: "authority",
    primaryKeyword: "nước pha cà phê",

    hubSlug: "nuoc-pha-ca-phe-tds-do-cung-do-kiem",
    minArticlesForSubHub: 5,
  },

  {
    id: "cupping-cam-quan",
    pillarSlug: "cam-quan-va-thi-truong",
    stage: "06",
    domains: ["D09", "D10"],
    name: "Cupping và cảm quan",
    description:
      "Cách so sánh các mẫu, mô tả hương vị và kiểm tra giả thuyết về nguyên nhân khi thấy một cốc có vị lạ.",
    role: "authority",
    primaryKeyword: "cupping cà phê là gì",
    hubSlug: "cupping-va-ban-do-huong-vi-ca-phe",
    minArticlesForSubHub: 5,
  },
  {
    id: "kinh-te-chuoi",
    pillarSlug: "cam-quan-va-thi-truong",
    stage: "06",
    domains: ["D05", "D09", "D10"],
    name: "Chi phí và thị trường",
    description:
      "Tính giá thành từ vườn đến quầy, đối chiếu tỷ lệ thu hồi và tìm hiểu hồ sơ truy xuất nguồn gốc.",
    role: "hybrid",
    primaryKeyword: "chi phí sản xuất fine robusta",
    hubSlug: "chi-phi-san-xuat-fine-robusta-va-ty-le-thu-hoi",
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
