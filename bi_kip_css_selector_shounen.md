# 📜 BÍ KÍP TU LUYỆN CSS SELECTOR: ĐẠI CHIẾN DOM GIỚI

![Đại Chiến DOM Giới — Bí Kíp CSS Selector](./shounen_css_banner_v2_1795575315492.jpg)

> **「 Kẻ nắm giữ thuộc tính CSS mới chỉ học được cách tụ lực. Kẻ tinh thông CSS Selector mới là Kiếm Thánh đánh đâu trúng đó! 」**  
> — *Trích Tàng Kinh Các Giao Diện, Quyển Thượng*

---

## 🌅 Chương 0: Thức Tỉnh Pháp Nhãn — CSS Selector Là Gì?

Hãy tưởng tượng trang web HTML của bạn là **Cây Thế Giới DOM (DOM World Tree)** — nơi hàng trăm chiến binh (`<div>`, `<button>`, `<p>`, `<li>`, `<input>`) cùng sinh sống trong các gia tộc lớn nhỏ.

Mỗi câu lệnh CSS gồm **2 nửa**:

```css
/* [THUẬT KHÓA MỤC TIÊU]      [NGUYÊN TỐ BIẾN HÌNH] */
   .kiem-si.thuong-dang   {   color: crimson; transform: scale(1.2);   }
```

- **CSS Properties** (`color`, `display`, `flex`...) là **đòn tấn công / buff phép**.
- **CSS Selector** là **Thuật Khóa Mục Tiêu (Target-Lock Jutsu)**. Nếu khóa mục tiêu sai hoặc quá rộng, đòn đánh sẽ **nổ lan trúng đồng đội** (vỡ giao diện ở trang khác)!

Hành trình từ **Hạ Nhẫn Tân Binh** lên **Tuyệt Đỉnh Tông Sư** gồm **6 Hồi (Arcs)** dưới đây.

---

## 🥋 Hồi 1: Tân Binh Nhập Môn — Ngũ Đại Cơ Bản Thức

Đây là 5 chiêu thức nền tảng mà mọi pháp sư giao diện đều phải khắc vào cốt tủy ngày đầu xuống núi:

| Chiêu thức | Cú pháp | Danh xưng Shounen | Uy lực & Cách dùng thực chiến |
| :--- | :--- | :--- | :--- |
| **Universal** | `*` | **Vạn Tượng Thiên Dẫn** | Đánh lan toàn bản đồ (mọi thẻ HTML). Thường dùng đầu file để "tẩy tủy" mặc định trình duyệt (`box-sizing: border-box`). |
| **Type / Tag** | `div`, `p`, `a` | **Huyết Tộc Triệu Hồi** | Gọi toàn bộ thành viên mang cùng dòng máu thẻ HTML. Hợp để đặt kiểu chữ nền tảng cho `body`, `h1`, `a`. |
| **Class** | `.ten-class` | **Ấn Chú Bang Hội** | **Vũ khí chủ lực chiếm 90% thực chiến!** Tái sử dụng linh hoạt, một chiến binh đeo được nhiều ấn chú cùng lúc. |
| **ID** | `#ten-id` | **Chân Danh Độc Tôn** | Độc nhất vô nhị trên một trang. Sát thương (Specificity) cực lớn, khó ghi đè — hạn chế dùng để style! |
| **Grouping** | `A, B, C` | **Liên Minh Hợp Kích** | Dấu phẩy `,` giúp tung cùng 1 chiêu lên nhiều mục tiêu khác nhau để tránh viết lặp code. |

### ⚔️ Thực chiến Hồi 1: Đơn Ấn vs. Song Ấn Hợp Kích

```html
<button class="ninja">Tân binh làng Lá</button>
<button class="ninja thuong-nhan">Kakashi</button>
<button id="hokage" class="ninja thuong-nhan">Naruto</button>
```

```css
/* 1. Ấn Chú thường: Trúng CẢ 3 nút vì ai cũng mang ấn .ninja */
.ninja {
  padding: 8px 16px;
}

/* 2. SONG ẤN HỢP KÍCH (Viết liền KHÔNG dấu cách):
      Phải mang CẢ 2 ấn .ninja VÀ .thuong-nhan -> Chỉ trúng Kakashi & Naruto! */
.ninja.thuong-nhan {
  border: 2px solid gold;
}

/* 3. Chân Danh Độc Tôn: Chỉ trúng duy nhất Naruto */
#hokage {
  background: orange;
}
```

