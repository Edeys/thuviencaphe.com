/* Thư Viện Cà Phê · Flagship v3 — interactive controller.
   Quiet editorial reading on both 1440px desktop and 390px mobile. */
(() => {
  'use strict';

  const { articles, series, topics } = JSON.parse(document.getElementById('content').textContent);
  const $ = id => document.getElementById(id);
  const app = $('app');
  const topEl = $('top');
  const menuEl = $('menu');
  const colophonEl = $('colophon');
  const progressEl = $('progress');
  const railEl = $('rail');
  const pillEl = $('pill');
  const pillPctEl = $('pill-pct');
  const scrimEl = $('scrim');
  const sheetEl = $('sheet');
  const popEl = $('pop');
  const cmdEl = $('cmd');
  const cmdInput = $('cmd-input');
  const cmdResults = $('cmd-results');
  const liveEl = $('live');

  const LEAD_ID = 'so-che-thu-hoach';
  const SHORT_NAMES = [
    'Cây & giống', 'Canh tác', 'Thu hoạch', 'Sơ chế & lên men',
    'Phơi sấy & bảo quản', 'Rang cà phê', 'Nước & chiết xuất',
    'Pha chế', 'Cảm quan', 'Kinh tế & văn hóa',
  ];
  const PILLAR_DESC = [
    'Sinh học, giống loài và vùng trồng gốc.',
    'Đất, nước tưới, dinh dưỡng và quản lý tán.',
    'Độ chín quả, hái chọn và tiếp nhận theo lô.',
    'Vi sinh vật, môi trường ủ và kiểm soát mẻ.',
    'Đường cong làm khô, hoạt độ nước và kho.',
    'Vật lý truyền nhiệt, Maillard và hồ sơ rang.',
    'Khoáng chất, độ kiềm, độ cứng và hòa tan.',
    'Phin Việt Nam, pha lọc, ngâm và espresso.',
    'Vị giác, cupping và nhận diện lỗi cốc.',
    'Giá trị chuỗi, thương mại và văn hóa uống.',
  ];
  const ART_KEY = ['plate', 'hill', 'harvest', 'harvest', 'hill', 'roast', 'water', 'water', 'taste', 'hill'];
  const ASSIGNMENTS = [
    ['canh-tac-quang-hop', 'canh-tac-re-la-hoa'],
    ['canh-tac-dat-va-dinh-duong'],
    [LEAD_ID],
    ['so-che-qua-trinh-len-men', 'so-che-nhiet-do-thoi-gian'],
    [],
    ['rang-hat-xanh', 'rang-truyen-nhiet', 'rang-do-nhiet-do'],
    ['pha-che-do-cung', 'pha-che-do-kiem', 'pha-che-tds-cua-nuoc'],
    [],
    ['cam-quan-nhan-dien-loi', 'cam-quan-ty-le-cupping', 'cam-quan-vi-va-huong'],
    ['mua-ban-phan-hang', 'mua-ban-boi-canh-xuat-khau', 'mua-ban-mua-cho-muc-tieu-rang'],
  ];
  topics.forEach((t, i) => Object.assign(t, { name: SHORT_NAMES[i], desc: PILLAR_DESC[i], image: ART_KEY[i], ids: ASSIGNMENTS[i] }));

  // Demo co-authors (explicitly marked as illustrative profiles)
  const PEOPLE = {
    an: {
      name: 'Hoài An', focus: 'Canh tác & thu hoạch', image: 'hill',
      bio: 'Theo dõi cây từ lúc ra hoa đến khi hái quả, ghi nhận độ chín và cách phân loại tại vườn.',
    },
    son: {
      name: 'Minh Sơn', focus: 'Sơ chế & lên men', image: 'harvest',
      bio: 'Ghi lại hành trình từng lô quả từ lúc tiếp nhận đến khi sơ chế, chú trọng đối chiếu nhật ký giữa các mẻ.',
    },
    ha: {
      name: 'Thanh Hà', focus: 'Cảm quan & chất lượng', image: 'taste',
      bio: 'Đọc hồ sơ nguyên liệu, chuẩn bị mẫu và đối chiếu ghi chép ở vườn với kết quả thử nếm.',
    },
  };
  const CREDITS = {
    [LEAD_ID]: {
      writers: ['an', 'son'], review: 'ha', level: 'Nhập môn',
      contributions: {
        an: 'Viết về độ chín và tình trạng quả khi thu hoạch.',
        son: 'Viết phần ghi mã lô, thời gian tiếp nhận và tình trạng nguyên liệu.',
        ha: 'Rà soát cách so sánh hai lô có đầu vào khác nhau.',
      },
    },
    'canh-tac-re-la-hoa': { writers: ['an'], level: 'Nhập môn' },
    'so-che-qua-trinh-len-men': { writers: ['son'], review: 'ha', level: 'Trung cấp' },
    'so-che-nhiet-do-thoi-gian': { writers: ['son'], review: 'ha', level: 'Trung cấp' },
    'rang-truyen-nhiet': { writers: ['son'], level: 'Trung cấp' },
    'pha-che-do-kiem': { writers: ['ha'], level: 'Trung cấp' },
    'cam-quan-ty-le-cupping': { writers: ['ha'], level: 'Nhập môn' },
  };

  const GLOSSARY = {
    'lên men': ['so-che-qua-trinh-len-men', 'Trong sơ chế cà phê, vi sinh vật chuyển hóa đường trong quả và lớp chất nhầy. Muốn so sánh hai mẻ, cần xem đồng thời thời gian và nhiệt độ.'],
    'mã lô': ['so-che-thu-hoach', 'Dấu hiệu nhận diện một lô cà phê để đối chiếu ghi chép xuyên suốt các khâu, từ tiếp nhận quả tươi đến rang và thử nếm.'],
    'truyền nhiệt': ['rang-truyen-nhiet', 'Năng lượng nhiệt đi từ nơi nóng hơn tới nơi lạnh hơn qua dẫn nhiệt, đối lưu và bức xạ bên trong máy rang.'],
    'độ cứng': ['pha-che-do-cung', 'Hàm lượng ion canxi (Ca²⁺) và magie (Mg²⁺) trong nước pha, ảnh hưởng trực tiếp tới tương tác chiết xuất và cặn khoáng.'],
    'độ kiềm': ['pha-che-do-kiem', 'Khả năng trung hòa axit (đệm pH) của nước, thường gắn với bicarbonate. Hai nguồn nước có pH gần nhau vẫn có thể khác mạnh về độ kiềm.'],
    'TDS': ['pha-che-tds-cua-nuoc', 'Tổng lượng chất rắn hòa tan trong nước hoặc dịch chiết. Chỉ số tổng này không cho biết cụ thể từng loại khoáng chất bên trong.'],
    'quang hợp': ['canh-tac-quang-hop', 'Quá trình lá cà phê dùng năng lượng ánh sáng để tổng hợp đường và vật chất nuôi quả.'],
    'hạt xanh': ['rang-hat-xanh', 'Nhân cà phê sống đã tách vỏ trước khi đưa vào trống rang.'],
  };
  const TERM_RE = new RegExp(Object.keys(GLOSSARY).join('|'), 'gi');
  const normTerm = w => (w.toLowerCase() === 'tds' ? 'TDS' : w.toLowerCase());

  // Real Vietnam Google search volumes measured on 30/12/2026 (DataForSEO Live, VN / vi)
  const DEMAND_CHIPS = [
    { q: 'cà phê mộc', label: 'Cà phê mộc', vol: '14,8k', note: 'Nhóm tìm kiếm giải nghĩa & phân biệt hạt rang mộc đạt 14.800 lượt/tháng (biến thể “cafe mộc”: 33.100/tháng, KD 0). Thư viện sẽ bổ sung bài gốc trong Sóng 1.' },
    { q: 'cold brew', label: 'Cold Brew', vol: '14,8k', note: '“cold brew” 14.800/tháng + “cold brew là gì” 4.400/tháng (KD 0) + “cà phê ủ lạnh” 2.400/tháng. Đỉnh mùa nóng rơi vào tháng 3–6.' },
    { q: 'specialty coffee', label: 'Specialty Coffee', vol: '9,9k', note: '“specialty coffee” đạt 9.900 lượt/tháng tại VN (cạnh tranh thấp, KD 10). Dưới đây là các bài nền liên quan hiện có trong bản thử.' },
    { q: 'fine robusta', label: 'Fine Robusta', vol: '8,1k', note: '“fine robusta” đạt 8.100 lượt/tháng (đỉnh 14.800 vào tháng 05/2026, KD 0). Đây là mũi nhọn ưu tiên số 1 của Thư Viện Cà Phê.' },
    { q: 'pha phin', label: 'Pha phin', vol: '6,6k', note: '“cà phê phin” 6.600/tháng + “cách pha cà phê phin” 2.400/tháng. Bạn có thể thử ngay máy tính tỷ lệ Phin Việt Nam ở phần bên dưới.' },
    { q: 'cà phê vối', label: 'Cà phê vối', vol: '3,6k', note: '“cà phê vối” đạt 3.600 lượt/tháng (cạnh tranh thấp 10/100). Xem thêm các bài về cây, giống và thu hoạch hiện có.' },
    { q: 'decaf', label: 'Decaf', vol: '720', note: '“decaf là gì” đạt 720 lượt/tháng (cạnh tranh 4/100). Bài giải nghĩa khử caffeine dự kiến nằm ở trụ cột D05.' },
    { q: 'sơ chế cà phê', label: 'Sơ chế cà phê', vol: '170 · T11', note: '“sơ chế cà phê” tăng +467% vào mùa thu hoạch (30 tháng 1–2 → 170 tháng 11). Đây là tuyến pilot 41 đề mục ưu tiên.' },
  ];
  const DEMAND_FALLBACK = {
    'cà phê mộc': ['rang-hat-xanh', 'mua-ban-phan-hang', 'mua-ban-mua-cho-muc-tieu-rang'],
    'cold brew': ['pha-che-do-cung', 'pha-che-do-kiem', 'pha-che-tds-cua-nuoc'],
    'specialty coffee': ['mua-ban-phan-hang', 'cam-quan-ty-le-cupping', 'mua-ban-boi-canh-xuat-khau'],
    'fine robusta': ['so-che-thu-hoach', 'so-che-qua-trinh-len-men', 'mua-ban-boi-canh-xuat-khau'],
    'pha phin': ['pha-che-tds-cua-nuoc', 'pha-che-do-cung', 'rang-truyen-nhiet'],
    'cà phê vối': ['canh-tac-re-la-hoa', 'canh-tac-quang-hop', 'canh-tac-dat-va-dinh-duong'],
    'decaf': ['rang-hat-xanh', 'cam-quan-vi-va-huong'],
    'sơ chế cà phê': ['so-che-thu-hoach', 'so-che-qua-trinh-len-men', 'so-che-nhiet-do-thoi-gian'],
  };

  const CAPTIONS = {
    harvest: 'Thu hái chọn lọc quả cà phê chín đỏ trên cành',
    hill: 'Cảnh quan vùng trồng cà phê theo triền đồi',
    roast: 'Hạt cà phê trên khay làm nguội sau mẻ rang',
    water: 'Dòng nước rót trong pha chế lọc thủ công',
    taste: 'Bàn thử nếm cảm quan với bát và thìa cupping',
    plate: 'Tranh minh họa thực vật học cành, hoa, quả và nhân Coffea',
  };

  // Brew Ratio Lab presets
  const BREW_PRESETS = {
    phin: {
      label: 'Phin Việt Nam',
      doseMin: 15, doseMax: 35, doseStep: 1, doseDefault: 20,
      ratioMin: 3, ratioMax: 6, ratioStep: 0.2, ratioDefault: 4.5,
      ratioLabel: 'Tỷ lệ bột : nước',
      outUnit: 'ml',
      outLabel: 'Tổng nước rót',
      outNote: 'Gồm nước ủ nở; lượng cà phê chảy ra thường khoảng 45–55% tổng nước rót.',
      temp: { light: '94–96 °C', medium: '91–93 °C', dark: '87–90 °C' },
      time: { light: '5 – 6 phút', medium: '4 – 5 phút', dark: '3,5 – 4,5 phút' },
      note: 'Thông số điểm khởi đầu tham khảo cho phin nhôm/inox cỡ nhỏ 1–2 ly. Fine Robusta rang vừa thường ngọt và sạch hơn khi không nén nắp gài quá chặt.',
      steps: (d, w, t) => [
        `Tráng nóng phin và cốc bằng nước sôi, cho ${d} g bột xay vừa–thô (gần hạt đường cát), lắc nhẹ cho phẳng.`,
        `Rót ${Math.round(d * 1.5)} ml nước (${t}) ủ nở 45–60 giây để bột thoát khí CO₂ và thấm đều.`,
        `Đặt nắp gài nhẹ tay (không ép mạnh), rót phần còn lại ${Math.round(w - d * 1.5)} ml và đậy nắp chờ nhỏ giọt đều.`,
      ],
    },
    v60: {
      label: 'Pha lọc V60',
      doseMin: 10, doseMax: 30, doseStep: 1, doseDefault: 15,
      ratioMin: 13, ratioMax: 18, ratioStep: 0.5, ratioDefault: 16,
      ratioLabel: 'Tỷ lệ bột : nước',
      outUnit: 'ml',
      outLabel: 'Tổng nước rót',
      outNote: 'Phù hợp tách lọc trong trẻo; độ chiết thay đổi rõ theo cỡ xay và độ kiềm của nước.',
      temp: { light: '94–97 °C', medium: '91–93 °C', dark: '86–89 °C' },
      time: { light: '2:45 – 3:15', medium: '2:30 – 3:00', dark: '2:15 – 2:45' },
      note: 'Một điểm xuất phát dễ kiểm soát cho lọc thủ công. Nếu tách nhạt và chua gắt, xay mịn hơn một nấc trước khi tăng nhiệt.',
      steps: (d, w, t) => [
        `Tráng ướt giấy lọc để khử mùi giấy, cho ${d} g bột xay vừa vào phễu và tạo lõm nhẹ ở tâm.`,
        `Bloom với ${Math.round(d * 2.5)} ml nước (${t}) trong 35–45 giây, xoay nhẹ phễu cho ướt hết bột.`,
        `Chia phần nước còn lại (${Math.round(w - d * 2.5)} ml) thành 2–3 lần rót xoắn ốc đều tay từ trong ra ngoài.`,
      ],
    },
    espresso: {
      label: 'Espresso',
      doseMin: 14, doseMax: 22, doseStep: 0.5, doseDefault: 18,
      ratioMin: 1.5, ratioMax: 3, ratioStep: 0.1, ratioDefault: 2,
      ratioLabel: 'Tỷ lệ bột : dịch chiết',
      outUnit: 'g',
      outLabel: 'Khối lượng shot',
      outNote: 'Cân trực tiếp dịch cà phê ra tách để lặp lại ổn định giữa các ca.',
      temp: { light: '93–94 °C', medium: '91–92 °C', dark: '88–90 °C' },
      time: { light: '25 – 32 giây', medium: '26 – 30 giây', dark: '23 – 28 giây' },
      note: 'Robusta hoặc blend rang vừa–đậm thường tròn vị ở tỷ lệ 1 : 1,8–2,0. Giữ cố định liều bột khi dò cỡ xay.',
      steps: (d, w, t) => [
        `Lau khô giỏ lọc, cân đúng ${d} g bột, tán đều bằng kim WDT để giảm rãnh dòng chảy (channeling).`,
        `Nén phẳng ngang tay với lực dứt khoát tới khi bột chặt đều, khóa tay pha ngay sau khi xả nhẹ grouphead.`,
        `Chiết ở nhiệt khoảng ${t}, dừng khi cân đạt ${w} g — điều chỉnh cỡ xay nếu thời gian lệch nhiều khỏi mục tiêu.`,
      ],
    },
  };

  // State
  const savedSet = new Set();
  try { JSON.parse(localStorage.getItem('tvcp-flagship-saved') || '[]').forEach(id => savedSet.add(id)); } catch {}
  let route = { screen: 'home', id: '' };
  let activeDiscQuery = '';
  let activeDemandKey = '';
  let brewMode = 'phin';
  let brewRoast = 'medium';
  let brewDose = BREW_PRESETS.phin.doseDefault;
  let brewRatio = BREW_PRESETS.phin.ratioDefault;
  let activePlate = 'anatomy';
  let activePlateState = 'all';
  let cmdActiveIdx = 0;
  let cmdItems = [];
  let articleSections = [];
  let lastScrollY = 0;
  let popAnchor = null;

  // Helpers
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/đ/g, 'd');
  const nr = n => String(n).padStart(2, '0');
  const getArticle = id => articles.find(a => a.id === id);
  const getTopic = id => topics.find(t => t.ids.includes(id));
  const getSeries = id => series.find(s => s.articleIds.includes(id));
  const getParas = a => a.body.trim().split(/\r?\n\s*\r?\n/);
  const readMins = a => Math.max(2, Math.ceil(a.body.split(/\s+/).length / 180));
  const announce = msg => { liveEl.textContent = msg; };
  const isDark = () => document.documentElement.dataset.theme === 'dark';
  const link = (to, label, cls = '', extra = '') => `<a href="#${to}" data-to="${to}" class="${cls}" ${extra}>${label}</a>`;
  const arrowRight = () => '<span class="arrow-r" aria-hidden="true">→</span>';

  const photo = (key, ar = 'ar-43', label = '') => {
    const aria = esc(label || CAPTIONS[key] || '');
    if (key === 'harvest') return `<span class="ph ph-harvest ${ar}" role="img" aria-label="${aria}"></span>`;
    if (key === 'plate') return `<span class="ph ph-plate ${ar}" role="img" aria-label="${aria}"></span>`;
    return `<span class="ph scene s-${key} ${ar}" role="img" aria-label="${aria}"></span>`;
  };

  const ICON = {
    search: '<circle cx="11" cy="11" r="6.8"/><path d="m16.2 16.2 4.6 4.6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2m0 15v2M5.28 5.28l1.42 1.42m10.6 10.6 1.42 1.42M2.5 12h2m15 0h2M5.28 18.72l1.42-1.42m10.6-10.6 1.42-1.42"/>',
    moon: '<path d="M20.5 13.1A8.5 8.5 0 1 1 10.9 3.5a6.8 6.8 0 0 0 9.6 9.6z"/>',
    menu: '<path d="M4 7.5h16M4 16.5h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    save: '<path d="M6 3.5h12v17L12 16l-6 4.5z"/>',
    upRight: '<path d="M7 17 17 7M7 7h10v10"/>',
  };
  const ico = (name, size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;

  function persistSaved() {
    try { localStorage.setItem('tvcp-flagship-saved', JSON.stringify([...savedSet])); } catch {}
  }

  function highlight(text, q) {
    const safe = esc(text);
    if (!q || q.trim().length < 2) return safe;
    const nq = norm(q.trim());
    const chars = [...text];
    const normChars = chars.map(ch => norm(ch));
    const joined = normChars.join('');
    const idx = joined.indexOf(nq);
    if (idx < 0) return safe;
    let pos = 0, sIdx = -1, eIdx = -1;
    for (let i = 0; i < normChars.length; i++) {
      const len = normChars[i].length;
      if (sIdx < 0 && pos + len > idx) sIdx = i;
      if (eIdx < 0 && pos + len >= idx + nq.length) { eIdx = i + 1; break; }
      pos += len;
    }
    if (sIdx < 0 || eIdx < 0) return safe;
    return `${esc(chars.slice(0, sIdx).join(''))}<mark>${esc(chars.slice(sIdx, eIdx).join(''))}</mark>${esc(chars.slice(eIdx).join(''))}`;
  }

  function backlinksFor(id) {
    const owned = Object.keys(GLOSSARY).filter(k => GLOSSARY[k][0] === id);
    if (!owned.length) return [];
    return articles.filter(other => other.id !== id && getParas(other).some(b =>
      !b.startsWith('## ') && (b.match(TERM_RE) || []).some(w => owned.includes(normTerm(w)))
    ));
  }

  function takeawaysOf(a) {
    const paras = getParas(a).filter(p => !p.startsWith('## '));
    const items = [a.description];
    if (paras[0]) items.push(paras[0].split(/(?<=[.?])\s+/)[0]);
    if (paras[2]) items.push(paras[2].split(/(?<=[.?])\s+/)[0]);
    else if (paras[1]) items.push(paras[1].split(/(?<=[.?])\s+/)[0]);
    return [...new Set(items)].slice(0, 3);
  }

  // ── Chrome: Top bar, Mobile Menu, Footer ────────────────────────────
  function renderTop() {
    const navItems = [
      ['topics', 'Chủ đề'],
      ['series', 'Chuyên đề'],
      ['glossary', 'Từ điển'],
      ['team', 'Tác giả'],
    ];
    const current = route.screen === 'topic' ? 'topics' : route.screen === 'author' ? 'team' : route.screen;
    const menuOpen = menuEl.classList.contains('open');
    topEl.innerHTML = `<div class="top-in">
      ${link('home', 'Thư Viện <em>Cà Phê</em>', 'mark')}
      <nav class="nav" aria-label="Điều hướng chính">
        ${navItems.map(([k, txt]) => link(k, txt, '', current === k ? 'aria-current="page"' : '')).join('')}
      </nav>
      <div class="tools">
        <button type="button" class="find" data-open-cmd aria-label="Tìm kiếm">
          ${ico('search', 18)}<span>Tìm kiếm</span><kbd>/</kbd>
        </button>
        <button type="button" class="ico" data-toggle-theme aria-label="${isDark() ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}" title="Sáng / Tối (D)">
          ${ico(isDark() ? 'sun' : 'moon', 18)}
        </button>
        <button type="button" class="ico menu-btn" data-toggle-menu aria-expanded="${menuOpen}" aria-label="${menuOpen ? 'Đóng trình đơn' : 'Mở trình đơn'}">
          ${ico(menuOpen ? 'close' : 'menu', 20)}
        </button>
      </div>
    </div>`;

    menuEl.innerHTML = `<nav aria-label="Trình đơn di động">
      ${navItems.map(([k, txt], i) => link(k, `<span>${txt}</span><span class="num">${nr(i + 1)}</span>`)).join('')}
      ${link('saved', `<span>Đã lưu</span><span class="num">${savedSet.size || '00'}</span>`)}
      <a href="#search" data-open-cmd><span>Tìm kiếm</span><span class="num">/</span></a>
    </nav>
    <p class="menu-foot">Thư Viện Cà Phê · Bản thử Flagship v3<br>Gõ không dấu vẫn tra cứu được trong toàn bộ thư viện.</p>`;
  }

  function renderColophon() {
    colophonEl.innerHTML = `<div class="wrap g12">
      <div class="colo-brand">
        ${link('home', 'Thư Viện <em>Cà Phê</em>', 'mark')}
        <p>Kho tri thức cà phê tiếng Việt — xây dựng từ nguồn khoa học đối chiếu, dữ liệu thực địa và cộng đồng người làm nghề.</p>
      </div>
      <div class="colo-cols">
        <div>
          <h4>Khám phá</h4>
          <ul>
            <li>${link('topics', '10 trụ cột')}</li>
            <li>${link('series', '6 chuyên đề')}</li>
            <li>${link('glossary', 'Từ điển')}</li>
            <li>${link('team', 'Tác giả')}</li>
          </ul>
        </div>
        <div>
          <h4>Cá nhân</h4>
          <ul>
            <li>${link('saved', `Đã lưu (${savedSet.size})`)}</li>
            <li><button type="button" data-open-cmd>Tìm nhanh (/)</button></li>
            <li><button type="button" data-toggle-theme>${isDark() ? 'Giao diện sáng' : 'Giao diện tối'}</button></li>
          </ul>
        </div>
        <div>
          <h4>Đối chiếu bản thử</h4>
          <ul>
            <li><a href="atlas.html">Bản Atlas v1 ↗</a></li>
            <li><a href="monograph.html">Bản Monograph v2 ↗</a></li>
            <li><span>Chưa xuất bản công khai</span></li>
          </ul>
        </div>
      </div>
      <div class="colo-bottom">
        <span>© 2026 Thư Viện Cà Phê · Bản thử thiết kế Flagship v3</span>
        <span>18 bài mẫu &amp; 3 hồ sơ tác giả minh họa · Dữ liệu nhu cầu tìm kiếm đo ngày 30/12/2026</span>
      </div>
    </div>`;
  }

  // ── Search engine (Vietnamese accent-insensitive, d/đ safe) ─────────
  function searchLibrary(raw) {
    const q = norm(raw.trim());
    if (!q) return { articles: [], terms: [], topics: [], authors: [] };
    const hitArts = articles.filter(a => norm(`${a.title} ${a.description} ${a.body}`).includes(q));
    const hitTerms = Object.entries(GLOSSARY).filter(([k, [, def]]) => norm(`${k} ${def}`).includes(q));
    const hitTopics = topics.filter(t => t.ids.length && norm(`${t.id} ${t.name} ${t.title} ${t.desc}`).includes(q));
    const hitAuthors = Object.entries(PEOPLE).filter(([, p]) => norm(`${p.name} ${p.focus} ${p.bio}`).includes(q));
    return { articles: hitArts, terms: hitTerms, topics: hitTopics, authors: hitAuthors };
  }

  function renderDiscoveryResults(q, demandKey) {
    if (!q.trim() && !demandKey) return '';
    const hits = searchLibrary(q);
    let html = '';
    if (demandKey) {
      const chip = DEMAND_CHIPS.find(c => c.q === demandKey);
      if (chip) {
        html += `<div class="res-note"><span class="eyebrow">Google VN · ${chip.vol}</span><div>${esc(chip.note)}<br><button type="button" data-open-cmd>Mở hộp tìm toàn thư viện →</button></div></div>`;
      }
    }
    const list = hits.articles.length
      ? hits.articles
      : (demandKey && DEMAND_FALLBACK[demandKey] ? DEMAND_FALLBACK[demandKey].map(getArticle).filter(Boolean) : []);
    if (list.length) {
      html += list.slice(0, 6).map(a => {
        const t = getTopic(a.id);
        return link('read/' + a.id, `
          <span class="eyebrow">${t.id} · ${esc(t.name)}</span>
          <div><div class="res-t">${highlight(a.title, q)}</div><p class="res-s">${highlight(a.description, q)}</p></div>
          ${arrowRight()}
        `, 'res');
      }).join('');
    } else if (!demandKey) {
      html += `<p class="res-empty">Chưa có bài mẫu khớp với “${esc(q)}”. Thử “độ kiềm”, “lên men”, “truyền nhiệt” hoặc nhấn <kbd>/</kbd> để tra toàn bộ.</p>`;
    }
    return html;
  }

  // ── Brew Lab HTML ───────────────────────────────────────────────────
  function renderBrewMarkup() {
    const p = BREW_PRESETS[brewMode];
    const dose = Number(brewDose);
    const ratio = Number(brewRatio);
    const water = Math.round(dose * ratio);
    const dosePct = ((dose - p.doseMin) / (p.doseMax - p.doseMin)) * 100;
    const ratioPct = ((ratio - p.ratioMin) / (p.ratioMax - p.ratioMin)) * 100;
    const temp = p.temp[brewRoast];
    const time = p.time[brewRoast];
    return `<div class="g12">
      <div class="brew-controls">
        <div class="tabs" role="tablist" aria-label="Phương pháp pha">
          ${Object.entries(BREW_PRESETS).map(([k, item]) =>
            `<button type="button" role="tab" data-brew-mode="${k}" aria-selected="${k === brewMode}">${item.label}</button>`
          ).join('')}
        </div>
        <div class="field">
          <div class="field-head"><label for="brew-dose">Liều cà phê bột</label><output id="out-dose">${dose}<small>g</small></output></div>
          <input id="brew-dose" type="range" min="${p.doseMin}" max="${p.doseMax}" step="${p.doseStep}" value="${dose}" style="--fill:${dosePct}%">
          <div class="field-hint"><span>${p.doseMin} g</span><span>${p.doseMax} g</span></div>
        </div>
        <div class="field">
          <div class="field-head"><label for="brew-ratio">${p.ratioLabel}</label><output id="out-ratio">1 : ${ratio.toFixed(ratio % 1 ? 1 : 0)}</output></div>
          <input id="brew-ratio" type="range" min="${p.ratioMin}" max="${p.ratioMax}" step="${p.ratioStep}" value="${ratio}" style="--fill:${ratioPct}%">
          <div class="field-hint"><span>Đậm (1:${p.ratioMin})</span><span>Nhẹ (1:${p.ratioMax})</span></div>
        </div>
        <div class="field">
          <div class="field-head"><span class="lbl">Mức độ rang</span></div>
          <div class="seg" style="margin-top:12px" role="group" aria-label="Mức độ rang">
            ${[['light', 'Rang sáng'], ['medium', 'Rang vừa'], ['dark', 'Rang đậm']].map(([k, lbl]) =>
              `<button type="button" data-brew-roast="${k}" aria-pressed="${k === brewRoast}">${lbl}</button>`
            ).join('')}
          </div>
        </div>
      </div>
      <div class="brew-out">
        <div class="out-grid">
          <div class="out">
            <span class="eyebrow">${p.outLabel}</span>
            <span class="v" id="out-water">${water}<small>${p.outUnit}</small></span>
            <p class="k-note">${p.outNote}</p>
          </div>
          <div class="out">
            <span class="eyebrow">Nhiệt &amp; thời gian</span>
            <span class="v" id="out-temp" style="font-size:clamp(34px,3.6vw,50px);line-height:1.15">${temp}</span>
            <p class="k-note" id="out-time">Khoảng thời gian gợi ý: ${time}</p>
          </div>
        </div>
        <ol class="steps" id="out-steps">
          ${p.steps(dose, water, temp).map(s => `<li><span>${esc(s)}</span></li>`).join('')}
        </ol>
        <p class="brew-note">${p.note}</p>
      </div>
    </div>`;
  }

  // ── VIEW 1: HOMEPAGE ────────────────────────────────────────────────
  function renderHome() {
    const picks = [
      { id: 'rang-truyen-nhiet', img: 'roast', deck: 'Dẫn nhiệt, đối lưu và bức xạ — ba cơ chế quyết định vị ngọt và mùi khét trong trống rang.' },
      { id: 'pha-che-do-kiem', img: 'water', deck: 'Vì sao hai nguồn nước có pH gần như nhau nhưng tách cà phê lại chua gắt hoặc nhạt phai khác hẳn.' },
      { id: 'cam-quan-vi-va-huong', img: 'taste', deck: 'Hương đi qua đường mũi sau khác với vị trên lưỡi; cách đọc đúng một tách khi thử nếm.' },
    ];
    const plate = PLATES[activePlate];
    return `
      <section class="hero">
        <div class="wrap g12">
          <span class="hero-kicker eyebrow acc">Thư viện tri thức cà phê · Tiếng Việt</span>
          <h1>Hiểu sâu một tách cà phê, từ <em>rễ cây</em> đến dòng chảy.</h1>
          <div class="hero-side">
            <p class="lead-p">Đọc chậm, tra cứu nhanh và đối chiếu tận nguồn. Không quảng cáo, không chạy theo tin ngày — mỗi khái niệm có một bài gốc duy nhất.</p>
            <div class="hero-cta">
              ${link('read/' + LEAD_ID, `Đọc chuyên khảo tiêu điểm ${arrowRight()}`, 'link-u')}
              <button type="button" class="link-q" data-scroll-disc>Tra cứu nhanh</button>
            </div>
          </div>
          <figure class="hero-fig">
            ${link('read/' + LEAD_ID, `<div class="frame">${photo('harvest', 'ar-43', CAPTIONS.harvest)}</div>`)}
            <figcaption>
              <span>${link('read/' + LEAD_ID, 'Sơ chế bắt đầu từ lúc thu hoạch')}</span>
              <span>Ảnh minh họa · D03</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <span class="eyebrow">Chọn lọc biên tập</span>
              <h2 class="display" style="margin-top:14px">Ba câu hỏi cốt lõi để đọc trước</h2>
            </div>
            ${link('series', `Xem cả ${series.length} chuyên đề ${arrowRight()}`, 'link-u')}
          </div>
          <div class="stories">
            ${picks.map(p => {
              const a = getArticle(p.id), t = getTopic(p.id);
              return link('read/' + p.id, `
                <div class="frame">${photo(p.img, 'ar-43')}</div>
                <span class="eyebrow">${t.id} · ${esc(t.name)}</span>
                <h3>${esc(a.title)}</h3>
                <p>${esc(p.deck)}</p>
                <div class="meta num">${readMins(a)} phút đọc · ${a.sources.length} nguồn</div>
              `, 'story');
            }).join('')}
          </div>
        </div>
      </section>

      <section class="disc tint" id="discover">
        <div class="wrap g12">
          <div class="disc-main">
            <span class="eyebrow acc">Tra cứu từ nhu cầu thực tế</span>
            <h2 class="display" style="margin-top:14px">Người Việt đang tìm gì về cà phê?</h2>
            <div class="disc-field">
              ${ico('search', 26)}
              <input id="disc-input" class="disc-input" type="search" value="${esc(activeDiscQuery)}" placeholder="Bạn đang tìm hiểu điều gì?" autocomplete="off" spellcheck="false" aria-label="Tìm kiếm trong thư viện">
              <button type="button" class="disc-clear" id="disc-clear" ${activeDiscQuery || activeDemandKey ? '' : 'hidden'}>Xóa</button>
            </div>
            <p class="demand-label">Từ khóa phổ biến đo trên Google Việt Nam (lượt tìm / tháng · 30/12/2026)</p>
            <div class="demand" role="group" aria-label="Từ khóa phổ biến">
              ${DEMAND_CHIPS.map(c =>
                `<button type="button" data-demand="${esc(c.q)}" aria-pressed="${activeDemandKey === c.q}">${esc(c.label)}<span class="vol">${c.vol}</span></button>`
              ).join('')}
            </div>
            <div class="results" id="disc-results" aria-live="polite">${renderDiscoveryResults(activeDiscQuery, activeDemandKey)}</div>
          </div>
          <aside class="disc-art" aria-hidden="true">
            ${photo('plate', 'ar-45', CAPTIONS.plate)}
            <p>Hình thực vật · <i>Coffea spp.</i> — giải phẫu cành, hoa, quả và nhân xanh.</p>
          </aside>
        </div>
      </section>

      <section class="section brew" id="brew-lab">
        <div class="wrap">
          <div class="sec-head lab-head">
            <div>
              <span class="eyebrow">Công cụ thực hành</span>
              <h2 class="display" style="margin-top:14px">Tính tỷ lệ pha <em>nhanh &amp; sạch</em></h2>
            </div>
            <p class="lead-p" style="font-size:15.5px;max-width:26em">Chỉnh liều bột và tỷ lệ để ước lượng nhanh nước rót, nhiệt độ và thời gian cho ba cách pha phổ biến nhất.</p>
          </div>
          <div id="brew-mount">${renderBrewMarkup()}</div>
        </div>
      </section>

      <section class="section tint lab-plates">
        <div class="wrap g12">
          <div class="lab-side">
            <span class="eyebrow">Bản vẽ khoa học</span>
            <h2 class="display" style="margin-top:14px">Cơ chế, không <em>công thức cứng</em></h2>
            <div class="plate-menu" role="group" aria-label="Chọn bản vẽ">
              ${PLATE_ORDER.map((k, i) =>
                `<button type="button" data-select-plate="${k}" aria-pressed="${k === activePlate}">
                  <span class="num">${nr(i + 1)}</span>
                  <b>${PLATES[k].title}</b>
                  <span class="dash" aria-hidden="true"></span>
                </button>`
              ).join('')}
            </div>
            <p class="plate-summary" id="lab-summary">${plate.summary}</p>
            <div id="lab-link">${link('read/' + plate.article, `Đọc bài liên quan ${arrowRight()}`, 'link-u')}</div>
          </div>
          <div class="lab-stage" id="lab-stage">${renderPlate(activePlate, activePlateState)}</div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <span class="eyebrow">Bản đồ 10 trụ cột</span>
              <h2 class="display" style="margin-top:14px">Từ cây cà phê đến tách thành phẩm</h2>
            </div>
            ${link('topics', `Mở bản đồ đầy đủ ${arrowRight()}`, 'link-u')}
          </div>
          <div class="pillars">
            ${topics.map(t => {
              const inner = `<span class="num">${t.id.slice(1)}</span>
                <div><b>${esc(t.name)}</b><span class="sub">${esc(t.desc)}</span></div>
                <span class="count">${t.ids.length ? `${t.ids.length} bài` : 'Đang mở'}</span>
                ${arrowRight()}`;
              return t.ids.length
                ? link('topic/' + t.id, inner, 'pillar')
                : `<div class="pillar pending">${inner}</div>`;
            }).join('')}
          </div>
        </div>
      </section>
    `;
  }

  // ── VIEW 2: ARTICLE READING PAGE ────────────────────────────────────
  function renderArticle(a) {
    const t = getTopic(a.id);
    const s = getSeries(a.id);
    const idxInSeries = s ? s.articleIds.indexOf(a.id) : -1;
    const prevId = idxInSeries > 0 ? s.articleIds[idxInSeries - 1] : null;
    const nextId = s && idxInSeries < s.articleIds.length - 1 ? s.articleIds[idxInSeries + 1] : null;
    const cr = CREDITS[a.id];
    const figSpec = ARTICLE_FIGURES[a.id];
    const seen = new Set();
    articleSections = [];

    const blocks = getParas(a).map((block, i) => {
      if (block.startsWith('## ')) {
        const text = block.slice(3).trim();
        const hid = `sec-${articleSections.length + 1}`;
        articleSections.push({ id: hid, text });
        return `<h2 class="sec" id="${hid}"><span class="sec-n">${nr(articleSections.length)}</span>${esc(text)}</h2>`;
      }
      const html = esc(block).replace(TERM_RE, word => {
        const key = normTerm(word);
        if (GLOSSARY[key][0] === a.id || seen.has(key)) return word;
        seen.add(key);
        return `<button type="button" class="term" data-term="${key}" aria-expanded="false">${word}</button>`;
      });
      return `<p${i === 0 ? ' class="lede"' : ''}>${html}</p>`;
    });

    if (figSpec) {
      const insertAt = Math.min(blocks.length, 3);
      if (figSpec.plate) {
        const p = PLATES[figSpec.plate];
        blocks.splice(insertAt, 0, `<figure class="a-fig full tint">
          <div class="a-fig-in">
            <figcaption class="fig-head"><span class="fig-code">${p.code}</span><span class="fig-title">${p.title}</span></figcaption>
            ${renderPlate(figSpec.plate, figSpec.state)}
            <p class="fig-cap">${p.caption}</p>
          </div>
        </figure>`);
      } else if (figSpec.table) {
        blocks.splice(insertAt, 0, renderTable(figSpec.table));
      }
    }
    articleSections.push({ id: 'sec-sources', text: `Nguồn tham khảo (${a.sources.length})` });

    const backlinks = backlinksFor(a.id);
    const related = articles.filter(x => x.id !== a.id && (t.ids.includes(x.id) || (s && s.articleIds.includes(x.id)))).slice(0, 3);
    if (related.length < 3) {
      articles.forEach(x => { if (x.id !== a.id && !related.includes(x) && related.length < 3) related.push(x); });
    }
    const saved = savedSet.has(a.id);

    return `<article class="read">
      <div class="a-grid">
        <header class="a-head">
          <div class="a-kicker eyebrow">
            ${link('topic/' + t.id, `${t.id} · ${esc(t.name)}`)}
            ${s ? `<span aria-hidden="true">·</span><span>${esc(s.title)}</span>` : ''}
            <span aria-hidden="true">·</span>
            <span class="num">${readMins(a)} phút đọc</span>
          </div>
          <h1>${esc(a.title)}</h1>
          <p class="a-deck">${esc(a.description)}</p>
          <div class="byline">
            ${cr
              ? `<span>${cr.writers.map(w => link('author/' + w, PEOPLE[w].name)).join(' &amp; ')}</span>${cr.review ? `<span class="sep">·</span><span>Rà soát: ${link('author/' + cr.review, PEOPLE[cr.review].name)}</span>` : ''}`
              : `<span>Ban biên tập Thư Viện Cà Phê</span>`}
            <span class="sep">·</span>
            <button type="button" class="save-t" data-save="${a.id}" aria-pressed="${saved}">${ico('save', 15)}<span>${saved ? 'Đã lưu' : 'Lưu bài'}</span></button>
          </div>
          ${cr ? '<p class="demo-note">Hồ sơ tác giả minh họa · Bản mẫu cần thẩm định từng nhận định trước khi công bố</p>' : '<p class="demo-note">Bài mẫu nhập môn · Đang chờ rà soát nguồn gốc trước khi xuất bản</p>'}
        </header>

        <figure class="a-hero wide bleed">
          ${photo(t.image, 'ar-169', CAPTIONS[t.image])}
          <figcaption><span>${CAPTIONS[t.image]}</span><span>Ảnh minh họa · ${t.id}</span></figcaption>
        </figure>

        <aside class="tldr" aria-label="Tóm tắt nhanh">
          <span class="eyebrow">Tóm tắt nhanh</span>
          <ul>${takeawaysOf(a).map(item => `<li>${esc(item)}</li>`).join('')}</ul>
        </aside>

        ${blocks.join('\n')}

        <div class="a-end">
          <aside class="scope">
            <b>Phạm vi &amp; giới hạn</b>
            Nội dung này phục vụ thử nghiệm bố cục đọc; khi xuất bản chính thức, từng con số định lượng và khuyến nghị thực hành sẽ ghi rõ loài (Arabica / Canephora), điều kiện đo và người rà soát.
          </aside>

          <section class="sources" id="sec-sources">
            <span class="eyebrow">Nguồn đối chiếu (${a.sources.length})</span>
            <ol>
              ${a.sources.map((src, i) => `<li>
                <a class="src" href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">
                  <span class="num">${nr(i + 1)}</span>
                  <div><b>${esc(src.title)}</b><small>${esc(src.course)}</small></div>
                  ${ico('upRight', 15)}
                </a>
              </li>`).join('')}
            </ol>
          </section>

          ${backlinks.length ? `<div class="backlinks">
            <span class="eyebrow" style="display:block;margin-bottom:8px">Bài có nhắc đến khái niệm này</span>
            ${backlinks.map(b => link('read/' + b.id, esc(b.title))).join(' &nbsp;·&nbsp; ')}
          </div>` : ''}
        </div>

        <nav class="next" aria-label="Điều hướng chuỗi bài">
          ${prevId ? link('read/' + prevId, `<span class="eyebrow">← Bài trước</span><strong>${esc(getArticle(prevId).title)}</strong><small>${readMins(getArticle(prevId))} phút đọc</small>`) : '<div></div>'}
          ${nextId
            ? link('read/' + nextId, `<span class="eyebrow">Đọc tiếp →</span><strong>${esc(getArticle(nextId).title)}</strong><small>${readMins(getArticle(nextId))} phút đọc</small>`, 'fwd')
            : link('series', `<span class="eyebrow">Xem thêm →</span><strong>Khám phá chuyên đề tiếp theo</strong><small>${series.length} chuyên đề đọc theo tập</small>`, 'fwd')}
        </nav>

        <section class="related">
          <span class="eyebrow">Liên quan trong thư viện</span>
          <div class="related-list">
            ${related.map(r => link('read/' + r.id, `<span class="eyebrow">${getTopic(r.id).id} · ${esc(getTopic(r.id).name)}</span><b>${esc(r.title)}</b>`)).join('')}
          </div>
        </section>
      </div>
    </article>`;
  }

  function mountArticleChrome(a) {
    // Whisper left rail (desktop)
    railEl.innerHTML = `<span class="rail-title">Mục lục</span><ol>${articleSections.map((sec, i) =>
      `<li><a href="#${sec.id}" data-jump="${sec.id}" ${i === 0 ? 'class="on"' : ''}><span class="dash" aria-hidden="true"></span><span class="lbl">${esc(sec.text)}</span></a></li>`
    ).join('')}</ol>`;
    railEl.hidden = false;
    railEl.classList.remove('faded');
    pillEl.hidden = false;
    pillPctEl.textContent = '0%';
    progressEl.classList.add('on');
    progressEl.style.transform = 'scaleX(0)';

    const scale = document.documentElement.dataset.scale || 'md';
    sheetEl.innerHTML = `<button type="button" class="grab" data-close-sheet aria-label="Đóng mục lục"></button>
      <h2><span>Đang đọc</span><b>${esc(a.title)}</b></h2>
      <div class="sheet-toc">
        ${articleSections.map((sec, i) =>
          `<button type="button" data-jump="${sec.id}" ${i === 0 ? 'class="on"' : ''}>
            <span class="num">${nr(i + 1)}</span>
            <span>${esc(sec.text)}</span>
            <span class="here">Đang ở đây</span>
          </button>`
        ).join('')}
      </div>
      <div class="sheet-opts">
        <div class="opt"><span>Cỡ chữ</span>
          <div class="seg" role="group" aria-label="Cỡ chữ đọc">
            ${[['sm', 'A−'], ['md', 'A'], ['lg', 'A+']].map(([k, lbl]) =>
              `<button type="button" data-scale="${k}" aria-pressed="${scale === k}">${lbl}</button>`
            ).join('')}
          </div>
        </div>
        <div class="opt"><span>Giao diện</span><button type="button" class="opt-btn" data-toggle-theme>${isDark() ? 'Chuyển sang sáng' : 'Chuyển sang tối'}</button></div>
        <div class="opt"><span>Tra cứu nhanh</span><button type="button" class="opt-btn" data-open-cmd>Tìm trong thư viện</button></div>
      </div>`;
  }

  function unmountArticleChrome() {
    railEl.hidden = true;
    pillEl.hidden = true;
    progressEl.classList.remove('on');
    progressEl.style.transform = 'scaleX(0)';
    closeSheet();
    closePop();
    articleSections = [];
  }

  // ── SECONDARY VIEWS ─────────────────────────────────────────────────
  function renderTopics() {
    return `<section class="page-head"><div class="wrap g12">
      <div class="page-head-text">
        <div class="crumbs">${link('home', 'Trang chủ')}<span>/</span><span>Chủ đề</span></div>
        <h1 class="page-h1">Mười trụ cột <em>tri thức</em></h1>
        <p class="lead-p">Tổ chức theo hành trình từ cây cà phê tới tách thành phẩm. Mỗi khái niệm có một bài gốc duy nhất thay vì tản mác theo ngày đăng blog.</p>
      </div>
      <div class="page-head-aside"><span class="eyebrow">Hiện có</span><p class="num" style="margin-top:8px;font-size:28px;font-family:var(--serif)">${articles.length} bài mẫu · ${topics.filter(t => t.ids.length).length}/10 trụ cột</p></div>
    </div></section>
    <section class="section" style="padding-top:0"><div class="wrap pillar-rows">
      ${topics.map(t => `<div class="prow">
        <div class="big">${t.id.slice(1)}</div>
        <div class="pt">
          <h2>${t.ids.length ? link('topic/' + t.id, esc(t.name)) : esc(t.name)}</h2>
          <p>${esc(t.title)}</p>
        </div>
        <div class="pa">${t.ids.length
          ? `<ul>${t.ids.map(id => `<li>${link('read/' + id, `${esc(getArticle(id).title)}<span>${readMins(getArticle(id))}p</span>`)}</li>`).join('')}</ul>`
          : `<p class="pending">Đang chờ biên tập &amp; thẩm định nguồn trong đợt pilot tiếp theo.</p>`}
        </div>
      </div>`).join('')}
    </div></section>`;
  }

  function renderTopic(id) {
    const t = topics.find(x => x.id === id) || topics[0];
    return `<section class="page-head"><div class="wrap g12">
      <div class="page-head-text">
        <div class="crumbs">${link('home', 'Trang chủ')}<span>/</span>${link('topics', 'Chủ đề')}<span>/</span><span>${t.id}</span></div>
        <h1 class="page-h1">${esc(t.name)}</h1>
        <p class="lead-p">${esc(t.title)}</p>
        ${t.subtopics?.length ? `<p class="subtopics"><b>Nhóm con dự kiến:</b> ${t.subtopics.map(esc).join(' · ')}</p>` : ''}
      </div>
      <div class="page-head-aside"><span class="eyebrow">${t.id}</span><p style="margin-top:8px;font-size:14px;color:var(--ink-2)">${t.ids.length} bài mẫu sẵn sàng</p></div>
    </div></section>
    <div class="wrap topic-hero">${photo(t.image, 'ar-219')}</div>
    <section class="section" style="padding-top:0"><div class="wrap">
      ${t.ids.length
        ? `<div class="rows">${t.ids.map((aid, i) => {
          const a = getArticle(aid);
          return link('read/' + aid, `
            <span class="num">${nr(i + 1)}</span>
            <div><h3>${esc(a.title)}</h3><p>${esc(a.description)}</p></div>
            <div class="meta">${readMins(a)} phút đọc · ${a.sources.length} nguồn</div>
            ${arrowRight()}
          `, 'row');
        }).join('')}</div>`
        : `<div class="empty">Trụ cột này chưa có bài mẫu trong bản thử.${link('topics', `Quay lại 10 trụ cột ${arrowRight()}`, 'link-u')}</div>`}
    </div></section>`;
  }

  function renderSeries() {
    return `<section class="page-head"><div class="wrap g12">
      <div class="page-head-text">
        <div class="crumbs">${link('home', 'Trang chủ')}<span>/</span><span>Chuyên đề</span></div>
        <h1 class="page-h1">Đọc theo <em>từng tập</em></h1>
        <p class="lead-p">Sáu lộ trình đọc nối liền nhau giúp người mới nắm chắc nền tảng mà không lạc giữa danh sách bài rời rạc.</p>
      </div>
    </div></section>
    <section class="section" style="padding-top:0"><div class="wrap vols">
      ${series.map((s, i) => {
        const firstTopic = getTopic(s.articleIds[0]);
        return `<article class="vol g12">
          <div class="frame">${link('read/' + s.articleIds[0], photo(firstTopic.image, 'ar-43'))}</div>
          <div class="vol-text">
            <span class="eyebrow acc">Tập ${nr(i + 1)} · ${s.articleIds.length} chương</span>
            <h2>${esc(s.title)}</h2>
            <ol>${s.articleIds.map((aid, ci) => {
              const a = getArticle(aid);
              return `<li>${link('read/' + aid, `<span class="num">${nr(ci + 1)}</span><span>${esc(a.title)}</span><small>${readMins(a)}p</small>`)}</li>`;
            }).join('')}</ol>
            ${link('read/' + s.articleIds[0], `Bắt đầu từ chương 01 ${arrowRight()}`, 'link-u')}
          </div>
        </article>`;
      }).join('')}
    </div></section>`;
  }

  function renderGlossary() {
    const entries = Object.entries(GLOSSARY).sort((a, b) => a[0].localeCompare(b[0], 'vi'));
    return `<section class="page-head"><div class="wrap g12">
      <div class="page-head-text">
        <div class="crumbs">${link('home', 'Trang chủ')}<span>/</span><span>Từ điển</span></div>
        <h1 class="page-h1">Từ điển <em>thuật ngữ</em></h1>
        <p class="lead-p">Giải thích ngắn gọn bằng tiếng Việt tự nhiên. Trong mọi bài viết, bấm trực tiếp từ có gạch chấm để mở chú giải nổi tại chỗ.</p>
      </div>
    </div></section>
    <section class="section" style="padding-top:0"><div class="wrap gloss">
      ${entries.map(([term, [aid, def]]) => `<article class="gterm g12" id="t-${encodeURIComponent(norm(term))}">
        <h2>${esc(term.charAt(0).toUpperCase() + term.slice(1))}</h2>
        <p class="def">${esc(def)}</p>
        <div class="gmeta">Bài gốc:<br>${link('read/' + aid, esc(getArticle(aid).title))}</div>
      </article>`).join('')}
    </div></section>`;
  }

  function renderTeam() {
    return `<section class="page-head"><div class="wrap g12">
      <div class="page-head-text">
        <div class="crumbs">${link('home', 'Trang chủ')}<span>/</span><span>Tác giả</span></div>
        <h1 class="page-h1">Đồng tác giả &amp; <em>rà soát</em></h1>
        <p class="lead-p">Ba hồ sơ dưới đây là nhân vật minh họa để thử mô hình tách bạch người viết, người cung cấp dữ liệu thực địa và người rà soát chuyên môn.</p>
      </div>
    </div></section>
    <section class="section" style="padding-top:0"><div class="wrap people">
      ${Object.entries(PEOPLE).map(([pid, p]) => {
        const wCount = Object.values(CREDITS).filter(c => c.writers.includes(pid)).length;
        const rCount = Object.values(CREDITS).filter(c => c.review === pid).length;
        return `<article class="person g12">
          <div class="frame">${link('author/' + pid, photo(p.image, 'ar-45'))}</div>
          <div class="person-text">
            <span class="eyebrow">${esc(p.focus)}</span>
            <h2>${link('author/' + pid, esc(p.name))}</h2>
            <p>${esc(p.bio)}</p>
            <div class="facts num">${wCount} bài đóng góp · ${rCount} bài rà soát · Hồ sơ minh họa</div>
          </div>
        </article>`;
      }).join('')}
    </div></section>
    <section class="pitch tint"><div class="wrap g12">
      <div class="pitch-text">
        <span class="eyebrow acc">Quy trình cộng tác</span>
        <h2 class="display" style="margin-top:14px">Cùng viết một bài đáng tin cậy</h2>
        <p class="lead-p" style="margin-top:20px">Nông dân, người sơ chế, thợ rang và người thử nếm có thể cùng đứng tên trên một bài khi mỗi người phụ trách đúng phần mình trực tiếp làm.</p>
      </div>
      <ol class="pitch-steps">
        <li><div><b>Chốt câu hỏi &amp; nguồn đối chiếu</b><p>Thống nhất phạm vi, loài, điều kiện áp dụng và tài liệu cần kiểm chứng trước khi viết.</p></div></li>
        <li><div><b>Ghi rõ ai làm phần nào</b><p>Mỗi đồng tác giả xác nhận bản cuối và phần đóng góp hiển thị dưới tiêu đề bài.</p></div></li>
        <li><div><b>Rà soát độc lập trước khi đăng</b><p>Người thẩm định kiểm tra giới hạn kết luận, ghi rõ ngày rà soát và giữ bản nháp ngoài web công khai.</p></div></li>
      </ol>
    </div></section>`;
  }

  function renderAuthor(pid) {
    const p = PEOPLE[pid] || PEOPLE.an;
    const key = PEOPLE[pid] ? pid : 'an';
    const written = Object.entries(CREDITS).filter(([, c]) => c.writers.includes(key)).map(([id]) => id);
    const reviewed = Object.entries(CREDITS).filter(([, c]) => c.review === key).map(([id]) => id);
    return `<section class="page-head"><div class="wrap g12">
      <div class="page-head-text">
        <div class="crumbs">${link('home', 'Trang chủ')}<span>/</span>${link('team', 'Tác giả')}<span>/</span><span>${esc(p.name)}</span></div>
        <h1 class="page-h1">${esc(p.name)}</h1>
        <p class="lead-p">${esc(p.bio)}</p>
        <p class="demo-note" style="margin-top:16px">Hồ sơ minh họa cho bản thử nghiệm giao diện · ${esc(p.focus)}</p>
      </div>
    </div></section>
    <section class="section" style="padding-top:0"><div class="wrap">
      <span class="eyebrow" style="display:block;margin-bottom:18px">Bài đã viết (${written.length})</span>
      <div class="rows">${written.map((id, i) => {
        const a = getArticle(id);
        return link('read/' + id, `<span class="num">${nr(i + 1)}</span><div><h3>${esc(a.title)}</h3><p>${esc(a.description)}</p></div><div class="meta">${readMins(a)} phút đọc</div>${arrowRight()}`, 'row');
      }).join('')}</div>
      ${reviewed.length ? `<span class="eyebrow" style="display:block;margin:56px 0 18px">Bài đã rà soát (${reviewed.length})</span>
      <div class="rows">${reviewed.map((id, i) => {
        const a = getArticle(id);
        return link('read/' + id, `<span class="num">${nr(i + 1)}</span><div><h3>${esc(a.title)}</h3><p>${esc(a.description)}</p></div><div class="meta">Rà soát chuyên môn</div>${arrowRight()}`, 'row');
      }).join('')}</div>` : ''}
    </div></section>`;
  }

  function renderSaved() {
    const list = [...savedSet].map(getArticle).filter(Boolean);
    return `<section class="page-head"><div class="wrap g12">
      <div class="page-head-text">
        <div class="crumbs">${link('home', 'Trang chủ')}<span>/</span><span>Đã lưu</span></div>
        <h1 class="page-h1">Danh sách <em>đọc sau</em></h1>
        <p class="lead-p">Bài bạn đánh dấu được lưu ngay trên trình duyệt này, không cần tài khoản.</p>
      </div>
    </div></section>
    <section class="section" style="padding-top:0"><div class="wrap">
      ${list.length
        ? `<div class="rows">${list.map((a, i) => link('read/' + a.id, `<span class="num">${nr(i + 1)}</span><div><h3>${esc(a.title)}</h3><p>${esc(a.description)}</p></div><div class="meta">${readMins(a)} phút đọc</div>${arrowRight()}`, 'row')).join('')}</div>`
        : `<div class="empty">Chưa có bài viết nào được lưu.${link('topics', `Khám phá 10 trụ cột ${arrowRight()}`, 'link-u')}</div>`}
    </div></section>`;
  }

  // ── Command Search Overlay ──────────────────────────────────────────
  function renderCmdResults(q) {
    cmdItems = [];
    cmdActiveIdx = 0;
    const raw = q.trim();
    if (!raw) {
      let html = '<div class="cmd-group">Nổi bật &amp; gợi ý</div>';
      ['so-che-thu-hoach', 'so-che-nhiet-do-thoi-gian', 'rang-truyen-nhiet', 'pha-che-do-kiem', 'cam-quan-ty-le-cupping'].forEach(id => {
        const a = getArticle(id), t = getTopic(id);
        const idx = cmdItems.length;
        cmdItems.push({ to: `read/${id}` });
        html += `<a href="#read/${id}" data-to="read/${id}" data-cmd-idx="${idx}" class="cmd-item${idx === 0 ? ' active' : ''}" role="option">
          <div><b>${esc(a.title)}</b><small>${t.id} · ${esc(t.name)} · ${readMins(a)} phút đọc</small></div>${arrowRight()}
        </a>`;
      });
      html += '<div class="cmd-group">Thuật ngữ hay tra</div>';
      Object.entries(GLOSSARY).slice(0, 4).forEach(([term, [aid, def]]) => {
        const idx = cmdItems.length;
        cmdItems.push({ to: `read/${aid}` });
        html += `<a href="#read/${aid}" data-to="read/${aid}" data-cmd-idx="${idx}" class="cmd-item" role="option">
          <div><b>${esc(term.charAt(0).toUpperCase() + term.slice(1))}</b><small>${esc(def)}</small></div>${arrowRight()}
        </a>`;
      });
      cmdResults.innerHTML = html;
      return;
    }

    const hits = searchLibrary(raw);
    let html = '';
    if (hits.terms.length) {
      html += '<div class="cmd-group">Thuật ngữ</div>';
      hits.terms.forEach(([term, [aid, def]]) => {
        const idx = cmdItems.length;
        cmdItems.push({ to: `read/${aid}` });
        html += `<a href="#read/${aid}" data-to="read/${aid}" data-cmd-idx="${idx}" class="cmd-item${idx === 0 ? ' active' : ''}" role="option">
          <div><b>${highlight(term.charAt(0).toUpperCase() + term.slice(1), raw)}</b><small>${highlight(def, raw)}</small></div>${arrowRight()}
        </a>`;
      });
    }
    if (hits.articles.length) {
      html += `<div class="cmd-group">Bài viết (${hits.articles.length})</div>`;
      hits.articles.forEach(a => {
        const t = getTopic(a.id);
        const idx = cmdItems.length;
        cmdItems.push({ to: `read/${a.id}` });
        html += `<a href="#read/${a.id}" data-to="read/${a.id}" data-cmd-idx="${idx}" class="cmd-item${idx === 0 ? ' active' : ''}" role="option">
          <div><b>${highlight(a.title, raw)}</b><small>${t.id} · ${esc(t.name)} — ${highlight(a.description, raw)}</small></div>${arrowRight()}
        </a>`;
      });
    }
    if (hits.authors.length) {
      html += '<div class="cmd-group">Tác giả (minh họa)</div>';
      hits.authors.forEach(([pid, p]) => {
        const idx = cmdItems.length;
        cmdItems.push({ to: `author/${pid}` });
        html += `<a href="#author/${pid}" data-to="author/${pid}" data-cmd-idx="${idx}" class="cmd-item${idx === 0 ? ' active' : ''}" role="option">
          <div><b>${highlight(p.name, raw)}</b><small>${esc(p.focus)}</small></div>${arrowRight()}
        </a>`;
      });
    }
    cmdResults.innerHTML = html || `<p class="cmd-empty">Không tìm thấy kết quả cho “${esc(raw)}”. Thử gõ không dấu như “do kiem”, “len men”.</p>`;
  }

  function openCmd() {
    closeSheet();
    closeMenu();
    closePop();
    cmdEl.classList.add('open');
    cmdEl.removeAttribute('inert');
    cmdEl.setAttribute('aria-hidden', 'false');
    cmdInput.value = '';
    renderCmdResults('');
    setTimeout(() => cmdInput.focus(), 40);
  }
  function closeCmd() {
    cmdEl.classList.remove('open');
    cmdEl.setAttribute('inert', '');
    cmdEl.setAttribute('aria-hidden', 'true');
  }
  function openSheet() {
    sheetEl.classList.add('open');
    sheetEl.removeAttribute('inert');
    sheetEl.setAttribute('aria-hidden', 'false');
    scrimEl.classList.add('open');
  }
  function closeSheet() {
    sheetEl.classList.remove('open');
    sheetEl.setAttribute('inert', '');
    sheetEl.setAttribute('aria-hidden', 'true');
    scrimEl.classList.remove('open');
  }
  function openMenu() {
    menuEl.classList.add('open');
    menuEl.removeAttribute('inert');
    menuEl.setAttribute('aria-hidden', 'false');
    renderTop();
  }
  function closeMenu() {
    if (!menuEl.classList.contains('open')) return;
    menuEl.classList.remove('open');
    menuEl.setAttribute('inert', '');
    menuEl.setAttribute('aria-hidden', 'true');
    renderTop();
  }
  function closePop() {
    if (popAnchor) { popAnchor.setAttribute('aria-expanded', 'false'); popAnchor = null; }
    popEl.hidden = true;
  }
  function openPop(btn, key) {
    if (popAnchor === btn && !popEl.hidden) { closePop(); return; }
    closePop();
    const [targetId, def] = GLOSSARY[key] || [];
    if (!targetId) return;
    popAnchor = btn;
    btn.setAttribute('aria-expanded', 'true');
    popEl.innerHTML = `<span class="eyebrow">Thuật ngữ</span>
      <h3>${esc(key === 'TDS' ? 'TDS' : key.charAt(0).toUpperCase() + key.slice(1))}</h3>
      <p>${esc(def)}</p>
      <div class="pop-foot">
        ${link('read/' + targetId, `Đọc bài gốc ${arrowRight()}`, 'link-u')}
        <button type="button" class="pop-close" data-close-pop>Đóng</button>
      </div>`;
    popEl.hidden = false;
    const rect = btn.getBoundingClientRect();
    const pw = popEl.offsetWidth || 340;
    const ph = popEl.offsetHeight || 190;
    const left = Math.max(16, Math.min(window.innerWidth - pw - 16, rect.left + rect.width / 2 - pw / 2));
    const preferBelow = rect.bottom + 12 + ph < window.innerHeight - 20;
    const top = preferBelow ? rect.bottom + 12 + window.scrollY : Math.max(16, rect.top - ph - 12 + window.scrollY);
    popEl.style.left = `${left}px`;
    popEl.style.top = `${top}px`;
  }

  // ── Scroll spy & auto-hiding chrome ─────────────────────────────────
  function updateScroll() {
    const y = window.scrollY || 0;
    topEl.classList.toggle('solid', y > 12);

    const reading = document.body.classList.contains('reading');
    if (reading && y > 140 && y > lastScrollY + 6) topEl.classList.add('away');
    else if (y < lastScrollY - 4 || y <= 140) topEl.classList.remove('away');
    lastScrollY = y;

    if (!reading || !articleSections.length) return;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.max(0, Math.min(1, y / maxScroll));
    progressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
    pillPctEl.textContent = `${Math.round(ratio * 100)}%`;

    let currentId = articleSections[0].id;
    const probe = y + window.innerHeight * 0.3;
    for (const sec of articleSections) {
      const el = document.getElementById(sec.id);
      if (el && el.offsetTop <= probe) currentId = sec.id;
    }
    railEl.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.dataset.jump === currentId));
    sheetEl.querySelectorAll('[data-jump]').forEach(b => b.classList.toggle('on', b.dataset.jump === currentId));
  }

  // ── Router ──────────────────────────────────────────────────────────
  function parseHash() {
    const h = (location.hash || '#home').slice(1);
    const [screen, ...rest] = h.split('/');
    const id = decodeURIComponent(rest.join('/'));
    const valid = ['home', 'topics', 'topic', 'series', 'glossary', 'team', 'author', 'saved', 'read'];
    return { screen: valid.includes(screen) ? screen : 'home', id };
  }

  function navigate(to) {
    closeCmd();
    closeMenu();
    closeSheet();
    closePop();
    if (location.hash === '#' + to) render();
    else location.hash = '#' + to;
  }

  function render() {
    route = parseHash();
    const reading = route.screen === 'read' && !!getArticle(route.id);
    document.body.classList.toggle('reading', reading);
    topEl.classList.remove('away');
    closePop();
    closeSheet();

    let html = '';
    if (route.screen === 'home') html = renderHome();
    else if (reading) html = renderArticle(getArticle(route.id));
    else if (route.screen === 'topics') html = renderTopics();
    else if (route.screen === 'topic') html = renderTopic(route.id);
    else if (route.screen === 'series') html = renderSeries();
    else if (route.screen === 'glossary') html = renderGlossary();
    else if (route.screen === 'team') html = renderTeam();
    else if (route.screen === 'author') html = renderAuthor(route.id);
    else if (route.screen === 'saved') html = renderSaved();
    else html = renderHome();

    app.classList.remove('enter');
    app.innerHTML = html;
    void app.offsetWidth;
    app.classList.add('enter');

    renderTop();
    renderColophon();
    if (reading) mountArticleChrome(getArticle(route.id));
    else unmountArticleChrome();

    window.scrollTo({ top: 0, behavior: 'instant' });
    lastScrollY = 0;
    updateScroll();
    announce(`Đã mở ${route.screen === 'read' ? getArticle(route.id)?.title : route.screen}`);
  }

  function toggleTheme() {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('tvcp-flagship-theme', next); } catch {}
    renderTop();
    renderColophon();
    const tBtn = sheetEl.querySelector('.opt-btn[data-toggle-theme]');
    if (tBtn) tBtn.textContent = isDark() ? 'Chuyển sang sáng' : 'Chuyển sang tối';
  }

  // ── Event delegation ────────────────────────────────────────────────
  document.addEventListener('click', e => {
    const navLink = e.target.closest('a[data-to]');
    if (navLink) {
      e.preventDefault();
      navigate(navLink.dataset.to);
      return;
    }
    if (e.target.closest('[data-open-cmd]')) { e.preventDefault(); openCmd(); return; }
    if (e.target.closest('[data-toggle-theme]')) { toggleTheme(); return; }
    if (e.target.closest('[data-toggle-menu]')) { menuEl.classList.contains('open') ? closeMenu() : openMenu(); return; }
    if (e.target.closest('[data-close-sheet]') || e.target === scrimEl) { closeSheet(); return; }
    if (e.target.closest('[data-close-pop]')) { closePop(); return; }
    if (e.target === cmdEl) { closeCmd(); return; }
    if (e.target.closest('[data-scroll-disc]')) {
      document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => document.getElementById('disc-input')?.focus(), 420);
      return;
    }
    if (e.target === pillEl || e.target.closest('#pill')) { openSheet(); return; }

    const jumpBtn = e.target.closest('[data-jump]');
    if (jumpBtn) {
      e.preventDefault();
      closeSheet();
      const target = document.getElementById(jumpBtn.dataset.jump);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const scaleBtn = e.target.closest('[data-scale]');
    if (scaleBtn) {
      const sc = scaleBtn.dataset.scale;
      if (sc === 'md') delete document.documentElement.dataset.scale;
      else document.documentElement.dataset.scale = sc;
      try { localStorage.setItem('tvcp-flagship-scale', sc); } catch {}
      sheetEl.querySelectorAll('[data-scale]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.scale === sc)));
      return;
    }

    const saveBtn = e.target.closest('[data-save]');
    if (saveBtn) {
      const id = saveBtn.dataset.save;
      savedSet.has(id) ? savedSet.delete(id) : savedSet.add(id);
      persistSaved();
      const on = savedSet.has(id);
      saveBtn.setAttribute('aria-pressed', String(on));
      const span = saveBtn.querySelector('span');
      if (span) span.textContent = on ? 'Đã lưu' : 'Lưu bài';
      renderColophon();
      return;
    }

    const termBtn = e.target.closest('.term[data-term]');
    if (termBtn) {
      e.stopPropagation();
      openPop(termBtn, termBtn.dataset.term);
      return;
    }

    const demandBtn = e.target.closest('[data-demand]');
    if (demandBtn) {
      const q = demandBtn.dataset.demand;
      activeDemandKey = activeDemandKey === q ? '' : q;
      activeDiscQuery = activeDemandKey;
      const inp = document.getElementById('disc-input');
      const clr = document.getElementById('disc-clear');
      const box = document.getElementById('disc-results');
      if (inp) inp.value = activeDiscQuery;
      if (clr) clr.hidden = !activeDiscQuery;
      app.querySelectorAll('[data-demand]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.demand === activeDemandKey)));
      if (box) box.innerHTML = renderDiscoveryResults(activeDiscQuery, activeDemandKey);
      return;
    }

    if (e.target.id === 'disc-clear') {
      activeDiscQuery = '';
      activeDemandKey = '';
      const inp = document.getElementById('disc-input');
      if (inp) { inp.value = ''; inp.focus(); }
      e.target.hidden = true;
      app.querySelectorAll('[data-demand]').forEach(b => b.setAttribute('aria-pressed', 'false'));
      const box = document.getElementById('disc-results');
      if (box) box.innerHTML = '';
      return;
    }

    const brewTab = e.target.closest('[data-brew-mode]');
    if (brewTab) {
      brewMode = brewTab.dataset.brewMode;
      brewDose = BREW_PRESETS[brewMode].doseDefault;
      brewRatio = BREW_PRESETS[brewMode].ratioDefault;
      const m = document.getElementById('brew-mount');
      if (m) m.innerHTML = renderBrewMarkup();
      return;
    }
    const roastBtn = e.target.closest('[data-brew-roast]');
    if (roastBtn) {
      brewRoast = roastBtn.dataset.brewRoast;
      const m = document.getElementById('brew-mount');
      if (m) m.innerHTML = renderBrewMarkup();
      return;
    }

    const plateSel = e.target.closest('[data-select-plate]');
    if (plateSel) {
      activePlate = plateSel.dataset.selectPlate;
      activePlateState = PLATES[activePlate].states[0][0];
      app.querySelectorAll('[data-select-plate]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.selectPlate === activePlate)));
      const stage = document.getElementById('lab-stage');
      const sum = document.getElementById('lab-summary');
      const lnk = document.getElementById('lab-link');
      if (stage) stage.innerHTML = renderPlate(activePlate, activePlateState);
      if (sum) sum.textContent = PLATES[activePlate].summary;
      if (lnk) lnk.innerHTML = link('read/' + PLATES[activePlate].article, `Đọc bài liên quan ${arrowRight()}`, 'link-u');
      return;
    }

    const stateBtn = e.target.closest('[data-plate-state]');
    if (stateBtn) {
      const plateEl = stateBtn.closest('.plate');
      if (!plateEl) return;
      const pk = plateEl.dataset.plate;
      const st = stateBtn.dataset.plateState;
      plateEl.dataset.state = st;
      if (plateEl.closest('#lab-stage')) activePlateState = st;
      plateEl.querySelectorAll('[data-plate-state]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.plateState === st)));
      const note = plateEl.querySelector('.plate-note');
      const match = PLATES[pk]?.states.find(s => s[0] === st);
      if (note && match) note.textContent = match[2];
      return;
    }

    if (!popEl.hidden && !e.target.closest('#pop')) closePop();
  });

  document.addEventListener('input', e => {
    if (e.target.id === 'disc-input') {
      activeDiscQuery = e.target.value;
      activeDemandKey = '';
      app.querySelectorAll('[data-demand]').forEach(b => b.setAttribute('aria-pressed', 'false'));
      const clr = document.getElementById('disc-clear');
      if (clr) clr.hidden = !activeDiscQuery;
      const box = document.getElementById('disc-results');
      if (box) box.innerHTML = renderDiscoveryResults(activeDiscQuery, '');
      return;
    }
    if (e.target.id === 'cmd-input') {
      renderCmdResults(e.target.value);
      return;
    }
    if (e.target.id === 'brew-dose' || e.target.id === 'brew-ratio') {
      const p = BREW_PRESETS[brewMode];
      if (e.target.id === 'brew-dose') brewDose = Number(e.target.value);
      else brewRatio = Number(e.target.value);
      const water = Math.round(brewDose * brewRatio);
      const pct = ((Number(e.target.value) - Number(e.target.min)) / (Number(e.target.max) - Number(e.target.min))) * 100;
      e.target.style.setProperty('--fill', `${pct}%`);
      const od = document.getElementById('out-dose');
      const or = document.getElementById('out-ratio');
      const ow = document.getElementById('out-water');
      const os = document.getElementById('out-steps');
      if (od) od.innerHTML = `${brewDose}<small>g</small>`;
      if (or) or.textContent = `1 : ${brewRatio.toFixed(brewRatio % 1 ? 1 : 0)}`;
      if (ow) ow.innerHTML = `${water}<small>${p.outUnit}</small>`;
      if (os) os.innerHTML = p.steps(brewDose, water, p.temp[brewRoast]).map(s => `<li><span>${esc(s)}</span></li>`).join('');
    }
  });

  // Hover/focus legend highlight on architectural SVG plates
  const setPlateHighlight = (li, on) => {
    const plate = li?.closest('.plate');
    if (!plate) return;
    const hl = li.dataset.hl;
    const layers = plate.querySelectorAll('[data-layer]');
    layers.forEach(g => {
      if (!on) { g.classList.remove('dim', 'lit'); return; }
      const dl = g.dataset.layer;
      const hit = hl === 'brix' ? dl.endsWith('brix') : dl === hl;
      g.classList.toggle('lit', hit);
      g.classList.toggle('dim', !hit);
    });
  };
  document.addEventListener('pointerover', e => { const li = e.target.closest('.legend li[data-hl]'); if (li) setPlateHighlight(li, true); });
  document.addEventListener('pointerout', e => { const li = e.target.closest('.legend li[data-hl]'); if (li) setPlateHighlight(li, false); });
  document.addEventListener('focusin', e => { const li = e.target.closest('.legend li[data-hl]'); if (li) setPlateHighlight(li, true); });
  document.addEventListener('focusout', e => { const li = e.target.closest('.legend li[data-hl]'); if (li) setPlateHighlight(li, false); });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    const inInput = /^(INPUT|TEXTAREA)$/.test(e.target.tagName);
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      cmdEl.classList.contains('open') ? closeCmd() : openCmd();
      return;
    }
    if (e.key === 'Escape') {
      if (cmdEl.classList.contains('open')) closeCmd();
      else if (sheetEl.classList.contains('open')) closeSheet();
      else if (!popEl.hidden) closePop();
      else if (menuEl.classList.contains('open')) closeMenu();
      return;
    }
    if (cmdEl.classList.contains('open')) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!cmdItems.length) return;
        cmdActiveIdx = (cmdActiveIdx + (e.key === 'ArrowDown' ? 1 : -1) + cmdItems.length) % cmdItems.length;
        cmdResults.querySelectorAll('.cmd-item').forEach((el, i) => {
          el.classList.toggle('active', i === cmdActiveIdx);
          if (i === cmdActiveIdx) el.scrollIntoView({ block: 'nearest' });
        });
      } else if (e.key === 'Enter' && cmdItems[cmdActiveIdx]) {
        e.preventDefault();
        navigate(cmdItems[cmdActiveIdx].to);
      }
      return;
    }
    if (inInput) return;
    if (e.key === '/') { e.preventDefault(); openCmd(); }
    else if (e.key.toLowerCase() === 'd') toggleTheme();
  });

  window.addEventListener('scroll', updateScroll, { passive: true });
  window.addEventListener('resize', closePop, { passive: true });
  window.addEventListener('hashchange', render);

  render();
})();
