export function CoffeeAnatomyDiagram() {
  const layers = [
    { num: "01", vi: "Vỏ quả", en: "Exocarp", color: "#A83226" },
    { num: "02", vi: "Thịt quả", en: "Mesocarp", color: "#C96A34" },
    { num: "03", vi: "Lớp nhầy", en: "Mucilage", color: "#C99A2E" },
    { num: "04", vi: "Vỏ trấu", en: "Endocarp", color: "#D6C39A" },
    { num: "05", vi: "Vỏ lụa", en: "Silverskin", color: "#EFE6D5" },
    { num: "06", vi: "Nhân xanh", en: "Endosperm", color: "#4F6F52" },
  ];

  return (
    <figure
      className="my-6 rounded-2xl border bg-[var(--surface)] p-5 md:p-6"
      style={{ borderColor: "var(--line)" }}
    >
      <p className="t-eyebrow">Sơ đồ 01 · Cấu trúc 6 lớp &amp; điểm cắt sơ chế</p>
      <p className="mt-1 font-display text-[17px] font-semibold text-[var(--fg)] md:text-[19px]">
        Mặt cắt giải phẫu quả cà phê chín và 3 phương pháp sơ chế
      </p>

      <svg
        viewBox="0 0 760 278"
        role="img"
        aria-label="Sơ đồ 6 lớp giải phẫu quả cà phê từ vỏ quả đến nhân xanh và ranh giới giữ lớp của Natural, Honey, Washed"
        className="mt-4 block h-auto w-full rounded-xl bg-white p-2"
      >
        <g transform="translate(132,136)">
          <circle r="106" fill="#A83226" stroke="#80231A" strokeWidth="1.4" />
          <circle r="90" fill="#C96A34" stroke="#FFFFFF" strokeWidth="1.4" />
          <circle r="72" fill="#C99A2E" stroke="#FFFFFF" strokeWidth="1.4" />
          <circle r="56" fill="#D6C39A" stroke="#FFFFFF" strokeWidth="1.4" />
          <circle r="43" fill="#EFE6D5" stroke="#FFFFFF" strokeWidth="1.4" />
          <circle r="33" fill="#4F6F52" stroke="#FFFFFF" strokeWidth="1.4" />
          <path
            d="M-3 -23 C-17 -23 -21 -11 -21 0 C-21 11 -17 23 -3 23 Z"
            fill="#F7F5F0"
            stroke="#1F1B18"
            strokeWidth="1.15"
          />
          <path
            d="M3 -23 C17 -23 21 -11 21 0 C21 11 17 23 3 23 Z"
            fill="#F7F5F0"
            stroke="#1F1B18"
            strokeWidth="1.15"
          />
          <path d="M-11 -13 C-9 -4 -13 4 -11 13" stroke="#1F1B18" strokeWidth="1.1" fill="none" />
          <path d="M11 -13 C9 -4 13 4 11 13" stroke="#1F1B18" strokeWidth="1.1" fill="none" />
          <text x="0" y="128" textAnchor="middle" fill="#665E57" fontSize="11" fontFamily="sans-serif" fontWeight="600">
            MẶT CẮT NGANG
          </text>
        </g>

        {layers.map((layer, idx) => {
          const y = 26 + idx * 38;
          return (
            <g key={layer.num}>
              <rect x="276" y={y} width="224" height="30" rx="6" fill="#F7F5F0" stroke="#DFDAD0" />
              <rect x="276" y={y} width="7" height="30" rx="2" fill={layer.color} />
              <text x="293" y={y + 19} fill="#665E57" fontSize="11" fontFamily="sans-serif" fontWeight="600">
                {layer.num}
              </text>
              <text x="315" y={y + 19} fill="#1F1B18" fontSize="12.5" fontWeight="600" fontFamily="sans-serif">
                {layer.vi}
              </text>
              <text x="394" y={y + 19} fill="#665E57" fontSize="11" fontFamily="sans-serif">
                {layer.en}
              </text>
            </g>
          );
        })}

        <text x="536" y="16" fill="#665E57" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">
          LỚP GIỮ LẠI KHI PHƠI
        </text>

        <rect x="536" y="26" width="60" height="220" rx="8" fill="#F2EFE9" stroke="#1F1B18" strokeWidth="1.2" />
        <text x="566" y="132" textAnchor="middle" fill="#1F1B18" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">
          Natural
        </text>
        <text x="566" y="149" textAnchor="middle" fill="#665E57" fontSize="10.5" fontFamily="sans-serif">
          01 → 06
        </text>

        <rect x="610" y="102" width="60" height="144" rx="8" fill="#FDF0EA" stroke="#A8421B" strokeWidth="1.2" />
        <text x="640" y="169" textAnchor="middle" fill="#8B3413" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">
          Honey
        </text>
        <text x="640" y="186" textAnchor="middle" fill="#A8421B" fontSize="10.5" fontFamily="sans-serif">
          03 → 06
        </text>

        <rect x="684" y="140" width="60" height="106" rx="8" fill="#FFFFFF" stroke="#16382B" strokeWidth="1.2" />
        <text x="714" y="189" textAnchor="middle" fill="#16382B" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">
          Washed
        </text>
        <text x="714" y="206" textAnchor="middle" fill="#4F6F52" fontSize="10.5" fontFamily="sans-serif">
          04 → 06
        </text>
      </svg>

      <figcaption
        className="mt-3 border-t pt-3 text-[13px] leading-relaxed text-[var(--muted)]"
        style={{ borderColor: "var(--line)" }}
      >
        Tỷ lệ giữ lại lớp nhầy ở Honey có thể thay đổi (thường gọi Yellow/Red/Black Honey theo độ sẫm khi phơi), nhưng nguyên tắc cắt lớp trước khi phơi luôn đi theo trục 01 → 06.
      </figcaption>
    </figure>
  );
}

