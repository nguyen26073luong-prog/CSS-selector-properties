/**
 * Dữ liệu bài học (ARCS) và thử thách thực chiến (STAGES) cho CSS Selector.
 */
window.SELECTOR_DATA = {
  ARCS: [
    {
      id: "arc1",
      tab: "Hồi 1: Cơ Bản",
      title: "Hồi 1: Ngũ Đại Cơ Bản Thức",
      desc: "5 chiêu nền tảng dùng hàng ngày. Hãy nắm vững cách phân biệt Thẻ (Tag), Class (.), ID (#) và ghép nhiều Class liền nhau.",
      lessons: [
        {
          syntax: ".ninja",
          name: "Ấn Chú Bang Hội (Class Selector)",
          when: "Dùng cho 90% trường hợp khi muốn tạo kiểu cho nút bấm, thẻ bài, chữ cảnh báo có thể tái sử dụng nhiều nơi.",
          how: "Đặt dấu chấm (.) trước tên class. Một thẻ HTML có thể mang nhiều class cách nhau bởi dấu cách.",
          warn: "Đặt tên class theo ý nghĩa (VD: .btn-primary) thay vì màu sắc (.red-text) để dễ sửa sau này.",
          explain: "Dấu chấm .ninja khóa toàn bộ phần tử có chứa chữ 'ninja' trong thuộc tính class.",
          dom: [
            { tag: "div", id: "lang-la", cls: "team", depth: 0, children: [
              { tag: "button", cls: "ninja", text: "Tân binh", depth: 1 },
              { tag: "button", cls: "ninja thuong-nhan", text: "Kakashi", depth: 1 },
              { tag: "span", cls: "dan-lang", text: "Người bán mì", depth: 1 }
            ]}
          ]
        },
        {
          syntax: ".ninja.thuong-nhan",
          name: "Song Ấn Hợp Kích (Multi-Class)",
          when: "Khi bạn muốn chọn phần tử phải có ĐỒNG THỜI cả 2 class (ví dụ: vừa là nút .btn, vừa là loại .active).",
          how: "Viết 2 dấu chấm LIỀN NHAU không có khoảng trắng ở giữa.",
          warn: "Nếu thêm dấu cách (.ninja .thuong-nhan), ý nghĩa sẽ biến thành tìm con nằm bên trong!",
          explain: "Viết liền .ninja.thuong-nhan đòi hỏi 1 thẻ phải mang cả 2 ấn chú mới trúng đòn.",
          dom: [
            { tag: "div", id: "lang-la", cls: "team", depth: 0, children: [
              { tag: "button", cls: "ninja", text: "Hạ Nhẫn (chỉ có 1 class)", depth: 1 },
              { tag: "button", cls: "ninja thuong-nhan", text: "Kakashi (đủ cả 2 class)", depth: 1 },
              { tag: "button", cls: "samurai thuong-nhan", text: "Samurai (thiếu .ninja)", depth: 1 }
            ]}
          ]
        },
        {
          syntax: "#hokage",
          name: "Chân Danh Độc Tôn (ID Selector)",
          when: "Chỉ dùng cho phần tử duy nhất toàn trang (ví dụ #header, #main-nav) hoặc khi cần neo link (#section-1).",
          how: "Đặt dấu thăng (#) trước tên id.",
          warn: "ID có Lực Chiến (1,0,0) rất cao, khó ghi đè bằng class. Hạn chế lạm dụng #id để viết CSS!",
          explain: "Dấu # chỉ khóa duy nhất phần tử mang id='hokage'.",
          dom: [
            { tag: "div", id: "lang-la", depth: 0, children: [
              { tag: "h2", id: "hokage", cls: "ninja", text: "Naruto (Đệ Thất)", depth: 1 },
              { tag: "p", cls: "ninja", text: "Sasuke", depth: 1 }
            ]}
          ]
        },
        {
          syntax: "button, .dan-lang",
          name: "Liên Minh Hợp Kích (Grouping)",
          when: "Khi nhiều đối tượng khác nhau cần dùng chung một bộ CSS (ví dụ cùng font chữ, cùng viền).",
          how: "Ngăn cách các selector bằng dấu phẩy (,).",
          warn: "Cẩn thận: Mỗi vế trước và sau dấu phẩy là một selector độc lập hoàn toàn.",
          explain: "Khóa tất cả thẻ <button> VÀ tất cả thẻ mang class .dan-lang cùng một lúc.",
          dom: [
            { tag: "div", cls: "cho", depth: 0, children: [
              { tag: "button", cls: "ninja", text: "Nút Chiến Đấu", depth: 1 },
              { tag: "span", cls: "dan-lang", text: "Chủ quán Ichiraku", depth: 1 },
              { tag: "p", cls: "quai", text: "Quái vật (không trúng)", depth: 1 }
            ]}
          ]
        }
      ]
    },
    {
      id: "arc2",
      tab: "Hồi 2: Huyết Thống > + ~",
      title: "Hồi 2: Tứ Đại Liên Kết Thức (Combinators)",
      desc: "Chọn phần tử dựa trên vị trí Cha - Con - Anh Em trên cây DOM mà không cần gắn class cho từng thẻ.",
      lessons: [
        {
          syntax: "#tong-mon .de-tu",
          name: "Hậu Duệ Truy Kích (Dấu cách)",
          when: "Khi muốn chọn TẤT CẢ con cháu nằm bên trong một vùng cha, bất kể lồng sâu mấy tầng.",
          how: "Viết thẻ cha, một DẤU CÁCH, rồi đến thẻ con/cháu.",
          warn: "Dễ đánh nhầm vào các component con lồng sâu bên trong. Nếu chỉ muốn chọn con trực tiếp, hãy dùng dấu >.",
          explain: "Dấu cách tìm mọi .de-tu ở cả tầng F1 lẫn tầng cháu F2 bên trong #tong-mon.",
          dom: [
            { tag: "div", id: "tong-mon", depth: 0, children: [
              { tag: "p", cls: "de-tu", text: "Đệ tử F1 (Con ruột)", depth: 1 },
              { tag: "div", cls: "ngoai-mon", depth: 1, children: [
                { tag: "p", cls: "de-tu", text: "Đệ tử F2 (Đời cháu)", depth: 2 }
              ]}
            ]}
          ]
        },
        {
          syntax: "#tong-mon > .de-tu",
          name: "Trực Hệ Truyền Công (Dấu >)",
          when: "Khi làm Menu đa cấp hoặc Tab lồng nhau và chỉ muốn style cấp con trực tiếp F1.",
          how: "Đặt dấu lớn hơn (>) giữa thẻ cha và thẻ con ruột.",
          warn: "Thẻ cháu (F2) nằm trong một thẻ bọc trung gian sẽ KHÔNG bao giờ trúng chiêu này.",
          explain: "Dấu > chỉ truyền lực xuống đúng 1 tầng con ruột F1, bảo vệ an toàn cho đời cháu F2.",
          dom: [
            { tag: "div", id: "tong-mon", depth: 0, children: [
              { tag: "p", cls: "de-tu", text: "Đệ tử F1 (Trúng!)", depth: 1 },
              { tag: "div", cls: "ngoai-mon", depth: 1, children: [
                { tag: "p", cls: "de-tu", text: "Đệ tử F2 (An toàn!)", depth: 2 }
              ]}
            ]}
          ]
        },
        {
          syntax: ".pha-giap + .dich",
          name: "Cận Chiến Kế Tiếp (Dấu +)",
          when: "Rất hay dùng để căn khoảng cách giữa 2 đoạn văn liền kề (p + p) hoặc đổi style nhãn ngay sau input.",
          how: "Đặt dấu cộng (+) giữa phần tử đứng trước và phần tử đứng NGAY SÁT SAU nó.",
          warn: "Chỉ trúng đúng 1 phần tử đứng liền kề phía sau, không trúng phần tử đứng trước hay đứng cách xa.",
          explain: "Dấu + khóa duy nhất kẻ thù .dich đứng ngay sát phía sau .pha-giap.",
          dom: [
            { tag: "ul", cls: "hang-quan", depth: 0, children: [
              { tag: "li", cls: "dich", text: "Lính đứng trước (Hụt)", depth: 1 },
              { tag: "li", cls: "pha-giap", text: "⚡ Đòn Phá Giáp", depth: 1 },
              { tag: "li", cls: "dich", text: "Boss đứng ngay sau (Trúng!)", depth: 1 },
              { tag: "li", cls: "dich", text: "Lính đứng thứ 2 sau đó (Hụt)", depth: 1 }
            ]}
          ]
        },
        {
          syntax: ".pha-giap ~ .dich",
          name: "Liên Hoàn Huynh Đệ (Dấu ~)",
          when: "Khi muốn tác động lên TẤT CẢ các phần tử anh em cùng cấp đứng phía sau một mốc nào đó.",
          how: "Đặt dấu ngã (~) giữa phần tử mốc và các phần tử anh em đứng sau.",
          warn: "Các anh em đứng PHÍA TRƯỚC phần tử mốc sẽ không bị ảnh hưởng.",
          explain: "Dấu ~ quét toàn bộ các .dich cùng cha đứng phía sau .pha-giap.",
          dom: [
            { tag: "ul", cls: "hang-quan", depth: 0, children: [
              { tag: "li", cls: "dich", text: "Lính đứng trước (Hụt)", depth: 1 },
              { tag: "li", cls: "pha-giap", text: "⚡ Đòn Phá Giáp", depth: 1 },
              { tag: "li", cls: "dich", text: "Boss sau #1 (Trúng!)", depth: 1 },
              { tag: "li", cls: "dich", text: "Lính sau #2 (Trúng!)", depth: 1 }
            ]}
          ]
        }
      ]
    },
    {
      id: "arc3",
      tab: "Hồi 3: Thuộc Tính [attr]",
      title: "Hồi 3: Thần Nhãn Giám Định (Attribute Selectors)",
      desc: "Nhắm thẳng vào các thuộc tính HTML như href, type, disabled, data-* mà không cần thêm class.",
      lessons: [
        {
          syntax: "button[disabled]",
          name: "Kiểm Tra Trang Bị [attr]",
          when: "Khi muốn làm mờ các nút đang bị khóa (disabled) hoặc các ảnh thiếu alt.",
          how: "Đặt tên thuộc tính trong cặp ngoặc vuông [...].",
          warn: "Cẩn thận: Không viết dấu cách giữa button và [disabled] (viết liền).",
          explain: "Khóa mọi thẻ <button> có mang thuộc tính disabled.",
          dom: [
            { tag: "div", cls: "form", depth: 0, children: [
              { tag: "button", cls: "btn", text: "Nút Hoạt Động", depth: 1 },
              { tag: "button", cls: "btn", attrs: { disabled: "" }, text: "Nút Bị Phong Ấn", depth: 1 }
            ]}
          ]
        },
        {
          syntax: 'a[href^="https://"]',
          name: "Khởi Đầu Trảm (^=)",
          when: "Khi muốn tự động gắn biểu tượng link ngoài cho mọi đường dẫn bắt đầu bằng https://.",
          how: "Dùng ^= (dấu mũ = mũi tên phóng lên đầu).",
          warn: "Nếu đường dẫn viết hoa HTTPS://, thêm chữ i trước dấu đóng ngoặc: [href^='https://' i].",
          explain: "Chỉ khóa thẻ <a> có href BẮT ĐẦU bằng 'https://'.",
          dom: [
            { tag: "nav", cls: "links", depth: 0, children: [
              { tag: "a", attrs: { href: "/home" }, text: "Link Nội Bộ (/home)", depth: 1 },
              { tag: "a", attrs: { href: "https://google.com" }, text: "Link Ngoài (https://...)", depth: 1 }
            ]}
          ]
        },
        {
          syntax: 'a[href$=".pdf"]',
          name: "Kết Thúc Trảm ($=)",
          when: "Tự động nhận diện file tải về (.pdf, .zip, .png) để đổi icon hoặc màu chữ.",
          how: "Dùng $= (dấu đô-la = phần thưởng cuối nhiệm vụ).",
          warn: "Phân biệt hoa thường mặc định; dùng thêm cờ i nếu file có thể là .PDF.",
          explain: "Khóa thẻ <a> có href KẾT THÚC bằng '.pdf'.",
          dom: [
            { tag: "div", cls: "tai-lieu", depth: 0, children: [
              { tag: "a", attrs: { href: "bi-kip.pdf" }, text: "Cuộn Bí Kíp (.pdf)", depth: 1 },
              { tag: "a", attrs: { href: "anh-bia.jpg" }, text: "Ảnh Bìa (.jpg)", depth: 1 }
            ]}
          ]
        }
      ]
    },
    {
      id: "arc4",
      tab: "Hồi 4: Trạng Thái & :nth",
      title: "Hồi 4: Trận Pháp Đội Hình (:nth-child vs :nth-of-type)",
      desc: "Chọn phần tử theo thứ tự chẵn, lẻ, top đầu bảng mà không cần đụng vào HTML.",
      lessons: [
        {
          syntax: ".chien-binh:nth-child(odd)",
          name: "Trận Pháp Chẵn Lẻ (:nth-child)",
          when: "Tô màu xen kẽ từng dòng bảng (zebra stripes) hoặc chia cột chẵn/lẻ.",
          how: "Dùng odd (lẻ: 1, 3, 5) hoặc even (chẵn: 2, 4, 6) hoặc công thức (2n+1).",
          warn: ":nth-child đếm TẤT CẢ con của thẻ cha bất kể khác loại thẻ!",
          explain: "Khóa các .chien-binh đang đứng ở vị trí số 1 và số 3.",
          dom: [
            { tag: "div", cls: "doi-hinh", depth: 0, children: [
              { tag: "span", cls: "chien-binh", text: "#1 Kiếm Sĩ (Lẻ)", depth: 1 },
              { tag: "span", cls: "chien-binh", text: "#2 Cung Thủ (Chẵn)", depth: 1 },
              { tag: "span", cls: "chien-binh", text: "#3 Pháp Sư (Lẻ)", depth: 1 },
              { tag: "span", cls: "chien-binh", text: "#4 Trọng Giáp (Chẵn)", depth: 1 }
            ]}
          ]
        },
        {
          syntax: "p:nth-of-type(1)",
          name: "Đếm Theo Huyết Tộc (:nth-of-type)",
          when: "Khi trong thẻ cha có lẫn lộn <h1>, <div>, <p> và bạn chỉ muốn chọn thẻ <p> đầu tiên.",
          how: "Dùng :nth-of-type(vị-trí) thay vì :nth-child(vị-trí).",
          warn: "Trong ví dụ bên phải, p:nth-child(1) sẽ CHÉM TRƯỢT vì vị trí 1 là <h1>!",
          explain: "p:nth-of-type(1) bỏ qua <h1> ở đầu và đếm đúng thẻ <p> thứ nhất.",
          dom: [
            { tag: "article", cls: "bai-viet", depth: 0, children: [
              { tag: "h1", text: "Tiêu đề Chương 1", depth: 1 },
              { tag: "p", text: "Đoạn văn đầu tiên (Trúng!)", depth: 1 },
              { tag: "p", text: "Đoạn văn thứ hai", depth: 1 }
            ]}
          ]
        },
        {
          syntax: "li:nth-child(-n+3)",
          name: "Khóa Top 3 Đầu Bảng (-n+3)",
          when: "Gắn huy chương Vàng/Bạc/Đồng cho Top 3 bảng xếp hạng.",
          how: "Thay n = 0, 1, 2, 3 -> cho ra vị trí 3, 2, 1.",
          warn: "Viết đúng thứ tự -n+3 (không viết 3-n).",
          explain: "Khóa 3 phần tử đầu tiên (1, 2, 3) và bỏ qua phần tử thứ 4 trở đi.",
          dom: [
            { tag: "ol", cls: "bxh", depth: 0, children: [
              { tag: "li", text: "Top 1: Saitama", depth: 1 },
              { tag: "li", text: "Top 2: Goku", depth: 1 },
              { tag: "li", text: "Top 3: Luffy", depth: 1 },
              { tag: "li", text: "Hạng 4: Yamcha", depth: 1 }
            ]}
          ]
        }
      ]
    },
    {
      id: "arc5",
      tab: "Hồi 5: Tứ Hoàng (:has, :is)",
      title: "Hồi 5: Tứ Hoàng CSS Hiện Đại (:not, :is, :where, :has)",
      desc: "Những tuyệt kỹ CSS hiện đại giúp bạn xử lý các tình huống từng bắt buộc phải viết JavaScript.",
      lessons: [
        {
          syntax: ".menu-item:not(:last-child)",
          name: "Kết Giới Loại Trừ (:not)",
          when: "Vẽ đường kẻ ngăn cách dưới mỗi dòng menu, TRỪ dòng cuối cùng.",
          how: "Đặt điều kiện cần loại trừ vào trong :not(...).",
          warn: ":not() nhận lực chiến của selector mạnh nhất bên trong nó.",
          explain: "Khóa toàn bộ .menu-item ngoại trừ phần tử đứng cuối cùng.",
          dom: [
            { tag: "ul", cls: "menu", depth: 0, children: [
              { tag: "li", cls: "menu-item", text: "Trang chủ (Trúng)", depth: 1 },
              { tag: "li", cls: "menu-item", text: "Bí kíp (Trúng)", depth: 1 },
              { tag: "li", cls: "menu-item", text: "Đăng xuất (Bị loại trừ)", depth: 1 }
            ]}
          ]
        },
        {
          syntax: ".card:has(img)",
          name: "Nghịch Thiên Phản Phệ (:has)",
          when: "Chọn thẻ CHA dựa vào sự tồn tại của thẻ CON bên trong (VD: Card nào có ảnh thì đổi layout 2 cột).",
          how: "ThẻCha:has(ThẻCon). Rất mạnh khi làm Card, Form validation không cần JS.",
          warn: "Kiểm tra kỹ phạm vi nếu dùng :has() trên cây DOM quá lớn.",
          explain: "Chọn đúng các thẻ .card bên trong CÓ CHỨA thẻ <img>!",
          dom: [
            { tag: "section", cls: "grid", depth: 0, children: [
              { tag: "div", cls: "card", depth: 1, children: [
                { tag: "p", text: "Card chỉ có chữ (Không trúng)", depth: 2 }
              ]},
              { tag: "div", cls: "card", depth: 1, children: [
                { tag: "img", attrs: { src: "hero.png" }, text: "Ảnh nhân vật", depth: 2 }
              ]}
            ]}
          ]
        },
        {
          syntax: ":where(header, footer) a",
          name: "Ẩn Khí Tuyệt Tích (:where vs :is)",
          when: "Gom nhiều selector dài dòng cho gọn, đồng thời giữ Lực Chiến = 0 để dễ ghi đè về sau.",
          how: "Dùng :where(...) khi viết style mặc định; dùng :is(...) khi muốn giữ lực chiến cao nhất bên trong.",
          warn: "Nhìn Scouter: :where(#id) có lực chiến (0,0,0), còn :is(#id) nhảy lên (1,0,0)!",
          explain: "Khóa cả link trong header và footer nhưng lực chiến chỉ bằng (0, 0, 1) của thẻ <a>!",
          dom: [
            { tag: "div", cls: "page", depth: 0, children: [
              { tag: "header", depth: 1, children: [
                { tag: "a", text: "Link Header (Trúng)", depth: 2 }
              ]},
              { tag: "main", depth: 1, children: [
                { tag: "a", text: "Link Main (An toàn)", depth: 2 }
              ]},
              { tag: "footer", depth: 1, children: [
                { tag: "a", text: "Link Footer (Trúng)", depth: 2 }
              ]}
            ]}
          ]
        }
      ]
    }
  ],

  STAGES: [
    {
      name: "Màn 1: Song Ấn",
      title: "Song Ấn Hợp Kích (.A.B)",
      mission: "Khóa mục tiêu các chiến binh VỪA thuộc tộc .ninja VỪA đạt cấp .thuong-nhan (không bắn nhầm Hạ Nhẫn hay Samurai).",
      hints: [
        "Bước 1: Nhìn cây DOM bên phải, mục tiêu có 2 class là 'ninja' và 'thuong-nhan'.",
        "Bước 2: Để đòi hỏi cả 2 class cùng lúc trên 1 thẻ, hãy viết 2 class liền nhau KHÔNG có dấu cách.",
        "Đáp án chuẩn: .ninja.thuong-nhan"
      ],
      dom: [
        { tag: "div", id: "doi-7", cls: "team", depth: 0, target: false, children: [
          { tag: "span", cls: "ninja ha-nhan", text: "Naruto (Hạ Nhẫn)", depth: 1, target: false },
          { tag: "span", cls: "ninja thuong-nhan", text: "Kakashi (Thượng Nhẫn)", depth: 1, target: true },
          { tag: "span", cls: "samurai thuong-nhan", text: "Mifune (Samurai)", depth: 1, target: false },
          { tag: "span", cls: "ninja thuong-nhan", text: "Might Guy (Thượng Nhẫn)", depth: 1, target: true }
        ]}
      ]
    },
    {
      name: "Màn 2: Trực Hệ >",
      title: "Trực Hệ Truyền Công (A > B)",
      mission: "Truyền nội lực cho .de-tu là CON RUỘT F1 của #su-phu. Cấm truyền nhầm sang đệ tử đời cháu F2 trong .phan-than!",
      hints: [
        "Bước 1: Thẻ cha là #su-phu, thẻ con mục tiêu là .de-tu.",
        "Bước 2: Nếu dùng dấu cách (#su-phu .de-tu) sẽ trúng cả đời cháu F2. Hãy dùng dấu > để giới hạn đúng 1 đời con ruột!",
        "Đáp án chuẩn: #su-phu > .de-tu"
      ],
      dom: [
        { tag: "div", id: "su-phu", depth: 0, target: false, children: [
          { tag: "p", cls: "de-tu", text: "Đệ tử chân truyền #1", depth: 1, target: true },
          { tag: "p", cls: "de-tu", text: "Đệ tử chân truyền #2", depth: 1, target: true },
          { tag: "div", cls: "phan-than", depth: 1, target: false, children: [
            { tag: "p", cls: "de-tu", text: "Đệ tử đời cháu F2", depth: 2, target: false }
          ]}
        ]}
      ]
    },
    {
      name: "Màn 3: Liên Kích +",
      title: "Cận Chiến Kế Tiếp (A + B)",
      mission: "Chém trúng DUY NHẤT 1 tên .dich đứng ngay sát phía sau đòn mở màn .pha-giap!",
      hints: [
        "Bước 1: Xác định đòn mốc là .pha-giap.",
        "Bước 2: Kẻ đứng ngay sát liền sau cùng cấp dùng ký hiệu liên kết + (Next Sibling).",
        "Đáp án chuẩn: .pha-giap + .dich"
      ],
      dom: [
        { tag: "ul", cls: "chien-truong", depth: 0, target: false, children: [
          { tag: "li", cls: "dich", text: "Quái tiên phong (Đứng trước)", depth: 1, target: false },
          { tag: "li", cls: "pha-giap", text: "⚡ Đòn Phá Giáp!", depth: 1, target: false },
          { tag: "li", cls: "dich", text: "Boss Giáp Sắt (Ngay sát sau)", depth: 1, target: true },
          { tag: "li", cls: "dich", text: "Quái hậu phương (Đứng xa)", depth: 1, target: false }
        ]}
      ]
    },
    {
      name: "Màn 4: Trận Pháp :nth",
      title: "Kỳ Môn Độn Giáp (:nth-child)",
      mission: "Khóa mục tiêu các .chien-binh đứng ở vị trí LẺ (#1 và #3) trong đội hình!",
      hints: [
        "Bước 1: Đối tượng cần chọn là .chien-binh.",
        "Bước 2: Gắn thêm :nth-child(odd) hoặc :nth-child(2n+1) sát phía sau.",
        "Đáp án chuẩn: .chien-binh:nth-child(odd)"
      ],
      dom: [
        { tag: "div", cls: "doi-hinh", depth: 0, target: false, children: [
          { tag: "span", cls: "chien-binh", text: "#1 Kiếm Sĩ Tiên Phong", depth: 1, target: true },
          { tag: "span", cls: "chien-binh", text: "#2 Cung Thủ Yểm Trợ", depth: 1, target: false },
          { tag: "span", cls: "chien-binh", text: "#3 Hỏa Pháp Sư", depth: 1, target: true },
          { tag: "span", cls: "chien-binh", text: "#4 Trọng Giáp Vệ", depth: 1, target: false }
        ]}
      ]
    },
    {
      name: "Màn 5: Thuộc Tính ^=",
      title: "Thần Nhãn Truy Tìm [attr^=]",
      mission: "Khóa các chiến binh có rank bắt đầu bằng chữ 'S' (S+, SSS) bằng Attribute Selector!",
      hints: [
        "Bước 1: Thuộc tính trên thẻ là data-rank.",
        "Bước 2: Dùng ký hiệu khởi đầu ^= trong ngoặc vuông: [data-rank^=\"S\"].",
        "Đáp án chuẩn: [data-rank^=\"S\"]"
      ],
      dom: [
        { tag: "main", id: "arena", depth: 0, target: false, children: [
          { tag: "button", cls: "hero", attrs: { "data-rank": "S+" }, text: "Chiến Thần S+", depth: 1, target: true },
          { tag: "button", cls: "hero", attrs: { "data-rank": "A" }, text: "Tân Binh Rank A", depth: 1, target: false },
          { tag: "div", id: "boss", attrs: { "data-rank": "SSS" }, text: "Ma Vương SSS", depth: 1, target: true }
        ]}
      ]
    },
    {
      name: "Màn 6: Loại Trừ :not",
      title: "Kết Giới Loại Trừ (:not)",
      mission: "Chọn tất cả nút .hero đang sẵn sàng chiến đấu, LOẠI TRỪ nút đang bị [disabled]!",
      hints: [
        "Bước 1: Chọn tập hợp lớn là .hero.",
        "Bước 2: Dùng :not([disabled]) gắn liền phía sau để loại nút bị khóa.",
        "Đáp án chuẩn: .hero:not([disabled])"
      ],
      dom: [
        { tag: "div", cls: "squad", depth: 0, target: false, children: [
          { tag: "button", cls: "hero", text: "Chiến binh #1 (Sẵn sàng)", depth: 1, target: true },
          { tag: "button", cls: "hero", attrs: { disabled: "" }, text: "Chiến binh #2 (Bị thương)", depth: 1, target: false },
          { tag: "button", cls: "hero", text: "Chiến binh #3 (Sẵn sàng)", depth: 1, target: true }
        ]}
      ]
    },
    {
      name: "Màn 7: Cấm Thuật :has",
      title: "Nghịch Thiên Phản Phệ (:has)",
      mission: "Khóa mục tiêu thẻ CHA .phong-an nào bên trong đang giam giữ .vi-thu!",
      hints: [
        "Bước 1: Đối tượng cần tô sáng là thẻ cha .phong-an (chứ không phải .vi-thu bên trong!).",
        "Bước 2: Dùng pseudo-class :has(.vi-thu) gắn vào .phong-an.",
        "Đáp án chuẩn: .phong-an:has(.vi-thu)"
      ],
      dom: [
        { tag: "section", cls: "cam-dia", depth: 0, target: false, children: [
          { tag: "div", cls: "phong-an", depth: 1, target: false, children: [
            { tag: "span", cls: "cuon-giay", text: "Cuộn giấy trống", depth: 2, target: false }
          ]},
          { tag: "div", cls: "phong-an", depth: 1, target: true, children: [
            { tag: "b", cls: "vi-thu", text: "🔥 Cửu Vĩ Hồ Ly", depth: 2, target: false }
          ]},
          { tag: "div", cls: "phong-an", depth: 1, target: true, children: [
            { tag: "b", cls: "vi-thu", text: "⚡ Bát Vĩ Ngưu Quỷ", depth: 2, target: false }
          ]}
        ]}
      ]
    },
    {
      name: "Màn 8: Boss Tổng Hợp",
      title: "Hợp Kích Tối Thượng",
      mission: "Chọn thẻ <a> nằm TRỰC TIẾP trong header hoặc footer, nhưng KHÔNG chọn link trong main. Gợi ý: dùng :is()!",
      hints: [
        "Bước 1: Gom 2 vùng cha bằng :is(header, footer) hoặc :where(header, footer).",
        "Bước 2: Kết hợp dấu > a để chọn link con trực tiếp.",
        "Đáp án chuẩn: :is(header, footer) > a"
      ],
      dom: [
        { tag: "div", cls: "layout", depth: 0, target: false, children: [
          { tag: "header", depth: 1, target: false, children: [
            { tag: "a", text: "Logo Header", depth: 2, target: true }
          ]},
          { tag: "main", depth: 1, target: false, children: [
            { tag: "a", text: "Link Nội Dung", depth: 2, target: false }
          ]},
          { tag: "footer", depth: 1, target: false, children: [
            { tag: "a", text: "Bản Quyền Footer", depth: 2, target: true }
          ]}
        ]}
      ]
    }
  ]
};
