/* Thư Viện Cà Phê · Flagship v3 — architectural hairline plates.
   Drawings carry only geometry and numbered markers; every word lives in real HTML
   (legend, notes, captions) so it stays legible on a 390px phone and in both themes.
   Plates are qualitative models of mechanisms, never operating thresholds. */

const PLATE_ORDER = ['anatomy', 'ferment', 'heat'];

const PLATES = (() => {
  const r1 = n => Math.round(n * 10) / 10;
  const rad = deg => (deg * Math.PI) / 180;
  const marker = (x, y, n) =>
    `<g class="mk"><circle cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${y + 4.2}">${n}</text></g>`;
  const leader = (x, y, my, n) =>
    `<path class="ld" d="M${x},${y} L556,${my} L604,${my}"/><circle class="dot" cx="${x}" cy="${y}" r="2.4"/>${marker(622, my, n)}`;

  /* ── 01 · Giải phẫu quả ─────────────────────────────────────────────── */
  const mirror = d => d.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (_, x, y) => `${r1(580 - Number(x))},${y}`);
  const bean = 'M284,170 C226,170 192,222 192,275 C192,328 226,380 284,380 Z';
  const silver = 'M286,162 C221,162 184,218 184,275 C184,332 221,388 286,388 Z';
  const parch = 'M288,154 C215,154 176,214 176,275 C176,336 215,396 288,396 Z';
  const crease = 'M284,244 C266,256 266,294 284,306';
  const pulpHatch = Array.from({ length: 22 }, (_, i) => {
    const a = rad(-80 + i * 16.4);
    const [ox, oy, ix, iy] = [165, 185, 150, 170].map((r, k) => (k % 2 ? 275 + r * Math.sin(a) : 290 + r * Math.cos(a)));
    return `M${r1(ox)},${r1(oy)} L${r1(ix)},${r1(iy)}`;
  }).join(' ');

  const anatomySvg = `<svg viewBox="0 0 720 540" role="img" aria-label="Mặt cắt dọc quả cà phê với sáu lớp, từ vỏ quả ngoài cùng tới hai nhân đối mặt phẳng">
    <g data-layer="1">
      <ellipse class="ln strong" cx="290" cy="275" rx="168" ry="188"/>
      <path class="ln" d="M290,87 C288,72 294,61 306,56"/>
      <circle class="ln lt" cx="290" cy="470" r="6"/>
      ${leader(398, 131, 110, '01')}
    </g>
    <g data-layer="2">
      <path class="ln lt hatch" d="${pulpHatch}"/>
      <ellipse class="ln" cx="290" cy="275" rx="146" ry="166"/>
      ${leader(423, 181, 178, '02')}
    </g>
    <g data-layer="3">
      <ellipse class="ln dotted" cx="290" cy="275" rx="130" ry="150"/>
      ${leader(419, 254, 246, '03')}
    </g>
    <g data-layer="4">
      <path class="ln" d="${parch}"/><path class="ln" d="${mirror(parch)}"/>
      ${leader(399, 314, 314, '04')}
    </g>
    <g data-layer="5">
      <path class="ln dashed" d="${silver}"/><path class="ln dashed" d="${mirror(silver)}"/>
      ${leader(376, 362, 382, '05')}
    </g>
    <g data-layer="6">
      <path class="ln strong bean-fill" d="${bean}"/><path class="ln strong bean-fill" d="${mirror(bean)}"/>
      <path class="ln lt" d="${crease}"/><path class="ln lt" d="${mirror(crease)}"/>
      ${leader(340, 372, 450, '06')}
    </g>
  </svg>`;

  /* ── 02 · Động học lên men ──────────────────────────────────────────── */
  const X0 = 84, X1 = 664, Y0 = 78, Y1 = 418;
  const px = t => X0 + ((X1 - X0) * t) / 100;
  const sig = (t, k, t0) => 1 / (1 + Math.exp(-k * (t - t0)));
  const fall = (k, t0, top, bottom) => t => {
    const a = sig(0, k, t0), b = sig(100, k, t0);
    return top + ((bottom - top) * (sig(t, k, t0) - a)) / (b - a);
  };
  const path = fn => Array.from({ length: 51 }, (_, i) => `${i ? 'L' : 'M'}${r1(px(i * 2))},${r1(fn(i * 2))}`).join(' ');
  const coolPh = fall(0.085, 60, 112, 372), warmPh = fall(0.11, 38, 112, 372);
  const coolBx = fall(0.08, 52, 150, 334), warmBx = fall(0.105, 31, 150, 334);
  const T = 48;
  const ticks = Array.from({ length: 11 }, (_, i) => `M${r1(px(i * 10))},${Y1} L${r1(px(i * 10))},${Y1 + 7}`).join(' ');
  const fermentSvg = `<svg viewBox="0 0 720 540" role="img" aria-label="Mô hình định tính: pH và độ đường giảm dần theo thời gian lên men; mẻ ấm giảm sớm hơn mẻ mát">
    <g class="axis">
      <path class="ln lt grid" d="M${X0},160 L${X1},160 M${X0},245 L${X1},245 M${X0},330 L${X1},330"/>
      <path class="ln" d="M${X0},${Y0 - 14} L${X0},${Y1} L${X1 + 14},${Y1}"/>
      <path class="ln lt" d="${ticks}"/>
      <text class="ax" x="${X0 - 14}" y="${Y0 - 28}">pH · Brix</text>
      <text class="ax end" x="${X1 + 14}" y="${Y1 + 36}">thời gian →</text>
      <text class="ax" x="${X0}" y="${Y1 + 36}">tiếp nhận</text>
    </g>
    <g data-layer="cool-brix"><path class="ln dashed lt" d="${path(coolBx)}"/>${marker(r1(px(12)) - 6, r1(coolBx(12)) - 30, '04')}</g>
    <g data-layer="warm-brix"><path class="ln dashed lt" d="${path(warmBx)}"/>${marker(r1(px(8)) - 6, r1(warmBx(8)) - 30, '04')}</g>
    <g data-layer="cool"><path class="ln strong" d="${path(coolPh)}"/>${marker(r1(px(74)) + 32, r1(coolPh(74)) - 30, '01')}</g>
    <g data-layer="warm"><path class="ln strong acc" d="${path(warmPh)}"/>${marker(r1(px(24)) - 30, r1(warmPh(24)) + 34, '02')}</g>
    <g data-layer="cmp">
      <path class="ln dashed" d="M${r1(px(T))},${Y0 + 10} L${r1(px(T))},${Y1}"/>
      <circle class="dot" cx="${r1(px(T))}" cy="${r1(coolPh(T))}" r="4"/>
      <circle class="dot acc-fill" cx="${r1(px(T))}" cy="${r1(warmPh(T))}" r="4"/>
      <path class="ln lt" d="M${r1(px(T)) + 8},${r1(coolPh(T))} L${r1(px(T)) + 26},${r1(coolPh(T))} M${r1(px(T)) + 8},${r1(warmPh(T))} L${r1(px(T)) + 26},${r1(warmPh(T))} M${r1(px(T)) + 26},${r1(coolPh(T))} L${r1(px(T)) + 26},${r1(warmPh(T))}"/>
      ${marker(r1(px(T)), Y0 - 6, '03')}
    </g>
  </svg>`;

  /* ── 03 · Truyền nhiệt rang ─────────────────────────────────────────── */
  const CX = 270, CY = 262, R = 176, RI = 168;
  const pt = (deg, r) => [r1(CX + r * Math.cos(rad(deg))), r1(CY + r * Math.sin(rad(deg)))];
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const beans = Array.from({ length: 66 }, () => {
    const a = 62 + rnd() * 126;
    const r = 156 - Math.pow(rnd(), 1.5) * 70;
    const [x, y] = pt(a, r);
    return { x, y, rot: Math.round(rnd() * 180) };
  }).sort((a, b) => a.y - b.y).map(({ x, y, rot }) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse class="ln bean" rx="9" ry="5.8"/><path class="ln lt" d="M-6,0 L6,0"/></g>`
  ).join('');
  const vanes = [30, 120, 210, 300].map(a => { const [x1, y1] = pt(a, RI); const [x2, y2] = pt(a, RI - 24); return `M${x1},${y1} L${x2},${y2}`; }).join(' ');
  const arc = (r, a1, a2) => { const [x1, y1] = pt(a1, r); const [x2, y2] = pt(a2, r); return `M${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2}`; };
  const rotHead = (() => { const [x, y] = pt(-25, R + 20); return `M${r1(x - 9)},${r1(y - 6)} L${x},${y} L${r1(x - 2)},${r1(y - 11)}`; })();
  const inward = [82, 112, 142, 172].map(a => {
    const [x1, y1] = pt(a, RI - 5); const [x2, y2] = pt(a, RI - 30);
    const [hx1, hy1] = pt(a - 5, RI - 22); const [hx2, hy2] = pt(a + 5, RI - 22);
    return `M${x1},${y1} L${x2},${y2} M${hx1},${hy1} L${x2},${y2} L${hx2},${hy2}`;
  }).join(' ');
  const flames = [190, 230, 270, 310, 350].map(x => `M${x},478 C${x - 7},470 ${x - 5},462 ${x},451 C${x + 5},462 ${x + 7},470 ${x},478 Z`).join(' ');
  const rays = [212, 236, 260, 284, 308, 332].map(a => {
    const [x1, y1] = pt(a, RI - 6);
    const dx = 205 - x1, dy = 350 - y1, len = Math.hypot(dx, dy);
    return `M${x1},${y1} L${r1(x1 + (dx / len) * 58)},${r1(y1 + (dy / len) * 58)}`;
  }).join(' ');
  const heatSvg = `<svg viewBox="0 0 720 540" role="img" aria-label="Mặt cắt trống rang: hạt tiếp xúc thành trống, dòng khí nóng đi qua khối hạt và bề mặt nóng bức xạ vào trong">
    <g class="drum">
      <circle class="ln strong" cx="${CX}" cy="${CY}" r="${R}"/>
      <circle class="ln lt" cx="${CX}" cy="${CY}" r="${RI}"/>
      <path class="ln lt" d="${vanes}"/>
      <circle class="ln" cx="${CX}" cy="${CY}" r="7"/><path class="ln lt" d="M${CX - 14},${CY} L${CX + 14},${CY} M${CX},${CY - 14} L${CX},${CY + 14}"/>
      <path class="ln" d="${arc(R + 20, -72, -25)} ${rotHead}"/>
      <path class="ln lt" d="M160,490 L380,490"/>
      <path class="ln lt" d="${flames}"/>
    </g>
    <g class="beans">${beans}</g>
    <g data-layer="cond">
      <path class="ln heavy" d="${arc(RI - 1, 62, 188)}"/>
      <path class="ln" d="${inward}"/>
      <path class="ln lt" d="M230,446 L230,432 M224,438 L230,432 L236,438 M270,448 L270,434 M264,440 L270,434 L276,440 M310,446 L310,432 M304,438 L310,432 L316,438"/>
      ${marker(...pt(126, R + 36), '01')}
    </g>
    <g data-layer="conv">
      <path class="ln flow" d="M24,196 C110,196 150,250 210,262 S330,250 392,206 S470,150 560,140"/>
      <path class="ln flow" d="M24,236 C100,236 150,300 220,312 S350,300 410,250 S480,190 560,184"/>
      <path class="ln flow" d="M24,276 C96,276 140,350 214,360 S348,350 420,292 S486,232 560,228"/>
      <path class="ln" d="M550,133 L560,140 L550,148 M550,177 L560,184 L550,191 M550,221 L560,228 L550,235"/>
      ${marker(44, 166, '02')}
    </g>
    <g data-layer="rad">
      <path class="ln dotted-w" d="${rays}"/>
      ${marker(...pt(300, R + 32), '03')}
    </g>
  </svg>`;

  return {
    anatomy: {
      code: 'Bản vẽ 01',
      title: 'Giải phẫu quả cà phê',
      kicker: 'Sơ chế · D04',
      article: 'so-che-thu-hoach',
      summary: 'Sáu lớp từ vỏ quả tới nhân. Mỗi phương pháp sơ chế quyết định lớp nào còn lại khi phơi.',
      caption: 'Mặt cắt dọc, giản lược. Chọn phương pháp để thấy lớp nào được giữ lại trong lúc phơi.',
      svg: anatomySvg,
      legend: [
        ['1', 'Vỏ quả', 'Exocarp', 'Đổi màu khi chín — tín hiệu đầu tiên người hái nhìn thấy.'],
        ['2', 'Thịt quả', 'Mesocarp', 'Giàu nước và đường; thay đổi rõ theo độ chín lúc hái.'],
        ['3', 'Lớp nhầy', 'Mucilage', 'Cơ chất chính cho vi sinh vật trong lên men.'],
        ['4', 'Vỏ trấu', 'Endocarp', 'Lớp vỏ cứng bọc từng nhân; còn gọi là cà phê thóc.'],
        ['5', 'Vỏ lụa', 'Silverskin', 'Màng mỏng bám nhân, bong ra thành vỏ lụa khi rang.'],
        ['6', 'Nhân', 'Endosperm', 'Hai nhân áp mặt phẳng vào nhau; phần đi vào trống rang.'],
      ],
      states: [
        ['all', 'Toàn bộ', 'Đủ sáu lớp như lúc vừa hái. Lớp ngoài bảo vệ, lớp trong tích lũy.'],
        ['natural', 'Tự nhiên', 'Phơi nguyên quả: cả sáu lớp khô cùng nhau, nhân nằm trong vỏ và thịt quả suốt quá trình.'],
        ['honey', 'Mật ong', 'Xát bỏ vỏ và phần lớn thịt quả; giữ lại một phần lớp nhầy khi phơi.'],
        ['washed', 'Ướt', 'Tách vỏ, thịt quả và lớp nhầy trước khi phơi; nhân khô trong vỏ trấu.'],
      ],
    },
    ferment: {
      code: 'Bản vẽ 02',
      title: 'Động học lên men',
      kicker: 'Sơ chế · D04',
      article: 'so-che-nhiet-do-thoi-gian',
      summary: 'Cùng một số giờ, mẻ ấm và mẻ mát có thể đang ở hai giai đoạn rất khác nhau.',
      caption: 'Mô hình định tính, không có ngưỡng số. Trục dọc chỉ thể hiện xu hướng giảm của pH và độ đường (Brix).',
      svg: fermentSvg,
      legend: [
        ['cool', 'Mẻ mát', 'pH', 'Vi sinh hoạt động chậm; pH giảm muộn và thoải.'],
        ['warm', 'Mẻ ấm', 'pH', 'Chuyển hóa nhanh hơn; pH giảm sớm và dốc.'],
        ['cmp', 'Cùng mốc giờ', 'so sánh', 'Một con số giờ không mô tả đủ trạng thái của mẻ.'],
        ['brix', 'Độ đường', 'Brix', 'Đường bị tiêu thụ trước khi axit tích lũy rõ.'],
      ],
      states: [
        ['compare', 'Đối chiếu', 'Dừng cả hai mẻ ở cùng một mốc giờ: mẻ ấm đã đi xa hơn trên đường cong.'],
        ['cool', 'Mẻ mát', 'Nhiệt độ thấp kéo dài pha đầu; ghi pH theo khoảng đều để thấy điểm gãy.'],
        ['warm', 'Mẻ ấm', 'Nhiệt độ cao nén cả quá trình lại; khoảng đo cần dày hơn.'],
      ],
    },
    heat: {
      code: 'Bản vẽ 03',
      title: 'Truyền nhiệt trong trống rang',
      kicker: 'Rang · D06',
      article: 'rang-truyen-nhiet',
      summary: 'Ba cơ chế cùng lúc đưa năng lượng vào hạt. Điều khiển máy thay đổi tỷ lệ giữa chúng.',
      caption: 'Mặt cắt trống quay theo chiều kim đồng hồ, giản lược. Tỷ lệ thật giữa ba cơ chế phụ thuộc thiết kế máy.',
      svg: heatSvg,
      legend: [
        ['cond', 'Dẫn nhiệt', 'Conduction', 'Qua chỗ tiếp xúc giữa hạt và thành trống, giữa hạt với hạt.'],
        ['conv', 'Đối lưu', 'Convection', 'Dòng khí nóng đi qua khối hạt; lưu lượng khí đổi cách nhiệt vào.'],
        ['rad', 'Bức xạ', 'Radiation', 'Bề mặt nóng phát năng lượng tới hạt mà không cần chạm.'],
      ],
      states: [
        ['all', 'Cả ba', 'Trong thực tế ba cơ chế chồng lên nhau ở mọi thời điểm của mẻ rang.'],
        ['cond', 'Dẫn nhiệt', 'Thành trống nóng truyền nhiệt vào lớp hạt đang lăn sát nó.'],
        ['conv', 'Đối lưu', 'Không khí nóng bị hút xuyên qua trống và len giữa các hạt.'],
        ['rad', 'Bức xạ', 'Mặt trong trống và các hạt nóng trao đổi năng lượng qua khoảng trống.'],
      ],
    },
  };
})();

function renderPlate(key, state) {
  const p = PLATES[key];
  if (!p) return '';
  const current = p.states.find(s => s[0] === state) || p.states[0];
  return `<div class="plate" data-plate="${key}" data-state="${current[0]}">
    <div class="plate-states" role="group" aria-label="Chế độ xem bản vẽ">
      ${p.states.map(([id, label]) => `<button type="button" data-plate-state="${id}" aria-pressed="${id === current[0]}">${label}</button>`).join('')}
    </div>
    <div class="plate-body">
      <div class="plate-svg">${p.svg}</div>
      <ol class="legend">
        ${p.legend.map(([hl, name, latin, note], i) => `<li data-hl="${hl}" tabindex="0">
          <span class="n">${String(i + 1).padStart(2, '0')}</span>
          <div><b>${name}</b> <i>${latin}</i><p>${note}</p></div>
        </li>`).join('')}
      </ol>
    </div>
    <p class="plate-note" aria-live="polite">${current[2]}</p>
  </div>`;
}

const TABLES = {
  water: {
    code: 'Bảng 01',
    title: 'Bốn chỉ số trên một phiếu phân tích nước',
    caption: 'Bốn con số đọc cùng nhau, không thay thế cho nhau. Đơn vị cần ghi rõ khi so sánh hai nguồn nước.',
    head: ['Chỉ số', 'Đo điều gì', 'Thường báo cáo', 'Chưa cho biết'],
    rows: [
      ['TDS', 'Tổng chất rắn hòa tan, gồm khoáng và các ion khác', 'mg/L (ppm), thường suy từ độ dẫn điện', 'Thành phần cụ thể bên trong'],
      ['Độ cứng', 'Lượng ion canxi (Ca²⁺) và magie (Mg²⁺)', 'mg/L quy đổi CaCO₃ hoặc °dH', 'Khả năng đệm của nước'],
      ['Độ kiềm', 'Khả năng trung hòa axit, chủ yếu từ bicarbonate', 'mg/L quy đổi CaCO₃', 'Hàm lượng canxi, magie'],
      ['pH', 'Mức axit – bazơ tức thời, thang logarit', 'Không đơn vị, 0–14', 'Nước chống đổi pH mạnh đến đâu'],
    ],
  },
  cupping: {
    code: 'Bảng 02',
    title: 'Những thông số giữ cố định khi cupping',
    caption: 'Theo quy trình cupping của SCA. Khi đổi bất kỳ giá trị nào, ghi rõ để người đọc so sánh được.',
    head: ['Thông số', 'Giá trị thường dùng', 'Vì sao giữ cố định'],
    rows: [
      ['Tỷ lệ', '8,25 g cà phê : 150 ml nước (≈ 1 : 18)', 'Nồng độ như nhau giữa các mẫu'],
      ['Nhiệt độ nước', 'Khoảng 93 °C', 'Hạn chế khác biệt do chiết xuất'],
      ['Độ xay', 'Thô hơn pha lọc, đồng đều giữa các bát', 'Tốc độ chiết tương đương'],
      ['Phá váng', '3–5 phút sau khi rót nước', 'So sánh ở cùng một giai đoạn'],
      ['Số bát', '5 bát cho mỗi mẫu', 'Phát hiện bát lỗi, đánh giá độ đồng nhất'],
    ],
  },
};

function renderTable(key) {
  const t = TABLES[key];
  if (!t) return '';
  return `<figure class="a-table wide">
    <figcaption class="fig-head"><span class="fig-code">${t.code}</span><span class="fig-title">${t.title}</span></figcaption>
    <div class="table-scroll" tabindex="0" role="region" aria-label="${t.title}">
      <table>
        <thead><tr>${t.head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>
        <tbody>${t.rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="fig-cap">${t.caption}</p>
  </figure>`;
}

const ARTICLE_FIGURES = {
  'so-che-thu-hoach': { plate: 'anatomy', state: 'all' },
  'so-che-qua-trinh-len-men': { plate: 'anatomy', state: 'washed' },
  'so-che-nhiet-do-thoi-gian': { plate: 'ferment', state: 'compare' },
  'rang-truyen-nhiet': { plate: 'heat', state: 'all' },
  'rang-do-nhiet-do': { plate: 'heat', state: 'conv' },
  'pha-che-do-cung': { table: 'water' },
  'pha-che-do-kiem': { table: 'water' },
  'pha-che-tds-cua-nuoc': { table: 'water' },
  'cam-quan-ty-le-cupping': { table: 'cupping' },
};
