import {
  ArrowRight,
  CheckCircle2,
  ChefHat,
  Clock,
  Layers,
  RefreshCw,
  RotateCcw,
  Scale,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Truck,
} from 'lucide-react';
import {
  COLD_CHAIN_SPECS,
  MENUS_URL,
  PLANS_URL,
  SERVICE_COMMITMENTS,
  SIGNATURE_DISHES,
  STANDARD_DISHES,
  TET_ADDONS,
  type TierMode,
} from '../data/showcaseData';

interface SceneOverlaysProps {
  activeScene: number;
  tierMode: TierMode;
  selectedDishId: string | null;
  onSelectTier: (mode: TierMode) => void;
  onSelectDish: (id: string) => void;
  onResetRotation: () => void;
  onJumpToScene: (index: number) => void;
}

export function SceneOverlays({
  activeScene,
  tierMode,
  selectedDishId,
  onSelectTier,
  onSelectDish,
  onResetRotation,
  onJumpToScene,
}: SceneOverlaysProps) {
  const isSignatureMode = tierMode === 'signature';
  const activeDishes = isSignatureMode ? SIGNATURE_DISHES : STANDARD_DISHES;
  const activeDish =
    activeDishes.find((d) => d.id === selectedDishId) || activeDishes[0];

  return (
    <div className="relative z-10 pointer-events-none">
      {/* =====================================================================
          PHÂN CẢNH 1 — HERO STAGE: HỘP GIỮ LẠNH MOVA FRESH (0°C – 4°C)
         ===================================================================== */}
      <section
        id="scene-hero"
        data-scene="0"
        className="min-h-screen flex items-center pt-24 pb-16 px-4 sm:px-8 max-w-7xl mx-auto"
      >
        <div className="grid lg:grid-cols-12 gap-8 w-full items-center">
          <div className="lg:col-span-6 pointer-events-auto space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FEEFDC] border border-[#F89122]/40 px-3.5 py-1.5 text-xs font-extrabold text-[#8F4308] shadow-sm">
              <Snowflake className="w-3.5 h-3.5 text-[#F25A29]" />
              CHUỖI LẠNH 0°C – 4°C • ĐẮK LẮK → TP.HCM EXPRESS 24–36H
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[50px] font-bold tracking-[-0.025em] leading-[1.06] text-[#543F18]">
              Nông sản Đắk Lắk sơ chế chuẩn — Giữ lạnh{' '}
              <span className="text-[#087A4D]">0–4°C</span> giao tận bếp TP.HCM trong{' '}
              <span className="text-[#B93B12]">24–36h</span>
            </h1>

            <p className="text-base sm:text-lg text-[#5F4D28] max-w-xl leading-relaxed">
              Mâm cơm 5 món do <b>Đầu bếp MOVA</b> tuyển chọn theo khẩu vị gia đình. Sơ chế sạch 100%,
              đóng kèm <b>Gói xốt MOVA đặc biệt</b> — nấu hoàn chỉnh trong{' '}
              <b>15 phút · 1 chảo</b>.
            </p>

            {/* 3 Chỉ số nổi bật Hero */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 pt-1 max-w-lg">
              <div className="glass-cream rounded-2xl p-3 sm:p-3.5 shadow-sm">
                <div className="text-[11px] font-bold text-[#74643F] uppercase">Nhiệt độ hộp</div>
                <div className="text-lg sm:text-xl font-extrabold text-[#087A4D] num mt-0.5">
                  0°C – 4°C
                </div>
              </div>
              <div className="glass-cream rounded-2xl p-3 sm:p-3.5 shadow-sm">
                <div className="text-[11px] font-bold text-[#74643F] uppercase">Chuẩn nấu nhanh</div>
                <div className="text-lg sm:text-xl font-extrabold text-[#B93B12] num mt-0.5">
                  15 phút
                </div>
              </div>
              <div className="glass-cream rounded-2xl p-3 sm:p-3.5 shadow-sm">
                <div className="text-[11px] font-bold text-[#74643F] uppercase">Tuyến xe lạnh</div>
                <div className="text-lg sm:text-xl font-extrabold text-[#543F18] num mt-0.5">
                  332 km
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onJumpToScene(1)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#087A4D] hover:bg-[#065F3C] text-white font-bold px-5 py-3.5 text-sm sm:text-base shadow-md transition cursor-pointer"
              >
                <span>Khám phá bên trong hộp</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onResetRotation}
                className="inline-flex items-center gap-2 rounded-xl glass-cream hover:bg-[#EFEADA] text-[#543F18] font-bold px-4 py-3.5 text-sm transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-[#8F4308]" />
                <span>Kéo mô hình xoay 360°</span>
              </button>
            </div>
          </div>

          {/* Cột phải trống để mô hình 3D Hộp giữ lạnh hiển thị trọn vẹn + badge chỉ dẫn góc dưới */}
          <div className="lg:col-span-6 hidden lg:flex flex-col items-end justify-end h-[460px]">
            <div className="pointer-events-auto glass-cream rounded-2xl px-4 py-2.5 text-xs font-semibold text-[#543F18] flex items-center gap-2.5 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0B9C63] animate-pulse" />
              <span>
                Đai niêm phong QR: <code className="font-mono font-bold">{COLD_CHAIN_SPECS.lotCode}</code>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PHÂN CẢNH 2 — EXPLODED VIEW: BUNG HỘP & ĐỊNH LƯỢNG DYNAMIC BOM (±30g)
         ===================================================================== */}
      <section
        id="scene-exploded"
        data-scene="1"
        className="min-h-[115vh] flex items-center py-20 px-4 sm:px-8 max-w-7xl mx-auto"
      >
        <div className="grid lg:grid-cols-12 gap-8 w-full items-end lg:items-center">
          <div className="lg:col-span-5 pointer-events-auto glass-cream rounded-3xl p-6 sm:p-8 shadow-[0_12px_32px_rgba(84,63,24,0.12)] space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E3F4EC] border border-[#BFE3D0] px-3 py-1 text-xs font-extrabold text-[#087A4D]">
              <Layers className="w-3.5 h-3.5" />
              EXPLODED VIEW • DYNAMIC BOM ±30G
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold leading-tight text-[#543F18]">
              Đa dạng đầu ra — Tối giản đầu vào tại xưởng Đắk Lắk
            </h2>

            <p className="text-sm sm:text-base text-[#5F4D28] leading-relaxed">
              Thuật toán <b>BOM Reverse Aggregator</b> quy đổi hàng trăm mâm cơm cá nhân hóa về tập
              nguyên liệu thô sơ chế chính xác tới <b>{COLD_CHAIN_SPECS.bomTolerance}</b>. Tách riêng
              khoang mát <b>0°C–4°C</b> (sticker xanh lá) và khoang đông <b>≤ -18°C</b> (sticker xanh
              dương).
            </p>

            <div className="space-y-2.5 pt-1">
              <div className="flex items-start gap-3 rounded-xl bg-[#F9F7EC] border border-[#E4DDC6] p-3">
                <ChefHat className="w-5 h-5 text-[#087A4D] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-[#543F18]">Sơ chế sạch tại Đắk Lắk</div>
                  <div className="text-xs text-[#74643F]">
                    Thịt, gà đồi, rau củ cắt thái đồng nhất; hải sản Vũng Tàu ghép tươi tại kho phụ TP.HCM.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl bg-[#F9F7EC] border border-[#E4DDC6] p-3">
                <Scale className="w-5 h-5 text-[#B93B12] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-[#543F18]">
                    Quy đổi Dynamic BOM chính xác ±30g
                  </div>
                  <div className="text-xs text-[#74643F]">
                    Kèm Gói xốt MOVA đặc biệt định lượng theo hộ; không đóng kèm nước mắm, muối, dầu ăn cơ bản.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl bg-[#F9F7EC] border border-[#E4DDC6] p-3">
                <Truck className="w-5 h-5 text-[#0369A1] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-[#543F18]">
                    Đá gel giữ lạnh xuyên suốt 332 km
                  </div>
                  <div className="text-xs text-[#74643F]">
                    Xe lạnh khởi hành 16:00 ngày D-1 → tới kho TP.HCM 03:00 sáng, giữ lạnh ổn định 16 giờ.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7" />
        </div>
      </section>

      {/* =====================================================================
          PHÂN CẢNH 3 — INTERACTIVE TIER SWITCHER: STANDARD vs SIGNATURE
         ===================================================================== */}
      <section
        id="scene-tiers"
        data-scene="2"
        className="min-h-[115vh] flex items-center py-20 px-4 sm:px-8 max-w-7xl mx-auto"
      >
        <div className="grid lg:grid-cols-12 gap-8 w-full items-center">
          <div
            className={`lg:col-span-6 pointer-events-auto rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 transition-colors duration-500 ${
              isSignatureMode && activeScene === 2
                ? 'glass-dark-warm text-[#F9F7EC]'
                : 'glass-cream text-[#543F18]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                  isSignatureMode
                    ? 'bg-[#F25A29] text-white'
                    : 'bg-[#E3F4EC] text-[#087A4D]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                ĐỔI VỊ &amp; HẠNG THỰC ĐƠN
              </span>
              <span className="text-xs font-semibold opacity-80">
                Bấm từng khay 3D để xem chi tiết
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold leading-tight">
              {isSignatureMode
                ? 'Gói Đặc Biệt (Signature) — Đạm tuyển chọn & Đặc sản Tết'
                : 'Gói Chuẩn (Standard) — Mâm cơm nhà cân bằng mỗi ngày'}
            </h2>

            {/* Interactive Switcher Cards (Sprig-inspired flavor/tier toggle) */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onSelectTier('standard')}
                className={`text-left rounded-2xl p-4 border-2 transition-all cursor-pointer ${
                  !isSignatureMode
                    ? 'bg-[#E3F4EC] border-[#0B9C63] text-[#543F18] shadow-md'
                    : 'bg-white/10 border-white/15 text-[#F9F7EC]/80 hover:bg-white/15'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#087A4D] bg-white/90 px-2 py-0.5 rounded-full">
                    Standard
                  </span>
                  {!isSignatureMode && <CheckCircle2 className="w-4 h-4 text-[#0B9C63]" />}
                </div>
                <div className="font-bold text-base mt-2">Gói Chuẩn</div>
                <p className="text-xs opacity-80 mt-1">
                  Ba rọi thảo mộc, Gà đồi Buôn Đôn, Rau Đà Lạt, Canh bí đỏ, Vải thiều IQF.
                </p>
              </button>

              <button
                type="button"
                onClick={() => onSelectTier('signature')}
                className={`text-left rounded-2xl p-4 border-2 transition-all cursor-pointer ${
                  isSignatureMode
                    ? 'bg-[#F25A29]/25 border-[#F89122] text-[#F9F7EC] shadow-md'
                    : 'bg-[#F4F1E4] border-[#E4DDC6] text-[#543F18] hover:border-[#F25A29]/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-white bg-[#B93B12] px-2 py-0.5 rounded-full">
                    Signature
                  </span>
                  {isSignatureMode && <CheckCircle2 className="w-4 h-4 text-[#F89122]" />}
                </div>
                <div className="font-bold text-base mt-2">Gói Đặc Biệt</div>
                <p className="text-xs opacity-80 mt-1">
                  Steak thăn bò vang đỏ, Bò Chư Sê, Cá bớp &amp; Tôm sú Vũng Tàu + Tết.
                </p>
              </button>
            </div>

            {/* Danh sách khay đang hiển thị trong 3D */}
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider opacity-75">
                Khay đang xoay trên sân khấu 3D ({activeDishes.length} món)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeDishes.map((dish) => {
                  const selected = activeDish.id === dish.id;
                  return (
                    <button
                      key={dish.id}
                      type="button"
                      onClick={() => onSelectDish(dish.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                        selected
                          ? isSignatureMode
                            ? 'bg-[#F89122] text-[#3A2A0C]'
                            : 'bg-[#087A4D] text-white'
                          : isSignatureMode
                            ? 'bg-white/10 text-[#F9F7EC] hover:bg-white/20'
                            : 'bg-[#EFEADA] text-[#543F18] hover:bg-[#E4DDC6]'
                      }`}
                    >
                      {dish.shortName}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Chi tiết món đang focus */}
            <div
              className={`rounded-2xl p-4 border flex gap-4 items-center ${
                isSignatureMode && activeScene === 2
                  ? 'bg-black/25 border-white/15'
                  : 'bg-white/85 border-[#E4DDC6]'
              }`}
            >
              <img
                src={activeDish.imagePath}
                alt={activeDish.name}
                className="w-20 h-20 rounded-xl object-cover shrink-0 border border-black/10"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                  <span
                    className={
                      isSignatureMode ? 'text-[#F89122]' : 'text-[#087A4D]'
                    }
                  >
                    {activeDish.terroir}
                  </span>
                  <span>•</span>
                  <span>{activeDish.gramsPerPerson}g/suất</span>
                  <span>•</span>
                  <span>{activeDish.prepMinutes} phút</span>
                </div>
                <div className="font-bold text-sm sm:text-base mt-0.5 truncate">
                  {activeDish.name}
                </div>
                <div className="text-xs opacity-80 mt-1 line-clamp-2">
                  {activeDish.sauceLabel} — {activeDish.highlightNote}
                </div>
              </div>
            </div>

            {/* TET_ADDONS nổi bật khi chọn Signature */}
            {isSignatureMode && (
              <div className="rounded-2xl p-3.5 bg-[#F89122]/15 border border-[#F89122]/35">
                <div className="text-xs font-extrabold text-[#F89122] uppercase tracking-wide">
                  Đặc sản mùa vụ kèm theo (TET_ADDONS)
                </div>
                <div className="mt-1.5 flex flex-wrap gap-2 text-xs">
                  {TET_ADDONS.map((addon) => (
                    <span
                      key={addon.id}
                      className="rounded-lg bg-black/25 px-2.5 py-1 font-semibold text-[#F9F7EC]"
                    >
                      {addon.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-6" />
        </div>
      </section>

      {/* =====================================================================
          PHÂN CẢNH 4 — VÒNG LẶP FINTECH KHÉP KÍN: FRESH CREDIT & 0 GIÂY
         ===================================================================== */}
      <section
        id="scene-fintech"
        data-scene="3"
        className="min-h-screen flex items-center py-20 px-4 sm:px-8 max-w-7xl mx-auto"
      >
        <div className="grid lg:grid-cols-12 gap-8 w-full items-center">
          <div className="lg:col-span-6 pointer-events-auto glass-cream rounded-3xl p-6 sm:p-8 shadow-[0_12px_32px_rgba(84,63,24,0.12)] space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E3F4EC] border border-[#BFE3D0] px-3.5 py-1 text-xs font-extrabold text-[#087A4D]">
              <RefreshCw className="w-3.5 h-3.5" />
              FINTECH KHÉP KÍN • FRESH CREDIT (TIỀN ĂN)
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold leading-tight text-[#543F18]">
              Khóa ngân sách gói 4 tuần — Thực cân thiếu hoàn ngay trong{' '}
              <span className="text-[#087A4D]">0 giây</span>
            </h2>

            <p className="text-sm sm:text-base text-[#5F4D28] leading-relaxed">
              MOVA Fresh vận hành <b>100% không dùng tiền mặt (Zero-COD)</b> để bảo toàn độ tươi
              của nông sản Đắk Lắk. Toàn bộ chi tiêu bữa ăn được quản lý minh bạch trong{' '}
              <b>Fresh Credit (ngăn Tiền ăn)</b> theo đúng quy định pháp lý khép kín.
            </p>

            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-3.5 rounded-2xl bg-[#F9F7EC] border border-[#E4DDC6] p-4">
                <span className="w-7 h-7 rounded-full bg-[#087A4D] text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                  1
                </span>
                <div>
                  <div className="font-bold text-sm text-[#543F18]">
                    Khóa ngân sách Gói Suất ăn trả trước (hoặc trừ thẻ trước 72h)
                  </div>
                  <div className="text-xs text-[#74643F] mt-0.5">
                    Cam kết gói tối thiểu 4 tuần giúp nhà máy Đắk Lắk chuẩn bị đúng nguyên liệu tươi không tồn kho.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl bg-[#F9F7EC] border border-[#E4DDC6] p-4">
                <span className="w-7 h-7 rounded-full bg-[#F89122] text-[#3A2A0C] font-extrabold text-xs flex items-center justify-center shrink-0">
                  2
                </span>
                <div>
                  <div className="font-bold text-sm text-[#543F18]">
                    Thực cân chuẩn hóa &amp; Tự động bù trừ 0 giây (Auto-settlement)
                  </div>
                  <div className="text-xs text-[#74643F] mt-0.5">
                    Thực cân thiếu bao nhiêu hoàn ngay phần chênh lệch về ngăn Tiền ăn (Fresh Credit) trong 0 giây.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl bg-[#F9F7EC] border border-[#E4DDC6] p-4">
                <span className="w-7 h-7 rounded-full bg-[#543F18] text-[#F9F7EC] font-extrabold text-xs flex items-center justify-center shrink-0">
                  3
                </span>
                <div>
                  <div className="font-bold text-sm text-[#543F18]">
                    Dừng gói 1 chạm — Hoàn tiền trong 7 ngày làm việc
                  </div>
                  <div className="text-xs text-[#74643F] mt-0.5">
                    Không bẫy gia hạn âm thầm; hoàn 100% phần tiền thật của các bữa chưa giao trong 7 ngày làm việc.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6" />
        </div>
      </section>

      {/* =====================================================================
          PHÂN CẢNH 5 — CHỐT CHUYỂN ĐỔI (CTA FOOTER)
         ===================================================================== */}
      <section
        id="scene-cta"
        data-scene="4"
        className="min-h-[92vh] flex items-center py-20 px-4 sm:px-8 max-w-7xl mx-auto"
      >
        <div className="grid lg:grid-cols-12 gap-8 w-full items-center">
          <div className="lg:col-span-7 pointer-events-auto rounded-3xl bg-[#543F18] text-[#F9F7EC] p-7 sm:p-10 shadow-2xl border border-[#F89122]/30 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F89122]/20 border border-[#F89122]/40 px-3.5 py-1.5 text-xs font-extrabold text-[#F89122]">
              <ShieldCheck className="w-4 h-4" />
              SẴN SÀNG TRONG CĂN BẾP CỦA BẠN
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold leading-[1.08]">
              Đầu bếp MOVA đã sẵn sàng lên mâm cơm 5 món cho nhà bạn
            </h2>

            <div className="grid sm:grid-cols-2 gap-3.5 pt-1">
              {SERVICE_COMMITMENTS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white/5 border border-white/10 p-4 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#F89122] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-sm text-white">{item.title}</div>
                    <div className="text-xs text-[#F9F7EC]/75 mt-1 leading-relaxed">
                      {item.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={PLANS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-2xl bg-[#F89122] hover:bg-[#ffa039] text-[#3A2A0C] font-extrabold text-base sm:text-lg px-7 py-4 shadow-lg transition cursor-pointer"
              >
                <span>Thiết kế thực đơn tuần của bạn</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href={MENUS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-[#F9F7EC] font-bold text-sm px-5 py-4 transition cursor-pointer"
              >
                <Clock className="w-4 h-4 text-[#F89122]" />
                <span>Xem danh mục món mẫu</span>
              </a>
            </div>

            <p className="text-xs text-[#F9F7EC]/60 pt-2 border-t border-white/10">
              MOVA Fresh TP.HCM • Khảo sát 1–2 phút, xem thực đơn Đầu bếp đề xuất trước khi xác nhận gói 4 tuần.
            </p>
          </div>

          <div className="lg:col-span-5" />
        </div>
      </section>
    </div>
  );
}
