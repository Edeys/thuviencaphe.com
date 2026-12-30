import { SITE_NAME, SITE_URL } from "@/lib/site";

export interface AuthorProfile {
  id: string;
  type: "Person" | "Organization";
  name: string;
  role: string;
  credentials: string;
  bio: string;
  url: string;
  knowsAbout: string[];
  sameAs?: string[];
}

export const DEFAULT_AUTHOR_ID = "ban-bien-tap";

export const AUTHORS: Record<string, AuthorProfile> = {
  "ban-bien-tap": {
    id: "ban-bien-tap",
    type: "Organization",
    name: `Ban biên tập ${SITE_NAME}`,
    role: "Biên tập & Đối chiếu tài liệu nguồn",
    credentials: "Tổng hợp từ tiêu chuẩn FAO/Codex, CQI, SCA, Incaper & thực địa Tây Nguyên",
    bio: "Nhóm biên tập và cộng tác viên thực địa chuyên về nông học Tây Nguyên, sơ chế – lên men Fine Robusta, rang mộc và chiết xuất cà phê tại Việt Nam.",
    url: `${SITE_URL}/tac-gia/#ban-bien-tap`,
    knowsAbout: [
      "Fine Robusta",
      "Coffea canephora",
      "Sơ chế cà phê",
      "Hóa học rang cà phê",
      "Chiết xuất và pha chế cà phê",
      "Cảm quan và cupping cà phê",
    ],
  },
  "xuan-loi": {
    id: "xuan-loi",
    type: "Person",
    name: "Xuân Lợi",
    role: "Sáng lập & Thực nghiệm chế biến Fine Robusta",
    credentials: "Vận hành vườn & xưởng sơ chế thử nghiệm tại Đắk Nông — Tây Nguyên",
    bio: "Trực tiếp triển khai thu hái chọn lọc, đo kiểm Brix/pH dịch lên men, phơi sấy kiểm soát hoạt độ nước và thử nghiệm rang mẫu trên giống Robusta Tây Nguyên.",
    url: `${SITE_URL}/tac-gia/#xuan-loi`,
    knowsAbout: [
      "Chế biến Fine Robusta",
      "Lên men cà phê kiểm soát",
      "Canh tác cà phê Tây Nguyên",
      "Cà phê rang mộc",
    ],
  },
};

export function resolveAuthor(authorId?: string, fallbackName?: string): AuthorProfile {
  if (authorId && Object.hasOwn(AUTHORS, authorId)) {
    return AUTHORS[authorId];
  }
  const byName = fallbackName
    ? Object.values(AUTHORS).find((a) => a.name === fallbackName)
    : undefined;
  return byName ?? AUTHORS[DEFAULT_AUTHOR_ID];
}