> [!TIP]
> **Khẩu quyết Tân Binh:** Khi phân vân giữa `#id` và `.class` để viết CSS, **hãy chọn `.class` 99% thời gian**. Hãy để dành `#id` cho JavaScript hoặc neo đường dẫn (`href="#phan-dau"`), vì `#id` có Lực Chiến quá bá đạo sẽ gây khó khăn khi bạn muốn tùy biến giao diện về sau!

---

## 🌳 Hồi 2: Huyết Thống & Đội Hình — Tứ Đại Liên Kết Thức (Combinators)

Khi kẻ địch ẩn nấp trong đội hình lồng nhau nhiều tầng, bạn không cần gắn `.class` cho từng tên lính. Hãy dựa vào **quan hệ huyết thống trên Cây DOM**!

```mermaid
flowchart TD
    TM["div#tong-mon (Tông Môn)"]
    TL["h2.truong-lao (Trưởng Lão - Anh cả)"]
    CT1["p.de-tu (Đệ tử chân truyền #1 - Em kế sát bên)"]
    NP["div.ngoai-mon (Ngoại Môn - Em thứ)"]
    CT2["p.de-tu (Đệ tử chân truyền #2 - Em út)"]
    DTF2["p.de-tu (Đệ tử tạp dịch - Cháu đời F2)"]

    TM --> TL
    TM --> CT1
    TM --> NP
    TM --> CT2
    NP --> DTF2
```

Nhìn vào sơ đồ gia tộc `#tong-mon` phía trên, hãy xem **4 ký hiệu liên kết** tạo ra phạm vi sát thương khác biệt thế nào:

