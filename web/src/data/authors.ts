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
  "xuan-loi": {
    id: "xuan-loi",
    type: "Person",
    name: "Xuân Lợi",
    role: "Sáng lập & Biên tập thực địa — Thư Viện Cà Phê",
    credentials:
      "Trực tiếp làm vườn cà phê và vận hành xưởng sơ chế Fine Robusta tại Gia Nghĩa (Đắk Nông) cùng dự án thử nghiệm lên men tại Di Linh (Lâm Đồng).",
    bio: "Xây dựng Thư Viện Cà Phê nhằm nối tài liệu khoa học quốc tế (SCA, CQI, FAO/Codex, WCR) với thực tế canh tác, thu hoạch độ chín, kiểm soát pH/Brix và chế biến Robusta tại Tây Nguyên.",
    url: `${SITE_URL}/tac-gia/#xuan-loi`,
    knowsAbout: [
      "Fine Robusta",
      "Coffea canephora",
      "Sơ chế Natural, Honey, Washed",
      "Lên men cà phê kiểm soát pH và Brix",
      "Canh tác cà phê Tây Nguyên",
      "Cà phê rang mộc",
    ],
  },
  "ban-bien-tap": {
    id: "ban-bien-tap",
    type: "Organization",
    name: `Ban biên tập ${SITE_NAME}`,
    role: "Tổng hợp & Đối chiếu tài liệu nguồn",
    credentials: "Mọi nguồn viện dẫn và trạng thái rà soát được công khai riêng cuối mỗi chuyên khảo.",
    bio: "Tổng hợp tiêu chuẩn, nghiên cứu bình duyệt và tài liệu kỹ thuật thành chuyên khảo tiếng Việt dễ tra cứu, tách bạch rõ dữ liệu chuẩn và ghi chép thực địa.",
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
