(() => {
  'use strict';

  const { articles, series, topics } = JSON.parse(document.getElementById('content').textContent);
  const app = document.getElementById('app');
  const mastheadEl = document.getElementById('masthead');
  const drawerEl = document.getElementById('mobile-drawer');
  const progressWrap = document.getElementById('read-progress');
  const progressBar = progressWrap.querySelector('span');
  const cmdBackdrop = document.getElementById('cmd-backdrop');
  const cmdInput = document.getElementById('cmd-input');
  const cmdResults = document.getElementById('cmd-results');
  const liveStatus = document.getElementById('live-status');

  const LEAD_ID = 'so-che-thu-hoach';
  const SHORT_NAMES = [
    'Cây & giống', 'Canh tác', 'Thu hoạch', 'Sơ chế & lên men',
    'Phơi sấy & bảo quản', 'Rang cà phê', 'Nước & chiết xuất',
    'Pha chế', 'Cảm quan', 'Kinh tế & văn hóa'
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
    ['mua-ban-phan-hang', 'mua-ban-boi-canh-xuat-khau', 'mua-ban-mua-cho-muc-tieu-rang']
  ];
  topics.forEach((t, i) => Object.assign(t, { name: SHORT_NAMES[i], image: ART_KEY[i], ids: ASSIGNMENTS[i] }));

  // Sample editorial metadata (clearly labeled as demo co-authors)
  const PEOPLE = {
    an: {
      name: 'Hoài An', initials: 'HA', focus: 'Canh tác & thu hoạch',
      bio: 'Theo dõi cây từ lúc ra hoa đến khi hái quả, ghi nhận độ chín và cách phân loại tại vườn.',
      image: 'hill'
    },
    son: {
      name: 'Minh Sơn', initials: 'MS', focus: 'Sơ chế & lên men',
      bio: 'Ghi lại hành trình của từng lô quả từ lúc tiếp nhận đến khi sơ chế. Quan tâm đến cách đối chiếu nhật ký giữa các mẻ.',
      image: 'harvest'
    },
    ha: {
      name: 'Thanh Hà', initials: 'TH', focus: 'Cảm quan & chất lượng',
      bio: 'Đọc hồ sơ nguyên liệu, chuẩn bị mẫu và đối chiếu ghi chép ở vườn với kết quả thử nếm.',
      image: 'taste'
    }
  };

  const CREDITS = {
    [LEAD_ID]: {
      writers: ['an', 'son'], review: 'ha', level: 'Nhập môn',
      contributions: {
        an: 'Viết về độ chín và tình trạng quả khi thu hoạch.',
        son: 'Viết phần ghi mã lô, thời gian tiếp nhận và tình trạng nguyên liệu.',
        ha: 'Rà soát cách so sánh hai lô có chất lượng đầu vào khác nhau.'
      }
    },
    'canh-tac-re-la-hoa': { writers: ['an'], level: 'Nhập môn' },
    'so-che-qua-trinh-len-men': { writers: ['son'], review: 'ha', level: 'Trung cấp' },
    'so-che-nhiet-do-thoi-gian': { writers: ['son'], review: 'ha', level: 'Trung cấp' },
    'rang-truyen-nhiet': { writers: ['son'], level: 'Trung cấp' },
    'pha-che-do-kiem': { writers: ['ha'], level: 'Trung cấp' },
    'cam-quan-ty-le-cupping': { writers: ['ha'], level: 'Nhập môn' }
  };

  const GLOSSARY = {
    'lên men': ['so-che-qua-trinh-len-men', 'Trong sơ chế cà phê, vi sinh vật chuyển hóa đường trong quả và lớp chất nhầy. Muốn so sánh hai mẻ, hãy xem đồng thời thời gian và nhiệt độ.'],
    'mã lô': ['so-che-thu-hoach', 'Dấu hiệu nhận diện một lô cà phê để đối chiếu ghi chép giữa các khâu, từ lúc nhận quả tươi đến khi rang và thử nếm.'],
    'truyền nhiệt': ['rang-truyen-nhiet', 'Quá trình năng lượng nhiệt đi từ nơi nóng hơn tới nơi lạnh hơn thông qua dẫn nhiệt, đối lưu và bức xạ trong máy rang.'],
    'độ cứng': ['pha-che-do-cung', 'Chỉ tiêu liên quan đến hàm lượng ion canxi và magie trong nước pha, ảnh hưởng trực tiếp tới tương tác chiết xuất.'],
    'độ kiềm': ['pha-che-do-kiem', 'Khả năng trung hòa axit (đệm pH) của nước, thường gắn với bicarbonate. Hai nguồn nước có pH gần nhau vẫn có thể khác nhau mạnh về độ kiềm.'],
    'TDS': ['pha-che-tds-cua-nuoc', 'Tổng lượng chất rắn hòa tan trong nước hoặc dịch chiết. Chỉ số tổng này không cho biết cụ thể từng loại khoáng chất bên trong.'],
    'quang hợp': ['canh-tac-quang-hop', 'Quá trình lá cà phê dùng năng lượng ánh sáng để tổng hợp đường và vật chất nuôi quả.'],
    'hạt xanh': ['rang-hat-xanh', 'Nhân cà phê nhân sống đã tách vỏ trước khi đưa vào trống rang.']
  };
  const TERM_RE = new RegExp(Object.keys(GLOSSARY).join('|'), 'gi');
  const normTerm = w => w.toLowerCase() === 'tds' ? 'TDS' : w.toLowerCase();

  const CAPTIONS = {
    harvest: 'Thu hái chọn lọc quả cà phê chín đỏ trên cành',
    hill: 'Cảnh quan vùng trồng cà phê theo triền đồi',
    roast: 'Hạt cà phê trên khay làm nguội sau mẻ rang',
    water: 'Dòng nước rót trong thí nghiệm chiết xuất pha lọc',
    taste: 'Bàn thử nếm cảm quan với bát và thìa cupping chuẩn',
    plate: 'Minh họa thực vật học cành, hoa, quả và nhân Coffea'
  };

  // State
  const savedSet = new Set();
  try {
    JSON.parse(localStorage.getItem('tvcp-saved') || '[]').forEach(id => savedSet.add(id));
  } catch {}
  let route = { screen: 'home', id: '' };
  let activeTermPreview = 'độ kiềm';
  let scrollObserver = null;
  const trail = [];
  let visit = 0;

  // Helpers
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/đ/g, 'd');
  const nr = n => String(n).padStart(2, '0');
  const getArticle = id => articles.find(a => a.id === id);
  const getTopic = id => topics.find(t => t.ids.includes(id));
  const getSeries = id => series.find(s => s.articleIds.includes(id));
  const getParas = a => a.body.trim().split(/\r?\n\s*\r?\n/);
  const readMins = a => Math.max(2, Math.ceil(a.body.split(/\s+/).length / 180));
  const announce = msg => { liveStatus.textContent = msg; };

  const ICON = {
    search: '<circle cx="11" cy="11" r="7.2"/><path d="m16.5 16.5 4.8 4.8"/>',
    save: '<path d="M5 3.5h14v17.3L12 16l-7 4.8z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    upRight: '<path d="M7 17 17 7M7 7h10v10"/>',
    back: '<path d="M20 12H4m6 6-6-6 6-6"/>',
    chevDown: '<path d="m6 9 6 6 6-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'
  };
  const ico = (name, size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;

  const BRAND_SVG = `<svg class="brand-mark" viewBox="0 0 48 52" fill="currentColor" aria-hidden="true">
    <g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 48Q12 30 37 9M17 31Q21 24 36 29M26 20 24 7"/></g>
    <path d="M27 19C28 6 36 4 46 3c-3 6-5 16-19 16m-5 5C11 22 8 11 10 2c3 4 17 5 12 22m-6 8C1 31 4 21 0 17 9 17 16 22 16 32m8-9c8-9 19-5 24 0-11-1-13 8-24 0"/>
    <g stroke="var(--bg)" stroke-width="1.8"><ellipse cx="35" cy="36" rx="8" ry="8.8"/><ellipse cx="21" cy="40" rx="8.4" ry="9.2"/></g>
  </svg>`;

  const link = (to, label, cls = '', extra = '') => `<a href="#${to}" data-to="${to}" class="${cls}" ${extra}>${label}</a>`;
  const picture = key => `<span class="art ${key}" role="img" aria-label="${CAPTIONS[key] || ''}"></span>`;

  function saveBtn(id, label = '') {
    const on = savedSet.has(id);
    if (label) {
      return `<button type="button" class="btn-secondary" data-save="${id}" aria-pressed="${on}">${ico('save', 15)}<span>${on ? 'Đã lưu' : label}</span></button>`;
    }
    return `<button type="button" class="icon-btn" data-save="${id}" aria-pressed="${on}" aria-label="${on ? 'Bỏ lưu bài' : 'Lưu bài viết'}">${ico('save', 16)}</button>`;
  }

  function persistSaved() {
    try { localStorage.setItem('tvcp-saved', JSON.stringify([...savedSet])); } catch {}
  }

  function isDark() {
    return document.documentElement.dataset.theme === 'dark';
  }

  function renderMasthead() {
    const navItems = [
      ['home', 'Trang chủ'],
      ['topics', '10 Trụ cột'],
      ['series', 'Chuyên đề'],
      ['glossary', 'Từ điển'],
      ['team', 'Tác giả']
    ];
    const currentNav = route.screen === 'topic' ? 'topics' : route.screen === 'author' ? 'team' : route.screen;
    mastheadEl.innerHTML = `<div class="wrap mast-inner">
      ${link('home', `${BRAND_SVG}<span class="brand-name">Thư Viện <em>Cà Phê</em></span>`, 'brand')}
      <nav class="mast-nav" aria-label="Điều hướng chính">
        ${navItems.map(([k, txt]) => link(k, txt, '', currentNav === k ? 'aria-current="page"' : '')).join('')}
      </nav>
      <div class="mast-actions">
        <button type="button" class="search-trigger" data-open-search aria-label="Mở hộp tìm kiếm">
          ${ico('search', 15)}<span class="search-label">Tìm bài, thuật ngữ…</span><kbd>/</kbd>
        </button>
        <button type="button" class="icon-btn" data-toggle-theme aria-label="${isDark() ? 'Chuyển giao diện sáng' : 'Chuyển giao diện tối'}" title="Đổi giao diện Sáng/Tối (Phím D)">
          ${ico(isDark() ? 'sun' : 'moon', 16)}
        </button>
        ${link('saved', `${ico('save', 16)}<span class="badge-count">${savedSet.size || ''}</span>`, 'icon-btn', 'aria-label="Bài viết đã lưu"')}
        <button type="button" class="icon-btn menu-btn" data-toggle-drawer aria-expanded="${!drawerEl.hidden}" aria-label="Mở trình đơn">${ico(drawerEl.hidden ? 'menu' : 'close', 18)}</button>
      </div>
    </div>`;

    drawerEl.innerHTML = `<nav>
      ${navItems.map(([k, txt]) => link(k, `<span>${txt}</span>${ico('arrow', 16)}`)).join('')}
      ${link('saved', `<span>Bài đã lưu (${savedSet.size})</span>${ico('arrow', 16)}`)}
    </nav>
    <p class="drawer-meta">Prototype Monograph v2 · Tạp chí khoa học &amp; Sách chuyên khảo cà phê tiếng Việt.</p>`;
  }

  // Extract structured takeaways cleanly from article sections & description
  function buildTakeaways(a) {
    const paras = getParas(a).filter(p => !p.startsWith('## '));
    const items = [a.description];
    if (paras[0]) items.push(paras[0].split(/(?<=[.?])\s+/)[0]);
    if (paras[2]) items.push(paras[2].split(/(?<=[.?])\s+/)[0]);
    else if (paras[1]) items.push(paras[1].split(/(?<=[.?])\s+/)[0]);
    return [...new Set(items)].slice(0, 3);
  }

  function backlinksFor(id) {
    const ownedTerms = Object.keys(GLOSSARY).filter(k => GLOSSARY[k][0] === id);
    if (!ownedTerms.length) return [];
    return articles.filter(other => other.id !== id && getParas(other).some(block =>
      !block.startsWith('## ') && (block.match(TERM_RE) || []).some(w => ownedTerms.includes(normTerm(w)))
    ));
  }

  // =========================================================================
  // VIEW 1: HOMEPAGE (Quanta Magazine × Works in Progress Broadsheet)
  // =========================================================================
  function renderHome() {
    const lead = getArticle(LEAD_ID);
    const leadTopic = getTopic(LEAD_ID);
    const leadCredit = CREDITS[LEAD_ID];
    const dispatchIds = ['pha-che-do-kiem', 'rang-truyen-nhiet', 'so-che-nhiet-do-thoi-gian', 'cam-quan-vi-va-huong'];
    const previewKeys = ['độ kiềm', 'TDS', 'lên men', 'truyền nhiệt', 'mã lô', 'hạt xanh'];
    const [prevId, prevDef] = GLOSSARY[activeTermPreview] || GLOSSARY['độ kiềm'];

    return `
      <div class="issue-strip">
        <div class="wrap issue-strip-inner">
          <span><strong>Ấn phẩm Tri thức Cà Phê</strong> · Tạp chí khoa học &amp; chuyên khảo mở</span>
          <span>10 trụ cột · ${series.length} chuyên đề · ${articles.length} bài mẫu kiểm chứng</span>
        </div>
      </div>

      <section class="wrap broadsheet" aria-label="Bài tiêu điểm">
        <article class="lead-card">
          ${link('read/' + LEAD_ID, `<div class="media-frame lead-media">
            <span class="lead-media-badge">Chuyên khảo tiêu điểm · ${leadTopic.id}</span>
            ${picture('harvest')}
          </div>`)}
          <div class="rubric">${leadTopic.name} · ${readMins(lead)} phút đọc</div>
          <h1>${link('read/' + LEAD_ID, 'Sơ chế bắt đầu từ lúc <em>thu hoạch</em>')}</h1>
          <p class="lead-deck">Cùng một quy trình lên men hay phơi sấy, vì sao hai lô cà phê vẫn cho kết quả hoàn toàn khác nhau? Mọi so sánh đáng tin đều bắt đầu từ độ chín và nhật ký nguyên liệu đầu vào.</p>
          <div class="lead-meta">
            <span class="lead-authors">
              <span>Đồng tác giả:</span>
              ${leadCredit.writers.map(w => link('author/' + w, PEOPLE[w].name)).join('<span>&amp;</span>')}
            </span>
            <span class="pill accent">${ico('check', 12)} Rà soát: ${PEOPLE[leadCredit.review].name}</span>
            <span class="pill">Hồ sơ minh họa</span>
          </div>
          <div class="lead-actions">
            ${link('read/' + LEAD_ID, `Đọc chuyên khảo ${ico('arrow', 16)}`, 'btn-primary')}
            ${saveBtn(LEAD_ID, 'Lưu đọc sau')}
          </div>
        </article>

        <aside class="dispatch-rail" aria-label="Đọc nhanh trong số này">
          <div class="dispatch-head">
            <span class="rubric">Đọc ngay trong số này</span>
            ${link('topics', `Tất cả ${articles.length} bài ${ico('arrow', 14)}`, 'text-link')}
          </div>
          <div class="dispatch-list">
            ${dispatchIds.map((id, idx) => {
              const a = getArticle(id), t = getTopic(id), cr = CREDITS[id];
              return link('read/' + id, `
                <span class="dispatch-num">${nr(idx + 1)}</span>
                <div>
                  <span class="rubric muted">${t.id} · ${t.name}</span>
                  <h3>${esc(a.title)}</h3>
                  <p>${esc(a.description)}</p>
                  <div class="dispatch-foot">
                    <span>${readMins(a)} phút đọc</span>
                    <span>·</span>
                    <span>${cr?.level || 'Nhập môn'}</span>
                    <span>·</span>
                    <span>${a.sources.length} nguồn</span>
                  </div>
                </div>
              `, 'dispatch-item');
            }).join('')}
          </div>

          <div class="glossary-strip">
            <div class="glossary-strip-head">
              <span class="rubric">Tra nhanh thuật ngữ</span>
              ${link('glossary', `Mở từ điển ${ico('arrow', 13)}`, 'text-link')}
            </div>
            <div class="chip-row">
              ${previewKeys.map(k => `<button type="button" class="term-chip" data-preview-term="${k}" aria-expanded="${k === activeTermPreview}">${k}</button>`).join('')}
            </div>
            <div id="home-term-preview" class="term-preview-box">
              <strong>${esc(activeTermPreview.charAt(0).toUpperCase() + activeTermPreview.slice(1))}</strong>
              <span>${esc(prevDef)}</span>
              <div>${link('read/' + prevId, `Đọc bài đầy đủ: ${esc(getArticle(prevId).title)} ${ico('arrow', 13)}`, 'text-link')}</div>
            </div>
          </div>
        </aside>
      </section>

      <section class="home-section tinted" aria-labelledby="pillars-heading">
        <div class="wrap">
          <div class="section-bar">
            <div>
              <span class="rubric">Bản đồ toàn chuỗi</span>
              <h2 id="pillars-heading">10 Trụ cột tri thức — Từ cây đến tách</h2>
              <p>Tổ chức theo cấu trúc môn học thay vì dòng thời gian blog; mỗi khái niệm có một bài gốc duy nhất.</p>
            </div>
            ${link('topics', `Xem bản đồ chi tiết ${ico('arrow', 15)}`, 'text-link')}
          </div>
          <div class="pillar-grid">
            ${topics.map(t => {
              const inner = `
                <div class="pillar-top">
                  <span class="pillar-id">${t.id}</span>
                  ${t.ids.length ? ico('upRight', 15) : '<span class="pill">Đang biên soạn</span>'}
                </div>
                <div>
                  <h3>${esc(t.name)}</h3>
                  <div class="pillar-count">${t.ids.length ? `${t.ids.length} bài mẫu sẵn sàng` : 'Chờ thẩm định nguồn'}</div>
                </div>`;
              return t.ids.length
                ? link('topic/' + t.id, inner, 'pillar-card')
                : `<div class="pillar-card pending">${inner}</div>`;
            }).join('')}
          </div>
        </div>
      </section>

      <section class="home-section" aria-labelledby="series-heading">
        <div class="wrap">
          <div class="section-bar">
            <div>
              <span class="rubric">Học có lộ trình</span>
              <h2 id="series-heading">Chuyên đề đọc theo tập</h2>
              <p>Mỗi chuyên đề nối 3 chương liền mạch — giúp người mới nắm nền tảng mà không bị lạc giữa hàng trăm bài lẻ.</p>
            </div>
            ${link('series', `Xem cả ${series.length} tập ${ico('arrow', 15)}`, 'text-link')}
          </div>
          <div class="volumes-grid">
            ${series.slice(0, 3).map((s, idx) => `
              <article class="volume-card">
                <span class="rubric warm">Tập ${nr(idx + 1)} · ${s.articleIds.length} chương</span>
                <h3>${esc(s.title)}</h3>
                <ol class="volume-chapters">
                  ${s.articleIds.map((aid, ci) => `<li><span>${nr(ci + 1)}</span>${link('read/' + aid, esc(getArticle(aid).title))}</li>`).join('')}
                </ol>
                <div class="volume-foot">
                  <span class="pill">${s.articleIds.reduce((sum, aid) => sum + readMins(getArticle(aid)), 0)} phút tổng</span>
                  ${link('read/' + s.articleIds[0], `Đọc từ Bài 01 ${ico('arrow', 14)}`, 'text-link')}
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="home-section tinted" aria-labelledby="figures-heading">
        <div class="wrap">
          <div class="section-bar">
            <div>
              <span class="rubric">Trực quan hóa cơ chế</span>
              <h2 id="figures-heading">Sơ đồ khoa học trong chuyên khảo</h2>
              <p>Mọi sơ đồ được dựng bằng vector sạch, thích ứng Sáng/Tối và phân tách rõ mô hình nguyên lý khỏi ngưỡng số liệu địa phương.</p>
            </div>
          </div>
          <div class="figures-grid">
            <article class="figure-showcase">
              <span class="rubric">${DIAGRAMS['cherry-anatomy'].code}</span>
              <h3>${DIAGRAMS['cherry-anatomy'].title}</h3>
              <div class="sci-figure-canvas">${DIAGRAMS['cherry-anatomy'].svg}</div>
              <p>${DIAGRAMS['cherry-anatomy'].caption}</p>
              ${link('read/so-che-thu-hoach', `Đọc trong bài: Sơ chế bắt đầu từ lúc thu hoạch ${ico('arrow', 14)}`, 'text-link')}
            </article>
            <article class="figure-showcase">
              <span class="rubric">${DIAGRAMS['fermentation-matrix'].code}</span>
              <h3>${DIAGRAMS['fermentation-matrix'].title}</h3>
              <div class="sci-figure-canvas">${DIAGRAMS['fermentation-matrix'].svg}</div>
              <p>${DIAGRAMS['fermentation-matrix'].caption}</p>
              ${link('read/so-che-nhiet-do-thoi-gian', `Đọc trong bài: Thời gian lên men & nhiệt độ ${ico('arrow', 14)}`, 'text-link')}
            </article>
          </div>
        </div>
      </section>

      <section class="home-section" aria-labelledby="team-heading">
        <div class="wrap">
          <div class="section-bar">
            <div>
              <span class="rubric">Mô hình đồng tác giả</span>
              <h2 id="team-heading">Cùng viết, rà soát độc lập và ghi rõ đóng góp</h2>
              <p>Nông dân, người sơ chế, thợ rang và chuyên gia cảm quan có thể đồng đứng tên trên cùng một bài — tách bạch người viết với người thẩm định.</p>
            </div>
            ${link('team', `Tham gia viết bài ${ico('arrow', 15)}`, 'text-link')}
          </div>
          <div class="authors-grid">
            ${Object.entries(PEOPLE).map(([pid, p]) => link('author/' + pid, `
              <div class="author-top">
                <div class="avatar">${p.initials}</div>
                <div>
                  <h3>${p.name}</h3>
                  <div class="author-role">${p.focus}</div>
                </div>
              </div>
              <p>${p.bio}</p>
              <span class="text-link">Xem hồ sơ &amp; bài đóng góp ${ico('arrow', 13)}</span>
            `, 'author-card')).join('')}
          </div>
        </div>
      </section>
    `;
  }

  // =========================================================================
  // VIEW 2: 3-COLUMN MONOGRAPH READING PAGE
  // =========================================================================
  function renderArticle(a) {
    const t = getTopic(a.id);
    const s = getSeries(a.id);
    const idxInSeries = s ? s.articleIds.indexOf(a.id) : -1;
    const prevId = idxInSeries > 0 ? s.articleIds[idxInSeries - 1] : null;
    const nextId = s && idxInSeries < s.articleIds.length - 1 ? s.articleIds[idxInSeries + 1] : null;
    const cr = CREDITS[a.id];
    const scale = document.documentElement.dataset.scale || 'md';

    // Parse body into headings (for TOC), prose paragraphs with inline glossary triggers, and sidenotes list
    const headings = [];
    const sidenotes = [];
    const seenTerms = new Set();
    const letters = 'abcdefghijkl';

    const blocksHtml = getParas(a).map((block, bi) => {
      if (block.startsWith('## ')) {
        const text = block.slice(3).trim();
        const hid = 'sec-' + (headings.length + 1);
        headings.push({ id: hid, text });
        return `<h2 id="${hid}">${esc(text)}</h2>`;
      }
      const htmlText = esc(block).replace(TERM_RE, word => {
        const key = normTerm(word);
        if (GLOSSARY[key][0] === a.id || seenTerms.has(key)) return word;
        seenTerms.add(key);
        const tag = letters[sidenotes.length] || String(sidenotes.length + 1);
        sidenotes.push({ key, tag, label: word, targetId: GLOSSARY[key][0], def: GLOSSARY[key][1] });
        return `<button type="button" class="term-btn" data-term="${key}" data-sidenote="${tag}" aria-expanded="false">${word}<sup class="term-sup">${tag}</sup></button>`;
      });
      return `<p>${htmlText}</p>`;
    });

    // Inject scientific diagram right after the first H2 section's intro paragraph when available
    const diagramKey = ARTICLE_DIAGRAM[a.id];
    if (diagramKey) {
      const insertAt = Math.min(blocksHtml.length, 3);
      blocksHtml.splice(insertAt, 0, renderDiagramFigure(diagramKey));
    }

    const backlinks = backlinksFor(a.id);
    const takeaways = buildTakeaways(a);

    const tocLinks = [
      ...headings.map(h => `<li><a href="#${h.id}" data-toc-link="${h.id}">${esc(h.text)}</a></li>`),
      `<li><a href="#sec-sources" data-toc-link="sec-sources">Nguồn đối chiếu (${a.sources.length})</a></li>`
    ].join('');

    const seriesLinks = s ? s.articleIds.map((aid, ci) =>
      `<li>${link('read/' + aid, `<span>${nr(ci + 1)}</span><div>${esc(getArticle(aid).title)}</div>`, '', aid === a.id ? 'aria-current="page"' : '')}</li>`
    ).join('') : '';

    return `
      <div class="mobile-readbar">
        <div class="wrap mobile-readbar-inner">
          <button type="button" class="mobile-toc-btn" data-toggle-mtoc aria-expanded="false">
            ${ico('list', 15)}<span id="mobile-sec-label">Mục lục &amp; Chuỗi bài</span>${ico('chevDown', 14)}
          </button>
          <div class="scale-group" role="group" aria-label="Cỡ chữ đọc">
            <button type="button" data-scale="sm" aria-pressed="${scale === 'sm'}">A−</button>
            <button type="button" data-scale="md" aria-pressed="${scale === 'md'}">A</button>
            <button type="button" data-scale="lg" aria-pressed="${scale === 'lg'}">A+</button>
          </div>
        </div>
        <div id="mobile-toc-panel" class="mobile-toc-panel" hidden>
          <div class="wrap">
            <div class="rail-block" style="margin-bottom:18px">
              <h4>Trong bài viết này</h4>
              <ul class="toc-list">${tocLinks}</ul>
            </div>
            ${s ? `<div class="rail-block"><h4>Chuỗi: ${esc(s.title)}</h4><ul class="series-rail">${seriesLinks}</ul></div>` : ''}
          </div>
        </div>
      </div>

      <header class="article-header">
        <div class="wrap article-header-inner">
          <div class="breadcrumb">
            ${link('home', 'Trang chủ')}<span>/</span>
            ${link('topic/' + t.id, `${t.id} · ${t.name}`)}
            ${s ? `<span>/</span><span>${esc(s.title)} · Bài ${nr(idxInSeries + 1)}</span>` : ''}
          </div>
          <div class="rubric">${t.id} · ${t.name} &nbsp;·&nbsp; ${cr?.level || 'Nhập môn'} &nbsp;·&nbsp; ${readMins(a)} phút đọc</div>
          <h1>${esc(a.title)}</h1>
          <p class="article-subtitle">${esc(a.description)}</p>

          <div class="article-meta-bar">
            <div class="meta-people">
              ${cr ? `
                <div class="meta-people-group">
                  <span class="meta-label">${cr.writers.length > 1 ? 'Đồng tác giả' : 'Tác giả'}</span>
                  <span>${cr.writers.map(w => link('author/' + w, PEOPLE[w].name)).join(' &amp; ')}</span>
                </div>
                ${cr.review ? `<div class="meta-people-group"><span class="meta-label">Rà soát</span><span>${link('author/' + cr.review, PEOPLE[cr.review].name)}</span></div>` : ''}
                <span class="pill">Hồ sơ minh họa</span>
              ` : `
                <div class="meta-people-group">
                  <span class="meta-label">Biên soạn</span>
                  <span>Ban biên tập Thư Viện Cà Phê · Đang chờ gán đồng tác giả</span>
                </div>
              `}
            </div>
            <div class="meta-controls">
              <div class="scale-group" role="group" aria-label="Cỡ chữ đọc">
                <button type="button" data-scale="sm" aria-pressed="${scale === 'sm'}" title="Chữ nhỏ">A−</button>
                <button type="button" data-scale="md" aria-pressed="${scale === 'md'}" title="Chữ tiêu chuẩn">A</button>
                <button type="button" data-scale="lg" aria-pressed="${scale === 'lg'}" title="Chữ lớn">A+</button>
              </div>
              ${saveBtn(a.id, 'Lưu bài')}
            </div>
          </div>

          ${cr?.contributions ? `
            <details class="contrib-details">
              <summary>Ai đóng góp phần nào trong bài này? ${ico('chevDown', 14)}</summary>
              <div class="contrib-body">
                ${Object.entries(cr.contributions).map(([k, desc]) => `<p><strong>${PEOPLE[k].name}</strong> (${k === cr.review ? 'Rà soát chuyên môn' : 'Đồng tác giả'}): ${desc}</p>`).join('')}
              </div>
            </details>
          ` : ''}
        </div>
      </header>

      <div class="wrap monograph-grid">
        <aside class="rail-left" aria-label="Mục lục và chuỗi bài">
          <div class="rail-block">
            <h4>Mục lục bài viết</h4>
            <ul class="toc-list">${tocLinks}</ul>
          </div>
          ${s ? `
            <div class="rail-block">
              <h4>Chuỗi: ${esc(s.title)}</h4>
              <ul class="series-rail">${seriesLinks}</ul>
            </div>
          ` : ''}
        </aside>

        <article class="essay-column">
          <aside class="takeaway-box" aria-label="Tóm tắt nhanh">
            <div class="rubric">Tóm tắt nhanh 30 giây</div>
            <ul>${takeaways.map(item => `<li>${esc(item)}</li>`).join('')}</ul>
          </aside>

          <figure class="essay-hero-fig">
            <div class="media-frame">${picture(t.image)}</div>
            <figcaption><strong>Hình 01.</strong><span>${CAPTIONS[t.image]} · Ảnh minh họa bố cục chuyên khảo.</span></figcaption>
          </figure>

          <div class="prose" id="essay-prose">
            ${blocksHtml.join('\n')}
          </div>

          <aside class="scope-callout">
            <strong>Phạm vi áp dụng &amp; nguyên tắc kiểm chứng</strong>
            Nội dung mẫu từ kho dữ liệu nhập môn; trước khi xuất bản chính thức cần đối chiếu từng nhận định định lượng về tài liệu gốc, ghi rõ loài (Arabica / Canephora), điều kiện thử nghiệm và người rà soát.
          </aside>

          <section id="sec-sources" class="citations-box">
            <h3>Nguồn tham khảo đối chiếu</h3>
            <div class="citations-list">
              ${a.sources.map((src, si) => `
                <a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">
                  <span class="cite-num">[${nr(si + 1)}]</span>
                  <div><strong>${esc(src.title)}</strong><small>${esc(src.course)}</small></div>
                  ${ico('upRight', 15)}
                </a>
              `).join('')}
            </div>
          </section>

          ${backlinks.length ? `
            <section class="backlinks-box" aria-label="Liên kết ngược trong thư viện">
              <div class="rubric">Liên kết ngược · Bài có nhắc đến khái niệm này</div>
              <div class="backlink-items">
                ${backlinks.map(b => link('read/' + b.id, `${esc(b.title)} ${ico('upRight', 13)}`, 'backlink-pill')).join('')}
              </div>
            </section>
          ` : ''}

          <nav class="pager-grid" aria-label="Chuyển chương trong chuyên đề">
            ${prevId ? link('read/' + prevId, `<span class="rubric muted">← Bài trước</span><strong>${esc(getArticle(prevId).title)}</strong>`, 'pager-card') : '<div></div>'}
            ${nextId ? link('read/' + nextId, `<span class="rubric">Đọc tiếp trong chuỗi →</span><strong>${esc(getArticle(nextId).title)}</strong>`, 'pager-card next') : link('series', `<span class="rubric">Hoàn thành chuỗi →</span><strong>Khám phá chuyên đề tiếp theo</strong>`, 'pager-card next')}
          </nav>
        </article>

        <aside class="rail-right" aria-label="Chú giải bên lề">
          ${sidenotes.length ? `
            <div class="rail-block">
              <h4>Chú giải thuật ngữ bên lề</h4>
              <div style="display:flex;flex-direction:column;gap:12px;">
                ${sidenotes.map(sn => `
                  <div class="sidenote-card" id="sidenote-${sn.tag}" data-sidenote-card="${sn.tag}">
                    <div class="sidenote-head">
                      <span class="sidenote-tag">[${sn.tag}]</span>
                      <strong>${esc(sn.label)}</strong>
                    </div>
                    <p>${esc(sn.def)}</p>
                    ${link('read/' + sn.targetId, `Đọc bài gốc ${ico('arrow', 13)}`, 'text-link')}
                  </div>
                `).join('')}
              </div>
            </div>
          ` : `
            <div class="sidenote-card">
              <div class="sidenote-head"><strong>Ghi chú biên tập</strong></div>
              <p>Bấm bất kỳ thuật ngữ có gạch chấm trong văn bản để xem giải nghĩa nhanh mà không rời mạch đọc.</p>
            </div>
          `}

          ${backlinks.length ? `
            <div class="sidenote-card">
              <div class="sidenote-head"><strong>Mạng liên kết (${backlinks.length})</strong></div>
              <p style="margin-bottom:8px;">Các bài khác trong thư viện đang dẫn chéo về khái niệm này:</p>
              ${backlinks.map(b => `<div style="margin-top:5px;">${link('read/' + b.id, `↗ ${esc(b.title)}`, 'text-link')}</div>`).join('')}
            </div>
          ` : ''}
        </aside>
      </div>
    `;
  }

  // =========================================================================
  // SECONDARY VIEWS: Topics, Single Topic, Series, Glossary, Team, Author, Saved
  // =========================================================================
  function renderArticleRows(ids, numbered = false) {
    return `<div class="article-list">${ids.map((id, i) => {
      const a = getArticle(id), t = getTopic(id), cr = CREDITS[id];
      return link('read/' + id, `
        <span class="article-row-num">${numbered ? nr(i + 1) : t.id}</span>
        <div>
          <span class="rubric muted">${t.name}</span>
          <h3>${esc(a.title)}</h3>
          <p>${esc(a.description)}</p>
          <div class="article-row-meta">
            <span>${readMins(a)} phút đọc</span>
            <span>·</span>
            <span>${cr?.level || 'Nhập môn'}</span>
            <span>·</span>
            <span>${a.sources.length} nguồn tham khảo</span>
            ${cr ? `<span>· ${cr.writers.map(w => PEOPLE[w].name).join(' & ')}</span>` : ''}
          </div>
        </div>
        <span class="row-arrow">${ico('upRight', 18)}</span>
      `, 'article-row');
    }).join('')}</div>`;
  }

  function renderTopicsIndex() {
    return `<section class="wrap page-shell">
      <div class="page-header">
        <div class="rubric">Hệ thống phân loại · 10 trụ cột</div>
        <h1>Từ cây cà phê đến tách thành phẩm</h1>
        <p>Mỗi trụ cột tập hợp bài viết nền tảng, cơ chế khoa học và hướng dẫn thực hành — thiết kế mở rộng tới hàng nghìn bài mà không rối mục lục.</p>
      </div>
      <div class="pillar-grid" style="margin-bottom:44px;">
        ${topics.map(t => {
          const inner = `
            <div class="pillar-top">
              <span class="pillar-id">${t.id}</span>
              ${t.ids.length ? ico('upRight', 15) : '<span class="pill">Chưa có bài</span>'}
            </div>
            <div>
              <h3>${esc(t.name)}</h3>
              <div class="pillar-count">${t.ids.length ? `${t.ids.length} bài viết` : 'Sẽ mở trong đợt pilot'}</div>
            </div>`;
          return t.ids.length ? link('topic/' + t.id, inner, 'pillar-card') : `<div class="pillar-card pending">${inner}</div>`;
        }).join('')}
      </div>
      <div class="section-bar"><div><h2>Tất cả ${articles.length} bài mẫu hiện có</h2></div></div>
      ${renderArticleRows(articles.map(a => a.id))}
    </section>`;
  }

  function renderTopicDetail(tid) {
    const t = topics.find(x => x.id === tid) || topics[0];
    return `<section class="wrap page-shell">
      <div class="breadcrumb">${link('home', 'Trang chủ')}<span>/</span>${link('topics', '10 Trụ cột')}<span>/</span><span>${t.id}</span></div>
      <div class="page-header">
        <div class="rubric">Trụ cột ${t.id}</div>
        <h1>${esc(t.title)}</h1>
        <p>${t.subtopics.length ? 'Các nhánh con quy hoạch: ' + t.subtopics.slice(0, 6).join(' · ') + '.' : ''}</p>
      </div>
      ${t.ids.length ? renderArticleRows(t.ids, true) : '<p>Trụ cột này đang chờ thẩm định tài liệu gốc trước khi xuất bản bài đầu tiên.</p>'}
    </section>`;
  }

  function renderSeriesPage() {
    return `<section class="wrap page-shell">
      <div class="page-header">
        <div class="rubric">Chuyên đề học có hệ thống</div>
        <h1>${series.length} Tập chuyên khảo nền tảng</h1>
        <p>Đọc tuần tự từng chương để nắm trọn bức tranh từ nguyên liệu, sơ chế, rang, nước pha, cảm quan tới thương mại.</p>
      </div>
      <div class="volumes-grid">
        ${series.map((s, idx) => `
          <article class="volume-card">
            <span class="rubric warm">Tập ${nr(idx + 1)} · ${s.articleIds.length} chương</span>
            <h3>${esc(s.title)}</h3>
            <ol class="volume-chapters">
              ${s.articleIds.map((aid, ci) => `<li><span>${nr(ci + 1)}</span>${link('read/' + aid, esc(getArticle(aid).title))}</li>`).join('')}
            </ol>
            <div class="volume-foot">
              <span class="pill">${s.articleIds.reduce((sum, aid) => sum + readMins(getArticle(aid)), 0)} phút</span>
              ${link('read/' + s.articleIds[0], `Bắt đầu đọc ${ico('arrow', 14)}`, 'text-link')}
            </div>
          </article>
        `).join('')}
      </div>
    </section>`;
  }

  function renderGlossaryPage() {
    return `<section class="wrap page-shell">
      <div class="page-header">
        <div class="rubric">Từ điển thuật ngữ cà phê</div>
        <h1>Hiểu đúng khái niệm trước khi tranh luận</h1>
        <p>Mỗi mục từ nối trực tiếp tới bài chuyên khảo gốc và các bài có nhắc tới khái niệm đó — học hỏi ưu điểm liên kết thuật ngữ chặt chẽ của PrimeCoffee và Obsidian.</p>
      </div>
      <div class="glossary-grid">
        ${Object.entries(GLOSSARY).map(([term, [targetId, def]]) => {
          const refs = backlinksFor(targetId);
          return `<article class="glossary-card">
            <span class="rubric muted">${getTopic(targetId).id} · ${getTopic(targetId).name}</span>
            <h3>${esc(term.charAt(0).toUpperCase() + term.slice(1))}</h3>
            <p>${esc(def)}</p>
            <div class="glossary-card-foot">
              ${link('read/' + targetId, `Bài gốc: ${esc(getArticle(targetId).title)} ${ico('arrow', 13)}`, 'text-link')}
              <span class="pill">${refs.length} bài nhắc đến</span>
            </div>
          </article>`;
        }).join('')}
      </div>
    </section>`;
  }

  function renderTeamPage() {
    return `<section class="wrap page-shell">
      <div class="page-header">
        <div class="rubric">Cộng tác &amp; Đồng tác giả · Hồ sơ minh họa</div>
        <h1>Mạng lưới người làm nghề cùng viết</h1>
        <p>Một bài viết chất lượng về cà phê hiếm khi chỉ đến từ một góc nhìn. Chúng tôi tách rõ từng đồng tác giả, phần việc họ phụ trách và chuyên gia rà soát độc lập.</p>
      </div>
      <div class="authors-grid">
        ${Object.entries(PEOPLE).map(([pid, p]) => {
          const wCount = Object.values(CREDITS).filter(c => c.writers.includes(pid)).length;
          const rCount = Object.values(CREDITS).filter(c => c.review === pid).length;
          return link('author/' + pid, `
            <div class="author-top">
              <div class="avatar">${p.initials}</div>
              <div><h3>${p.name}</h3><div class="author-role">${p.focus}</div></div>
            </div>
            <p>${p.bio}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <span class="pill">${wCount} bài viết</span>
              ${rCount ? `<span class="pill accent">${rCount} bài rà soát</span>` : ''}
            </div>
          `, 'author-card');
        }).join('')}
      </div>
      <div class="pitch-box">
        <span class="rubric">Cộng tác viết bài</span>
        <h2>Đề xuất một chuyên khảo mới cùng Thư Viện Cà Phê</h2>
        <p>Bạn có thể viết độc lập hoặc ghép nhóm với người ở công đoạn khác (ví dụ người trồng + người sơ chế + cupper). Nhóm viết thống nhất câu hỏi nghiên cứu, nguồn đối chiếu và thứ tự đứng tên trước khi ban biên tập rà soát và duyệt đăng.</p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:6px;">
          ${link('read/' + LEAD_ID, `Xem mẫu bài đồng tác giả ${ico('arrow', 15)}`, 'btn-primary')}
          <a class="btn-secondary" href="data:text/markdown;charset=utf-8,${encodeURIComponent(document.getElementById('pitch').textContent)}" download="de-xuat-bai-viet.md">Tải mẫu đề xuất (.md) ${ico('arrow', 14)}</a>
        </div>
      </div>
    </section>`;
  }

  function renderAuthorDetail(pid) {
    const p = PEOPLE[pid] || PEOPLE.an;
    const wrote = Object.keys(CREDITS).filter(id => CREDITS[id].writers.includes(pid));
    const reviewed = Object.keys(CREDITS).filter(id => CREDITS[id].review === pid);
    return `<section class="wrap page-shell">
      <div class="breadcrumb">${link('home', 'Trang chủ')}<span>/</span>${link('team', 'Tác giả')}<span>/</span><span>${p.name}</span></div>
      <div class="page-header">
        <div class="author-top" style="margin-bottom:14px;">
          <div class="avatar" style="width:60px;height:60px;font-size:22px;">${p.initials}</div>
          <div><div class="rubric">Hồ sơ minh họa</div><h1 style="margin:4px 0 2px;">${p.name}</h1><div class="author-role">${p.focus}</div></div>
        </div>
        <p>${p.bio}</p>
      </div>
      ${wrote.length ? `<div class="section-bar"><div><h2>Bài tham gia viết (${wrote.length})</h2></div></div>${renderArticleRows(wrote)}` : ''}
      ${reviewed.length ? `<div class="section-bar" style="margin-top:42px;"><div><h2>Bài rà soát chuyên môn (${reviewed.length})</h2></div></div>${renderArticleRows(reviewed)}` : ''}
    </section>`;
  }

  function renderSavedPage() {
    const list = [...savedSet].filter(id => getArticle(id));
    return `<section class="wrap page-shell">
      <div class="page-header">
        <div class="rubric">Danh sách đọc cá nhân</div>
        <h1>Bài viết đã lưu (${list.length})</h1>
        <p>Lưu ngay trên trình duyệt của bạn để mở đọc lại bất cứ lúc nào.</p>
      </div>
      ${list.length ? renderArticleRows(list) : `<p style="margin-bottom:18px;color:var(--ink-2);">Chưa có bài nào được lưu. Bấm biểu tượng dấu trang trong bài viết để thêm vào danh sách này.</p>${link('topics', `Khám phá 10 trụ cột ${ico('arrow', 15)}`, 'btn-primary')}`}
    </section>`;
  }

  // =========================================================================
  // COMMAND PALETTE SEARCH
  // =========================================================================
  function renderSearchResults(rawQuery) {
    const q = norm(rawQuery.trim());
    const matchedTerms = Object.entries(GLOSSARY).filter(([k, [, def]]) => !q || norm(k).includes(q) || norm(def).includes(q));
    const matchedPeople = Object.entries(PEOPLE).filter(([, p]) => q && (norm(p.name).includes(q) || norm(p.focus).includes(q)));
    const matchedArticles = articles.filter(a => {
      if (!q) return true;
      const t = getTopic(a.id), cr = CREDITS[a.id];
      const names = cr ? [...cr.writers, cr.review].filter(Boolean).map(w => PEOPLE[w].name).join(' ') : '';
      return norm([a.title, a.description, a.body, t.name, t.title, names].join(' ')).includes(q);
    });

    const parts = [];
    if (matchedPeople.length) {
      parts.push(`<div class="cmd-group-label">Tác giả &amp; Người rà soát</div>`);
      parts.push(...matchedPeople.map(([pid, p]) => link('author/' + pid, `<div><strong>${p.name}</strong><small>${p.focus} · Hồ sơ minh họa</small></div>${ico('arrow', 15)}`, 'cmd-item', 'data-close-search')));
    }
    if (q && matchedTerms.length) {
      parts.push(`<div class="cmd-group-label">Thuật ngữ (${matchedTerms.length})</div>`);
      parts.push(...matchedTerms.slice(0, 4).map(([term, [tid, def]]) => link('read/' + tid, `<div><strong>${esc(term)}</strong><small>${esc(def.slice(0, 110))}…</small></div><span class="pill accent">Thuật ngữ</span>`, 'cmd-item', 'data-close-search')));
    }
    parts.push(`<div class="cmd-group-label">Bài viết (${matchedArticles.length})</div>`);
    if (matchedArticles.length) {
      parts.push(...matchedArticles.slice(0, 10).map(a => {
        const t = getTopic(a.id), cr = CREDITS[a.id];
        let roleHint = '';
        if (q && matchedPeople.length && cr) {
          const hitRoles = matchedPeople.flatMap(([pid, p]) => {
            if (cr.review === pid) return [`Rà soát: ${p.name}`];
            if (cr.writers.includes(pid)) return [`Tác giả: ${p.name}`];
            return [];
          });
          if (hitRoles.length) roleHint = ' · ' + hitRoles.join(', ');
        }
        return link('read/' + a.id, `<div><strong>${esc(a.title)}</strong><small>${t.id} · ${t.name}${roleHint}</small></div>${ico('arrow', 14)}`, 'cmd-item', 'data-close-search');
      }));
    } else {
      parts.push(`<p style="padding:14px 12px;color:var(--ink-3);font-size:14px;">Không tìm thấy bài viết khớp với “${esc(rawQuery)}”. Thử tìm “độ kiềm”, “thu hoạch” hoặc “lên men”.</p>`);
    }
    cmdResults.innerHTML = parts.join('');
  }

  function openSearch(prefill = '') {
    cmdBackdrop.hidden = false;
    cmdInput.value = prefill;
    renderSearchResults(prefill);
    setTimeout(() => cmdInput.focus(), 10);
  }
  function closeSearch() {
    cmdBackdrop.hidden = true;
  }

  // =========================================================================
  // SCROLL SPY & READING PROGRESS
  // =========================================================================
  function teardownObservers() {
    if (scrollObserver) { scrollObserver.disconnect(); scrollObserver = null; }
  }

  function setupReadingBehaviors() {
    teardownObservers();
    const isRead = route.screen === 'read';
    progressWrap.classList.toggle('active', isRead);
    if (!isRead) { progressBar.style.width = '0%'; return; }

    const headings = [...app.querySelectorAll('#essay-prose h2, #sec-sources')];
    const tocLinks = [...app.querySelectorAll('[data-toc-link]')];
    const mobileLabel = document.getElementById('mobile-sec-label');

    function setActive(id) {
      tocLinks.forEach(a => a.classList.toggle('active', a.dataset.tocLink === id));
      const activeText = headings.find(h => h.id === id)?.textContent;
      if (mobileLabel && activeText) mobileLabel.textContent = activeText;
    }
    if (headings[0]) setActive(headings[0].id);

    if ('IntersectionObserver' in window && headings.length) {
      scrollObserver = new IntersectionObserver(entries => {
        const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      }, { rootMargin: '-88px 0px -65% 0px', threshold: 0 });
      headings.forEach(h => scrollObserver.observe(h));
    }
    updateProgress();
  }

  function updateProgress() {
    if (route.screen !== 'read') return;
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - doc.clientHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    progressBar.style.width = pct.toFixed(1) + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });

  // =========================================================================
  // ROUTING & RENDERING
  // =========================================================================
  function parsePath(raw) {
    const clean = (raw || '').replace(/^#/, '').trim();
    const [screen, id = ''] = clean.split('/');
    if (screen === 'read' && getArticle(id)) return { screen: 'read', id };
    if (screen === 'topic' && topics.some(t => t.id === id)) return { screen: 'topic', id };
    if (screen === 'author' && PEOPLE[id]) return { screen: 'author', id };
    if (['home', 'topics', 'series', 'glossary', 'team', 'saved'].includes(screen)) return { screen, id: '' };
    return { screen: 'home', id: '' };
  }

  function render() {
    drawerEl.hidden = true;
    renderMasthead();
    const views = {
      home: renderHome,
      read: () => renderArticle(getArticle(route.id)),
      topics: renderTopicsIndex,
      topic: () => renderTopicDetail(route.id),
      series: renderSeriesPage,
      glossary: renderGlossaryPage,
      team: renderTeamPage,
      author: () => renderAuthorDetail(route.id),
      saved: renderSavedPage
    };
    app.innerHTML = views[route.screen]();
    const h1 = app.querySelector('h1')?.innerText?.replace(/\s+/g, ' ').trim();
    document.title = (h1 ? h1 + ' · ' : '') + 'Thư Viện Cà Phê';
    setupReadingBehaviors();
  }

  function navigate(path, push = true) {
    if (push) {
      trail[visit] = { route: { ...route }, y: window.scrollY };
      visit++;
      trail.length = visit;
    }
    route = parsePath(path);
    if (push) {
      const targetHash = route.screen === 'home' ? '' : '#' + route.screen + (route.id ? '/' + route.id : '');
      try { history.pushState({ visit }, '', targetHash || location.pathname + location.search); } catch {}
    }
    render();
    if (push) {
      window.scrollTo(0, 0);
      app.focus({ preventScroll: true });
    }
  }

  // Inline term click: highlight right margin sidenote on wide screens, open inline drawer on <=1179px
  function handleTermClick(btn) {
    const key = btn.dataset.term;
    const tag = btn.dataset.sidenote;
    const isDesktopRail = window.matchMedia('(min-width: 1180px)').matches;

    if (isDesktopRail) {
      const card = document.getElementById('sidenote-' + tag);
      app.querySelectorAll('.sidenote-card').forEach(c => c.classList.remove('spotlight'));
      app.querySelectorAll('.term-btn').forEach(b => b.setAttribute('aria-expanded', 'false'));
      if (card) {
        card.classList.add('spotlight');
        btn.setAttribute('aria-expanded', 'true');
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        announce('Đã làm nổi bật chú giải ' + key);
      }
      return;
    }

    const wasOpen = btn.getAttribute('aria-expanded') === 'true';
    app.querySelectorAll('.term-btn').forEach(b => b.setAttribute('aria-expanded', 'false'));
    app.querySelector('.inline-note')?.remove();
    if (wasOpen) return;

    const [targetId, def] = GLOSSARY[key];
    const displayTerm = key === 'TDS' ? 'TDS' : key.charAt(0).toUpperCase() + key.slice(1);
    btn.setAttribute('aria-expanded', 'true');
    btn.closest('p').insertAdjacentHTML('afterend', `
      <aside class="inline-note" role="note">
        <div class="inline-note-head">
          <strong>${esc(displayTerm)}</strong>
          <button type="button" class="icon-btn" style="width:28px;height:28px;" data-dismiss-note aria-label="Đóng chú giải">${ico('close', 14)}</button>
        </div>
        <p>${esc(def)}</p>
        ${link('read/' + targetId, `Đọc bài chuyên sâu: ${esc(getArticle(targetId).title)} ${ico('arrow', 13)}`, 'text-link')}
      </aside>
    `);
  }

  function toggleTheme() {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('tvcp-theme', next); } catch {}
    renderMasthead();
    announce(next === 'dark' ? 'Đã bật giao diện tối' : 'Đã bật giao diện sáng');
  }

  function setScale(nextScale) {
    document.documentElement.dataset.scale = nextScale;
    try { localStorage.setItem('tvcp-scale', nextScale); } catch {}
    document.querySelectorAll('[data-scale]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.scale === nextScale)));
    announce('Đã đổi cỡ chữ đọc');
  }

  // Event delegation
  document.addEventListener('click', e => {
    const target = e.target.closest('a, button');
    if (!target) return;

    if (target.hasAttribute('data-open-search')) {
      e.preventDefault();
      openSearch();
      return;
    }
    if (target.hasAttribute('data-close-search') && !target.hasAttribute('data-to')) {
      e.preventDefault();
      closeSearch();
      return;
    }
    if (target.hasAttribute('data-quick-q')) {
      cmdInput.value = target.dataset.quickQ;
      renderSearchResults(cmdInput.value);
      cmdInput.focus();
      return;
    }
    if (target.hasAttribute('data-toggle-theme')) {
      toggleTheme();
      return;
    }
    if (target.hasAttribute('data-toggle-drawer')) {
      drawerEl.hidden = !drawerEl.hidden;
      target.setAttribute('aria-expanded', String(!drawerEl.hidden));
      target.innerHTML = ico(drawerEl.hidden ? 'menu' : 'close', 18);
      return;
    }
    if (target.hasAttribute('data-toggle-mtoc')) {
      const panel = document.getElementById('mobile-toc-panel');
      if (panel) {
        panel.hidden = !panel.hidden;
        target.setAttribute('aria-expanded', String(!panel.hidden));
      }
      return;
    }
    if (target.hasAttribute('data-toc-link')) {
      const panel = document.getElementById('mobile-toc-panel');
      if (panel) panel.hidden = true;
      return; // let native hash anchor scroll smoothly to section
    }
    if (target.hasAttribute('data-scale')) {
      setScale(target.dataset.scale);
      return;
    }
    if (target.hasAttribute('data-save')) {
      const id = target.dataset.save;
      if (savedSet.has(id)) savedSet.delete(id); else savedSet.add(id);
      persistSaved();
      renderMasthead();
      const on = savedSet.has(id);
      document.querySelectorAll(`[data-save="${id}"]`).forEach(btn => {
        btn.setAttribute('aria-pressed', String(on));
        const span = btn.querySelector('span');
        if (span) span.textContent = on ? 'Đã lưu' : 'Lưu bài';
      });
      announce(on ? 'Đã lưu bài viết' : 'Đã bỏ lưu bài viết');
      return;
    }
    if (target.hasAttribute('data-preview-term')) {
      activeTermPreview = target.dataset.previewTerm;
      document.querySelectorAll('[data-preview-term]').forEach(b => b.setAttribute('aria-expanded', String(b.dataset.previewTerm === activeTermPreview)));
      const [tid, def] = GLOSSARY[activeTermPreview];
      const box = document.getElementById('home-term-preview');
      if (box) {
        box.innerHTML = `<strong>${esc(activeTermPreview.charAt(0).toUpperCase() + activeTermPreview.slice(1))}</strong><span>${esc(def)}</span><div>${link('read/' + tid, `Đọc bài đầy đủ: ${esc(getArticle(tid).title)} ${ico('arrow', 13)}`, 'text-link')}</div>`;
      }
      return;
    }
    if (target.hasAttribute('data-term')) {
      handleTermClick(target);
      return;
    }
    if (target.hasAttribute('data-dismiss-note')) {
      app.querySelector('.inline-note')?.remove();
      app.querySelectorAll('.term-btn').forEach(b => b.setAttribute('aria-expanded', 'false'));
      return;
    }
    if (target.hasAttribute('data-to')) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (target.hasAttribute('data-close-search')) closeSearch();
      navigate(target.dataset.to, true);
    }
  });

  cmdBackdrop.addEventListener('click', e => {
    if (e.target === cmdBackdrop) closeSearch();
  });
  cmdInput.addEventListener('input', () => renderSearchResults(cmdInput.value));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (!cmdBackdrop.hidden) { closeSearch(); return; }
      if (!drawerEl.hidden) { drawerEl.hidden = true; renderMasthead(); return; }
      app.querySelector('.inline-note')?.remove();
      return;
    }
    if (e.target.closest('input, textarea, [contenteditable]') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === '/') { e.preventDefault(); openSearch(); }
    if (e.key === 'd' || e.key === 'D') { toggleTheme(); }
  });

  window.addEventListener('popstate', e => {
    if (e.state?.visit !== undefined && trail[e.state.visit]) {
      visit = e.state.visit;
      route = { ...trail[visit].route };
      render();
      window.scrollTo(0, trail[visit].y);
      return;
    }
    route = parsePath(location.hash);
    render();
    window.scrollTo(0, 0);
  });

  // Boot
  route = parsePath(location.hash);
  render();
})();
