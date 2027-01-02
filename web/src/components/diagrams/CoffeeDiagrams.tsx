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
              <rect
                x="-18"
                y={22 + 35 * start}
                width="36"
                height={26 + 35 * (5 - start)}
                rx="8"
                fill="var(--accent-bg)"
                stroke="var(--accent)"
              />
              {layers.slice(start).map((layer, j) => (
                <text
                  key={layer.num}
                  x="0"
                  y={40 + 35 * (start + j)}
                  fontSize="13"
                  textAnchor="middle"
                  fill="var(--fg)"
                >
                  {layer.num}
                </text>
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
          <path d="M-3 -23 C-17 -23 -21 -11 -21 0 C-21 11 -17 23 -3 23 Z" fill="#F7F5F0" stroke="#1F1B18" strokeWidth="1.15" />
          <path d="M3 -23 C17 -23 21 -11 21 0 C21 11 17 23 3 23 Z" fill="#F7F5F0" stroke="#1F1B18" strokeWidth="1.15" />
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
        <text x="566" y="132" textAnchor="middle" fill="#1F1B18" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">Natural</text>
        <text x="566" y="149" textAnchor="middle" fill="#665E57" fontSize="10.5" fontFamily="sans-serif">01 → 06</text>

        <rect x="610" y="102" width="60" height="144" rx="8" fill="#FDF0EA" stroke="#A8421B" strokeWidth="1.2" />
        <text x="640" y="169" textAnchor="middle" fill="#8B3413" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">Honey</text>
        <text x="640" y="186" textAnchor="middle" fill="#A8421B" fontSize="10.5" fontFamily="sans-serif">03 → 06</text>

        <rect x="684" y="140" width="60" height="106" rx="8" fill="#FFFFFF" stroke="#16382B" strokeWidth="1.2" />
        <text x="714" y="189" textAnchor="middle" fill="#16382B" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">Washed</text>
        <text x="714" y="206" textAnchor="middle" fill="#4F6F52" fontSize="10.5" fontFamily="sans-serif">04 → 06</text>
      </svg>

      <figcaption className="mt-3 border-t pt-3 text-[13px] leading-relaxed text-[var(--muted)]" style={{ borderColor: "var(--line)" }}>
        Đọc từ vỏ ngoài vào nhân. Mỗi cột đánh dấu phần còn lại khi bắt đầu làm khô. Với Honey, lượng nhầy giữ lại có thể khác nhau giữa các xưởng.
      </figcaption>
    </figure>
  );
}

export function RoastStagesDiagram() {
  const zones = [
    { x: 30, w: 170, fill: "#ECEFE5", stroke: "#8C967B", range: "Xanh → vàng", title: "01 · Làm khô", note: "Thoát ẩm · Ngả vàng" },
    { x: 206, w: 170, fill: "#F3DEC0", stroke: "#C79248", range: "Vàng → nâu", title: "02 · Maillard", note: "Melanoidin · Pyrazine" },
    { x: 382, w: 178, fill: "#B5481E", stroke: "#B5481E", range: "Hạt nở xốp", title: "03 · Nổ lần đầu", note: "Tiếng nứt liên tiếp", dark: true },
    { x: 566, w: 164, fill: "#2A1D17", stroke: "#2A1D17", range: "Màu đậm dần", title: "04 · Rang đậm", note: "Phân hủy CGA · Dầu", dark: true },
  ];

  return (
    <figure className="my-6 rounded-2xl border bg-[var(--surface)] p-5 md:p-6" style={{ borderColor: "var(--line)" }}>
      <p className="t-eyebrow">Sơ đồ 02 · Tiến trình nhiệt động học</p>
      <p className="mt-1 font-display text-[17px] font-semibold text-[var(--fg)] md:text-[19px]">
        Quan sát màu hạt và nghe tiếng nổ khi rang
      </p>

      <svg viewBox="0 0 300 262" role="img" aria-label="Hạt chuyển từ xanh sang vàng, chuyển nâu, nổ lần đầu và sẫm hơn nếu tiếp tục rang." className="mt-4 block w-full md:hidden">
        {zones.map((zone, i) => (
          <g key={zone.title} transform={`translate(0 ${i * 66})`}>
            <rect x="0" y="0" width="8" height="52" rx="4" fill={zone.fill} stroke={zone.stroke} />
            <text x="18" y="18" fill="var(--fg)" fontWeight="600" fontSize="15">{zone.title}</text>
            <text x="18" y="40" fill="var(--muted)" fontSize="13">{zone.range} · {zone.note}</text>
          </g>
        ))}
      </svg>
      <svg viewBox="0 0 760 198" role="img" aria-label="Sơ đồ hạt chuyển từ xanh sang vàng rồi nâu, nổ lần đầu và sẫm dần nếu tiếp tục rang" className="mt-4 hidden h-auto w-full rounded-xl bg-white p-2 md:block">
        {zones.map((z) => (
          <g key={z.title}>
            <rect x={z.x} y="46" width={z.w} height="84" rx="8" fill={z.fill} stroke={z.stroke} strokeWidth="1" />
            <text x={z.x + 12} y="70" fill={z.dark ? "#F5D9C4" : "#8B3413"} fontSize="10.5" fontWeight="600" fontFamily="sans-serif">{z.range}</text>
            <text x={z.x + 12} y="93" fill={z.dark ? "#FFFFFF" : "#1F1B18"} fontSize="13.5" fontWeight="700" fontFamily="sans-serif">{z.title}</text>
            <text x={z.x + 12} y="114" fill={z.dark ? "#EFE6DE" : "#665E57"} fontSize="11" fontFamily="sans-serif">{z.note}</text>
          </g>
        ))}
        <line x1="504" y1="24" x2="504" y2="148" stroke="#16382B" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="504" cy="46" r="4.5" fill="#16382B" />
        <rect x="432" y="6" width="144" height="22" rx="6" fill="#16382B" />
        <text x="504" y="21" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">FIRST CRACK</text>
        <line x1="30" y1="154" x2="730" y2="154" stroke="#DFDAD0" strokeWidth="1.2" />
        {[[30, "Nạp hạt"], [206, "Ngả vàng"], [382, "Nâu dần"], [504, "Nổ đầu"], [730, "Rang tiếp"]].map(([x, label]) => (
          <g key={String(label)}>
            <line x1={Number(x)} y1="150" x2={Number(x)} y2="159" stroke="#665E57" strokeWidth="1" />
            <text x={Number(x)} y="176" textAnchor={x === 30 ? "start" : x === 730 ? "end" : "middle"} fill="#665E57" fontSize="10.5" fontWeight="500" fontFamily="sans-serif">{label}</text>
          </g>
        ))}
      </svg>

      <figcaption className="mt-3 border-t pt-3 text-[13px] leading-relaxed text-[var(--muted)]" style={{ borderColor: "var(--line)" }}>
        Sơ đồ minh họa thứ tự quan sát. Maillard và caramel hóa có thể diễn ra chồng lấn. Khoảng cách giữa các mốc không biểu thị số phút hay nhiệt độ bắt buộc.
      </figcaption>
    </figure>
  );
}

export function CoffeeSpeciesTreeDiagram() {
  const species = [
    { name: "C. arabica", sub: "2n = 44 · Tự thụ phấn", note: "Typica · Bourbon · Catimor · Gesha", color: "#16382B", bg: "#EAF2EE" },
    { name: "C. canephora", sub: "2n = 22 · Thụ phấn chéo", note: "Robusta (TR4/TR9/TRS1) · Conilon", color: "#B5481E", bg: "#FDF0EA" },
    { name: "C. liberica", sub: "2n = 22 · Thân lớn", note: "Liberica · var. dewevrei (Excelsa)", color: "#665E57", bg: "#F4F1EC" },
  ];

  return (
    <figure className="my-6 rounded-2xl border bg-[var(--surface)] p-5 md:p-6" style={{ borderColor: "var(--line)" }}>
      <p className="t-eyebrow">Sơ đồ 03 · Phân loại thực vật chi Coffea</p>
      <p className="mt-1 font-display text-[17px] font-semibold text-[var(--fg)] md:text-[19px]">
        Ba loài cà phê thương mại và cấp gọi của tên giống
      </p>

      <svg viewBox="0 0 300 226" role="img" aria-label="Chi Coffea chia thành ba loài chính: Arabica, Canephora gồm Robusta và Conilon, và Liberica gồm Excelsa." className="mt-4 block w-full md:hidden">
        <rect x="75" y="6" width="150" height="32" rx="8" fill="#16382B" />
        <text x="150" y="27" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">Chi Coffea</text>
        {species.map((sp, i) => (
          <g key={sp.name} transform={`translate(0 ${56 + i * 56})`}>
            <rect x="8" y="0" width="284" height="46" rx="8" fill={sp.bg} stroke={sp.color} strokeWidth="1.2" />
            <text x="20" y="19" fill={sp.color} fontSize="13" fontWeight="700">{sp.name} · {sp.sub}</text>
            <text x="20" y="36" fill="#4A423C" fontSize="11.5">{sp.note}</text>
          </g>
        ))}
      </svg>

      <svg viewBox="0 0 760 226" role="img" aria-label="Cây phân loại chi Coffea gồm ba loài Arabica, Canephora và Liberica cùng các nhóm giống phổ biến" className="mt-4 hidden h-auto w-full rounded-xl bg-white p-3 md:block">
        <rect x="290" y="14" width="180" height="38" rx="8" fill="#16382B" />
        <text x="380" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="sans-serif">CHI COFFEA (Rubiaceae)</text>

        <path d="M380 52 L380 78 M132 78 L628 78 M132 78 L132 98 M380 78 L380 98 M628 78 L628 98" stroke="#9C9288" strokeWidth="1.5" fill="none" />

        {species.map((sp, i) => {
          const x = 22 + i * 248;
          return (
            <g key={sp.name}>
              <rect x={x} y="98" width="220" height="104" rx="10" fill={sp.bg} stroke={sp.color} strokeWidth="1.4" />
              <text x={x + 110} y="124" textAnchor="middle" fill={sp.color} fontSize="14.5" fontWeight="700" fontFamily="sans-serif">{sp.name}</text>
              <text x={x + 110} y="145" textAnchor="middle" fill="#4A423C" fontSize="11.5" fontFamily="sans-serif">{sp.sub}</text>
              <line x1={x + 24} y1="159" x2={x + 196} y2="159" stroke={sp.color} strokeOpacity="0.25" />
              <text x={x + 110} y="180" textAnchor="middle" fill="#1F1B18" fontSize="11" fontWeight="600" fontFamily="sans-serif">{sp.note}</text>
            </g>
          );
        })}
      </svg>

      <figcaption className="mt-3 border-t pt-3 text-[13px] leading-relaxed text-[var(--muted)]" style={{ borderColor: "var(--line)" }}>
        Tách bạch bậc phân loại: loài là cấp thực vật (Coffea canephora), Robusta/Conilon là nhóm quần thể, còn TR4 hay TRS1 là mã giống/dòng tuyển chọn.
      </figcaption>
    </figure>
  );
}

export function FermentationControlDiagram() {
  const modes = [
    { name: "Ủ hở (Open)", gas: "Có trao đổi oxy", risk: "Dễ biến động nhiệt & AAB", color: "#8C967B", bg: "#F2F4EF" },
    { name: "SIAF (Thùng kín)", gas: "Tự đẩy oxy bằng CO₂ sinh ra", risk: "Cần van thoát khí & ghi pH", color: "#B5481E", bg: "#FDF0EA" },
    { name: "Carbonic Maceration", gas: "Xả khí, nạp CO₂ chủ động", risk: "Đòi hỏi bồn chịu kín & quả nguyên", color: "#16382B", bg: "#EAF2EE" },
  ];

  return (
    <figure className="my-6 rounded-2xl border bg-[var(--surface)] p-5 md:p-6" style={{ borderColor: "var(--line)" }}>
      <p className="t-eyebrow">Sơ đồ 04 · Biến số theo dõi lên men</p>
      <p className="mt-1 font-display text-[17px] font-semibold text-[var(--fg)] md:text-[19px]">
        Bốn tín hiệu cần ghi đồng thời thay vì đếm số giờ cố định
      </p>

      <svg viewBox="0 0 300 220" role="img" aria-label="Lên men cần theo dõi Brix, pH, nhiệt độ khối và điều kiện oxy qua ba chế độ Open, SIAF và Carbonic Maceration." className="mt-4 block w-full md:hidden">
        {modes.map((m, i) => (
          <g key={m.name} transform={`translate(0 ${8 + i * 68})`}>
            <rect x="6" y="0" width="288" height="58" rx="8" fill={m.bg} stroke={m.color} strokeWidth="1.2" />
            <text x="18" y="21" fill={m.color} fontSize="13" fontWeight="700">{m.name}</text>
            <text x="18" y="39" fill="#1F1B18" fontSize="11.5">{m.gas}</text>
            <text x="18" y="53" fill="#665E57" fontSize="10.5">{m.risk}</text>
          </g>
        ))}
      </svg>

      <svg viewBox="0 0 760 226" role="img" aria-label="Sơ đồ 4 trục dữ liệu Brix, pH, nhiệt độ khối, môi trường khí và 3 chế độ lên men Open, SIAF, Carbonic Maceration" className="mt-4 hidden h-auto w-full rounded-xl bg-white p-3 md:block">
        {[
          { x: 20, label: "1. °Brix dịch quả", desc: "Ước lượng cơ chất đầu vào" },
          { x: 204, label: "2. pH dịch nhầy", desc: "Theo dõi tốc độ sinh axit" },
          { x: 388, label: "3. Nhiệt khối ủ", desc: "So với nhiệt phòng/xưởng" },
          { x: 572, label: "4. Điều kiện khí", desc: "Mở, ít oxy hay nạp CO₂" },
        ].map((b) => (
          <g key={b.label}>
            <rect x={b.x} y="16" width="168" height="58" rx="8" fill="#F7F5F0" stroke="#DFDAD0" />
            <text x={b.x + 84} y="39" textAnchor="middle" fill="#16382B" fontSize="12.5" fontWeight="700" fontFamily="sans-serif">{b.label}</text>
            <text x={b.x + 84} y="58" textAnchor="middle" fill="#665E57" fontSize="10.5" fontFamily="sans-serif">{b.desc}</text>
          </g>
        ))}

        <line x1="20" y1="96" x2="740" y2="96" stroke="#DFDAD0" strokeDasharray="4 4" />
        <text x="380" y="114" textAnchor="middle" fill="#665E57" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">PHÂN BIỆT CHẾ ĐỘ KHÍ TRÊN NHÃN</text>

        {modes.map((m, i) => {
          const x = 20 + i * 246;
          return (
            <g key={m.name}>
              <rect x={x} y="126" width="228" height="78" rx="9" fill={m.bg} stroke={m.color} strokeWidth="1.3" />
              <text x={x + 16} y="150" fill={m.color} fontSize="12.5" fontWeight="700" fontFamily="sans-serif">{m.name}</text>
              <text x={x + 16} y="170" fill="#1F1B18" fontSize="11.2" fontFamily="sans-serif">{m.gas}</text>
              <text x={x + 16} y="189" fill="#665E57" fontSize="10.5" fontFamily="sans-serif">{m.risk}</text>
            </g>
          );
        })}
      </svg>

      <figcaption className="mt-3 border-t pt-3 text-[13px] leading-relaxed text-[var(--muted)]" style={{ borderColor: "var(--line)" }}>
        Không có mốc giờ lên men chung cho mọi lô. Mọi tuyên bố về lên men cần gắn với trạng thái quả (nguyên quả hay xát vỏ), nhiệt khối và nhật ký đo lặp.
      </figcaption>
    </figure>
  );
}

export function DryingAndAwDiagram() {
  return (
    <figure className="my-6 rounded-2xl border bg-[var(--surface)] p-5 md:p-6" style={{ borderColor: "var(--line)" }}>
      <p className="t-eyebrow">Sơ đồ 05 · Độ ẩm &amp; hoạt độ nước (a_w)</p>
      <p className="mt-1 font-display text-[17px] font-semibold text-[var(--fg)] md:text-[19px]">
        Ba vùng ổn định khi làm khô và bảo quản nhân xanh
      </p>

      <svg viewBox="0 0 300 184" role="img" aria-label="Hoạt độ nước cao trên 0,70 tăng rủi ro mốc và OTA; vùng 0,60 đến 0,70 cần theo dõi; vùng dưới 0,60 ổn định hơn khi ẩm nhân đạt mục tiêu." className="mt-4 block w-full md:hidden">
        <rect x="6" y="10" width="288" height="48" rx="8" fill="#FBEAEA" stroke="#A83226" />
        <text x="18" y="30" fill="#A83226" fontSize="12.5" fontWeight="700">Vùng rủi ro cao · a_w trên 0,70</text>
        <text x="18" y="48" fill="#4A423C" fontSize="11">Nấm mốc dễ phát triển · Tăng rủi ro OTA</text>

        <rect x="6" y="68" width="288" height="48" rx="8" fill="#FDF5E6" stroke="#C99A2E" />
        <text x="18" y="88" fill="#8C6209" fontSize="12.5" fontWeight="700">Vùng chuyển tiếp · a_w 0,60 – 0,70</text>
        <text x="18" y="106" fill="#4A423C" fontSize="11">Kiểm soát ổn định ẩm lõi trước khi đóng bao</text>

        <rect x="6" y="126" width="288" height="48" rx="8" fill="#EAF2EE" stroke="#16382B" />
        <text x="18" y="146" fill="#16382B" fontSize="12.5" fontWeight="700">Vùng bảo quản mục tiêu · a_w dưới 0,60</text>
        <text x="18" y="164" fill="#4A423C" fontSize="11">Đọc song song ẩm nhân 10–12% và nhiệt kho</text>
      </svg>

      <svg viewBox="0 0 760 214" role="img" aria-label="Thang hoạt độ nước từ 0,40 đến 0,90 chia ba vùng bảo quản mục tiêu, chuyển tiếp và rủi ro nấm mốc OTA" className="mt-4 hidden h-auto w-full rounded-xl bg-white p-3 md:block">
        <text x="28" y="26" fill="#665E57" fontSize="11" fontWeight="600" fontFamily="sans-serif">ĐỌC SONG SONG: ĐỘ ẨM TỔNG (%) + HOẠT ĐỘ NƯỚC (a_w) + NHIỆT ĐỘ KHO</text>

        <rect x="28" y="48" width="228" height="86" rx="8" fill="#EAF2EE" stroke="#16382B" strokeWidth="1.4" />
        <text x="142" y="76" textAnchor="middle" fill="#16382B" fontSize="13.5" fontWeight="700" fontFamily="sans-serif">Ổn định bảo quản</text>
        <text x="142" y="96" textAnchor="middle" fill="#1F1B18" fontSize="12" fontFamily="sans-serif">a_w thấp (dưới 0,60)</text>
        <text x="142" y="116" textAnchor="middle" fill="#4F6F52" fontSize="10.8" fontFamily="sans-serif">Thường gặp khi nhân 10–12% đã nghỉ ẩm</text>

        <rect x="266" y="48" width="228" height="86" rx="8" fill="#FDF5E6" stroke="#C99A2E" strokeWidth="1.4" />
        <text x="380" y="76" textAnchor="middle" fill="#8C6209" fontSize="13.5" fontWeight="700" fontFamily="sans-serif">Vùng chuyển tiếp</text>
        <text x="380" y="96" textAnchor="middle" fill="#1F1B18" fontSize="12" fontFamily="sans-serif">a_w khoảng 0,60 – 0,70</text>
        <text x="380" y="116" textAnchor="middle" fill="#665E57" fontSize="10.8" fontFamily="sans-serif">Cẩn thận cứng vỏ khóa ẩm &amp; chênh ẩm góc giàn</text>

        <rect x="504" y="48" width="228" height="86" rx="8" fill="#FBEAEA" stroke="#A83226" strokeWidth="1.4" />
        <text x="618" y="76" textAnchor="middle" fill="#A83226" fontSize="13.5" fontWeight="700" fontFamily="sans-serif">Rủi ro vi sinh cao</text>
        <text x="618" y="96" textAnchor="middle" fill="#1F1B18" fontSize="12" fontFamily="sans-serif">a_w vượt 0,70</text>
        <text x="618" y="116" textAnchor="middle" fill="#80231A" fontSize="10.8" fontFamily="sans-serif">Tăng nguy cơ nấm mốc &amp; độc tố OTA</text>

        <line x1="28" y1="158" x2="732" y2="158" stroke="#9C9288" strokeWidth="2" />
        {[[28, "0,40"], [256, "0,60"], [494, "0,70"], [732, "0,90+"]].map(([x, lbl]) => (
          <g key={String(lbl)}>
            <line x1={Number(x)} y1="150" x2={Number(x)} y2="166" stroke="#1F1B18" strokeWidth="1.5" />
            <text x={Number(x)} y="186" textAnchor={x === 28 ? "start" : x === 732 ? "end" : "middle"} fill="#1F1B18" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">{lbl}</text>
          </g>
        ))}
      </svg>

      <figcaption className="mt-3 border-t pt-3 text-[13px] leading-relaxed text-[var(--muted)]" style={{ borderColor: "var(--line)" }}>
        Sơ đồ tham khảo nguyên lý bảo quản (tham chiếu Codex CXC 69-2009 và tài liệu sấy nhân xanh). Chỉ số a_w không thay thế kết quả kiểm nghiệm an toàn thực phẩm chính thức.
      </figcaption>
    </figure>
  );
}

export function GreenGradingSieveDiagram() {
  const steps = [
    { num: "01", title: "Lấy mẫu đại diện", note: "Rút nhiều bao · Ghi vị trí" },
    { num: "02", title: "Cỡ sàng & Tỷ trọng", note: "Sàng 13–18 (1/64 in) · Tách tạp" },
    { num: "03", title: "Phân loại lỗi", note: "Sơ cấp / Thứ cấp · Ghi chuẩn" },
    { num: "04", title: "Đối chiếu COA & lưu", note: "Khớp mã mẫu chào – giao – lưu" },
  ];

  return (
    <figure className="my-6 rounded-2xl border bg-[var(--surface)] p-5 md:p-6" style={{ borderColor: "var(--line)" }}>
      <p className="t-eyebrow">Sơ đồ 06 · Chuỗi kiểm phẩm nhân xanh</p>
      <p className="mt-1 font-display text-[17px] font-semibold text-[var(--fg)] md:text-[19px]">
        Bốn bước liên kết mẫu chào, phiếu phân tích (COA) và hàng thực nhận
      </p>

      <svg viewBox="0 0 300 228" role="img" aria-label="Bốn bước kiểm phẩm nhân xanh: lấy mẫu đại diện, đo cỡ sàng, đếm lỗi theo chuẩn và đối chiếu COA với mẫu lưu." className="mt-4 block w-full md:hidden">
        {steps.map((s, i) => (
          <g key={s.num} transform={`translate(0 ${6 + i * 56})`}>
            <rect x="6" y="0" width="288" height="46" rx="8" fill="var(--card)" stroke="var(--line)" />
            <circle cx="28" cy="23" r="13" fill="#16382B" />
            <text x="28" y="27" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">{s.num}</text>
            <text x="50" y="19" fill="var(--fg)" fontSize="13" fontWeight="700">{s.title}</text>
            <text x="50" y="36" fill="var(--muted)" fontSize="11">{s.note}</text>
          </g>
        ))}
      </svg>

      <svg viewBox="0 0 760 162" role="img" aria-label="Lưu đồ 4 bước kiểm phẩm nhân xanh từ lấy mẫu đại diện, phân cỡ sàng, đếm lỗi sơ cấp thứ cấp đến khớp mã COA và mẫu lưu" className="mt-4 hidden h-auto w-full rounded-xl bg-white p-3 md:block">
        {steps.map((s, i) => {
          const x = 18 + i * 186;
          return (
            <g key={s.num}>
              <rect x={x} y="24" width="166" height="104" rx="10" fill={i === 3 ? "#EAF2EE" : "#F7F5F0"} stroke={i === 3 ? "#16382B" : "#DFDAD0"} strokeWidth="1.3" />
              <text x={x + 14} y="48" fill={i === 3 ? "#16382B" : "#B5481E"} fontSize="11" fontWeight="700" fontFamily="sans-serif">BƯỚC {s.num}</text>
              <text x={x + 14} y="73" fill="#1F1B18" fontSize="13" fontWeight="700" fontFamily="sans-serif">{s.title}</text>
              <text x={x + 14} y="97" fill="#665E57" fontSize="10.8" fontFamily="sans-serif">{s.note}</text>
              {i < 3 && (
                <path d={`M${x + 166} 76 L${x + 186} 76 M${x + 179} 70 L${x + 186} 76 L${x + 179} 82`} stroke="#665E57" strokeWidth="1.6" fill="none" />
              )}
            </g>
          );
        })}
      </svg>

      <figcaption className="mt-3 border-t pt-3 text-[13px] leading-relaxed text-[var(--muted)]" style={{ borderColor: "var(--line)" }}>
        Cỡ sàng (như Sàng 18 ≈ 7,1 mm) chỉ đo kích thước hạt. Khi so hai lô hoặc xử lý sai khác, phải giữ nguyên khối lượng mẫu (ví dụ 300 g hay 350 g) và đúng phiên bản tiêu chuẩn.
      </figcaption>
    </figure>
  );
}

export function BrewExtractionChartDiagram() {
  return (
    <figure className="my-6 rounded-2xl border bg-[var(--surface)] p-5 md:p-6" style={{ borderColor: "var(--line)" }}>
      <p className="t-eyebrow">Sơ đồ 07 · Tương quan TDS% &amp; Hiệu suất chiết xuất (EY%)</p>
      <p className="mt-1 font-display text-[17px] font-semibold text-[var(--fg)] md:text-[19px]">
        Tách riêng độ đậm nhạt (TDS%) và mức chiết xuất bột (EY%)
      </p>

      <svg viewBox="0 0 300 198" role="img" aria-label="Biểu đồ minh họa vùng chiết xuất: bên trái EY thấp chua gắt, giữa EY 18 đến 22 cân bằng tham khảo, bên phải EY cao đắng chát." className="mt-4 block w-full md:hidden">
        <rect x="10" y="14" width="88" height="148" rx="8" fill="#FDF5E6" stroke="#C99A2E" />
        <text x="54" y="38" textAnchor="middle" fill="#8C6209" fontSize="11.5" fontWeight="700">Chiết thiếu</text>
        <text x="54" y="56" textAnchor="middle" fill="#4A423C" fontSize="10">EY dưới 18%</text>
        <text x="54" y="92" textAnchor="middle" fill="#4A423C" fontSize="10">Chua gắt</text>
        <text x="54" y="108" textAnchor="middle" fill="#4A423C" fontSize="10">Ngắn hậu</text>

        <rect x="106" y="14" width="88" height="148" rx="8" fill="#EAF2EE" stroke="#16382B" strokeWidth="1.4" />
        <text x="150" y="38" textAnchor="middle" fill="#16382B" fontSize="11.5" fontWeight="700">Vùng cân bằng</text>
        <text x="150" y="56" textAnchor="middle" fill="#1F1B18" fontSize="10">EY 18–22%</text>
        <text x="150" y="92" textAnchor="middle" fill="#16382B" fontSize="10">Ngọt · Rõ vị</text>
        <text x="150" y="108" textAnchor="middle" fill="#4F6F52" fontSize="10">Tham khảo</text>

        <rect x="202" y="14" width="88" height="148" rx="8" fill="#FBEAEA" stroke="#A83226" />
        <text x="246" y="38" textAnchor="middle" fill="#A83226" fontSize="11.5" fontWeight="700">Chiết quá mức</text>
        <text x="246" y="56" textAnchor="middle" fill="#4A423C" fontSize="10">EY trên 22%</text>
        <text x="246" y="92" textAnchor="middle" fill="#4A423C" fontSize="10">Đắng khô</text>
        <text x="246" y="108" textAnchor="middle" fill="#4A423C" fontSize="10">Chát kéo dài</text>

        <text x="150" y="186" textAnchor="middle" fill="var(--muted)" fontSize="11">Hiệu suất chiết xuất EY% (tăng dần →)</text>
      </svg>

      <svg viewBox="0 0 760 250" role="img" aria-label="Biểu đồ kiểm soát chiết xuất với trục ngang là EY% từ 14 đến 26% và trục dọc là TDS% phân chia vùng Pour-over, Phin và Espresso" className="mt-4 hidden h-auto w-full rounded-xl bg-white p-3 md:block">
        <rect x="78" y="24" width="640" height="176" fill="#FAF8F4" stroke="#DFDAD0" />

        <rect x="78" y="24" width="213" height="176" fill="#FDF5E6" fillOpacity="0.65" />
        <rect x="291" y="24" width="214" height="176" fill="#EAF2EE" fillOpacity="0.85" />
        <rect x="505" y="24" width="213" height="176" fill="#FBEAEA" fillOpacity="0.65" />

        <text x="184" y="48" textAnchor="middle" fill="#8C6209" fontSize="12" fontWeight="700" fontFamily="sans-serif">Chiết thiếu (EY thấp)</text>
        <text x="398" y="48" textAnchor="middle" fill="#16382B" fontSize="12" fontWeight="700" fontFamily="sans-serif">Vùng tham khảo (18–22%)</text>
        <text x="611" y="48" textAnchor="middle" fill="#A83226" fontSize="12" fontWeight="700" fontFamily="sans-serif">Chiết cao / dễ chát</text>

        <rect x="304" y="66" width="188" height="32" rx="6" fill="#B5481E" />
        <text x="398" y="86" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">Espresso (TDS 8–12%)</text>

        <rect x="304" y="109" width="188" height="32" rx="6" fill="#6F4E37" />
        <text x="398" y="129" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">Cà phê Phin / Moka (TDS 2–4%)</text>

        <rect x="304" y="152" width="188" height="32" rx="6" fill="#16382B" />
        <text x="398" y="172" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="sans-serif">Filter / V60 (TDS 1,2–1,5%)</text>

        <text x="398" y="228" textAnchor="middle" fill="#1F1B18" fontSize="12" fontWeight="600" fontFamily="sans-serif">Hiệu suất chiết xuất EY% = (Dịch × TDS%) / Bột</text>
        <text x="291" y="214" textAnchor="middle" fill="#665E57" fontSize="10.5" fontFamily="sans-serif">18%</text>
        <text x="505" y="214" textAnchor="middle" fill="#665E57" fontSize="10.5" fontFamily="sans-serif">22%</text>
        <text x="64" y="86" textAnchor="end" fill="#665E57" fontSize="10.5" fontFamily="sans-serif">Đậm</text>
        <text x="64" y="170" textAnchor="end" fill="#665E57" fontSize="10.5" fontFamily="sans-serif">Nhẹ</text>
      </svg>

      <figcaption className="mt-3 border-t pt-3 text-[13px] leading-relaxed text-[var(--muted)]" style={{ borderColor: "var(--line)" }}>
        Dải TDS% của Espresso, Phin và Filter khác nhau rõ rệt dù có thể cùng nằm quanh một vùng EY% tham khảo. Sơ đồ mang tính trực quan hóa cơ chế, không thay thế cảm quan thực tế.
      </figcaption>
    </figure>
  );
}

export function CoffeeValueChainCostDiagram() {
  const nodes = [
    { step: "Quả tươi", qty: "4,5–5,2 kg*", note: "Đầu vào vườn", fill: "#A83226", text: "#FFFFFF" },
    { step: "Nhân xô / sàng", qty: "1,0 kg", note: "Mốc quy đổi gốc", fill: "#4F6F52", text: "#FFFFFF" },
    { step: "Hạt rang chín", qty: "~0,82–0,86 kg*", note: "Hao hụt ẩm & khí", fill: "#6F4E37", text: "#FFFFFF" },
    { step: "Ly phục vụ", qty: "Theo định lượng", note: "Cộng sữa, đá, bao bì", fill: "#16382B", text: "#FFFFFF" },
  ];

  return (
    <figure className="my-6 rounded-2xl border bg-[var(--surface)] p-5 md:p-6" style={{ borderColor: "var(--line)" }}>
      <p className="t-eyebrow">Sơ đồ 08 · Cân bằng khối lượng &amp; quy đổi giá vốn</p>
      <p className="mt-1 font-display text-[17px] font-semibold text-[var(--fg)] md:text-[19px]">
        Vì sao không thể so giá quả tươi, nhân xanh và túi rang trên cùng một mẫu số
      </p>

      <svg viewBox="0 0 300 220" role="img" aria-label="Chuỗi quy đổi khối lượng minh họa: 4,5 đến 5,2 kg quả tươi về khoảng 1 kg nhân xanh, khoảng 0,84 kg hạt rang và định lượng ly phục vụ." className="mt-4 block w-full md:hidden">
        {nodes.map((n, i) => (
          <g key={n.step} transform={`translate(0 ${6 + i * 54})`}>
            <rect x="6" y="0" width="288" height="44" rx="8" fill={n.fill} />
            <text x="18" y="19" fill={n.text} fontSize="12.5" fontWeight="700">{n.step}: {n.qty}</text>
            <text x="18" y="35" fill="#F2EDE7" fontSize="10.5">{n.note}</text>
          </g>
        ))}
      </svg>

      <svg viewBox="0 0 760 156" role="img" aria-label="Bốn chặng quy đổi khối lượng giả định từ quả tươi sang nhân xanh, hạt rang và ly đồ uống" className="mt-4 hidden h-auto w-full rounded-xl bg-white p-3 md:block">
        {nodes.map((n, i) => {
          const x = 18 + i * 186;
          return (
            <g key={n.step}>
              <rect x={x} y="24" width="166" height="104" rx="10" fill={n.fill} />
              <text x={x + 83} y="54" textAnchor="middle" fill="#F5E9DC" fontSize="11" fontWeight="600" fontFamily="sans-serif">{n.step.toUpperCase()}</text>
              <text x={x + 83} y="82" textAnchor="middle" fill={n.text} fontSize="17" fontWeight="700" fontFamily="sans-serif">{n.qty}</text>
              <text x={x + 83} y="106" textAnchor="middle" fill="#EFE6DE" fontSize="10.5" fontFamily="sans-serif">{n.note}</text>
              {i < 3 && (
                <path d={`M${x + 166} 76 L${x + 186} 76 M${x + 179} 70 L${x + 186} 76 L${x + 179} 82`} stroke="#665E57" strokeWidth="1.6" fill="none" />
              )}
            </g>
          );
        })}
      </svg>

      <figcaption className="mt-3 border-t pt-3 text-[13px] leading-relaxed text-[var(--muted)]" style={{ borderColor: "var(--line)" }}>
        *Các hệ số đánh dấu sao chỉ là ví dụ minh họa để giải thích cách tính. Tỷ lệ thu hồi thực tế phụ thuộc độ chín, giống, cách sơ chế, hao hụt sàng tách lỗi và mức rang của từng lô.
      </figcaption>
    </figure>
  );
}
