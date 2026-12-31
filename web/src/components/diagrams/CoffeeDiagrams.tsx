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
        viewBox="0 0 300 244"
        role="img"
        aria-label="Natural giữ cả sáu phần. Honey giữ từ lớp nhầy vào trong. Washed giữ từ vỏ trấu vào trong."
        className="mt-4 block w-full md:hidden"
      >
        {layers.map((layer, i) => (
          <g key={layer.num} transform={`translate(0 ${35 + 35 * i})`}>
            <circle cx="9" cy="0" r="6" fill={layer.color} stroke="var(--line)" />
            <text x="23" y="5" fontSize="13" fill="var(--fg)">{layer.vi}</text>
          </g>
        ))}
        {["Natural", "Honey", "Washed"].map((name, i) => {
          const start = [0, 2, 3][i];
          return (
            <g key={name} transform={`translate(${141 + 63 * i} 0)`}>
              <text x="0" y="13" fontSize="13" textAnchor="middle" fill="var(--fg)">{name}</text>
              <rect x="-18" y={22 + 35 * start} width="36" height={26 + 35 * (5 - start)}
                rx="8" fill="var(--accent-bg)" stroke="var(--accent)" />
              {layers.slice(start).map((layer, j) => (
                <text key={layer.num} x="0" y={40 + 35 * (start + j)} fontSize="13"
                  textAnchor="middle" fill="var(--fg)">{layer.num}</text>
              ))}
            </g>
          );
        })}
      </svg>
      <svg
        viewBox="0 0 760 278"
        role="img"
        aria-label="Sơ đồ 6 lớp giải phẫu quả cà phê từ vỏ quả đến nhân xanh và ranh giới giữ lớp của Natural, Honey, Washed"
        className="mt-4 hidden h-auto w-full rounded-xl bg-white p-2 md:block"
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
        Đọc từ vỏ ngoài vào nhân. Mỗi cột đánh dấu phần còn lại khi bắt đầu làm khô. Với Honey, lượng nhầy giữ lại có thể khác nhau giữa các xưởng.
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
      range: "Xanh → vàng",
      title: "01 · Làm khô",
      note: "Thoát ẩm · Ngả vàng",
    },
    {
      x: 206,
      w: 170,
      fill: "#F3DEC0",
      stroke: "#C79248",
      range: "Vàng → nâu",
      title: "02 · Maillard",
      note: "Melanoidin · Pyrazine",
    },
    {
      x: 382,
      w: 178,
      fill: "#B5481E",
      stroke: "#B5481E",
      range: "Hạt nở xốp",
      title: "03 · Nổ lần đầu",
      note: "Tiếng nứt liên tiếp",
      dark: true,
    },
    {
      x: 566,
      w: 164,
      fill: "#2A1D17",
      stroke: "#2A1D17",
      range: "Màu đậm dần",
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
        Quan sát màu hạt và nghe tiếng nổ khi rang
      </p>

      <svg
        viewBox="0 0 300 262"
        role="img"
        aria-label="Hạt chuyển từ xanh sang vàng, chuyển nâu, nổ lần đầu và sẫm hơn nếu tiếp tục rang."
        className="mt-4 block w-full md:hidden"
      >
        {zones.map((zone, i) => (
          <g key={zone.title} transform={`translate(0 ${i * 66})`}>
            <rect x="0" y="0" width="8" height="52" rx="4" fill={zone.fill} stroke={zone.stroke} />
            <text x="18" y="18" fill="var(--fg)" fontWeight="600" fontSize="15">{zone.title}</text>
            <text x="18" y="40" fill="var(--muted)" fontSize="13">{zone.range} · {zone.note}</text>
          </g>
        ))}
      </svg>
      <svg
        viewBox="0 0 760 198"
        role="img"
        aria-label="Sơ đồ hạt chuyển từ xanh sang vàng rồi nâu, nổ lần đầu và sẫm dần nếu tiếp tục rang"
        className="mt-4 hidden h-auto w-full rounded-xl bg-white p-2 md:block"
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
          FIRST CRACK
        </text>

        <line x1="30" y1="154" x2="730" y2="154" stroke="#DFDAD0" strokeWidth="1.2" />
        {[
          [30, "Nạp hạt"],
          [206, "Ngả vàng"],
          [382, "Nâu dần"],
          [504, "Nổ đầu"],
          [730, "Rang tiếp"],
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
        Sơ đồ minh họa thứ tự quan sát. Maillard và caramel hóa có thể diễn ra chồng lấn. Khoảng cách giữa các mốc không biểu thị số phút hay nhiệt độ bắt buộc.
      </figcaption>
    </figure>
  );
}