| Ký hiệu | Cú pháp mẫu | Tên chiêu thức | Ai trúng đòn trên sơ đồ trên? |
| :--- | :--- | :--- | :--- |
| **` ` (Dấu cách)** | `#tong-mon .de-tu` | **Hậu Duệ Truy Kích** *(Descendant)* | Trúng **cả 3** `.de-tu` (gồm Đệ tử #1, #2 đời F1 **VÀ** cả Đệ tử tạp dịch đời cháu F2!). |
| **`>`** | `#tong-mon > .de-tu` | **Trực Hệ Truyền Công** *(Direct Child)* | Chỉ trúng **con ruột đời F1** (`#1` và `#2`). Đệ tử tạp dịch đời F2 nằm trong `.ngoai-mon` **vô sự**! |
| **`+`** | `.truong-lao + .de-tu` | **Cận Chiến Kế Tiếp** *(Next Sibling)* | Chỉ chém trúng **duy nhất Đệ tử #1** (người em cùng cha mẹ đứng **ngay sát liền sau** `.truong-lao`). |
| **`~`** | `.truong-lao ~ .de-tu` | **Liên Hoàn Huynh Đệ** *(Subsequent Sibling)* | Trúng **Đệ tử #1 và Đệ tử #2** (mọi người em cùng cha mẹ đứng **phía sau** `.truong-lao`, không tính đời cháu F2). |

```css
/* Chiêu thức thực tế cực hay của dấu + :
   Tự động tạo khoảng cách giữa các đoạn văn liền kề mà KHÔNG làm thừa lề ở đoạn đầu tiên! */
p + p {
  margin-top: 1rem;
}
```

> [!WARNING]
> **Đại kỵ "Liên Kích Quá Sâu":** Tránh viết chuỗi dài lê thê như `.header .nav ul li a span`. Chỉ cần cấu trúc HTML đổi nhẹ một thẻ là toàn bộ chiêu thức phế bỏ! Hãy giữ độ sâu từ **1 đến 3 tầng** là đẹp nhất.

---

## 👁️ Hồi 3: Thần Nhãn Giám Định — Thuộc Tính Nhãn (Attribute Selectors)

Không cần chờ đối thủ lộ `.class`, **Thuộc Tính Nhãn `[...]`** cho phép bạn đọc xuyên thấu mọi trang bị (`href`, `type`, `data-*`, `aria-*`, `disabled`) gắn trên thẻ HTML!

| Cú pháp | Khẩu quyết ghi nhớ | Ví dụ thực chiến | Giải nghĩa |
| :--- | :--- | :--- | :--- |
| `[attr]` | **Có Đeo Trang Bị** | `button[disabled]` | Mọi nút đang bị phong ấn (`disabled`). |
| `[attr="val"]` | **Chính Xác Tuyệt Đối** | `input[type="password"]` | Ô nhập mật khẩu chính xác 100%. |
| `[attr^="val"]` | **`^` Khởi Đầu Trảm** | `a[href^="https://"]` | Link mở đầu bằng `https://` (link ngoài an toàn). |
| `[attr$="val"]` | **`$` Kết Thúc Trảm** | `a[href$=".pdf"]` | Link kết thúc bằng đuôi `.pdf` (để gắn icon tài liệu). |
| `[attr*="val"]` | **`*` Thâu Tóm Toàn Phần** | `a[href*="github"]` | Link có chứa chữ `github` ở bất kỳ vị trí nào. |
| `[attr~="val"]` | **`~` Tách Từ Độc Lập** | `[data-tags~="fire"]` | Khớp từ rời `fire` trong chuỗi cách nhau bởi dấu cách. |
| `[attr*="val" i]` | **`i` Phá Bỏ Hoa Thường** | `a[href$=".png" i]` | Bắt gọn cả `.png`, `.PNG`, `.Png`! |

> [!NOTE]
> **Mẹo nhớ ký hiệu Regex/Manga trong 3 giây:**  
> `^` là mũi giáo **phóng lên đầu** (Bắt đầu bằng) • `$` là đồng tiền thưởng **cuối nhiệm vụ** (Kết thúc bằng) • `*` là vụ nổ **tỏa khắp nơi** (Chứa ở bất kỳ đâu).

---

## ⚡ Hồi 4: Biến Hình & Ảnh Phân Thân — Pseudo-classes (`:`) vs. Pseudo-elements (`::`)

Rất nhiều tân binh nhầm lẫn giữa **1 dấu hai chấm `:`** và **2 dấu hai chấm `::`**. Trong thế giới Shounen, ranh giới này cực kỳ rõ ràng:

- **` : ` (Pseudo-class — Trạng Thái Biến Hình):** Đối tượng HTML **có thật**, nhưng đang chuyển sang trạng thái đặc biệt (bị rê chuột, đang gõ phím, đứng đầu hàng...).
- **` :: ` (Pseudo-element — Thuật Ảnh Phân Thân):** Triệu hồi một **phần tử ảo không nằm trong HTML** hoặc tác động vào một mảnh linh hồn của thẻ (chữ cái đầu, vùng bôi đen).

### 1. Bát Môn Trạng Thái Chiến Đấu (`:` Pseudo-classes)

```css
/* --- A. TAM LIÊN KÍCH TƯƠNG TÁC --- */
.nut-chieu-thuc:hover {
  transform: translateY(-2px); /* 1. Sát khí tiếp cận (Rê chuột vào) */
}
.nut-chieu-thuc:focus-visible {
  outline: 3px solid cyan;     /* 2. Tâm nhãn định hướng (Dùng phím Tab) */
}
.nut-chieu-thuc:active {
  transform: scale(0.95);      /* 3. Tung đòn va chạm (Đang nhấn giữ chuột) */
}

/* --- B. NỘI TRẠNG FORM (Không cần JS vẫn đổi giao diện!) --- */
input:checked + .nhan-cong-tac { background: limegreen; } /* Khi tích chọn checkbox */
input:invalid                  { border-color: crimson; } /* Khi nhập sai định dạng */
input:placeholder-shown        { font-style: italic; }    /* Khi ô đang trống, hiện gợi ý */
```

### 2. Trận Pháp Đội Hình Toán Học (`:nth-child`)

Khi hàng trăm chiến binh xếp hàng mà không ai có class riêng, hãy bày trận bằng `:nth-child(an + b)`:

- `li:first-child` / `li:last-child`: Tiền phong đầu hàng / Hậu vệ cuối hàng.
- `li:only-child`: Độc hành hiệp (chỉ kích hoạt khi thẻ cha có **đúng 1 con duy nhất**).
- `tr:nth-child(even)` & `tr:nth-child(odd)`: Xen kẽ chẵn / lẻ (tô màu bảng Zebra cực mượt).
- `div:nth-child(3n)`: Cứ mỗi **3 bước** khóa 1 mục tiêu (`3, 6, 9, 12...`).
- **`li:nth-child(-n + 3)`**: **Tuyệt kỹ Khóa Top 3 Đầu Bảng** (`1, 2, 3`) — công thức cực kỳ đắt giá khi làm bảng xếp hạng!

### 3. Thuật Triệu Hồi Ảnh Phân Thân (`::` Pseudo-elements)

```css
/* Triệu hồi 2 phân thân đứng trước và sau tiêu đề để vẽ thanh kiếm trang trí */
.ten-chuong::before,
.ten-chuong::after {
  content: "⚔️"; /* BẮT BUỘC có chú ấn content (dù là chuỗi rỗng "") thì phân thân mới hiện hình! */
  margin: 0 8px;
}

/* Chữ cái mở đầu chương truyện phóng to như sách cổ */
.doan-mo-dau::first-letter {
  font-size: 3rem;
  font-weight: bold;
}

/* Đổi màu hào quang khi người đọc bôi đen văn bản */
::selection {
  background: gold;
  color: black;
}
```

---

## 👑 Hồi 5: Tứ Hoàng Tân Thế Giới — Nhóm Selector Hiện Đại Bậc Nhất

Nếu bạn học CSS từ những tài liệu cũ, bạn có thể chưa từng diện kiến **Tứ Hoàng** của kỷ nguyên CSS hiện đại. Đây là 4 tuyệt kỹ biến những việc từng cần cả chục dòng JavaScript thành **1 dòng CSS duy nhất**:

### 1. `:not()` — Kết Giới Loại Trừ
Tấn công toàn bộ đội hình **ngoại trừ** kẻ nằm trong kết giới:
```css
/* Gắn vạch ngăn cách cho mọi chiêu trong menu, TRỪ chiêu cuối cùng */
.menu-item:not(:last-child) {
  border-bottom: 1px solid #ddd;
}
```

### 2. `:is()` — Vạn Kiếm Quy Tông
Gom những đoạn selector lặp đi lặp lại thành một kiếm trận duy nhất siêu gọn:
```css
/* ❌ Lối đánh cổ điển dài dòng: */
header h1, header h2, main h1, main h2, footer h1, footer h2 { line-height: 1.2; }

/* ✅ Vạn Kiếm Quy Tông với :is() */
:is(header, main, footer) :is(h1, h2) {
  line-height: 1.2;
}
```

### 3. `:where()` — Ẩn Khí Tuyệt Tích
Cú pháp và khả năng khóa mục tiêu **giống hệt `:is()` 100%**, nhưng mang một dị năng độc nhất: **Lực Chiến (Specificity) của mọi thứ bên trong `:where()` luôn bằng `0`!**
```css
/* Đặt style mặc định bằng :where() để bất kỳ class đơn lẻ nào viết sau cũng dễ dàng ghi đè! */
:where(article, section) a {
  color: royalblue; /* Lực chiến chỉ là (0, 0, 1) của thẻ a! */
}
```

### 4. `:has()` — Nghịch Thiên Phản Phệ ("Parent Selector" Huyền Thoại!)
Suốt hơn 20 năm lịch sử CSS, dòng chảy sức mạnh chỉ đi **từ Cha xuống Con** và **từ Anh sang Em sau**. Chưa ai từng chọn ngược được thẻ Cha dựa vào thẻ Con... cho đến khi **Cấm thuật `:has()`** giáng thế!

```css
/* 1. Thẻ .card nào CÓ CHỨA ảnh bên trong thì tự động chuyển sang bố cục lưới 2 cột! */
.card:has(img) {
  display: grid;
  grid-template-columns: 200px 1fr;
}

/* 2. Nhìn sang tương lai: Tiêu đề h2 nào có đoạn phụ đề p NGAY SÁT SAU thì giảm khoảng cách dưới! */
h2:has(+ p.subtitle) {
  margin-bottom: 0.25rem;
}

/* 3. Khóa phong ấn nút Submit ngay lập tức nếu trong form còn bất kỳ ô nào nhập lỗi (:invalid)! */
form:has(:invalid) button[type="submit"] {
  opacity: 0.5;
  pointer-events: none;
}
```

---

## 🏟️ Đấu Trường So Chiêu: 4 Cạm Bẫy Khiến 90% Tân Binh Ngã Ngựa

Lướt qua từng thẻ bài dưới đây để tránh những pha "tẩu hỏa nhập ma" kinh điển nhất:

````carousel
### Cạm Bẫy #1: Có Dấu Cách vs. Không Dấu Cách
Chỉ chênh nhau **1 khoảng trắng**, ý nghĩa xoay chuyển 180 độ!

```css
/* SÁT THỦ ĐỘC HÀNH (Viết sát nhau):
   Tìm 1 phần tử DUY NHẤT mang đồng thời cả 2 class */
.chien-binh.anh-hung { ... }

/* CHA TRUYỀN CON NỐI (Có dấu cách):
   Tìm .anh-hung nằm BÊN TRONG thẻ cha .chien-binh */
.chien-binh .anh-hung { ... }
```
<!-- slide -->
### Cạm Bẫy #2: `:nth-child()` vs. `:nth-of-type()`
Giả sử trong `<div class="tui-do">` có: `<h1>Tiêu đề</h1>`, `<p>Đoạn 1</p>`, `<p>Đoạn 2</p>`.

```css
/* ❌ CHÉM TRƯỢT!
   p:nth-child(1) hỏi: "Kẻ đứng vị trí số 1 có phải thẻ <p> không?"
   -> Vị trí số 1 là <h1> nên KHÔNG AI TRÚNG ĐÒN! */
.tui-do p:nth-child(1) { color: red; }

/* ✅ BÁCH PHÁT BÁCH TRÚNG!
   p:nth-of-type(1) chỉ đếm riêng trong tộc <p> -> Trúng ngay "Đoạn 1"! */
.tui-do p:nth-of-type(1) { color: green; }
```
<!-- slide -->
### Cạm Bẫy #3: Lực Chiến Ngầm Của `:is()` vs. `:where()`
Cẩn thận kẻ mạnh nhất ẩn mình trong `:is()`!

```css
/* Bẫy ngầm: Dù phần tử chỉ khớp .creep, :is() vẫn lấy lực chiến của kẻ mạnh nhất
   trong ngoặc là #boss -> Lực chiến nhảy vọt lên cấp Kage (1, 0, 0)! */
:is(#boss, .creep) {
  color: purple;
}

/* .creep thường (0, 1, 0) viết bên dưới KHÔNG THỂ ghi đè màu tím ở trên! */
.creep {
  color: gray; /* Thất bại! Hãy đổi :is thành :where nếu muốn ghi đè dễ dàng. */
}
```
<!-- slide -->
### Cạm Bẫy #4: Quên Chú Ấn `content` Của Phân Thân
Triệu hồi `::before` hoặc `::after` mà quên `content` thì phân thân mãi mãi vô hình!

```css
/* ❌ Phân thân không bao giờ xuất hiện dù có width, height, background: */
.badge::after {
  width: 8px;
  height: 8px;
  background: red;
}

/* ✅ Thêm content: "" để ngưng tụ thực thể trên màn hình: */
.badge::after {
  content: "";
  display: inline-block;
  width: 8px;
  height: 8px;
  background: red;
}
```
````

---

## 🔥 Hồi 6: Máy Đo Lực Chiến Scouter — Hệ Thống Specificity & `!important`

Khi **2 chiêu thức CSS cùng khóa trúng 1 phần tử** và ra lệnh trái ngược nhau (một bên bảo `color: red`, một bên bảo `color: blue`), trình duyệt phân xử thắng thua thế nào?

Quy tắc tối thượng: **Đọ Cảnh Giới Lực Chiến (Specificity) trước — nếu Lực Chiến ngang nhau mới tính chiêu nào tung ra sau (viết ở dòng dưới) sẽ thắng!**

```mermaid
flowchart LR
    C0["Phàm Nhân (0,0,0,0) — *, >, +, ~, :where()"] --> C1["Hạ Nhẫn (0,0,0,1) — tag, ::before"]
    C1 --> C2["Thượng Nhẫn (0,0,1,0) — .class, [attr], :hover"]
    C2 --> C3["Cấp Kage (0,1,0,0) — #id"]
    C3 --> C4["Hộ Pháp (1,0,0,0) — Inline style=''"]
    C4 --> MAX["CẤM THUẬT — !important"]
```

### 📟 Cách Đọc Chỉ Số Scouter `(Inline, ID, Class, Tag)`

Mỗi selector được chấm điểm thành **4 cột cảnh giới từ trái sang phải**:

1. **Cột 1 — Inline (`1, 0, 0, 0`):** Viết thẳng `<div style="color: red">` trong HTML.
2. **Cột 2 — Cấp Kage `#ID` (`0, 1, 0, 0`):** Mỗi `#id` cộng `1` vào cột này.
3. **Cột 3 — Thượng Nhẫn `.Class` (`0, 0, 1, 0`):** Mỗi `.class`, `[thuộc-tính]`, hoặc `:pseudo-class` (`:hover`, `:nth-child`) cộng `1` vào cột này.
4. **Cột 4 — Hạ Nhẫn `Tag` (`0, 0, 0, 1`):** Mỗi tên thẻ (`div`, `a`, `ul`) hoặc `::pseudo-element` (`::before`, `::after`) cộng `1` vào cột này.
5. **Miễn nhiễm (`0, 0, 0, 0`):** Ký hiệu `*`, các liên kết `>`, `+`, `~` và `:where()` không cộng bất kỳ điểm nào!

| Đòn giao tranh | Điểm Scouter | Kết quả phân thắng bại |
| :--- | :--- | :--- |
| `ul li.active a` **vs** `.nav-link` | `(0, 0, 1, 3)` vs `(0, 0, 1, 0)` | **`ul li.active a` THẮNG!** (Hòa cột Class `1=1`, ăn điểm cột Tag `3 > 0`). |
| `#header a` **vs** `.menu .item .btn.primary:hover` | `(0, 1, 0, 1)` vs `(0, 0, 5, 0)` | **`#header a` THẮNG TUYỆT ĐỐI!** |

> [!IMPORTANT]
> **Quy luật Áp Chế Cảnh Giới:** Trong CSS, **không có chuyện lấy số lượng bù chất lượng giữa các bậc!** Một `#id` duy nhất `(0, 1, 0, 0)` sẽ nghiền nát cả một đạo quân 100 `.class` ghép liền nhau `(0, 0, 100, 0)`, bởi cột ID `1 > 0` đã định đoạt trận đấu ngay lập tức!

### 🩸 Cấm Thuật Bát Môn Độn Giáp: `!important`

```css
.chieu-cuoi {
  color: crimson !important; /* Mở Cổng Tử — Đạp đổ mọi cấp bậc Lực Chiến! */
}
```

> [!CAUTION]
> **Phản Phệ Cấm Thuật:** Một khi bạn tung `!important`, cách duy nhất để ghi đè nó về sau là phải dùng **một `!important` khác có Lực Chiến cao hơn nữa**! Cả dự án sẽ rơi vào vòng xoáy chạy đua vũ trang hỗn loạn. Chỉ dùng `!important` cho các class tiện ích bất biến (như `.hidden { display: none !important; }`) hoặc khi bất đắc dĩ phải khắc chế thư viện bên thứ ba.

---

## 🧭 Phụ Lục: Ngũ Giới Của Đại Tông Sư & Bảng Tốc Chiến

1. **Ưu tiên `.class` phẳng và rõ nghĩa** (theo chuẩn đặt tên như BEM: `.card`, `.card__title`, `.card--featured`) để Lực Chiến luôn đồng đều ở mức `(0, 0, 1, 0)`, cực dễ bảo trì.
2. **Dùng `>` thay vì dấu cách** khi làm layout/component lồng nhau (ví dụ `.tabs > .tab-panel`) để tránh làm hỏng các component con bên trong.
3. **Tận dụng `:has()` và `:not()`** trước khi nghĩ đến việc viết JavaScript thêm/xóa class thủ công.
4. **Dùng `:focus-visible` thay cho `:focus` thuần** khi tạo viền sáng cho nút bấm để vừa đẹp khi click chuột, vừa thân thiện với người dùng bàn phím.
5. **Giữ Lực Chiến thấp ở đầu file, tăng dần về cuối file** — dùng `:where()` cho CSS mặc định/reset để không bao giờ phải cầu cứu `!important`.