export function RoastStagesDiagram() {
  const zones = [
    {
      x: 30,
      w: 170,
      fill: "#ECEFE5",
      stroke: "#8C967B",
      range: "25 → 150 °C",
      title: "01 · Làm khô",
      note: "Thoát ẩm · Ngả vàng",
    },
    {
      x: 206,
      w: 170,
      fill: "#F3DEC0",
      stroke: "#C79248",
      range: "140 → 180 °C",
      title: "02 · Maillard",
      note: "Melanoidin · Pyrazine",
    },
    {
      x: 382,
      w: 178,
      fill: "#B5481E",
      stroke: "#B5481E",
      range: "175 → 205 °C",
      title: "03 · Caramel & Crack",
      note: "Nhiệt phân · Nổ lần 1",
      dark: true,
    },
    {
      x: 566,
      w: 164,
      fill: "#2A1D17",
      stroke: "#2A1D17",
      range: "205 → 230 °C",
      title: "04 · Rang đậm",
      note: "Phân hủy CGA · Dầu",
      dark: true,
    },
  ];

  return (
    <figure
      className="my-6 rounded-2xl border bg-[var(--surface)] p-5 md:p-6"
      style={{ borderColor: "var(--line)" }}
    >
      <p className="t-eyebrow">Sơ đồ 02 · Tiến trình nhiệt động học</p>
      <p className="mt-1 font-display text-[17px] font-semibold text-[var(--fg)] md:text-[19px]">
        Các ngưỡng chuyển biến chính từ nhân xanh đến rang đậm
      </p>

      <svg
        viewBox="0 0 760 198"
        role="img"
        aria-label="Sơ đồ 4 giai đoạn nhiệt trong trống rang cà phê từ 25 đến 230 độ C, đánh dấu Maillard, Caramel hóa và First Crack"
        className="mt-4 block h-auto w-full rounded-xl bg-white p-2"
      >
        {zones.map((z) => (
          <g key={z.title}>
            <rect x={z.x} y="46" width={z.w} height="84" rx="8" fill={z.fill} stroke={z.stroke} strokeWidth="1" />
            <text
              x={z.x + 12}
              y="70"
              fill={z.dark ? "#F5D9C4" : "#8B3413"}
              fontSize="10.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {z.range}
            </text>
            <text
              x={z.x + 12}
              y="93"
              fill={z.dark ? "#FFFFFF" : "#1F1B18"}
              fontSize="13.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {z.title}
            </text>
            <text
              x={z.x + 12}
              y="114"
              fill={z.dark ? "#EFE6DE" : "#665E57"}
              fontSize="11"
              fontFamily="sans-serif"
            >
              {z.note}
            </text>
          </g>
        ))}

        <line x1="504" y1="24" x2="504" y2="148" stroke="#16382B" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="504" cy="46" r="4.5" fill="#16382B" />
        <rect x="432" y="6" width="144" height="22" rx="6" fill="#16382B" />
        <text x="504" y="21" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">
          FIRST CRACK ~196 °C
        </text>

        <line x1="30" y1="154" x2="730" y2="154" stroke="#DFDAD0" strokeWidth="1.2" />
        {[
          [30, "25 °C"],
          [206, "150 °C"],
          [382, "175 °C"],
          [504, "196 °C"],
          [566, "205 °C"],
          [730, "230 °C"],
        ].map(([x, label]) => (
          <g key={String(label)}>
            <line x1={Number(x)} y1="150" x2={Number(x)} y2="159" stroke="#665E57" strokeWidth="1" />
            <text
              x={Number(x)}
              y="176"
              textAnchor={x === 30 ? "start" : x === 730 ? "end" : "middle"}
              fill="#665E57"
              fontSize="10.5"
              fontWeight="500"
              fontFamily="sans-serif"
            >
              {label}
            </text>
          </g>
        ))}
      </svg>

      <figcaption
        className="mt-3 border-t pt-3 text-[13px] leading-relaxed text-[var(--muted)]"
        style={{ borderColor: "var(--line)" }}
      >
        Các phản ứng Maillard và Caramel hóa thực tế diễn ra chồng lấn mạnh trong dải 150–200 °C chứ không ngắt rạch ròi theo từng vạch nhiệt. Mốc nhiệt phụ thuộc thiết kế máy rang và vị trí đầu dò.
      </figcaption>
    </figure>
  );
}
