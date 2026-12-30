const { articles, series, topics } = JSON.parse(document.getElementById('content').textContent);
const page = document.getElementById('page');
const header = document.getElementById('masthead');
const bar = document.getElementById('switcher');
const variants = { A: 'Tạp chí', B: 'Mục lục', C: 'Chuyên đề' };
const leadId = 'so-che-thu-hoach';
const readerList = new Set();
const isInline = window.top !== window || !['file:', 'http:', 'https:'].includes(location.protocol);
document.body.classList.toggle('embedded', isInline);
let comparing = new URLSearchParams(location.search).get('compare') === '1';
let variant = 'A';
let screen = 'home';
let selected = '';
let searchQuery = '';
// Keep a reading place for each visit, including in the embedded preview.
const trail = [];
let visit = 0;
const short = ['Cây & giống','Canh tác','Thu hoạch','Sơ chế & lên men','Phơi sấy & bảo quản','Rang cà phê','Nước & chiết xuất','Pha chế','Cảm quan','Kinh tế & văn hóa'];
const art = ['plate','hill','harvest','harvest','hill','roast','water','water','taste','hill'];
// Trial classification only. The six original reading paths stay intact.
const assignments = [
  ['canh-tac-quang-hop','canh-tac-re-la-hoa'],
  ['canh-tac-dat-va-dinh-duong'],
  [leadId],
  ['so-che-qua-trinh-len-men','so-che-nhiet-do-thoi-gian'],
  [],
  ['rang-hat-xanh','rang-truyen-nhiet','rang-do-nhiet-do'],
  ['pha-che-do-cung','pha-che-do-kiem','pha-che-tds-cua-nuoc'],
  [],
  ['cam-quan-nhan-dien-loi','cam-quan-ty-le-cupping','cam-quan-vi-va-huong'],
  ['mua-ban-phan-hang','mua-ban-boi-canh-xuat-khau','mua-ban-mua-cho-muc-tieu-rang']
];
topics.forEach((t, i) => Object.assign(t, {name: short[i], image: art[i], ids: assignments[i]}));
const article = id => articles.find(a => a.id === id);
const topic = id => topics.find(t => t.ids.includes(id));
const pathOf = id => series.find(s => s.articleIds.includes(id));
const nr = n => String(n).padStart(2, '0');
const norm = s => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/đ/g,'d');
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const glyph = {
  search: '<circle cx="10" cy="10" r="7.2"/><path d="m15.3 15.3 5.8 5.8"/>',
  save: '<path d="M5 3.5h14v17.3L12 16l-7 4.8z"/>',
  arrow: '<path d="M2 12h20M15 5l7 7-7 7"/>',
  go: '<path d="M5 19 19 5M6 5h13v13"/>',
  back: '<path d="M22 12H2m7 7-7-7 7-7"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  book: '<path d="M2 4.5c4-1 7-.4 10 1.5 3-1.9 6-2.5 10-1.5v14c-4-1-7-.4-10 1.5-3-1.9-6-2.5-10-1.5zM12 6v14"/>',
  plus: '<path d="M3 12h18M12 3v18"/>'
};
const ico = k => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyph[k]}</svg>`;
const seal = `<svg class="seal" aria-hidden="true" viewBox="0 0 48 52" fill="currentColor">
  <g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 48Q12 30 37 9M17 31Q21 24 36 29M26 20 24 7"/></g>
  <path d="M27 19C28 6 36 4 46 3c-3 6-5 16-19 16m-5 5C11 22 8 11 10 2c3 4 17 5 12 22m-6 8C1 31 4 21 0 17 9 17 16 22 16 32m8-9c8-9 19-5 24 0-11-1-13 8-24 0"/>
  <g stroke="var(--paper)" stroke-width="1.7"><ellipse cx="35" cy="36" rx="8" ry="8.8"/><ellipse cx="21" cy="40" rx="8.4" ry="9.2"/></g>
  <path d="M17 40q0-4 4-5M32 34l2-2" fill="none" stroke="var(--paper)" stroke-width="1.4" stroke-linecap="round"/>
