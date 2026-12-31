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
    credentials: "Nguồn và tình trạng rà soát được ghi riêng trong từng bài.",
    bio: "Tổng hợp tiêu chuẩn, nghiên cứu và hướng dẫn của nhà sản xuất thành tài liệu tra cứu tiếng Việt về cà phê.",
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
    role: "Sáng lập Thư Viện Cà Phê",
    credentials: "Chủ đề quan tâm gồm chất lượng quả, sơ chế và đánh giá Robusta.",
    bio: "Xây dựng thư viện tiếng Việt cho người uống và người làm cà phê, với trọng tâm là Robusta ở Tây Nguyên.",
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
