/**
 * Dữ liệu 12 bài tập thực hành CSS Properties chia theo 5 chủ đề từ cơ bản đến nâng cao.
 * Để thêm bài tập mới: chỉ cần thêm 1 object theo cấu trúc chuẩn vào mảng CHALLENGES.
 */
window.PROPERTIES_DATA = {
  PROP_ARCS: [
    {
      id: "parc1",
      tab: "1. Box Model",
      title: "Hồi 1: Box Model — Cấu Trúc Khối Hộp",
      desc: "Mọi phần tử HTML đều là một chiếc hộp chữ nhật gồm 4 lớp từ trong ra ngoài: Content → Padding → Border → Margin.",
      lessons: [
        {
          syntax: "box-sizing: border-box",
          name: "Giáp Chuẩn Kích Thước (box-sizing)",
          when: "Luôn bật ở đầu mọi dự án (* { box-sizing: border-box; }) để chiều rộng width không bị phình to khi thêm padding hoặc border.",
          how: "content-box (mặc định): width chỉ tính phần chữ bên trong. border-box: width bao gồm cả content + padding + border.",
          warn: "Nếu quên border-box, đặt 2 cột width: 50% kèm padding sẽ bị rớt hàng ngay lập tức!",
          explain: "Thử xóa dòng box-sizing: border-box ở ô bên trên để thấy chiếc hộp phình từ 200px thành 250px!",
          targetSelector: ".box",
          html: `<div class="box">CHIẾC HỘP 200px</div>`,
          baseCss: `.box { background: #fef08a; text-align: center; font-weight: 800; font-size: 13px; }`,
          demoCss: `box-sizing: border-box;\nwidth: 200px;\npadding: 20px;\nborder: 5px solid #111827;`
        },
        {
          syntax: "padding / margin / border",
          name: "Khoảng Thở Trong & Lề Ngoài",
          when: "Dùng padding để tạo khoảng trống bên trong nút/thẻ; dùng margin để đẩy khoảng cách giữa các khối với nhau.",
          how: "Có thể viết gộp 4 cạnh: padding: 12px 20px; (trên-dưới 12px, trái-phải 20px).",
          warn: "2 khối xếp dọc cạnh nhau có margin-bottom và margin-top sẽ bị gộp lề (margin collapse), chỉ lấy số lớn hơn.",
          explain: "padding màu xanh đẩy chữ vào trong; border là viền đen 3px; margin đẩy khối tách khỏi mép khung xám.",
          targetSelector: ".card",
          html: `<div style="background:#e2e8f0; overflow:hidden;"><div class="card">THẺ CHIÊU THỨC</div></div>`,
          baseCss: `.card { background: #ffffff; font-weight: 800; font-size: 14px; }`,
          demoCss: `padding: 16px 24px;\nmargin: 14px;\nborder: 3px solid #111827;`
        }
      ]
    },
    {
      id: "parc2",
      tab: "2. Typography",
      title: "Hồi 2: Typography — Nghệ Thuật Chữ Nghĩa",
      desc: "Kiểm soát màu sắc, kích thước, độ đậm, căn lề và độ thoáng dòng để giao diện sắc nét, dễ đọc.",
      lessons: [
        {
          syntax: "color / font-size / font-weight",
          name: "Sắc Thái & Uy Lực Chữ",
          when: "Phân cấp tiêu đề (h1, h2) với văn bản thường bằng kích thước và độ đậm (400 thường, 700 bold, 900 cực đậm).",
          how: "color nhận mã Hex (#dc2626), rgb(), hoặc tên màu; text-align căn trái/giữa/phải (left/center/right).",
          warn: "Luôn đảm bảo độ tương phản cao giữa màu chữ (color) và màu nền để người đọc không bị mỏi mắt.",
          explain: "Tiêu đề dùng cỡ 24px, độ đậm 800, căn giữa và màu đỏ thẫm tạo điểm nhấn Manga rõ rệt.",
          targetSelector: ".title",
          html: `<div style="background:#fffbeb; border:2px solid #111827; padding:16px;"><h2 class="title" style="margin:0;">HỎA LONG TRẢM</h2></div>`,
          baseCss: ``,
          demoCss: `color: #dc2626;\nfont-size: 24px;\nfont-weight: 800;\ntext-align: center;`
        },
        {
          syntax: "line-height: 1.6",
          name: "Độ Thoáng Giãn Dòng",
          when: "Áp dụng cho mọi đoạn văn bản dài (bài viết, mô tả, card) để các dòng không bị dính sát vào nhau.",
          how: "Dùng số không đơn vị (1.5 đến 1.7) để tự nhân theo font-size hiện tại.",
          warn: "Tránh đặt line-height cố định theo px nếu font-size có thể thay đổi trên mobile.",
          explain: "Thử đổi line-height xuống 1.0 rồi tăng lại 1.65 để cảm nhận ngay sự khác biệt về độ dễ đọc!",
          targetSelector: ".para",
          html: `<p class="para" style="margin:0; background:#fff; padding:12px; border:2px solid #111827;">Kẻ nắm giữ thuộc tính CSS mới chỉ học được cách tụ lực. Kẻ tinh thông khoảng thở và tỷ lệ chữ mới là Tông Sư giao diện thực thụ.</p>`,
          baseCss: ``,
          demoCss: `font-size: 15px;\nline-height: 1.65;\ncolor: #1f2937;`
        }
      ]
    },
    {
      id: "parc3",
      tab: "3. Visuals",
      title: "Hồi 3: Background & Hiệu Ứng Thị Giác",
      desc: "Tạo chiều sâu và phong cách với màu chuyển sắc (gradient), bo góc (border-radius), đổ bóng (box-shadow) và độ mờ (opacity).",
      lessons: [
        {
          syntax: "linear-gradient / border-radius",
          name: "Dải Màu Chuyển & Bo Góc",
          when: "Dùng cho nút bấm CTA, huy hiệu cấp bậc, hoặc banner nổi bật.",
          how: "linear-gradient(góc, màu-1, màu-2). Đặt border-radius: 999px để tạo hình viên thuốc.",
          warn: "Dùng background-image (hoặc background) cho gradient; background-color thuần không nhận gradient.",
          explain: "Dải màu 90deg chạy từ đỏ sang vàng kết hợp bo góc 999px tạo ngay huy hiệu chiến đấu.",
          targetSelector: ".badge",
          html: `<div style="padding:20px; text-align:center;"><span class="badge" style="display:inline-block; padding:10px 22px; font-weight:900;">🔥 CẤP S+</span></div>`,
          baseCss: ``,
          demoCss: `background-image: linear-gradient(90deg, #ef4444, #f59e0b);\ncolor: #ffffff;\nborder-radius: 999px;`
        },
        {
          syntax: "box-shadow / opacity",
          name: "Đổ Bóng & Độ Trong Suốt",
          when: "box-shadow tạo bóng nổi (hoặc bóng cứng phong cách Manga khi blur = 0); opacity chỉnh độ mờ từ 0 đến 1.",
          how: "box-shadow: X Y blur màu; (VD: 6px 6px 0 #111827 cho bóng cứng, 0 8px 20px rgba(0,0,0,0.15) cho bóng mềm).",
          warn: "opacity ảnh hưởng lên cả chữ và con bên trong; nếu chỉ muốn nền trong suốt, hãy dùng rgba().",
          explain: "Bóng cứng 6px 6px 0 #111827 tạo cảm giác khối thẻ nổi bật ngay trên trang truyện.",
          targetSelector: ".card",
          html: `<div class="card" style="background:#fef3c7; border:3px solid #111827; padding:20px; font-weight:800; text-align:center;">🃏 LÁ BÀI MANGA</div>`,
          baseCss: ``,
          demoCss: `border-radius: 12px;\nbox-shadow: 6px 6px 0 #111827;\nopacity: 0.95;`
        }
      ]
    },
    {
      id: "parc4",
      tab: "4. Flex & Grid",
      title: "Hồi 4: Bố Cục Flexbox & CSS Grid",
      desc: "Hai vũ khí tối thượng để dàn trang: Flexbox mạnh về 1 chiều (hàng/cột), CSS Grid mạnh về 2 chiều (lưới nhiều cột).",
      lessons: [
        {
          syntax: "display: flex / justify / align",
          name: "Flexbox Căn Giữa & Dàn Hàng",
          when: "Căn giữa phần tử, làm thanh điều hướng (navbar), hoặc xếp các nút/thẻ thẳng hàng kèm khoảng cách gap.",
          how: "justify-content căn theo trục chính (mặc định ngang); align-items căn theo trục phụ (mặc định dọc).",
          warn: "Nếu đổi flex-direction: column, 2 trục sẽ đảo vai trò cho nhau!",
          explain: "Thử đổi justify-content thành space-between hoặc flex-end để thấy 2 chiến binh di chuyển ngay lập tức!",
          targetSelector: ".ring",
          html: `<div class="ring"><div class="f">🥷 A</div><div class="f b">⚔️ B</div></div>`,
          baseCss: `.ring { height: 140px; background: #e0f2fe; border: 2px solid #0284c7; border-radius: 8px; } .f { width: 52px; height: 52px; background: #111827; color: #fff; font-weight: 800; border-radius: 8px; display: flex; align-items: center; justify-content: center; } .f.b { background: #ef4444; }`,
          demoCss: `display: flex;\njustify-content: center;\nalign-items: center;\ngap: 16px;`
        },
        {
          syntax: "display: grid / repeat(3, 1fr)",
          name: "CSS Grid Chia Lưới Đều",
          when: "Dàn danh sách sản phẩm, thư viện ảnh, dashboard nhiều cột đều nhau.",
          how: "grid-template-columns: repeat(3, 1fr); chia 3 cột bằng nhau (1fr = 1 phần không gian còn lại).",
          warn: "Dùng gap thay cho margin để khoảng cách giữa các ô lưới luôn đều tăm tắp.",
          explain: "Thử sửa repeat(3, 1fr) thành repeat(2, 1fr) hoặc 1fr 2fr 1fr để xem lưới biến hình!",
          targetSelector: ".grid",
          html: `<div class="grid"><div class="c">1</div><div class="c">2</div><div class="c">3</div><div class="c">4</div><div class="c">5</div><div class="c">6</div></div>`,
          baseCss: `.grid { background: #ecfdf5; border: 2px solid #059669; padding: 10px; border-radius: 8px; } .c { background: #10b981; color: #fff; font-weight: 800; padding: 12px 0; text-align: center; border-radius: 6px; }`,
          demoCss: `display: grid;\ngrid-template-columns: repeat(3, 1fr);\ngap: 10px;`
        }
      ]
    },
    {
      id: "parc5",
      tab: "5. Position & Overflow",
      title: "Hồi 5: Định Vị Tọa Độ, Tầng Lớp & Tràn Khung",
      desc: "Ghim huy hiệu vào góc thẻ, xếp thứ tự đè lớp (z-index) và xử lý thanh cuộn khi nội dung vượt khung.",
      lessons: [
        {
          syntax: "position: absolute + relative",
          name: "Ghim Tọa Độ Theo Thẻ Cha",
          when: "Gắn badge 'NEW', nút đóng 'X', hoặc số thông báo ở góc trên thẻ.",
          how: "Thẻ cha đặt position: relative; thẻ con đặt position: absolute; kèm top/right/bottom/left.",
          warn: "Nếu thẻ cha quên position: relative, thẻ con sẽ bay ra tận mép màn hình!",
          explain: "Thử đổi top: 8px; right: 8px thành bottom: 8px; left: 8px để thấy nhãn NEW nhảy góc!",
          targetSelector: ".tag",
          html: `<div style="position:relative; height:105px; background:#fff; border:2px solid #111827; border-radius:8px; padding:14px;"><strong>🗡️ Kiếm Ánh Sáng</strong><span class="tag" style="background:#ef4444; color:#fff; font-size:11px; font-weight:900; padding:3px 8px; border-radius:4px;">NEW</span></div>`,
          baseCss: ``,
          demoCss: `position: absolute;\ntop: 8px;\nright: 8px;`
        },
        {
          syntax: "z-index / overflow: auto",
          name: "Chiều Sâu Z-Index & Thanh Cuộn",
          when: "z-index đưa popup/header nổi lên trên nội dung khác; overflow: auto tạo thanh cuộn gọn khi nội dung dài.",
          how: "z-index CHỈ hoạt động khi phần tử có position khác static (VD: relative, absolute).",
          warn: "Thử xóa dòng position: relative ở bên trên — khối vàng sẽ chìm ngay xuống dưới khói mù!",
          explain: "z-index: 20 kết hợp position: relative giúp Tướng Chính đè lên khối Khói Mù (z-index: 10).",
          targetSelector: ".hero",
          html: `<div style="position:relative; height:115px;"><div class="hero" style="width:165px; padding:12px; background:#fde047; border:2px solid #111827; font-weight:900; border-radius:8px;">🦸 TƯỚNG CHÍNH</div><div style="position:absolute; top:16px; left:22px; z-index:10; width:210px; padding:18px; background:rgba(100,116,139,0.92); color:#fff; font-weight:800; border-radius:8px;">🌫️ KHÓI MÙ (z: 10)</div></div>`,
          baseCss: ``,
          demoCss: `position: relative;\nz-index: 20;`
        }
      ]
    }
  ],

  CATEGORIES: [
    { id: "all", label: "Tất Cả (12)" },
    { id: "box-model", label: "1. Box Model" },
    { id: "typography", label: "2. Typography" },
    { id: "visuals", label: "3. Background & Visuals" },
    { id: "layout", label: "4. Flexbox & Grid" },
    { id: "position", label: "5. Position & Overflow" }
  ],

  CHALLENGES: [
    /* === 1. BOX MODEL === */
    {
      id: "bm-box-sizing",
      category: "box-model",
      name: "Giáp Box-Sizing",
      title: "Khiên Chắn Chuẩn Kích Thước (box-sizing)",
      targetSelector: ".shield",
      mission: "Khối .shield đang bị phình to vượt khung 200px vì padding và border cộng dồn. Hãy giữ nguyên width: 200px, padding: 20px, border: 5px solid #111827 nhưng ép tổng chiều rộng thực tế (tính cả viền) đúng bằng 200px!",
      syntaxGuide: "box-sizing: border-box; giúp width/height bao gồm luôn cả padding và border bên trong, không bị nở khung.",
      html: `<div class="arena-box"><div class="shield">KHIÊN HỘ THÂN (200px)</div></div>`,
      baseCss: `
        .arena-box { padding: 8px; }
        .shield {
          box-sizing: content-box;
          width: 200px;
          padding: 20px;
          border: 5px solid #111827;
          background: #fef08a;
          font-weight: 800;
          font-size: 13px;
          text-align: center;
        }
      `,
      ghostLabel: "Khung đỏ đứt nét rộng đúng 200px chuẩn",
      ghostCss: `.arena-box::after { content: "Khung chuẩn 200px"; display: block; width: 200px; margin-top: 8px; border: 2px dashed #ef4444; color: #ef4444; font-size: 11px; text-align: center; padding: 2px 0; }`,
      starterCss: `width: 200px;\npadding: 20px;\nborder: 5px solid #111827;\n/* Thêm box-sizing ở đây */`,
      solutionCss: `width: 200px;\npadding: 20px;\nborder: 5px solid #111827;\nbox-sizing: border-box;`,
      hints: [
        "Mặc định trình duyệt dùng box-sizing: content-box nên 200px + 20px*2 + 5px*2 = 250px.",
        "Hãy đổi thuộc tính box-sizing sang giá trị border-box.",
        "Đáp án: box-sizing: border-box;"
      ],
      checks: [
        { label: "box-sizing là border-box", type: "exact", computedProp: "boxSizing", expected: "border-box" },
        { label: "Tổng chiều rộng thực tế = 200px", type: "px", computedProp: "width", expected: 200 },
        { label: "padding = 20px", type: "px", computedProp: "paddingTop", expected: 20 }
      ]
    },
    {
      id: "bm-spacing",
      category: "box-model",
      name: "Đệm & Viền Thẻ",
      title: "Thẻ Chiêu Thức Cân Đối (margin, padding, border)",
      targetSelector: ".skill-card",
      mission: "Tạo vùng đệm bên trong (padding) tối thiểu 16px, đẩy lề ngoài (margin) 12px, và viền (border) dày 3px màu đen (#111827) cho .skill-card.",
      syntaxGuide: "padding: tạo khoảng thở bên trong viền; margin: đẩy khoảng cách với phần tử xung quanh; border: 3px solid #111827.",
      html: `<div class="wrap"><div class="skill-card">⚔️ NHẤT KIẾM ĐOẠT MỆNH</div></div>`,
      baseCss: `
        .wrap { background: #e2e8f0; border: 1px solid #94a3b8; overflow: hidden; }
        .skill-card { background: #ffffff; font-weight: 800; font-size: 14px; }
      `,
      ghostLabel: "Có lề ngoài xám, viền đen 3px và đệm trong rộng rãi",
      ghostCss: `.skill-card { outline: 2px dashed #7c3aed; outline-offset: 4px; }`,
      starterCss: `padding: 4px;\nmargin: 0px;\nborder: 1px solid #111827;`,
      solutionCss: `padding: 16px;\nmargin: 12px;\nborder: 3px solid #111827;`,
      hints: [
        "Tăng padding lên 16px (hoặc hơn) để chữ không dính sát viền.",
        "Đặt margin: 12px và border: 3px solid #111827.",
        "Đáp án: padding: 16px; margin: 12px; border: 3px solid #111827;"
      ],
      checks: [
        { label: "padding >= 16px", type: "px", computedProp: "paddingTop", min: 16, max: 60 },
        { label: "margin >= 12px", type: "px", computedProp: "marginTop", min: 12, max: 60 },
        { label: "border-width = 3px", type: "px", computedProp: "borderTopWidth", expected: 3 },
        { label: "border-color = #111827", type: "color", computedProp: "borderTopColor", expected: ["#111827", "rgb(17, 24, 39)"] }
      ]
    },

    /* === 2. TYPOGRAPHY === */
    {
      id: "typo-heading",
      category: "typography",
      name: "Danh Hiệu Tướng",
      title: "Khắc Danh Hiệu Chiến Binh (color, font-size, font-weight, text-align)",
      targetSelector: ".hero-title",
      mission: "Làm nổi bật .hero-title: chữ màu đỏ thẫm (#dc2626), cỡ chữ 24px, in đậm (bold / 700 trở lên) và căn giữa (center).",
      syntaxGuide: "color: màu chữ; font-size: cỡ chữ; font-weight: bold | 700; text-align: center.",
      html: `<div class="banner-card"><h2 class="hero-title">KIẾM THÁNH HỎA LONG</h2></div>`,
      baseCss: `
        .banner-card { background: #fffbeb; border: 2px solid #111827; padding: 18px; }
        .hero-title { margin: 0; font-size: 14px; font-weight: 400; color: #64748b; text-align: left; }
      `,
      ghostLabel: "Chữ căn giữa, đỏ #dc2626, to 24px và in đậm",
      ghostCss: `.banner-card { border-style: dashed; border-color: #dc2626; }`,
      starterCss: `color: #64748b;\nfont-size: 14px;\nfont-weight: 400;\ntext-align: left;`,
      solutionCss: `color: #dc2626;\nfont-size: 24px;\nfont-weight: 700;\ntext-align: center;`,
      hints: [
        "Đổi color thành #dc2626 và font-size thành 24px.",
        "Đặt font-weight: 700 (hoặc bold) và text-align: center.",
        "Đáp án: color: #dc2626; font-size: 24px; font-weight: 700; text-align: center;"
      ],
      checks: [
        { label: "color là #dc2626", type: "color", computedProp: "color", expected: "#dc2626" },
        { label: "font-size = 24px", type: "px", computedProp: "fontSize", expected: 24 },
        { label: "font-weight >= 700 (bold)", type: "fontWeight", computedProp: "fontWeight", min: 700 },
        { label: "text-align là center", type: "exact", computedProp: "textAlign", expected: "center" }
      ]
    },
    {
      id: "typo-readability",
      category: "typography",
      name: "Mật Thư Dễ Đọc",
      title: "Giãn Dòng Mật Thư (line-height, font-size, color)",
      targetSelector: ".scroll-text",
      mission: "Đoạn văn .scroll-text đang bị díu chữ rất khó đọc. Hãy chỉnh font-size: 16px, line-height từ 1.5 đến 1.8 (VD: 1.6), và màu chữ tối dễ đọc (#1f2937).",
      syntaxGuide: "line-height: 1.6 (không đơn vị) giúp khoảng cách dòng tự động nhân theo font-size hiện tại.",
      html: `<article class="scroll-box"><p class="scroll-text">Kẻ nắm giữ thuộc tính CSS mới chỉ học được cách tụ lực. Kẻ tinh thông bố cục và khoảng thở mới là Tông Sư giao diện thực thụ.</p></article>`,
      baseCss: `
        .scroll-box { background: #ffffff; border: 2px solid #111827; padding: 14px; }
        .scroll-text { margin: 0; font-size: 12px; line-height: 1; color: #9ca3af; }
      `,
      ghostLabel: "Cỡ chữ 16px, giãn dòng thoáng 1.6, chữ đậm #1f2937",
      ghostCss: `.scroll-box { box-shadow: 4px 4px 0 #16a34a; }`,
      starterCss: `font-size: 12px;\nline-height: 1;\ncolor: #9ca3af;`,
      solutionCss: `font-size: 16px;\nline-height: 1.6;\ncolor: #1f2937;`,
      hints: [
        "Đặt font-size: 16px để chữ to rõ.",
        "Đặt line-height: 1.6 và color: #1f2937.",
        "Đáp án: font-size: 16px; line-height: 1.6; color: #1f2937;"
      ],
      checks: [
        { label: "font-size = 16px", type: "px", computedProp: "fontSize", expected: 16 },
        { label: "line-height trong khoảng 1.5 – 1.8", type: "lineHeightRatio", computedProp: "lineHeight", min: 1.48, max: 1.85 },
        { label: "color là #1f2937", type: "color", computedProp: "color", expected: "#1f2937" }
      ]
    },

    /* === 3. BACKGROUND & VISUALS === */
    {
      id: "bg-gradient-badge",
      category: "visuals",
      name: "Huy Hiệu Hỏa Ngục",
      title: "Dải Màu Chuyển & Bo Góc (linear-gradient, border-radius)",
      targetSelector: ".badge-fire",
      mission: "Biến .badge-fire thành huy hiệu rực lửa: nền chuyển sắc linear-gradient(90deg, #ef4444, #f59e0b), chữ màu trắng (#ffffff) và bo tròn viên thuốc border-radius: 999px.",
      syntaxGuide: "background-image: linear-gradient(góc, màu-1, màu-2); border-radius: 999px tạo hình viên thuốc.",
      html: `<div class="center-pad"><span class="badge-fire">🔥 CẤP S+</span></div>`,
      baseCss: `
        .center-pad { padding: 24px; text-align: center; }
        .badge-fire { display: inline-block; padding: 10px 22px; font-weight: 900; font-size: 15px; background-color: #e2e8f0; color: #111827; }
      `,
      ghostLabel: "Nền chuyển màu đỏ-vàng, chữ trắng, bo tròn viên thuốc",
      ghostCss: `.badge-fire { outline: 2px dashed #ef4444; outline-offset: 4px; }`,
      starterCss: `color: #111827;\nborder-radius: 0px;`,
      solutionCss: `background-image: linear-gradient(90deg, #ef4444, #f59e0b);\ncolor: #ffffff;\nborder-radius: 999px;`,
      hints: [
        "Dùng background-image: linear-gradient(90deg, #ef4444, #f59e0b);",
        "Thêm color: #ffffff; và border-radius: 999px; (hoặc 24px trở lên).",
        "Đáp án: background-image: linear-gradient(90deg, #ef4444, #f59e0b); color: #ffffff; border-radius: 999px;"
      ],
      checks: [
        { label: "Có background linear-gradient", type: "contains", computedProp: "backgroundImage", expected: "linear-gradient" },
        { label: "Chữ màu trắng (#fff / white)", type: "color", computedProp: "color", expected: "#ffffff" },
        { label: "border-radius >= 20px", type: "px", computedProp: "borderTopLeftRadius", min: 20, max: 9999 }
      ]
    },
    {
      id: "bg-shadow-aura",
      category: "visuals",
      name: "Hào Quang & Ẩn Thân",
      title: "Đổ Bóng Manga & Độ Mờ (box-shadow, border-radius, opacity)",
      targetSelector: ".manga-card",
      mission: "Tạo hiệu ứng thẻ bài Manga: bo góc 12px, đổ bóng cứng box-shadow: 6px 6px 0 #111827, và giảm độ mờ nhẹ opacity: 0.9.",
      syntaxGuide: "box-shadow: X Y blur color; opacity: 0 đến 1 (0 là tàng hình, 1 là rõ 100%).",
      html: `<div class="manga-card">🃏 LÁ BÀI TRIỆU HỒI</div>`,
      baseCss: `
        .manga-card { background: #fef3c7; border: 3px solid #111827; padding: 22px; font-weight: 800; text-align: center; }
      `,
      ghostLabel: "Bo góc 12px + đổ bóng cứng + opacity 0.9",
      ghostCss: `.manga-card { outline: 2px dashed #2563eb; outline-offset: 6px; }`,
      starterCss: `border-radius: 0px;\nbox-shadow: none;\nopacity: 1;`,
      solutionCss: `border-radius: 12px;\nbox-shadow: 6px 6px 0 #111827;\nopacity: 0.9;`,
      hints: [
        "Đặt border-radius: 12px; để bo tròn 4 góc.",
        "Đặt box-shadow: 6px 6px 0 #111827; và opacity: 0.9;",
        "Đáp án: border-radius: 12px; box-shadow: 6px 6px 0 #111827; opacity: 0.9;"
      ],
      checks: [
        { label: "border-radius >= 10px", type: "px", computedProp: "borderTopLeftRadius", min: 10, max: 100 },
        { label: "Có box-shadow", type: "notNone", computedProp: "boxShadow" },
        { label: "opacity trong khoảng 0.7 – 0.95", type: "opacityRange", computedProp: "opacity", min: 0.7, max: 0.95 }
      ]
    },

    /* === 4. LAYOUT: FLEXBOX & GRID === */
    {
      id: "layout-flex-center",
      category: "layout",
      name: "Flex Căn Giữa",
      title: "Trận Pháp Căn Giữa Tuyệt Đối (display: flex)",
      targetSelector: ".dojo-ring",
      mission: "Đưa 2 chiến binh vào CHÍNH GIỮA võ đài .dojo-ring theo cả chiều ngang lẫn chiều dọc, đồng thời tách nhau ra khoảng gap: 16px.",
      syntaxGuide: "display: flex; justify-content: center; (căn ngang) align-items: center; (căn dọc) gap: 16px;",
      html: `<div class="dojo-ring"><div class="fighter a">🥷 A</div><div class="fighter b">⚔️ B</div></div>`,
      baseCss: `
        .dojo-ring { height: 150px; background: #e0f2fe; border: 2px solid #0284c7; border-radius: 8px; }
        .fighter { width: 54px; height: 54px; background: #111827; color: #fff; font-weight: 800; border-radius: 8px; display: flex; align-items: center; justify-content: center; }
        .fighter.b { background: #ef4444; }
      `,
      ghostLabel: "2 khối nằm giữa tâm võ đài, cách nhau 16px",
      ghostCss: `.dojo-ring::after { content: "+"; position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); color: rgba(2, 132, 199, 0.35); font-size: 32px; pointer-events: none; }`,
      starterCss: `display: block;\n/* Thêm thuộc tính Flex để căn giữa */`,
      solutionCss: `display: flex;\njustify-content: center;\nalign-items: center;\ngap: 16px;`,
      hints: [
        "Bật Flexbox bằng display: flex;",
        "Thêm justify-content: center; align-items: center; và gap: 16px;",
        "Đáp án: display: flex; justify-content: center; align-items: center; gap: 16px;"
      ],
      checks: [
        { label: "display là flex", type: "exact", computedProp: "display", expected: "flex" },
        { label: "justify-content là center", type: "exact", computedProp: "justifyContent", expected: "center" },
        { label: "align-items là center", type: "exact", computedProp: "alignItems", expected: "center" },
        { label: "gap >= 12px", type: "px", computedProp: "rowGap", min: 12, max: 60 }
      ]
    },
    {
      id: "layout-flex-col",
      category: "layout",
      name: "Flex Cột Dọc",
      title: "Xếp Hàng Dọc Cách Đều (flex-direction: column)",
      targetSelector: ".tower",
      mission: "Chuyển đội hình .tower sang xếp DỌC (column) và đẩy phần tử đầu lên đỉnh, phần tử cuối xuống đáy bằng justify-content: space-between.",
      syntaxGuide: "flex-direction: column; xoay trục chính sang chiều dọc -> lúc này justify-content điều khiển chiều dọc!",
      html: `<div class="tower"><div class="floor">🏯 Đỉnh Tháp</div><div class="floor">⛩️ Cổng Tháp</div></div>`,
      baseCss: `
        .tower { height: 155px; background: #f3e8ff; border: 2px solid #7c3aed; padding: 10px; border-radius: 8px; }
        .floor { background: #7c3aed; color: #fff; font-weight: 700; padding: 8px 12px; border-radius: 6px; font-size: 13px; }
      `,
      ghostLabel: "Đỉnh Tháp dính mép trên, Cổng Tháp dính mép dưới",
      ghostCss: `.tower { outline: 2px dashed #7c3aed; outline-offset: 3px; }`,
      starterCss: `display: flex;\nflex-direction: row;\njustify-content: flex-start;`,
      solutionCss: `display: flex;\nflex-direction: column;\njustify-content: space-between;`,
      hints: [
        "Đổi flex-direction thành column để xếp từ trên xuống dưới.",
        "Đặt justify-content: space-between; để đẩy 2 phần tử ra 2 đầu.",
        "Đáp án: display: flex; flex-direction: column; justify-content: space-between;"
      ],
      checks: [
        { label: "display là flex", type: "exact", computedProp: "display", expected: "flex" },
        { label: "flex-direction là column", type: "exact", computedProp: "flexDirection", expected: "column" },
        { label: "justify-content là space-between", type: "exact", computedProp: "justifyContent", expected: "space-between" }
      ]
    },
    {
      id: "layout-grid-3",
      category: "layout",
      name: "Lưới 3 Cột",
      title: "Trận Đồ Bát Quái CSS Grid (grid-template-columns)",
      targetSelector: ".squad-grid",
      mission: "Chia .squad-grid thành Lưới 3 cột bằng nhau (repeat(3, 1fr)) với khoảng cách giữa các ô gap: 10px.",
      syntaxGuide: "display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;",
      html: `<div class="squad-grid"><div class="cell">1</div><div class="cell">2</div><div class="cell">3</div><div class="cell">4</div><div class="cell">5</div><div class="cell">6</div></div>`,
      baseCss: `
        .squad-grid { background: #ecfdf5; border: 2px solid #059669; padding: 10px; border-radius: 8px; }
        .cell { background: #10b981; color: #fff; font-weight: 800; padding: 14px 0; text-align: center; border-radius: 6px; }
      `,
      ghostLabel: "2 hàng x 3 cột đều nhau, cách nhau 10px",
      ghostCss: `.squad-grid { outline: 2px dashed #059669; outline-offset: 3px; }`,
      starterCss: `display: block;`,
      solutionCss: `display: grid;\ngrid-template-columns: repeat(3, 1fr);\ngap: 10px;`,
      hints: [
        "Bật CSS Grid bằng display: grid;",
        "Chia 3 cột đều nhau: grid-template-columns: repeat(3, 1fr); và gap: 10px;",
        "Đáp án: display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;"
      ],
      checks: [
        { label: "display là grid", type: "exact", computedProp: "display", expected: "grid" },
        { label: "Chia đúng 3 cột bằng nhau", type: "gridCols", computedProp: "gridTemplateColumns", count: 3, equal: true },
        { label: "gap >= 8px", type: "px", computedProp: "columnGap", min: 8, max: 40 }
      ]
    },

    /* === 5. POSITION & OVERFLOW === */
    {
      id: "pos-absolute-badge",
      category: "position",
      name: "Ghim Huy Hiệu",
      title: "Định Vị Tuyệt Đối (position: absolute, top, right)",
      targetSelector: ".hot-tag",
      mission: "Ghim nhãn .hot-tag vào góc TRÊN BÊN PHẢI của thẻ cha .item-box (đã đặt sẵn position: relative): cách trên 8px, cách phải 8px.",
      syntaxGuide: "position: absolute; top: 8px; right: 8px; sẽ neo phần tử theo thẻ cha gần nhất có position khác static.",
      html: `<div class="item-box"><div class="item-title">🗡️ Thanh Kiếm Ánh Sáng</div><span class="hot-tag">NEW</span></div>`,
      baseCss: `
        .item-box { position: relative; height: 110px; background: #fff; border: 2px solid #111827; border-radius: 8px; padding: 16px; }
        .item-title { font-weight: 800; font-size: 15px; }
        .hot-tag { background: #ef4444; color: #fff; font-size: 11px; font-weight: 900; padding: 3px 8px; border-radius: 4px; }
      `,
      ghostLabel: "Nhãn đỏ NEW nhảy lên góc trên bên phải (top: 8px, right: 8px)",
      ghostCss: `.item-box::after { content: "Vị trí NEW"; position: absolute; top: 8px; right: 8px; border: 2px dashed #ef4444; color: #ef4444; font-size: 10px; padding: 2px 6px; border-radius: 4px; pointer-events: none; }`,
      starterCss: `position: static;`,
      solutionCss: `position: absolute;\ntop: 8px;\nright: 8px;`,
      hints: [
        "Đặt position: absolute; cho .hot-tag.",
        "Thêm top: 8px; và right: 8px; để ghim vào góc trên phải.",
        "Đáp án: position: absolute; top: 8px; right: 8px;"
      ],
      checks: [
        { label: "position là absolute", type: "exact", computedProp: "position", expected: "absolute" },
        { label: "top = 8px", type: "px", computedProp: "top", expected: 8 },
        { label: "right = 8px", type: "px", computedProp: "right", expected: 8 }
      ]
    },
    {
      id: "pos-z-index",
      category: "position",
      name: "Phân Tầng Z-Index",
      title: "Xếp Lớp Chiều Sâu (position + z-index)",
      targetSelector: ".hero-layer",
      mission: "Chiến binh .hero-layer đang bị màn sương .fog-layer (z-index: 10) che khuất! Hãy đưa .hero-layer nổi lên trên màn sương.",
      syntaxGuide: "Lưu ý kinh điển: z-index CHỈ có tác dụng khi phần tử có position khác static (VD: relative, absolute).",
      html: `<div class="stage-z"><div class="hero-layer">🦸 TƯỚNG CHÍNH</div><div class="fog-layer">🌫️ KHÓI MÙ (z-index: 10)</div></div>`,
      baseCss: `
        .stage-z { position: relative; height: 120px; }
        .hero-layer { position: static; width: 170px; padding: 14px; background: #fde047; border: 2px solid #111827; font-weight: 900; border-radius: 8px; }
        .fog-layer { position: absolute; top: 18px; left: 24px; z-index: 10; width: 220px; padding: 20px; background: rgba(100, 116, 139, 0.92); color: #fff; font-weight: 800; border-radius: 8px; }
      `,
      ghostLabel: "Khối vàng TƯỚNG CHÍNH nổi lên đè trên khối xám KHÓI MÙ",
      ghostCss: `.hero-layer { outline: 2px dashed #16a34a; }`,
      starterCss: `/* Nhớ: z-index cần có position: relative! */\nz-index: 20;`,
      solutionCss: `position: relative;\nz-index: 20;`,
      hints: [
        "Nếu chỉ viết z-index: 20 mà quên position, trình duyệt sẽ bỏ qua vì mặc định là static!",
        "Thêm position: relative; cùng z-index: 20; (hoặc số > 10).",
        "Đáp án: position: relative; z-index: 20;"
      ],
      checks: [
        { label: "position khác static (relative/absolute)", type: "exact", computedProp: "position", expected: ["relative", "absolute", "fixed", "sticky"] },
        { label: "z-index > 10", type: "zIndexMin", computedProp: "zIndex", min: 11 }
      ]
    },
    {
      id: "pos-overflow",
      category: "position",
      name: "Cuộn Chống Tràn",
      title: "Kiểm Soát Nội Dung Tràn Khung (height, overflow)",
      targetSelector: ".scroll-pane",
      mission: "Cuộn mật thư .scroll-pane quá dài làm tràn khung! Hãy giới hạn height: 110px và bật thanh cuộn tự động overflow: auto.",
      syntaxGuide: "overflow: auto chỉ hiện thanh cuộn khi nội dung thật sự vượt quá kích thước height/width.",
      html: `<div class="scroll-pane"><p><strong>Hồi 1:</strong> Khởi đầu hành trình CSS Selector.</p><p><strong>Hồi 2:</strong> Làm chủ Box Model và khoảng đệm.</p><p><strong>Hồi 3:</strong> Căn chỉnh Flexbox & Grid thần tốc.</p><p><strong>Hồi 4:</strong> Chinh phục Position & Z-Index.</p><p><strong>Hồi 5:</strong> Trở thành Kiếm Thánh Giao Diện!</p></div>`,
      baseCss: `
        .scroll-pane { background: #fff; border: 2px solid #111827; padding: 10px 14px; border-radius: 8px; font-size: 13px; }
        .scroll-pane p { margin: 6px 0; }
      `,
      ghostLabel: "Khung cao 110px và có thanh cuộn gọn bên trong",
      ghostCss: `.scroll-pane { outline: 2px dashed #2563eb; outline-offset: 3px; }`,
      starterCss: `height: auto;\noverflow: visible;`,
      solutionCss: `height: 110px;\noverflow: auto;`,
      hints: [
        "Giới hạn chiều cao bằng height: 110px;",
        "Bật thanh cuộn tự động bằng overflow: auto; (hoặc scroll).",
        "Đáp án: height: 110px; overflow: auto;"
      ],
      checks: [
        { label: "height = 110px", type: "px", computedProp: "height", expected: 110 },
        { label: "overflow là auto hoặc scroll", type: "exact", computedProp: "overflowY", expected: ["auto", "scroll"] }
      ]
    }
  ]
};