</svg>`;

// All bylines below are explicitly fictional and confined to this demo.
const people = {
  an: { name:'Hoài An', focus:'Canh tác & thu hoạch', bio:'Theo dõi cây từ lúc ra hoa đến khi hái quả, ghi nhận độ chín và cách phân loại tại vườn.', image:'hill' },
  son: { name:'Minh Sơn', focus:'Sơ chế & lên men', bio:'Ghi lại hành trình của từng lô quả từ lúc tiếp nhận đến khi sơ chế. Quan tâm đến cách đối chiếu nhật ký giữa các mẻ.', image:'harvest' },
  ha: { name:'Thanh Hà', focus:'Cảm quan & chất lượng', bio:'Đọc hồ sơ nguyên liệu, chuẩn bị mẫu và đối chiếu ghi chép ở vườn với kết quả thử nếm.', image:'taste' }
};
const credits = {
  [leadId]: {
    writers:['an','son'], review:'ha',
    contributions: {
      an:'Viết về độ chín và tình trạng quả khi thu hoạch.',
      son:'Viết phần ghi mã lô, thời gian tiếp nhận và tình trạng nguyên liệu.',
      ha:'Rà lại cách so sánh hai lô có chất lượng đầu vào khác nhau.'
    }
  },
  'canh-tac-re-la-hoa': { writers:['an'] },
  'so-che-qua-trinh-len-men': { writers:['son'] },
  'cam-quan-ty-le-cupping': { writers:['ha'] }
};
const captions = {
  harvest:'Tay hái một quả cà phê chín trên cành', hill:'Vườn cà phê trải dài qua các sườn đồi',
  roast:'Cánh đảo trên khay làm nguội hạt vừa rang', water:'Nước rót vào phễu pha cà phê',
  taste:'Các bát và thìa thử nếm trên bàn', plate:'Tranh minh họa cành, hoa, quả và nhân cà phê'
};
const picture = name => `<span class="art ${name}" role="img" aria-label="${captions[name]}"></span>`;
const link = (to, text, cls='') => `<a href="#${to}" data-to="${to}" class="${cls}">${text}</a>`;
const byPerson = id => link('author/'+id, people[id].name, 'person');
const names = id => credits[id].writers.map(byPerson).join(' <i>&amp;</i> ');
const save = id => `<button class="save" data-save="${id}" aria-pressed="${readerList.has(id)}" aria-label="${readerList.has(id)?'Bỏ lưu bài':'Lưu bài'}">${ico('save')}</button>`;
const actions = id => `<div class="actions">${link('read/'+id, 'Đọc bài viết '+ico('arrow'), 'cta')}${save(id)}</div>`;
function masthead() {
  const nav = Object.entries(variants).map(([key,title]) =>
    `<a href="?variant=${key}" data-cover="${key}" ${screen==='home'&&key===variant?'aria-current="page"':''}>${title}</a>`).join('');
  return `<div class="wrap mast">
    ${link('home', seal+'<span>Thư Viện <em>Cà Phê</em></span>', 'wordmark')}
    <nav aria-label="Thư viện">${nav}${link('team','Tác giả',screen==='team'||screen==='author'?'active':'')}</nav>
    <div class="tools">
      <a href="#search" data-to="search" class="lookup" aria-label="Tìm kiếm">${ico('search')}<span>Tìm kiếm</span></a>
      <a data-to="saved" href="#saved" class="collection" aria-label="Bài đã lưu">${ico('save')}<sup>${readerList.size||''}</sup></a>
    </div>
  </div>`;
}
const selectedIds = ['rang-truyen-nhiet','pha-che-do-kiem','cam-quan-vi-va-huong'];
function picks() {
  return `<section class="picks">
    <div class="section-title"><h2>Bài chọn lọc</h2>${link('search','Tất cả bài viết '+ico('arrow'),'more')}</div>
    <div class="triptych">${selectedIds.map(id => {
      const a = article(id), t = topic(id);
      return link('read/'+id, `<div class="crop">${picture(t.image)}</div>
        <span class="rubric">${t.name}</span><h3>${esc(a.title)}</h3>`, 'pick');
    }).join('')}</div>
  </section>`;
}
function magazine() {
  return `<div class="wrap magazine">
    <section class="lead">
      ${link('read/'+leadId, picture('harvest'),'cover-photo crop')}
      <div class="standfirst">
        <div class="rubric flagged">Thu hoạch</div>
        <h1>${link('read/'+leadId,'Sơ chế bắt đầu<br>từ lúc <em>thu hoạch</em>')}</h1>
        <p>Cùng một cách sơ chế, vì sao hai lô quả cho kết quả khác nhau? Hãy nhìn lại độ chín của quả lúc hái.</p>
        <div class="byline">${names(leadId)} <small>Tên minh họa</small></div>
        ${actions(leadId)}
      </div>
    </section>
    ${picks()}
    <div class="index-foot"><div class="rubric flagged">Mục lục</div>${link('cover/B','Khám phá 10 chủ đề '+ico('arrow'),'more')}</div>
  </div>`;
}
function atlas() {
  return `<div class="wrap atlas">
    <div class="print"><div class="plate-frame">${picture('plate')}</div><div class="specimen"><i>Hình 01</i><span>Hoa, quả và nhân cà phê</span></div></div>
    <section><div class="rubric flagged">Mục lục</div><h1>Từ cây <em>đến tách</em></h1>
      ${link('search',ico('search')+'<span>Tìm chủ đề, thuật ngữ, bài viết…</span>', 'catalog-search')}
      <div class="list">${topics.map(t => {
        const label = `<span class="number">${t.id.slice(1)}</span><span>${t.name}</span>`;
        return t.ids.length ? link('topic/'+t.id,label+ico('go'),'entry') : `<div class="entry pending">${label}<small>Chưa có bài</small></div>`;
      }).join('')}</div>
    </section>
  </div>`;
}

function rows(ids, numbered=false, matchingPeople=[]) {
  return ids.map((id,i) => {
    const a = article(id);
    const roles=matchingPeople.flatMap(person=>{
      const credit=credits[id];
      if (credit?.review===person) return ['Rà soát chuyên môn · '+people[person].name];
      if (!credit?.writers.includes(person)) return [];
      return [(credit.writers.length>1?'Đồng tác giả':'Tác giả')+' · '+people[person].name];
    });
    return link('read/'+id, `${numbered?'<span class="number">'+nr(i+1)+'</span>':''}
      <div>${numbered?'':'<span class="rubric">'+topic(id).name+'</span>'}
      <h3>${esc(a.title)}</h3><p>${esc(a.description)}</p>
      ${roles.length?'<small class="row-roles">'+roles.join(' / ')+'</small>':''}</div>${ico('go')}`,'row');
  }).join('');
}
function feature() {
  const path = pathOf(leadId);
  return `<div class="feature">
    <section class="panorama">${picture('hill')}<div class="wrap">
      <div class="rubric flagged">Chuyên đề 01 &nbsp; / &nbsp; Sơ chế</div>
      <h1>Từ thu hoạch<br><em>đến lên men</em></h1>
      ${link('read/'+leadId,'Đọc từ đầu '+ico('arrow'),'cta')}
    </div></section>
    <section class="wrap chapters">
      <div><div class="rubric">Trong chuyên đề</div><h2>Ba điểm cần <em>quan sát</em></h2>
      <p>Muốn so sánh hai mẻ ủ, hãy xem độ chín của quả, thời gian ủ và nhiệt độ thay đổi thế nào trong từng mẻ.</p></div>
      <div class="list">${rows(path.articleIds,true)}</div>
    </section>
    <section class="wrap series-list">
      <div class="section-title"><h2>Chuyên đề khác</h2></div>
      ${series.filter(s=>s!==path).map((s,i)=>`<details class="join">
        <summary><span class="number">${nr(i+2)}</span>${esc(s.title)}${ico('plus')}</summary>
        <div class="list">${rows(s.articleIds,true)}</div>
      </details>`).join('')}
    </section>
  </div>`;
}
const back = (to, text) => link(to, ico('back')+text, 'back');
function returnLink(fallback, label) {
  const from = trail[visit-1];
  if (!from) return back(fallback,label);
  const titles = {
    home: variants[from.variant], search:'Kết quả tìm kiếm', saved:'Bài đã lưu', team:'Tất cả tác giả',
    author: people[from.id]?.name, topic: topics.find(t=>t.id===from.id)?.name, read:'Bài vừa đọc'
  };
  const target = from.screen==='home' ? 'cover/'+from.variant : from.screen+(from.id?'/'+from.id:'');
  return `<a class="back" data-return href="#${esc(target)}">${ico('back')}${esc(titles[from.screen])}</a>`;
}
function topicPage(t) {
  return `<section class="wrap compact">${back('cover/B','Mục lục')}
    <div class="topic-head"><div><div class="rubric flagged">Chủ đề ${t.id.slice(1)}</div><h1>${esc(t.title)}</h1></div>
    <div class="topic-art crop">${picture(t.image)}</div></div>
    <div class="list">${rows(t.ids,true)}</div>
  </section>`;
}
function authorList() {
  return `<section class="wrap compact contributors">${back('home','Trang đầu')}<div class="rubric flagged">Hồ sơ minh họa</div>
    <h1>Người viết <em>của thư viện</em></h1><p class="subtitle">Người trồng, người sơ chế và người thử nếm cùng kể chuyện về một lô cà phê, mỗi người từ góc nhìn của mình.</p>
    <div class="people">${Object.entries(people).map(([id,p]) => link('author/'+id, `<div class="crop">${picture(p.image)}</div><h2>${p.name}${ico('go')}</h2><p>${p.focus}</p>`,'contributor')).join('')}</div>
    <details class="join"><summary>Cộng tác viết bài ${ico('plus')}</summary>
    <p>Bạn có thể viết một mình hoặc cùng những người làm ở công đoạn khác. Hãy bắt đầu với một câu hỏi trong công việc, điều bạn quan sát được và tài liệu bạn đã đối chiếu.</p>
    <p>Vì sao hai lô quả từ cùng một vườn cho kết quả khác nhau? Người trồng có thể kể về lúc hái quả. Người sơ chế có thể đối chiếu hai phiếu nhận nguyên liệu.</p>
    <p>Nhóm viết thống nhất phần việc và thứ tự đứng tên. Người rà soát chuyên môn được ghi riêng. Từng tác giả xem lại bản cuối trước khi ban biên tập duyệt đăng.</p>
    ${link('read/'+leadId,'Xem bài có hai tác giả '+ico('go'),'more')}
    <a class="more" href="data:text/markdown;charset=utf-8,${encodeURIComponent(document.getElementById('pitch').textContent)}" download="de-xuat-bai-viet.md">Tải mẫu đề xuất bài viết (.md) ${ico('arrow')}</a>
    <small>Bản thử chỉ cung cấp mẫu để điền, chưa nhận bài trực tuyến.</small></details>
  </section>`;
}
function profile(id) {
  const person = people[id];
  const wrote = Object.keys(credits).filter(k => credits[k].writers.includes(id));
  const reviewed = Object.keys(credits).filter(k => credits[k].review===id);
  return `<section class="wrap compact">
    ${returnLink('team','Tất cả tác giả')}<div class="topic-head">
      <div><div class="rubric flagged">Hồ sơ minh họa</div><h1>${person.name}</h1>
        <strong>${person.focus}</strong><p>${person.bio}</p></div>
      <div class="topic-art crop">${picture(person.image)}</div>
    </div>
    ${wrote.length ? '<h2>Bài tham gia viết</h2><div class="list">'+rows(wrote)+'</div>' : ''}
    ${reviewed.length ? '<h2>Rà soát chuyên môn</h2><div class="list">'+rows(reviewed)+'</div>' : ''}
  </section>`;
}
function creditLine(id) {
  const credit = credits[id];
  if (!credit) return '';
  return `<aside class="credits"><small>Minh họa cách ghi tên · Nhân vật giả định</small>
    <div><span>${credit.writers.length>1?'Đồng tác giả':'Tác giả'}</span>${names(id)}</div>
    ${credit.review?'<div><span>Rà soát chuyên môn</span>'+byPerson(credit.review)+'</div>':''}
    ${credit.contributions ? `<details class="roles"><summary>Ai làm phần nào? ${ico('plus')}</summary>
      ${Object.entries(credit.contributions).map(([key,work])=>`<p><strong>${people[key].name}</strong> · ${work}</p>`).join('')}
    </details>` : ''}</aside>`;
}

// An inline term can be inspected without leaving the paragraph.
const notes = {
  'lên men': ['so-che-qua-trinh-len-men','Trong sơ chế cà phê, vi sinh vật chuyển hóa đường trong quả và lớp chất nhầy. Muốn so sánh hai mẻ, hãy xem cả thời gian và nhiệt độ.'],
  'mã lô': ['so-che-thu-hoach','Dấu hiệu nhận diện một lô cà phê để đối chiếu ghi chép giữa các khâu, từ lúc nhận quả đến khi rang.'],
  'truyền nhiệt': ['rang-truyen-nhiet','Quá trình nhiệt đi từ nơi nóng hơn đến nơi lạnh hơn. Khi rang, nhiệt có thể đến hạt qua tiếp xúc, dòng khí và bức xạ.'],
  'độ cứng': ['pha-che-do-cung','Một chỉ tiêu liên quan đến lượng ion canxi và magie trong nước.'],
  'độ kiềm': ['pha-che-do-kiem','Khả năng trung hòa axit của nước. Hai mẫu có pH gần nhau vẫn có thể khác nhau về độ kiềm.'],
  'TDS': ['pha-che-tds-cua-nuoc','Tổng lượng chất rắn hòa tan. Chỉ số này không cho biết từng chất trong nước là gì.'],
  'quang hợp': ['canh-tac-quang-hop','Quá trình lá cây dùng năng lượng ánh sáng để tạo đường.'],
  'hạt xanh': ['rang-hat-xanh','Nhân cà phê trước khi rang.']
};
const termPattern = new RegExp(Object.keys(notes).join('|'), 'gi');
const termKey = word => word.toLowerCase()==='tds' ? 'TDS' : word.toLowerCase();
// Both directions use the same terms and public paragraphs, excluding headings.
const paragraphs = a => a.body.trim().split(/\r?\n\s*\r?\n/);
function mentions(id) {
  const terms = Object.keys(notes).filter(key=>notes[key][0]===id);
  if (!terms.length) return '';
  const references = articles.filter(a => a.id!==id && paragraphs(a).some(block =>
    !block.startsWith('## ') && (block.match(termPattern)||[]).some(word=>terms.includes(termKey(word)))));
  if (!references.length) return '';
  return `<details class="join mentions"><summary>Bài có nhắc đến “${terms[0]}” ${ico('plus')}</summary>
    ${references.map(a=>link('read/'+a.id,esc(a.title)+ico('go'),'mention')).join('')}</details>`;
}
function articleText(a) {
  const used = new Set();
  return paragraphs(a).map(block => {
    if (block.startsWith('## ')) return `<h2>${esc(block.slice(3))}</h2>`;
    const text = esc(block).replace(termPattern, word => {
      const key = termKey(word);
      if (notes[key][0]===a.id || used.has(key)) return word;
      used.add(key);
      return `<button class="term" aria-expanded="false" data-term="${key}">${word}</button>`;
    });
    return `<p>${text}</p>`;
  }).join('');
}
function reading(a) {
  const t = topic(a.id), path = pathOf(a.id), at = path.articleIds.indexOf(a.id);
  const next = path.articleIds[at+1];
  const nav = returnLink('topic/'+t.id,t.name);
  return `<article class="wrap reading">
    <div class="reading-nav">${nav}${save(a.id)}</div>
    <div class="rubric flagged">${esc(path.title)} &nbsp; / &nbsp; Bài ${nr(at+1)}</div>
    <h1>${esc(a.title)}</h1><p class="subtitle">${esc(a.description)}</p>
    ${creditLine(a.id)}
    <figure class="reading-img crop">${picture(t.image)}</figure>
    <div class="body-copy">${articleText(a)}</div>
    <div class="citations"><strong>Nguồn tham khảo</strong>
      ${a.sources.map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} · ${esc(s.course)} ${ico('go')}</a>`).join('')}
    </div>
    ${next ? `<section class="up-next"><div class="rubric">Đọc tiếp trong loạt bài</div>${rows([next])}</section>`:''}
    <details class="join"><summary>${ico('book')} ${esc(path.title)} ${ico('plus')}</summary>
      <div class="list">${path.articleIds.map((id,i)=>link('read/'+id, `<span class="number">${nr(i+1)}</span> <span>${esc(article(id).title)}</span> ${id===a.id?'<small>Đang đọc</small>':ico('go')}`,'entry')).join('')}</div>
    </details>
    ${mentions(a.id)}
  </article>`;
}
function resultsFor(value) {
  const query = norm(value.trim());
  const matchingPeople = query ? Object.keys(people).filter(id=>norm(people[id].name).includes(query)) : [];
  const term = Object.keys(notes).find(name=>norm(name)===query);
  const score = a => {
    if (term && a.id===notes[term][0]) return -1;
    const c = credits[a.id], t = topic(a.id);
    const contributors = c ? [...c.writers,c.review].filter(Boolean).map(id=>people[id].name) : [];
    const rank = [a.title,t.name,pathOf(a.id).title,t.title,a.description,a.body,...contributors].findIndex(part=>norm(part).includes(query));
    return rank<0 ? Infinity : rank;
  };
  const found = articles.map(a=>({id:a.id,rank:score(a)})).filter(a=>Number.isFinite(a.rank)).sort((a,b)=>a.rank-b.rank);
  return `${matchingPeople.length ? '<div class="found-people"><span class="rubric">Hồ sơ minh họa</span>'+matchingPeople.map(byPerson).join('')+'</div>' : ''}
    <div class="rubric" aria-live="polite">${found.length} bài viết</div>
    ${found.length ? '<div class="list">'+rows(found.map(a=>a.id),false,matchingPeople)+'</div>' :
    '<p>Chưa tìm được bài phù hợp. Thử “nước”, “hạt xanh” hoặc “lên men”.</p>'}`;
}
function searchPage() {
  return `<section class="wrap compact lookup-page">${back('home','Trang đầu')}
    <h1>Tra cứu <em>thư viện</em></h1>
    <label class="query">${ico('search')}<input type="search" placeholder="Bài viết, thuật ngữ, tác giả…" aria-label="Tìm bài viết, chủ đề và tác giả" value="${esc(searchQuery)}" autocomplete="off"></label>
    <div class="suggest">${['Thu hoạch','Nước pha','Độ kiềm','Hạt xanh'].map(q=>`<button data-q="${q}">${q}</button>`).join('')}</div>
    <div id="matches">${resultsFor(searchQuery)}</div>
  </section>`;
}
function savedPage() {
  return `<section class="wrap compact">${back('home','Trang đầu')}<h1>Bài đã lưu</h1>
    <p class="subtitle">Dấu trang được giữ đến khi bạn tải lại hoặc đóng bản thử.</p>
    ${readerList.size ? rows([...readerList]) : '<p>Bấm biểu tượng dấu trang cạnh bài muốn đọc sau.</p>'+link('search','Chọn bài để đọc '+ico('arrow'),'more')}</section>`;
}

