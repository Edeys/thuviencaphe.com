// Publication-grade, theme-aware scientific SVG diagrams (light & dark mode via CSS variables).
// Every diagram illustrates verified structural/physical mechanisms without inventing unverified thresholds.
const DIAGRAMS = {
  'cherry-anatomy': {
    code: 'SƠ ĐỒ 01 · GIẢI PHẪU QUẢ',
    title: 'Sáu lớp cấu tạo quả cà phê và điểm tác động của các phương pháp sơ chế',
    caption: 'Minh họa cấu trúc giải phẫu quả Coffea. Chế biến khô (Natural) phơi nguyên cả 6 lớp; chế biến mật ong (Honey) tách vỏ ngoài và một phần thịt quả; chế biến ướt (Washed) tách vỏ và phân giải lớp nhầy trước khi phơi ở dạng cà phê thóc.',
    svg: `<svg viewBox="0 0 820 390" role="img" aria-label="Sơ đồ mặt cắt sáu lớp quả cà phê từ vỏ ngoài tới nhân xanh">
      <defs>
        <pattern id="hatch-muc" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="var(--accent-warm)" stroke-width="1" stroke-opacity="0.32"/>
        </pattern>
      </defs>
      <!-- Subtle scientific grid frame -->
      <rect x="0.5" y="0.5" width="819" height="389" rx="6" fill="var(--diagram-bg)" stroke="var(--rule)"/>
      <text x="26" y="34" font-family="var(--sans)" font-size="10.5" font-weight="600" letter-spacing="1.4" fill="var(--ink-3)">MẶT CẮT NGANG QUẢ CÀ PHÊ · COFFEA SPP.</text>
      <line x1="26" y1="46" x2="794" y2="46" stroke="var(--rule)"/>

      <!-- Left cross-section concentric rings -->
      <g transform="translate(215, 218)">
        <!-- 1 Exocarp -->
        <ellipse cx="0" cy="0" rx="146" ry="132" fill="var(--accent-warm)" fill-opacity="0.16" stroke="var(--accent-warm)" stroke-width="2.2"/>
        <!-- 2 Mesocarp -->
        <ellipse cx="6" cy="0" rx="126" ry="113" fill="var(--accent-warm)" fill-opacity="0.08" stroke="var(--accent-warm)" stroke-width="1.2" stroke-dasharray="4 3"/>
        <!-- 3 Mucilage -->
        <ellipse cx="12" cy="0" rx="105" ry="94" fill="url(#hatch-muc)" stroke="var(--ink-3)" stroke-width="1.2"/>
        <!-- 4 Endocarp (Parchment) -->
        <ellipse cx="17" cy="0" rx="86" ry="77" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.6"/>
        <!-- 5 Silverskin -->
        <ellipse cx="20" cy="0" rx="75" ry="67" fill="var(--bg-elevated)" stroke="var(--ink-3)" stroke-width="1" stroke-dasharray="2 2"/>
        <!-- 6 Green Bean (Endosperm) -->
        <path d="M 16,-56 C 58,-56 84,-28 84,0 C 84,28 58,56 16,56 C -10,56 -16,34 -16,0 C -16,-34 -10,-56 16,-56 Z" fill="var(--accent)" fill-opacity="0.17" stroke="var(--accent)" stroke-width="2"/>
        <!-- Center cut -->
        <path d="M 22,-48 C 36,-18 12,14 22,48" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Stem indicator -->
        <path d="M 0,-132 C -2,-146 6,-154 16,-157" fill="none" stroke="var(--ink-2)" stroke-width="2" stroke-linecap="round"/>
      </g>

      <!-- Leader lines & annotations (Right side) -->
      <g font-family="var(--sans)">
        <!-- 1 -->
        <polyline points="325,112 415,92 434,92" fill="none" stroke="var(--accent-warm)" stroke-width="1.3"/>
        <circle cx="325" cy="112" r="3.5" fill="var(--accent-warm)"/>
        <text x="444" y="88" font-size="12.5" font-weight="600" fill="var(--ink)">01 · Vỏ quả (Exocarp)</text>
        <text x="444" y="105" font-size="11.5" fill="var(--ink-2)">Đổi màu khi chín; chỉ báo trực quan ban đầu ở vườn.</text>

        <!-- 2 -->
        <polyline points="334,154 415,142 434,142" fill="none" stroke="var(--accent-warm)" stroke-width="1.2"/>
        <circle cx="334" cy="154" r="3.5" fill="var(--accent-warm)"/>
        <text x="444" y="138" font-size="12.5" font-weight="600" fill="var(--ink)">02 · Thịt quả (Mesocarp)</text>
        <text x="444" y="155" font-size="11.5" fill="var(--ink-2)">Chứa nước và đường; thay đổi rõ theo độ chín lúc hái.</text>

        <!-- 3 -->
        <polyline points="326,195 434,195" fill="none" stroke="var(--ink-2)" stroke-width="1.2"/>
        <circle cx="326" cy="195" r="3.5" fill="var(--ink-2)"/>
        <text x="444" y="191" font-size="12.5" font-weight="600" fill="var(--ink)">03 · Lớp nhầy (Mucilage / Pectin)</text>
        <text x="444" y="208" font-size="11.5" fill="var(--ink-2)">Cơ chất chính cho vi sinh vật chuyển hóa trong lên men.</text>

        <!-- 4 -->
        <polyline points="315,236 415,246 434,246" fill="none" stroke="var(--ink)" stroke-width="1.2"/>
        <circle cx="315" cy="236" r="3.5" fill="var(--ink)"/>
        <text x="444" y="242" font-size="12.5" font-weight="600" fill="var(--ink)">04 · Vỏ thóc (Endocarp / Parchment)</text>
        <text x="444" y="259" font-size="11.5" fill="var(--ink-2)">Lớp bảo vệ nhân trong suốt quá trình phơi và lưu kho.</text>

        <!-- 5 -->
        <polyline points="300,264 415,297 434,297" fill="none" stroke="var(--ink-3)" stroke-width="1.2"/>
        <circle cx="300" cy="264" r="3.5" fill="var(--ink-3)"/>
        <text x="444" y="293" font-size="12.5" font-weight="600" fill="var(--ink)">05 · Vỏ lụa (Silverskin)</text>
        <text x="444" y="310" font-size="11.5" fill="var(--ink-2)">Màng mỏng bám sát nhân; tách ra thành trấu mịn khi rang.</text>

        <!-- 6 -->
        <polyline points="268,262 390,348 434,348" fill="none" stroke="var(--accent)" stroke-width="1.6"/>
        <circle cx="268" cy="262" r="3.8" fill="var(--accent)"/>
        <text x="444" y="344" font-size="12.5" font-weight="600" fill="var(--accent)">06 · Nhân xanh (Endosperm)</text>
        <text x="444" y="361" font-size="11.5" fill="var(--ink-2)">Chứa tiền chất hương vị được đem rang ở bước sau.</text>
      </g>
    </svg>`
  },

  'fermentation-matrix': {
    code: 'SƠ ĐỒ 02 · ĐỘNG HỌC LÊN MEN',
    title: 'Vì sao cùng một mốc giờ nhưng hai mẻ ở nhiệt độ khác nhau lại ở trạng thái khác nhau',
    caption: 'Biểu đồ nguyên lý minh họa sự phụ thuộc của tốc độ chuyển hóa vi sinh vào nhiệt độ khối ủ. Hai đường cong chỉ mô tả xu hướng tương đối, không phải giá trị pH hay số giờ áp dụng cố định cho mọi giống và vùng khí hậu.',
    svg: `<svg viewBox="0 0 820 370" role="img" aria-label="Biểu đồ nguyên lý so sánh tốc độ biến đổi giữa mẻ lên men ấm hơn và mẻ mát hơn theo thời gian">
      <rect x="0.5" y="0.5" width="819" height="369" rx="6" fill="var(--diagram-bg)" stroke="var(--rule)"/>
      <text x="26" y="34" font-family="var(--sans)" font-size="10.5" font-weight="600" letter-spacing="1.4" fill="var(--ink-3)">MÔ HÌNH NGUYÊN LÝ · THỜI GIAN × NHIỆT ĐỘ KHỐI LÊN MEN</text>
      <line x1="26" y1="46" x2="794" y2="46" stroke="var(--rule)"/>

      <!-- Chart grid -->
      <g stroke="var(--rule)" stroke-width="1">
        <line x1="122" y1="90" x2="778" y2="90" stroke-dasharray="3 4"/>
        <line x1="122" y1="150" x2="778" y2="150" stroke-dasharray="3 4"/>
        <line x1="122" y1="210" x2="778" y2="210" stroke-dasharray="3 4"/>
        <line x1="122" y1="270" x2="778" y2="270" stroke-dasharray="3 4"/>
      </g>

      <!-- Target observation band -->
      <rect x="122" y="198" width="656" height="44" fill="var(--accent)" fill-opacity="0.09"/>
      <text x="768" y="216" text-anchor="end" font-family="var(--sans)" font-size="11" font-weight="600" fill="var(--accent)">Vùng theo dõi điểm dừng</text>
      <text x="768" y="232" text-anchor="end" font-family="var(--sans)" font-size="10.5" fill="var(--ink-3)">(xác định theo đo đạc &amp; thử nếm từng lô)</text>

      <!-- Axes -->
      <line x1="122" y1="74" x2="122" y2="302" stroke="var(--ink-2)" stroke-width="1.5"/>
      <line x1="122" y1="302" x2="782" y2="302" stroke="var(--ink-2)" stroke-width="1.5"/>

      <!-- Y Axis Label (clear separation from tick labels) -->
      <text x="22" y="190" transform="rotate(-90 22 190)" text-anchor="middle" font-family="var(--sans)" font-size="11" font-weight="600" fill="var(--ink-2)">Trạng thái dịch quả (pH ↓)</text>
      <text x="112" y="94" text-anchor="end" font-family="var(--sans)" font-size="11" fill="var(--ink-3)">Ban đầu</text>
      <text x="112" y="214" text-anchor="end" font-family="var(--sans)" font-size="11" fill="var(--ink-3)">Chuyển hóa</text>
      <text x="112" y="274" text-anchor="end" font-family="var(--sans)" font-size="11" fill="var(--ink-3)">Quá mức</text>

      <!-- X Axis ticks -->
      <g font-family="var(--sans)" font-size="11" fill="var(--ink-3)" text-anchor="middle">
        <text x="122" y="324">t₀</text>
        <text x="280" y="324">t₁</text>
        <text x="438" y="324" font-weight="600" fill="var(--ink)">Cùng mốc giờ (t₂)</text>
        <text x="596" y="324">t₃</text>
        <text x="756" y="324">Thời gian →</text>
      </g>

      <!-- Vertical comparison line at t2 -->
      <line x1="438" y1="84" x2="438" y2="302" stroke="var(--ink-3)" stroke-width="1.2" stroke-dasharray="4 4"/>

      <!-- Curve A: Warmer batch (faster drop) -->
      <path d="M 122,96 C 215,104 282,152 365,212 C 428,256 525,278 696,290" fill="none" stroke="var(--accent-warm)" stroke-width="2.8" stroke-linecap="round"/>
      <!-- Curve B: Cooler batch (slower drop) -->
      <path d="M 122,96 C 245,98 352,122 458,164 C 556,202 634,238 746,262" fill="none" stroke="var(--accent)" stroke-width="2.8" stroke-linecap="round"/>

      <!-- Highlight dots at t2 -->
      <circle cx="438" cy="155" r="5.5" fill="var(--bg)" stroke="var(--accent)" stroke-width="2.6"/>
      <circle cx="438" cy="254" r="5.5" fill="var(--bg)" stroke="var(--accent-warm)" stroke-width="2.6"/>

      <!-- Callout annotations -->
      <g font-family="var(--sans)">
        <rect x="454" y="114" width="244" height="44" rx="4" fill="var(--bg)" stroke="var(--rule)"/>
        <text x="466" y="133" font-size="11.5" font-weight="600" fill="var(--accent)">Mẻ ở nhiệt độ mát hơn</text>
        <text x="466" y="149" font-size="10.8" fill="var(--ink-2)">Tại t₂: phản ứng vẫn đang diễn tiến chậm</text>

        <rect x="454" y="248" width="252" height="44" rx="4" fill="var(--bg)" stroke="var(--rule)"/>
        <text x="466" y="267" font-size="11.5" font-weight="600" fill="var(--accent-warm)">Mẻ ở nhiệt độ ấm hơn</text>
        <text x="466" y="283" font-size="10.8" fill="var(--ink-2)">Tại cùng t₂: đã vượt qua vùng theo dõi</text>
      </g>

      <!-- Bottom legend -->
      <text x="26" y="352" font-family="var(--sans)" font-size="11" fill="var(--ink-3)">Kết luận phương pháp: Luôn ghi ghép đồng thời nhiệt độ khối quả, thời gian và chỉ số đo thay vì chỉ chép số giờ.</text>
    </svg>`
  },

  'heat-transfer': {
    code: 'SƠ ĐỒ 03 · NHIỆT ĐỘNG HỌC RANG',
    title: 'Ba con đường truyền nhiệt cùng hiện diện trong trống rang',
    caption: 'Minh họa ba cơ chế truyền năng lượng tới hạt cà phê. Tỷ trọng thực tế giữa dẫn nhiệt, đối lưu và bức xạ thay đổi tùy kết cấu trống, vật liệu, cỡ mẻ và chế độ gas/gió.',
    svg: `<svg viewBox="0 0 820 350" role="img" aria-label="Sơ đồ ba cơ chế truyền nhiệt dẫn nhiệt, đối lưu và bức xạ trong trống rang">
      <rect x="0.5" y="0.5" width="819" height="349" rx="6" fill="var(--diagram-bg)" stroke="var(--rule)"/>
      <text x="26" y="34" font-family="var(--sans)" font-size="10.5" font-weight="600" letter-spacing="1.4" fill="var(--ink-3)">BA CƠ CHẾ TRUYỀN NHIỆT VÀO HẠT CÀ PHÊ</text>
      <line x1="26" y1="46" x2="794" y2="46" stroke="var(--rule)"/>

      <!-- 3 crisp panels -->
      <!-- Panel 1: Conduction -->
      <g transform="translate(26, 70)">
        <rect width="242" height="250" rx="5" fill="var(--bg)" stroke="var(--rule)"/>
        <text x="18" y="28" font-family="var(--sans)" font-size="10.5" font-weight="600" letter-spacing="1" fill="var(--accent-warm)">01 · DẪN NHIỆT</text>
        <text x="18" y="48" font-family="var(--serif)" font-size="18" font-weight="500" fill="var(--ink)">Conduction</text>
        <!-- Drum wall + touching beans -->
        <path d="M 28,158 Q 121,198 214,158" fill="none" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="88" cy="156" rx="16" ry="11" transform="rotate(14 88 156)" fill="var(--accent-warm)" fill-opacity="0.22" stroke="var(--accent-warm)" stroke-width="1.6"/>
        <ellipse cx="121" cy="162" rx="16" ry="11" fill="var(--accent-warm)" fill-opacity="0.22" stroke="var(--accent-warm)" stroke-width="1.6"/>
        <ellipse cx="154" cy="156" rx="16" ry="11" transform="rotate(-14 154 156)" fill="var(--accent-warm)" fill-opacity="0.22" stroke="var(--accent-warm)" stroke-width="1.6"/>
        <!-- Upward arrows from wall -->
        <path d="M 121,190 L 121,176 M 117,180 L 121,175 L 125,180" fill="none" stroke="var(--accent-warm)" stroke-width="1.8"/>
        <text x="18" y="216" font-family="var(--sans)" font-size="11.5" fill="var(--ink-2)">Trao đổi nhiệt trực tiếp qua</text>
        <text x="18" y="233" font-family="var(--sans)" font-size="11.5" fill="var(--ink-2)">tiếp xúc giữa hạt và thành trống.</text>
      </g>

      <!-- Panel 2: Convection -->
      <g transform="translate(289, 70)">
        <rect width="242" height="250" rx="5" fill="var(--bg)" stroke="var(--rule)"/>
        <text x="18" y="28" font-family="var(--sans)" font-size="10.5" font-weight="600" letter-spacing="1" fill="var(--accent)">02 · ĐỐI LƯU</text>
        <text x="18" y="48" font-family="var(--serif)" font-size="18" font-weight="500" fill="var(--ink)">Convection</text>
        <!-- Airflow curves around suspended beans -->
        <path d="M 32,126 C 72,102 110,148 152,122 C 178,106 196,114 210,122" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="5 3"/>
        <path d="M 32,158 C 76,136 112,178 156,154 C 180,140 196,148 210,154" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
        <path d="M 203,149 L 211,154 L 203,159" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
        <ellipse cx="98" cy="138" rx="14" ry="10" transform="rotate(-18 98 138)" fill="var(--accent)" fill-opacity="0.18" stroke="var(--accent)" stroke-width="1.6"/>
        <ellipse cx="148" cy="144" rx="14" ry="10" transform="rotate(20 148 144)" fill="var(--accent)" fill-opacity="0.18" stroke="var(--accent)" stroke-width="1.6"/>
        <text x="18" y="216" font-family="var(--sans)" font-size="11.5" fill="var(--ink-2)">Truyền năng lượng qua dòng khí</text>
        <text x="18" y="233" font-family="var(--sans)" font-size="11.5" fill="var(--ink-2)">nóng lưu thông quanh hạt cà phê.</text>
      </g>

      <!-- Panel 3: Radiation -->
      <g transform="translate(552, 70)">
        <rect width="242" height="250" rx="5" fill="var(--bg)" stroke="var(--rule)"/>
        <text x="18" y="28" font-family="var(--sans)" font-size="10.5" font-weight="600" letter-spacing="1" fill="var(--ink-2)">03 · BỨC XẠ</text>
        <text x="18" y="48" font-family="var(--serif)" font-size="18" font-weight="500" fill="var(--ink)">Radiation</text>
        <!-- Radiating waves to bean -->
        <circle cx="121" cy="138" r="17" fill="var(--ink)" fill-opacity="0.09" stroke="var(--ink)" stroke-width="1.6"/>
        <path d="M 52,102 Q 66,108 78,116 M 190,102 Q 176,108 164,116 M 52,174 Q 66,166 78,158 M 190,174 Q 176,166 164,158" fill="none" stroke="var(--ink-2)" stroke-width="1.6" stroke-dasharray="3 3"/>
        <circle cx="121" cy="138" r="34" fill="none" stroke="var(--rule-strong)" stroke-width="1" stroke-dasharray="2 4"/>
        <text x="18" y="216" font-family="var(--sans)" font-size="11.5" fill="var(--ink-2)">Năng lượng truyền qua sóng bức</text>
        <text x="18" y="233" font-family="var(--sans)" font-size="11.5" fill="var(--ink-2)">xạ từ bề mặt nóng không cần tiếp xúc.</text>
      </g>
    </svg>`
  },

  'water-buffer': {
    code: 'SƠ ĐỒ 04 · HÓA HỌC NƯỚC PHA',
    title: 'Hai nguồn nước có pH gần nhau nhưng khác nhau về độ kiềm (khả năng đệm)',
    caption: 'Minh họa mối quan hệ giữa pH, độ kiềm (bicarbonate) và axit trong cà phê. pH chỉ ghi nhận trạng thái tại thời điểm đo; độ kiềm quyết định mức độ trung hòa axit khi nước tiếp xúc với bột cà phê.',
    svg: `<svg viewBox="0 0 820 330" role="img" aria-label="Sơ đồ so sánh nước độ kiềm thấp và nước độ kiềm cao khi tiếp xúc axit trong cà phê">
      <rect x="0.5" y="0.5" width="819" height="329" rx="6" fill="var(--diagram-bg)" stroke="var(--rule)"/>
      <text x="26" y="34" font-family="var(--sans)" font-size="10.5" font-weight="600" letter-spacing="1.4" fill="var(--ink-3)">SO SÁNH TRẠNG THÁI pH VÀ KHẢ NĂNG ĐỆM (ĐỘ KIỀM)</text>
      <line x1="26" y1="46" x2="794" y2="46" stroke="var(--rule)"/>

      <!-- Top row: Sample A -->
      <g transform="translate(26, 72)">
        <rect width="768" height="106" rx="5" fill="var(--bg)" stroke="var(--rule)"/>
        <text x="20" y="30" font-family="var(--sans)" font-size="12.5" font-weight="600" fill="var(--accent)">Mẫu nước A · pH trung tính · Độ kiềm thấp</text>
        <text x="20" y="50" font-family="var(--sans)" font-size="11.5" fill="var(--ink-2)">Ít ion bicarbonate → Khả năng trung hòa axit yếu hơn</text>
        <!-- Visual bar -->
        <rect x="20" y="66" width="150" height="22" rx="3" fill="var(--accent)" fill-opacity="0.16" stroke="var(--accent)"/>
        <text x="95" y="81" text-anchor="middle" font-family="var(--sans)" font-size="11" font-weight="600" fill="var(--accent)">Đệm kiềm ít</text>
        <text x="190" y="81" font-family="var(--sans)" font-size="13" fill="var(--ink-3)">+</text>
        <rect x="210" y="66" width="210" height="22" rx="3" fill="var(--accent-warm)" fill-opacity="0.16" stroke="var(--accent-warm)"/>
        <text x="315" y="81" text-anchor="middle" font-family="var(--sans)" font-size="11" font-weight="600" fill="var(--accent-warm)">Axit từ hạt cà phê</text>
        <text x="442" y="81" font-family="var(--sans)" font-size="13" fill="var(--ink-3)">→</text>
        <text x="466" y="81" font-family="var(--sans)" font-size="11.8" font-weight="600" fill="var(--ink)">pH dịch chiết giảm rõ hơn; giữ cấu trúc chua sáng</text>
      </g>

      <!-- Bottom row: Sample B -->
      <g transform="translate(26, 196)">
        <rect width="768" height="106" rx="5" fill="var(--bg)" stroke="var(--rule)"/>
        <text x="20" y="30" font-family="var(--sans)" font-size="12.5" font-weight="600" fill="var(--accent-warm)">Mẫu nước B · pH ban đầu tương đương · Độ kiềm cao</text>
        <text x="20" y="50" font-family="var(--sans)" font-size="11.5" fill="var(--ink-2)">Nhiều ion bicarbonate → Chống lại sự thay đổi pH mạnh hơn</text>
        <rect x="20" y="66" width="250" height="22" rx="3" fill="var(--accent-warm)" fill-opacity="0.22" stroke="var(--accent-warm)"/>
        <text x="145" y="81" text-anchor="middle" font-family="var(--sans)" font-size="11" font-weight="600" fill="var(--accent-warm)">Đệm kiềm (bicarbonate) lớn</text>
        <text x="288" y="81" font-family="var(--sans)" font-size="13" fill="var(--ink-3)">+</text>
        <rect x="306" y="66" width="160" height="22" rx="3" fill="var(--ink-3)" fill-opacity="0.14" stroke="var(--ink-3)"/>
        <text x="386" y="81" text-anchor="middle" font-family="var(--sans)" font-size="11" fill="var(--ink-2)">Axit bị trung hòa</text>
        <text x="486" y="81" font-family="var(--sans)" font-size="13" fill="var(--ink-3)">→</text>
        <text x="508" y="81" font-family="var(--sans)" font-size="11.8" font-weight="600" fill="var(--ink)">pH thay đổi ít hơn; cảm nhận vị chua bị nén xuống</text>
      </g>
    </svg>`
  }
};

const ARTICLE_DIAGRAM = {
  'so-che-thu-hoach': 'cherry-anatomy',
  'so-che-qua-trinh-len-men': 'fermentation-matrix',
  'so-che-nhiet-do-thoi-gian': 'fermentation-matrix',
  'rang-truyen-nhiet': 'heat-transfer',
  'rang-do-nhiet-do': 'heat-transfer',
  'pha-che-do-kiem': 'water-buffer',
  'pha-che-do-cung': 'water-buffer',
  'pha-che-tds-cua-nuoc': 'water-buffer'
};

function renderDiagramFigure(key) {
  const fig = DIAGRAMS[key];
  if (!fig) return '';
  return `<figure class="sci-figure">
    <div class="sci-figure-head">
      <span class="rubric">${fig.code}</span>
      <strong>${fig.title}</strong>
    </div>
    <div class="sci-figure-canvas">${fig.svg}</div>
    <figcaption>${fig.caption}</figcaption>
  </figure>`;
}
