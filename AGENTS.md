# MOVA FRESH 3D SHOWCASE — AGENT DIRECTIVES & ARCHITECTURE GUIDE

> **Tài liệu chuẩn mực bắt buộc cho mọi AI Agent & Developer làm việc trên repository `movafresh-3d-showcase`.**
> Tổng hợp từ hệ sinh thái `movafresh-web` (V2.3) và `movafresh-platform` (V2.2.1 / Đề xuất 2.4.0 Express).

---

## 1. BẢN SẮC THƯƠNG HIỆU & BẢN CHẤT KINH DOANH

**MOVA Fresh** không phải sàn thương mại điện tử bán lẻ thực phẩm. Đây là nền tảng **FinTech quản trị dòng tiền kết hợp Meal-Kit Subscription do Đầu bếp tuyển chọn**:

- **Hành trình nông sản:** Sơ chế sạch 100% tại nhà máy **Đắk Lắk** (và ghép hải sản tươi Vũng Tàu tại kho phụ TP.HCM), bảo quản chuỗi lạnh **0°C – 4°C** (ngăn mát, sticker xanh lá) & **≤ -18°C** (ngăn đông, sticker xanh dương) với đá gel xuyên đêm qua chặng đường ~**332 km** từ Tây Nguyên về **TP.HCM**, phục vụ mô hình giao nhanh **24–36h** (Đề xuất Express) và giao định kỳ đúng khung giờ.
- **Thuật toán cốt lõi — Dynamic BOM (`±30g`):** Quy đổi hàng trăm thực đơn cá nhân hóa về tập nguyên liệu thô sơ chế đồng nhất cho nhà máy Đắk Lắk (`BOM Reverse Aggregator`), tối giản đầu vào, kiểm soát sai số định lượng trong khoảng **±30g** và đóng kèm **Gói xốt MOVA đặc biệt** tách riêng.
- **Hook trải nghiệm:** *"Mâm cơm 5 món chuẩn vị trong 15 phút — Chỉ 1 chảo"* (Đạm + Rau + Canh + Tinh bột ST25 + Tráng miệng chuối tiêu / Vải thiều cấp đông nhanh IQF; **không dùng Bơ sáp 034**; **không đóng kèm nước mắm, muối, đường, dầu ăn cơ bản**).
- **Mô hình dòng tiền & Thanh toán khép kín:**
  - **100% Zero-COD** (tuyệt đối không thu tiền mặt khi nhận hàng).
  - Khách hàng tham gia tối thiểu **4 tuần**, thanh toán trước qua **Gói Suất ăn trả trước — Fresh Credit (Tiền ăn)**, chuyển khoản VietQR hoặc trừ thẻ định kỳ trước giờ giao **72 tiếng** (hủy 1 chạm).
  - **Auto-settlement 0 giây (Bù trừ tự động):** Khi đặt gói hoặc thực cân thiếu/chênh lệch từ nhà máy, hệ thống khóa ngân sách và hoàn ngay phần chênh lệch về ngăn **Tiền ăn / Fresh Credit** trong 0 giây; cam kết hoàn tiền thật các bữa chưa giao trong **7 ngày làm việc** khi dừng gói 1 chạm.
  - Mốc chốt thực đơn nhà máy: **08:00 ngày D-2** (luôn hiển thị ngày giờ cụ thể).

---

## 2. QUY TẮC NGÔN NGỮ & ANTI-PATTERNS BẮT BUỘC

| Quy chuẩn BẮT BUỘC | Tuyệt đối CẤM |
|---|---|
| Dùng **"Fresh Credit"**, **"Tiền ăn"**, **"Điểm bữa ăn trả trước"** | ❌ Tuyệt đối KHÔNG dùng **"ví điện tử"**, **"ví"**, **"lãi suất"**, **"tiền thật nạp lẻ tự do"** (Tuân thủ Nghị định 52/2024/NĐ-CP & Luật TCTD 32/2024/QH15) |
| Dùng **"Đầu bếp MOVA"** tuyển chọn thực đơn | ❌ Tuyệt đối KHÔNG nhắc từ **"AI"** trên giao diện khách hàng |
| Gọi **"Gói xốt MOVA đặc biệt"** | ❌ Tuyệt đối KHÔNG gọi *"Gói xốt công thức"* |
| Nhấn mạnh tiết kiệm 2 giờ/ngày, 15 phút – 1 chảo, sơ chế sạch & Terroir Đắk Lắk | ❌ Không định vị **"giá rẻ"** so với chợ/siêu thị; không nhắc tên đối thủ (**HelloFresh**) |
| Thanh toán trả trước 100% (Fresh Credit / Subscription 4 tuần) | ❌ Tuyệt đối KHÔNG có **COD** hay thanh tiến trình **Freeship 250k/400k/600k** |
| Thời gian nấu **"15 phút"** | ❌ Không nới lỏng thành "15–30 phút"; không ghi *"8 tiếng trước giờ giao"* mà dùng mốc cụ thể (ví dụ `08:00 ngày D-2`) |
| Tráng miệng **Chuối tiêu chín cây** hoặc **Vải thiều IQF** | ❌ Tuyệt đối không dùng **Bơ sáp 034** |

---

## 3. HỆ THỐNG DESIGN TOKENS CHUẨN MOVA FRESH (TỪ `movafresh-web/src/assets/styles/tokens.css`)