function render() {
  header.innerHTML = masthead();
  const views = {
    home: {A:magazine, B:atlas, C:feature}[variant],
    read: () => reading(article(selected)),
    topic: () => topicPage(topics.find(t=>t.id===selected)),
    search: searchPage, saved: savedPage, team: authorList, author: () => profile(selected)
  };
  page.innerHTML = views[screen]();
  const label = page.querySelector('h1')?.innerText.replaceAll('\n',' ') || variants[variant];
  document.title = label+' · Thư Viện Cà Phê';
  bar.hidden = screen!=='home' || !comparing;
  document.querySelector('footer [data-compare]').hidden = screen!=='home' || comparing;
  document.querySelectorAll('[data-variant]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.variant===variant)));
  document.getElementById('message').textContent=variants[variant]+' · '+label;
}
function rememberPlace() {
  trail[visit] = {
    screen, id:selected, variant, searchQuery, y:window.scrollY,
    term:page.querySelector('.term[aria-expanded="true"]')?.dataset.term,
    expanded:[...page.querySelectorAll('details')].map(d=>d.open)
  };
}
function restorePlace(index) {
  visit=index;
  const place=trail[visit];
  ({screen, id:selected, variant, searchQuery}=place);
  render();
  page.querySelectorAll('details').forEach((d,i)=>d.open=!!place.expanded[i]);
  const term=[...page.querySelectorAll('.term')].find(t=>t.dataset.term===place.term);
  if (term) showNote(term);
  window.scrollTo(0,place.y);
  (term || page).focus({preventScroll:true});
}
function go(path, push=true) {
  const [to,id] = path.split('/');
  const replace = to==='cover' && screen==='home';
  if (push) {
    rememberPlace();
    if (!replace) {
      visit++;
      trail.length=visit;
    }
  }
  if (to==='search') searchQuery='';
  if (to==='cover' && Object.hasOwn(variants,id)) {
    variant = id; screen='home'; selected='';
  } else {
    const valid = ['home','search','saved','team'].includes(to) ||
      (to==='topic' && topics.some(t=>t.id===id && t.ids.length)) ||
      (to==='read' && article(id)) || (to==='author' && Object.hasOwn(people,id));
    screen = valid?to:'home';
    selected = valid && id ? id : '';
  }
  if (push && !isInline) {
    const url = new URL(location.href);
    url.searchParams.set('variant',variant);
    url.hash = screen==='home' ? '' : path;
    try {
      if (replace) history.replaceState({visit},'',url);
      else history.pushState({visit},'',url);
    } catch { /* The return link also supports in-memory navigation. */ }
  }
  render();
  if (push) {
    window.scrollTo(0,0);
    (document.querySelector('.query input') || page).focus({preventScroll:true});
  }
  rememberPlace();
}
function restore() {
  if (!isInline && history.state?.visit !== undefined && trail[history.state.visit]) {
    rememberPlace();
    restorePlace(history.state.visit);
    return;
  }
  visit=0;
  trail.length=0;
  const requested = new URLSearchParams(location.search).get('variant');
  variant = Object.hasOwn(variants,requested) ? requested : 'A';
  go(location.hash.substring(1)||'home',false);
  if (!isInline) history.replaceState({visit},'');
}
function cycle(step) {
  const keys = Object.keys(variants);
  go('cover/'+keys[(keys.indexOf(variant)+step+keys.length)%keys.length]);
}
function showNote(button) {
  const wasOpen = button.getAttribute('aria-expanded')==='true';
  page.querySelectorAll('.term').forEach(t=>t.setAttribute('aria-expanded','false'));
  page.querySelector('.definition')?.remove();
  if (wasOpen) return;
  const term = button.dataset.term, [id,definition] = notes[term];
  button.setAttribute('aria-expanded','true');
  button.closest('p').insertAdjacentHTML('afterend',`<aside class="definition">
    <button aria-label="Đóng chú thích" data-dismiss>${ico('close')}</button>
    <strong>${esc(button.textContent)}</strong><p>${esc(definition)}</p>
    ${link('read/'+id,esc(article(id).title)+' '+ico('arrow'),'more')}</aside>`);
}
document.addEventListener('click', event => {
  if (event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return;
  const el = event.target.closest('a,button');
  if (!el || el.target==='_blank' || el.hasAttribute('download')) return;
  const d = el.dataset;
  event.preventDefault();
  if ('return' in d) {
    if (!isInline && history.state?.visit===visit) history.back();
    else restorePlace(visit-1);
    return;
  }
  if ('compare' in d) {
    comparing = !comparing;
    bar.hidden = !comparing;
    document.querySelector('footer [data-compare]').hidden = comparing;
    if (comparing) window.scrollTo(0,0);
    return;
  }
  if (d.to) go(d.to);
  if (d.variant || d.cover) go('cover/'+(d.variant||d.cover));
  if (d.shift) cycle(Number(d.shift));
  if (d.save) {
    if (readerList.has(d.save)) readerList.delete(d.save);
    else readerList.add(d.save);
    el.setAttribute('aria-pressed',String(readerList.has(d.save)));
    el.setAttribute('aria-label',readerList.has(d.save)?'Bỏ lưu bài':'Lưu bài');
    document.querySelector('.collection sup').textContent=readerList.size||'';
    document.getElementById('message').textContent=readerList.has(d.save)?'Đã lưu bài':'Đã bỏ lưu';
  }
  if (d.q) {
    const input = document.querySelector('.query input');
    input.value=d.q;
    input.dispatchEvent(new Event('input',{bubbles:true}));
    input.focus();
  }
  if (d.term) showNote(el);
  if ('dismiss' in d) {
    const src=page.querySelector('.term[aria-expanded="true"]');
    showNote(src); src.focus({preventScroll:true});
  }
});
page.addEventListener('input', event => {
  if (!event.target.matches('.query input')) return;
  searchQuery=event.target.value;
  document.getElementById('matches').innerHTML=resultsFor(searchQuery);
});
document.addEventListener('keydown', event => {
  if (event.target.closest('input,textarea,[contenteditable]') || event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.key==='/' && screen!=='search') { event.preventDefault(); go('search'); }
  if (event.key==='Escape') document.querySelector('[data-dismiss]')?.click();
  if (screen==='home' && ['ArrowLeft','ArrowRight'].includes(event.key)) cycle(event.key==='ArrowRight'?1:-1);
});
if (!isInline) {
  history.scrollRestoration='manual';
  window.addEventListener('popstate',restore);
}
restore();
