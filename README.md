# MOVA FRESH — Web 3D Interactive Showcase

Trải nghiệm Web 3D tương tác cao cho hệ sinh thái **MOVA Fresh** (Nông sản Đắk Lắk sơ chế chuẩn — giữ lạnh **0°C – 4°C** giao tận bếp TP.HCM trong **24–36h**, nấu mâm cơm 5 món trong **15 phút · 1 chảo**).

## Kiến trúc công nghệ

- **Core:** Vite 8 + React 19 + TypeScript + Tailwind CSS v4
- **WebGL / 3D:** Three.js (`r187`) + `@react-three/fiber` + `@react-three/drei` + `@react-three/postprocessing` + `maath`
- **Scroll Storytelling:** `Lenis` + `GSAP ScrollTrigger` đồng bộ trực tiếp với mutable runtime store (`zero setState` trong `useFrame`)
- **Brand Tokens & Copywriting:** Đồng bộ từ `../movafresh-web` & `../movafresh-platform` (xem [`AGENTS.md`](./AGENTS.md))

## 5 Phân cảnh cuộn liên hoàn

1. **Hero Stage:** Hộp giữ lạnh MOVA Fresh PBR (`MeshPhysicalMaterial` nắp kính sương mờ, đai niêm phong cam `#F89122` kèm QR truy xuất lô `MOVA-TRACE`, đá gel `-18°C` & hạt sương lạnh). Hỗ trợ tương tác nghiêng theo chuột & kéo xoay 360°.
2. **Exploded View (Dynamic BOM ±30g):** Bung nắp hộp, 5 khay món ăn dán texture thật bay tách lớp theo quỹ đạo vòng cung kèm nhãn chỉ dẫn 3D (*Đắk Lắk*, *Dynamic BOM ±30g*, *332 km*).
3. **Interactive Tier Switcher (`Standard` vs `Signature`):** Chuyển mượt không gian ánh sáng (`maath dampC`) giữa tông Kem/Xanh lá và Cam-đỏ/Nâu trầm kèm đặc sản Tết (`TET_ADDONS`).
4. **Vòng lặp Fintech Khép kín (`Fresh Credit`):** Mô phỏng khóa ngân sách Tiền ăn 4 tuần → thực cân BOM → Auto-settlement hoàn phần chênh lệch trong **0 giây**, **100% Zero-COD**.
5. **Chốt chuyển đổi (CTA Footer):** Điều hướng tới phễu thiết kế thực đơn (`/plans`) với tóm tắt cam kết dịch vụ (tối đa 21 bữa/tuần, đổi món trước 08:00 D-2, dừng gói 1 chạm hoàn tiền trong 7 ngày làm việc).

## Chạy ở môi trường local

```bash
npm install
npm run dev
```

Kiểm tra type, lint và build production:

```bash
npx tsc --noEmit
npm run lint
npm run build
```
