"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, RotateCcw, Search } from "lucide-react";

type SpeciesFilter = "all" | "robusta" | "arabica";
type PropagationFilter = "all" | "clonal" | "seed" | "unverified";
type SortKey = "code" | "species" | "propagation" | "maturity" | "status";
type SortDir = "ascending" | "descending";

interface CoffeeVarietyRow {
  id: string;
  code: string;
  alias: string;
  species: "robusta" | "arabica";
  speciesLabel: string;
  propagation: "clonal" | "seed" | "unverified";
  propagationLabel: string;
  maturity: string;
  maturityRank: number;
  origin: string;
  regions: string;
  verification: string;
  statusRank: number;
  sourceLabel: string;
  articleHref: string;
  note: string;
}

const VARIETIES: CoffeeVarietyRow[] = [
  {
    id: "tr4",
    code: "TR4",
    alias: "Dòng vô tính WASI (cây mẹ Đắk Lắk)",
    species: "robusta",
    speciesLabel: "Robusta (C. canephora)",
    propagation: "clonal",
    propagationLabel: "Vô tính (ghép / giâm cành)",
    maturity: "Chín trung bình",
    maturityRank: 2,
    origin: "WASI chọn tạo; hồ sơ WCR ghi cây mẹ từ Đắk Lắk.",
    regions: "Tây Nguyên (Đắk Lắk, Lâm Đồng, Gia Lai, Đăk Hà)",
    verification: "Đã có hồ sơ WASI & WCR",
    statusRank: 1,
    sourceLabel: "WCR Catalog · Sổ tay Cục Trồng trọt 2022",
    articleHref: "/bai-viet/giong-ca-phe-tr4-tr9-trs1-wasi/",
    note: "Phổ biến rộng rãi nhất khi ghép cải tạo; cần phối dòng để thụ phấn chéo ổn định.",
  },
  {
    id: "tr9",
    code: "TR9",
    alias: "Dòng vô tính WASI (nhóm bố mẹ TRS1)",
    species: "robusta",
    speciesLabel: "Robusta (C. canephora)",
    propagation: "clonal",
    propagationLabel: "Vô tính (ghép / giâm cành)",
    maturity: "Chín trung bình",
    maturityRank: 2,
    origin: "WASI tuyển chọn; một trong các dòng bố mẹ tạo giống TRS1.",
    regions: "Tây Nguyên (Đắk Lắk, Đắk Nông cũ / Lâm Đồng)",
    verification: "Đã có hồ sơ WASI & WCR",
    statusRank: 1,
    sourceLabel: "WCR TRS1 Catalog · Sổ tay Cục Trồng trọt 2022",
    articleHref: "/bai-viet/giong-ca-phe-tr4-tr9-trs1-wasi/",
    note: "Thường được bố trí trồng xen cùng TR4 và TR11 trong vườn đa dòng.",
  },
  {
    id: "tr11",
    code: "TR11",
    alias: "Dòng vô tính WASI (nhóm bố mẹ TRS1)",
    species: "robusta",
    speciesLabel: "Robusta (C. canephora)",
    propagation: "clonal",
    propagationLabel: "Vô tính (ghép / giâm cành)",
    maturity: "Chín trung bình",
    maturityRank: 2,
    origin: "WASI tuyển chọn; nằm trong tổ hợp vườn sản xuất hạt TRS1.",
    regions: "Tây Nguyên (đất đỏ bazan tầng dày)",
    verification: "Đã có hồ sơ WASI",
    statusRank: 1,
    sourceLabel: "Sổ tay Cục Trồng trọt 2022 · WASI 2016",
    articleHref: "/bai-viet/giong-ca-phe-tr4-tr9-trs1-wasi/",
    note: "Cần kiểm tra chứng từ chồi ghép từ vườn cây đầu dòng đạt chuẩn.",
  },
  {
    id: "tr14",
    code: "TR14",
    alias: "Dòng vô tính WASI chín muộn",
    species: "robusta",
    speciesLabel: "Robusta (C. canephora)",
    propagation: "clonal",
    propagationLabel: "Vô tính (ghép / giâm cành)",
    maturity: "Chín muộn",
    maturityRank: 3,
    origin: "WASI công nhận cho mục tiêu rải vụ thu hoạch Tây Nguyên.",
    regions: "Tây Nguyên (phù hợp vùng muốn tránh mưa thu hoạch sớm)",
    verification: "Đã có hồ sơ WASI",
    statusRank: 1,
    sourceLabel: "Sổ tay Cục Trồng trọt 2022 · WASI",
    articleHref: "/bai-viet/giong-ca-phe-robusta-va-vung-trong-tay-nguyen/",
    note: "Giúp kéo giãn lịch hái chín chọn lọc và giảm quá tải sân, giàn phơi cao điểm.",
  },
  {
    id: "tr15",
    code: "TR15",
    alias: "Dòng vô tính WASI chín muộn",
    species: "robusta",
    speciesLabel: "Robusta (C. canephora)",
    propagation: "clonal",
    propagationLabel: "Vô tính (ghép / giâm cành)",
    maturity: "Chín muộn",
    maturityRank: 3,
    origin: "WASI tuyển chọn cùng nhóm chín muộn (TR14, TR15, TR16).",
    regions: "Tây Nguyên",
    verification: "Đã có hồ sơ WASI",
    statusRank: 1,
    sourceLabel: "Sổ tay Cục Trồng trọt 2022 · WASI",
    articleHref: "/bai-viet/giong-ca-phe-robusta-va-vung-trong-tay-nguyen/",
    note: "Nên phối cùng dòng chín muộn tương hợp (như TR14, TR16) để đảm bảo thụ phấn.",
  },
  {
    id: "trs1",
    code: "TRS1",
    alias: "Giống tổng hợp đa dòng (TR4, TR9, TR11, TR12)",
    species: "robusta",
    speciesLabel: "Robusta (C. canephora)",
    propagation: "seed",
    propagationLabel: "Gieo hạt (giống tổng hợp)",
    maturity: "Chín rải (theo quần thể hạt)",
    maturityRank: 2,
    origin: "Hạt lai từ vườn sản xuất hạt đa dòng WASI (TR4, TR9, TR11, TR12).",
    regions: "Tây Nguyên và Đông Nam Bộ",
    verification: "Đã có hồ sơ WASI & WCR",
    statusRank: 1,
    sourceLabel: "WCR TRS1 Catalog · Sổ tay Cục Trồng trọt 2022",
    articleHref: "/bai-viet/giong-ca-phe-tr4-tr9-trs1-wasi/",
    note: "Chỉ dùng hạt từ vườn sản xuất hạt xác nhận; không tự lấy hạt đời sau từ vườn thương phẩm.",
  },
  {
    id: "xanh-lun",
    code: "Xanh lùn (TS5 / tên địa phương)",
    alias: "Cách gọi theo hình thái tán thấp, lá xanh đậm",
    species: "robusta",
    speciesLabel: "Robusta (C. canephora)",
    propagation: "unverified",
    propagationLabel: "Tên dân gian / thương mại (cần tra chứng từ)",
    maturity: "Tùy nguồn chồi cụ thể",
    maturityRank: 4,
    origin: "Thường gắn tên thương mại Trường Sơn (TS5) tại Lâm Đồng và Đắk Nông cũ, nhưng nhiều vườn ươm gọi lẫn.",
    regions: "Lâm Đồng, Đắk Nông cũ, Đắk Lắk",
    verification: "Cần xác minh mã & chứng từ vườn đầu dòng",
    statusRank: 3,
    sourceLabel: "Cần đối chiếu hồ sơ nguồn cây tại cơ sở cung ứng",
    articleHref: "/bai-viet/giong-ca-phe-xanh-lun/",
    note: "Không mặc định đồng nhất với mã WASI; ghi nguyên tên gọi vào cột riêng nếu thiếu giấy nguồn.",
  },
  {
    id: "catimor-t8667",
    code: "Catimor / T8667",
    alias: "Nhóm giống lai Timor × Caturra (phổ biến Sơn La, Cầu Đất)",
    species: "arabica",
    speciesLabel: "Arabica (C. arabica)",
    propagation: "seed",
    propagationLabel: "Gieo hạt (tự thụ phấn là chính)",
    maturity: "Chín sớm đến trung bình",
    maturityRank: 1,
    origin: "Họ giống Catimor (ví dụ dòng T8667 trong danh mục WCR), tán thấp, kháng gỉ sắt ở mức chọn lọc ban đầu.",
    regions: "Sơn La, Điện Biên (Mường Ảng), Quảng Trị (Khe Sanh), Lâm Đồng",
    verification: "Phân biệt nhóm Catimor với dòng cụ thể",
    statusRank: 2,
    sourceLabel: "WCR T8667 · CDĐL Sơn La 00058",
    articleHref: "/bai-viet/ca-phe-son-la-va-tay-bac/",
    note: "Cần ghi rõ dòng cụ thể (nếu biết) thay vì chỉ ghi chung chữ 'Catimor' trên hồ sơ lô.",
  },
  {
    id: "tha1",
    code: "THA1",
    alias: "Giống Arabica chọn tạo tại Việt Nam",
    species: "arabica",
    speciesLabel: "Arabica (C. arabica)",
    propagation: "seed",
    propagationLabel: "Gieo hạt",
    maturity: "Chín trung bình",
    maturityRank: 2,
    origin: "Giống Arabica chọn tạo trong nước hướng tới cỡ hạt và chất lượng tách tại vùng cao.",
    regions: "Lâm Đồng (Đà Lạt / Cầu Đất), Sơn La (một số mô hình)",
    verification: "Cần kiểm tra nguồn hạt giống xác nhận",
    statusRank: 2,
    sourceLabel: "Tài liệu chọn tạo trong nước · Hồ sơ vùng Arabica VN",
    articleHref: "/bai-viet/arabica-cau-dat/",
    note: "Chất lượng cốc thực tế vẫn phụ thuộc mạnh vào cao độ thửa vườn, sơ chế và mức rang.",
  },
  {
    id: "bourbon-typica",
    code: "Bourbon / Typica",
    alias: "Nhóm Arabica truyền thống (diện tích hạn chế)",
    species: "arabica",
    speciesLabel: "Arabica (C. arabica)",
    propagation: "seed",
    propagationLabel: "Gieo hạt",
    maturity: "Chín trung bình đến muộn",
    maturityRank: 3,
    origin: "Hai nhóm giống cổ điển của C. arabica; nhạy cảm hơn với bệnh gỉ sắt lá so với Catimor.",
    regions: "Một số vườn chọn lọc tại Cầu Đất / Lâm Đồng",
    verification: "Cần xác minh nguồn giống (hay bị gọi nhầm 'Moka')",
    statusRank: 3,
    sourceLabel: "World Coffee Research · Hồ sơ Cầu Đất",
    articleHref: "/bai-viet/arabica-cau-dat/",
    note: "Trên thị trường Việt Nam hay bị gọi lẫn thành 'Moka'; nên kiểm tra rõ nguồn cây và niên vụ.",
  },
];

