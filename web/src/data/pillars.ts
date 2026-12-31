export interface ValueChainPillar {
  stage: "01" | "02" | "03" | "04" | "05" | "06";
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  focusKeywords: string[];
}

export const PILLARS: ValueChainPillar[] = [
  {
    stage: "01",
    slug: "cay-va-vung-trong",
    name: "Cây & Vùng trồng",
    shortName: "Cây & Vùng trồng",
    tagline: "Di truyền, thổ nhưỡng & canh tác Tây Nguyên",
    description:
      "Hệ thống hóa các giống Robusta TR (WASI), Arabica, đặc tính đất bazan, độ cao và kỹ thuật nông học bền vững tại Việt Nam.",
    coverImage: "/images/hill.webp",
    coverAlt: "Vườn cà phê trên triền đồi có đường đất đỏ và sương sớm",
    focusKeywords: ["giống cà phê", "cà phê vối", "vùng trồng Tây Nguyên"],
  },
  {
    stage: "02",
    slug: "so-che-va-len-men",
    name: "Sơ chế & Lên men",
    shortName: "Sơ chế",
    tagline: "Cấu trúc quả, truyền ẩm & kiểm soát vi sinh",
    description:
      "Theo dõi quả cà phê từ ngày thu hoạch đến khi phơi, cách đọc độ Brix và cách phân biệt ba phương pháp sơ chế Natural, Honey, Washed.",
    coverImage: "/images/harvest.webp",
    coverAlt: "Thu hái chọn lọc quả cà phê chín đỏ trên cành",
    focusKeywords: ["sơ chế cà phê", "cà phê honey", "giải phẫu quả cà phê"],
  },
  {
    stage: "03",
    slug: "hat-va-fine-robusta",
    name: "Hạt & Fine Robusta",
    shortName: "Hạt & Robusta",
    tagline: "Hồ sơ lô, nhân xanh và cà phê rang mộc",
    description:
      "Đọc hồ sơ Fine Robusta, phân biệt cỡ sàng với lỗi nhân xanh, kiểm tra thông tin trên bao bì và chọn cà phê rang mộc theo nhu cầu.",
    coverImage: "/images/nhan-xanh.webp",
    coverAlt: "Minh họa bằng AI, khay đựng cà phê nhân xanh trên bàn gỗ.",
    focusKeywords: ["fine robusta", "cà phê mộc", "specialty coffee"],
  },
  {
    stage: "04",
    slug: "khoa-hoc-rang",
    name: "Khoa học Rang",
    shortName: "Rang cà phê",
    tagline: "Nhiệt động học, Maillard & First Crack",
    description:
      "Theo dõi chuỗi biến đổi hóa học từ nhân xanh đến rang đậm: bay hơi ẩm, phản ứng Maillard, caramel hóa, axit chlorogenic và phát triển hương.",
    coverImage: "/images/roast.webp",
    coverAlt: "Hạt cà phê rang chín đều trên khay làm nguội",
    focusKeywords: ["hóa học rang", "phản ứng Maillard", "First Crack"],
  },
  {
    stage: "05",
    slug: "pha-che-va-chiet-xuat",
    name: "Pha chế & Chiết xuất",
    shortName: "Pha chế",
    tagline: "Pha phin VN, Cold Brew, tỷ lệ & hóa học nước",
    description:
      "Công thức pha phin và ủ lạnh có tỷ lệ rõ ràng, nguyên lý cỡ xay – nhiệt nước, TDS và độ kiềm giúp kiểm soát cân bằng chua – ngọt – đắng.",
    coverImage: "/images/water.webp",
    coverAlt: "Dòng nước nóng chiết xuất cà phê rang mộc qua bộ lọc",
    focusKeywords: ["cà phê phin", "cold brew", "cách pha cà phê"],
  },
  {
    stage: "06",
    slug: "cam-quan-va-thi-truong",
    name: "Cảm quan & Thị trường",
    shortName: "Cảm quan",
    tagline: "Thử nếm, mô tả hương và giá trị từng lô",
    description:
      "Hướng dẫn thử nếm cà phê, phân biệt mô tả và sở thích, đọc phiếu đánh giá chất lượng và tìm hiểu giá trị qua các khâu của chuỗi cà phê.",
    coverImage: "/images/taste.webp",
    coverAlt: "Bàn thử nếm cupping chuẩn với bát sứ và thìa",
    focusKeywords: ["cupping cà phê", "hương vị cà phê", "kinh tế chuỗi"],
  },
];

export const PILLAR_MAP: Record<string, ValueChainPillar> = Object.fromEntries(
  PILLARS.map((p) => [p.slug, p])
);

export function getPillarBySlug(slug: string): ValueChainPillar | undefined {
  return Object.hasOwn(PILLAR_MAP, slug) ? PILLAR_MAP[slug] : undefined;
}