```css
--orange: #F89122;       /* Cam MOVA — Đai niêm phong, điểm nhấn năng lượng */
--red-orange: #F25A29;   /* Cam-đỏ — CTA, chế độ Signature */
--green: #0B9C63;        /* Xanh MOVA — Tông chủ đạo Standard, nông sản tươi */
--green-d: #087A4D;      /* Xanh đậm — Đạt tương phản AA >= 4.5:1 với chữ trắng */
--red-orange-d: #B93B12; /* Cam-đỏ đậm — Đạt tương phản AA với chữ trắng */
--brown: #543F18;        /* Nâu đất — Màu chữ chính & chế độ ấm Signature */
--cream: #F9F7EC;        /* Kem ấm — Màu nền chủ đạo */
--surface: #F4F1E4;      /* Bề mặt thẻ phụ */
--muted: #74643F;        /* Chữ mô tả phụ */
--line: #E4DDC6;         /* Đường viền tinh tế */
```

- **Typography:** Font chính **`Epilogue`** (400, 500, 600, 700, 800), fallback hệ thống.
- **Border Radius:** Card `16px` (`--r-card`), Control `12px` (`--r-ctl`), Pill `999px` (`--r-pill`).
- **Quy tắc tương phản:** Chữ nhỏ trên xanh lá / cam-đỏ dùng biến thể đậm (`--green-d`, `--red-orange-d`) hoặc chữ nâu `#543F18`. Chữ trắng trên `#0B9C63` / `#F25A29` chỉ dùng cho chữ lớn đậm (`>= 18.66px`).

---

## 4. PHÂN HẠNG MÓN ĂN & TÍN HIỆU THỰC ĐƠN (`catalog.js`, `mealTier.js`, `campaign.js`)

- **Phân hạng hiển thị (không lộ giá lẻ từng món):**
  - **Gói Chuẩn (`Standard`):** Thực đơn cơm nhà cân bằng hằng ngày (ví dụ: *Ba rọi heo thảo mộc Cư M'gar kho củ sen*, *Gà đồi Buôn Đôn nướng sả mật ong*, *Sườn non Buôn Ma Thuột rim mắm tỏi*, *Bông cải xanh baby Đà Lạt*, *Canh sườn non bí đỏ Đắk Lắk*, *Gạo ST25 hữu cơ Sóc Trăng*, *Vải thiều cấp đông nhanh IQF*).
  - **Gói Đặc Biệt (`Signature`):** Nhóm đạm tuyển chọn có ngưỡng nguyên liệu cao (`>= 30.000đ/người/bữa`, ví dụ: *Cá bớp biển Vũng Tàu kho tộ*, *Tôm sú biển Vũng Tàu rim cay nhẹ*, *Thăn ngoại bò cao nguyên Đắk Lắk áp chảo xốt vang đỏ kiểu Pháp*, *Thăn bò cỏ Tây Nguyên lúc lắc tiêu đen Chư Sê*) kèm nhóm **Đặc sản Tết (`TET_ADDONS`)**: *Bánh chưng gói sẵn*, *Củ kiệu muối chua ngọt*.

---

## 5. QUY CHUẨN KỸ THUẬT WEBGL 3D & HIỆU NĂNG

Áp dụng toàn bộ tinh hoa từ bộ skill trong `.agents/skills/`:

1. **Pixel Ratio & Shadow Map:**
   - Khóa `dpr={[1, 2]}` trên `<Canvas>` để bảo vệ GPU mobile.
   - Sử dụng `shadows="percentage"` (chuẩn `PCFShadowMap` trên Three.js r186+, không dùng boolean `shadows` gây deprecation warning `PCFSoftShadowMap`).
2. **Dọn dẹp tài nguyên WebGL (`Dispose`) & Không Leak trong `useFrame`:**
   - Mọi `BufferGeometry`, `Material`, `CanvasTexture` tạo thủ công trong `useMemo` PHẢI được gọi `.dispose()` trong `useEffect` cleanup.
   - Tuyệt đối KHÔNG gọi `setState`, KHÔNG tạo `new THREE.Vector3()`, `new THREE.Color()`, `new THREE.Matrix4()` bên trong `useFrame`. Tái sử dụng biến ngoài vòng lặp và nội suy mượt qua `maath/easing` (`damp3`, `dampE`, `dampC`).
3. **Overlay `<Html>` trên React 19 + R3F 9.8 + drei 10.7:**
   - Mọi `<Html>` từ `@react-three/drei` bắt buộc nhận prop `portal={overlayRef}` trỏ vào một `<div className="pointer-events-none fixed inset-0" />` đặt cố định trên canvas để tránh lỗi trắng nội dung khi mount cùng Commit với Canvas.
4. **Hỗ trợ Cuộn Mobile & `prefers-reduced-motion`:**
   - Canvas nền sử dụng `touch-action: pan-y` và KHÔNG dùng `<OrbitControls>` khóa thao tác vuốt dọc trên mobile; tương tác xoay 360° dùng cơ chế pointer-drag ngang có ngưỡng và hover tilt `maath`, đảm bảo cuộn `Lenis` + `GSAP ScrollTrigger` mượt mà trên mọi thiết bị.
   - Kiểm tra `window.matchMedia('(prefers-reduced-motion: reduce)')` để giảm chuyển động khi người dùng yêu cầu.
5. **Khả năng phục hồi (ErrorBoundary & WebGL Fallback):**
   - Kiểm tra hỗ trợ WebGL trước khi render `<Canvas>` và bọc toàn bộ cây 3D trong `WebGLErrorBoundary`. Nếu thiết bị không hỗ trợ WebGL hoặc gặp lỗi context, tự động hiển thị giao diện 2D thay thế đầy đủ thông tin, giữ nguyên trải nghiệm đọc và nút CTA.
6. **Không sửa đổi repo anh em:**
   - Tuyệt đối không chỉnh sửa bất kỳ file nào trong `../movafresh-web` và `../movafresh-platform`.