function norm(s: string) {
  return s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

const VI_COLLATOR = new Intl.Collator("vi", {
  numeric: true,
  sensitivity: "base",
});

export default function VarietyLookup() {
  const captionId = useId();
  const [species, setSpecies] = useState<SpeciesFilter>("all");
  const [propagation, setPropagation] = useState<PropagationFilter>("all");
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("code");
  const [sortDir, setSortDir] = useState<SortDir>("ascending");
  const [statusMessage, setStatusMessage] = useState("");

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    const rows = VARIETIES.filter((item) => {
      if (species !== "all" && item.species !== species) return false;
      if (propagation !== "all" && item.propagation !== propagation) return false;
      if (!q) return true;
      return norm(
        `${item.code} ${item.alias} ${item.speciesLabel} ${item.origin} ${item.regions} ${item.note} ${item.sourceLabel}`
      ).includes(q);
    });

    const factor = sortDir === "ascending" ? 1 : -1;
    return [...rows].sort((a, b) => {
      switch (sortKey) {
        case "code":
          return factor * VI_COLLATOR.compare(a.code, b.code);
        case "species":
          return factor * VI_COLLATOR.compare(a.speciesLabel, b.speciesLabel);
        case "propagation":
          return factor * VI_COLLATOR.compare(a.propagationLabel, b.propagationLabel);
        case "maturity":
          return factor * (a.maturityRank - b.maturityRank);
        case "status":
          return factor * (a.statusRank - b.statusRank);
      }
    });
  }, [species, propagation, query, sortKey, sortDir]);

  function handleSort(nextKey: SortKey, label: string) {
    const nextDir: SortDir =
      sortKey === nextKey && sortDir === "ascending" ? "descending" : "ascending";
    setSortKey(nextKey);
    setSortDir(nextDir);
    setStatusMessage(
      `Đã sắp xếp bảng theo ${label}, thứ tự ${nextDir === "ascending" ? "tăng dần" : "giảm dần"}, ${filtered.length} dòng.`
    );
  }

  function resetFilters() {
    setSpecies("all");
    setPropagation("all");
    setQuery("");
    setSortKey("code");
    setSortDir("ascending");
    setStatusMessage(`Đã đặt lại bộ lọc, hiển thị đủ ${VARIETIES.length} dòng giống.`);
  }

  function renderSortIcon(key: SortKey) {
    if (sortKey !== key) {
      return <ArrowUpDown className="size-3.5 opacity-55" aria-hidden="true" />;
    }
    return sortDir === "ascending" ? (
      <ArrowUp className="size-3.5 text-[var(--accent)]" aria-hidden="true" />
    ) : (
      <ArrowDown className="size-3.5 text-[var(--accent)]" aria-hidden="true" />
    );
  }

  return (
    <div className="space-y-6">
      {/* Hairline Filter Controls */}
      <div
        className="space-y-4 border-b pb-6"
        style={{ borderColor: "var(--line)" }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-1 items-center gap-3 rounded-full border px-4 py-2.5 sm:max-w-lg"
            style={{ background: "var(--surface)", borderColor: "var(--line)" }}
          >
            <Search className="size-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm mã giống, vùng trồng (ví dụ: TR4, TRS1, Xanh lùn, Sơn La)…"
              aria-label="Tìm giống cà phê theo tên, vùng trồng hoặc nguồn"
              className="min-w-0 flex-1 bg-transparent text-[15px] text-[var(--fg)] outline-none placeholder:text-[var(--muted)]"
            />
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-full border px-3.5 py-2 text-[13px] font-medium text-[var(--muted)] transition-colors hover:border-[var(--fg)] hover:text-[var(--fg)] sm:self-auto"
            style={{ borderColor: "var(--line)" }}
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Đặt lại bộ lọc
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <fieldset className="space-y-2">
            <legend className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              Lọc theo loài
            </legend>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { value: "all", label: "Tất cả loài" },
                  { value: "robusta", label: "Robusta (C. canephora)" },
                  { value: "arabica", label: "Arabica (C. arabica)" },
                ] as const
              ).map((opt) => (
                <label
                  key={opt.value}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13.5px] font-medium transition-colors"
                  style={
                    species === opt.value
                      ? {
                          background: "var(--accent-bg)",
                          borderColor: "var(--accent)",
                          color: "var(--fg)",
                        }
                      : {
                          background: "var(--bg)",
                          borderColor: "var(--line)",
                          color: "var(--muted)",
                        }
                  }
                >
                  <input
                    type="radio"
                    name="variety-species"
                    value={opt.value}
                    checked={species === opt.value}
                    onChange={() => setSpecies(opt.value)}
                    className="tvcp-control size-3.5"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="space-y-2">
            <legend className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
              Cách nhân giống &amp; trạng thái hồ sơ
            </legend>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { value: "all", label: "Tất cả" },
                  { value: "clonal", label: "Vô tính (ghép/giâm)" },
                  { value: "seed", label: "Gieo hạt / Tổng hợp" },
                  { value: "unverified", label: "Tên dân gian (cần tra mã)" },
                ] as const
              ).map((opt) => (
                <label
                  key={opt.value}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13.5px] font-medium transition-colors"
                  style={
                    propagation === opt.value
                      ? {
                          background: "var(--accent-bg)",
                          borderColor: "var(--accent)",
                          color: "var(--fg)",
                        }
                      : {
                          background: "var(--bg)",
                          borderColor: "var(--line)",
                          color: "var(--muted)",
                        }
                  }
                >
                  <input
                    type="radio"
                    name="variety-propagation"
                    value={opt.value}
                    checked={propagation === opt.value}
                    onChange={() => setPropagation(opt.value)}
                    className="tvcp-control size-3.5"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <p className="t-meta tabular-nums">
          Hiển thị <strong>{filtered.length}</strong> / {VARIETIES.length} mục giống · Nhấp tiêu đề cột để sắp xếp
        </p>
      </div>

      {/* Screen-reader live region for sort/filter status */}
      <p role="status" className="sr-only">
        {statusMessage}
      </p>

      {/* Accessible Responsive Sortable Table */}
      <div
        tabIndex={0}
        role="region"
        aria-labelledby={captionId}
        className="tvcp-data-table-wrap overflow-x-auto rounded-xl border"
        style={{ borderColor: "var(--line)", background: "var(--bg)" }}
      >
        <table className="w-full min-w-[820px] border-collapse text-left text-[14.5px]">
          <caption
            id={captionId}
            className="border-b px-4 py-3 text-left text-[13.5px] font-medium text-[var(--muted)]"
            style={{ borderColor: "var(--line)", background: "var(--surface)" }}
          >
            Bảng tra cứu giống cà phê phổ biến tại Việt Nam kèm cách nhân giống, phạm vi vùng và căn cứ đối chiếu
          </caption>
          <thead>
            <tr
              className="border-b text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--muted)]"
              style={{ borderColor: "var(--line)", background: "var(--surface)" }}
            >
              <th
                scope="col"
                aria-sort={sortKey === "code" ? sortDir : undefined}
                className="p-0"
              >
                <button
                  type="button"
                  aria-description="Sortable"
                  onClick={() => handleSort("code", "Mã / Tên giống")}
                  className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 px-4 py-3 text-left font-semibold text-[var(--fg)] hover:text-[var(--accent)]"
                >
                  <span>Mã / Tên giống</span>
                  {renderSortIcon("code")}
                </button>
              </th>
              <th
                scope="col"
                aria-sort={sortKey === "species" ? sortDir : undefined}
                className="p-0"
              >
                <button
                  type="button"
                  aria-description="Sortable"
                  onClick={() => handleSort("species", "Loài")}
                  className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 px-4 py-3 text-left font-semibold text-[var(--fg)] hover:text-[var(--accent)]"
                >
                  <span>Loài</span>
                  {renderSortIcon("species")}
                </button>
              </th>
              <th
                scope="col"
                aria-sort={sortKey === "propagation" ? sortDir : undefined}
                className="p-0"
              >
                <button
                  type="button"
                  aria-description="Sortable"
                  onClick={() => handleSort("propagation", "Cách nhân giống")}
                  className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 px-4 py-3 text-left font-semibold text-[var(--fg)] hover:text-[var(--accent)]"
                >
                  <span>Nhân giống</span>
                  {renderSortIcon("propagation")}
                </button>
              </th>
              <th
                scope="col"
                aria-sort={sortKey === "maturity" ? sortDir : undefined}
                className="p-0"
              >
                <button
                  type="button"
                  aria-description="Sortable"
                  onClick={() => handleSort("maturity", "Mùa chín")}
                  className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 px-4 py-3 text-left font-semibold text-[var(--fg)] hover:text-[var(--accent)]"
                >
                  <span>Nhịp chín</span>
                  {renderSortIcon("maturity")}
                </button>
              </th>
              <th
                scope="col"
                aria-sort={sortKey === "status" ? sortDir : undefined}
                className="p-0"
              >
                <button
                  type="button"
                  aria-description="Sortable"
                  onClick={() => handleSort("status", "Mức xác minh")}
                  className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 px-4 py-3 text-left font-semibold text-[var(--fg)] hover:text-[var(--accent)]"
                >
                  <span>Hồ sơ &amp; Nguồn</span>
                  {renderSortIcon("status")}
                </button>
              </th>
              <th scope="col" className="px-4 py-3 font-semibold text-[var(--fg)]">
                Lưu ý áp dụng
              </th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: "var(--line)" }}>
            {filtered.map((row) => (
              <tr
                key={row.id}
                className="align-top transition-colors hover:bg-[var(--surface)]"
                style={{ borderColor: "var(--line)" }}
              >
                <th scope="row" className="px-4 py-4 font-normal">
                  <Link
                    href={row.articleHref}
                    className="font-display text-[15.5px] font-semibold text-[var(--fg)] hover:text-[var(--accent)] hover:underline"
                  >
                    {row.code}
                  </Link>
                  <p className="mt-0.5 text-[13px] text-[var(--muted)]">
                    {row.alias}
                  </p>
                </th>
                <td className="px-4 py-4 text-[var(--fg)]">
                  <span
                    className="inline-block rounded-full border px-2.5 py-0.5 text-[12.5px] font-medium"
                    style={{
                      borderColor: "var(--line)",
                      color:
                        row.species === "robusta"
                          ? "var(--forest-ink)"
                          : "var(--accent)",
                    }}
                  >
                    {row.speciesLabel}
                  </span>
                </td>
                <td className="px-4 py-4 text-[var(--fg)]">
                  {row.propagationLabel}
                </td>
                <td className="px-4 py-4 text-[var(--fg)]">{row.maturity}</td>
                <td className="px-4 py-4">
                  <p className="font-medium text-[var(--fg)]">{row.verification}</p>
                  <p className="mt-0.5 text-[13px] text-[var(--muted)]">
                    {row.sourceLabel}
                  </p>
                </td>
                <td className="px-4 py-4 text-[13.5px] leading-relaxed text-[var(--muted)]">
                  <p>{row.note}</p>
                  <p className="mt-1 text-[12.5px]">
                    <strong className="text-[var(--fg)]">Vùng ghi nhận:</strong>{" "}
                    {row.regions}
                  </p>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-12 text-center text-[15px] text-[var(--muted)]"
                >
                  Không có dòng giống nào khớp bộ lọc hiện tại. Thử bỏ bớt điều kiện hoặc nhấn “Đặt lại bộ lọc”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
