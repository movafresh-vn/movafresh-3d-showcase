import React from 'react';
import {
  ArrowRight,
  Box,
  CheckCircle2,
  ShieldCheck,
  Snowflake,
  Sparkles,
} from 'lucide-react';
import {
  COLD_CHAIN_SPECS,
  PLANS_URL,
  SERVICE_COMMITMENTS,
  SIGNATURE_DISHES,
  STANDARD_DISHES,
  TET_ADDONS,
  type TierMode,
} from '../data/showcaseData';

interface BoundaryProps {
  children: React.ReactNode;
  tierMode: TierMode;
  onTierChange: (mode: TierMode) => void;
}

interface BoundaryState {
  hasError: boolean;
  errorMessage: string;
}

/**
 * ErrorBoundary bảo vệ cây R3F Canvas. Nếu WebGL gặp lỗi hoặc bị tắt, tự động chuyển sang Fallback 2D đầy đủ trải nghiệm.
 */
export class WebGLErrorBoundary extends React.Component<BoundaryProps, BoundaryState> {
  constructor(props: BoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { hasError: true, errorMessage: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <Fallback2DShowcase
          tierMode={this.props.tierMode}
          onTierChange={this.props.onTierChange}
          reason={this.state.errorMessage}
        />
      );
    }
    return this.props.children;
  }
}

interface FallbackProps {
  tierMode: TierMode;
  onTierChange: (mode: TierMode) => void;
  reason?: string;
}

export function Fallback2DShowcase({ tierMode, onTierChange, reason }: FallbackProps) {
  const activeDishes = tierMode === 'signature' ? SIGNATURE_DISHES : STANDARD_DISHES;

  return (
    <div className="min-h-screen bg-[#F9F7EC] text-[#543F18] pt-24 pb-20 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="rounded-2xl border border-[#E4DDC6] bg-[#F4F1E4] p-6 sm:p-10 shadow-sm">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E3F4EC] text-[#087A4D] px-3.5 py-1.5 text-xs font-bold mb-4">
            <Snowflake className="w-4 h-4" />
            CHẾ ĐỘ HIỂN THỊ 2D (THIẾT BỊ KHÔNG BẬT WEBGL)
          </div>
          {reason && (
            <p className="text-xs text-[#74643F] mb-3">
              Hệ thống đã tự động chuyển sang giao diện tương tác 2D nhẹ mượt để bảo đảm trải nghiệm đầy đủ.
            </p>
          )}
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-[#543F18]">
            Nông sản Đắk Lắk sơ chế chuẩn — Giữ lạnh {COLD_CHAIN_SPECS.chillRange} giao tận bếp TP.HCM trong{' '}
            {COLD_CHAIN_SPECS.expressWindow}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#74643F] max-w-2xl">
            Thực đơn do Đầu bếp MOVA tuyển chọn, quy đổi Dynamic BOM chính xác {COLD_CHAIN_SPECS.bomTolerance},
            đá gel xuyên suốt {COLD_CHAIN_SPECS.distanceKm} km từ Đắk Lắk về TP.HCM, nấu gọn trong 15 phút – 1 chảo.
          </p>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl bg-[#F9F7EC] border border-[#E4DDC6] p-3.5">
              <div className="text-xs font-semibold text-[#74643F]">Nhiệt độ chuỗi lạnh</div>
              <div className="text-lg font-extrabold text-[#087A4D] num mt-0.5">{COLD_CHAIN_SPECS.chillRange}</div>
            </div>
            <div className="rounded-xl bg-[#F9F7EC] border border-[#E4DDC6] p-3.5">
              <div className="text-xs font-semibold text-[#74643F]">Sai số Dynamic BOM</div>
              <div className="text-lg font-extrabold text-[#B93B12] num mt-0.5">{COLD_CHAIN_SPECS.bomTolerance}</div>
            </div>
            <div className="rounded-xl bg-[#F9F7EC] border border-[#E4DDC6] p-3.5">
              <div className="text-xs font-semibold text-[#74643F]">Quãng đường lạnh</div>
              <div className="text-lg font-extrabold text-[#543F18] num mt-0.5">{COLD_CHAIN_SPECS.distanceKm} km</div>
            </div>
            <div className="rounded-xl bg-[#F9F7EC] border border-[#E4DDC6] p-3.5">
              <div className="text-xs font-semibold text-[#74643F]">Hoàn chênh lệch</div>
              <div className="text-lg font-extrabold text-[#087A4D] num mt-0.5">0 giây</div>
            </div>
          </div>
        </div>

        {/* Tier switcher 2D */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B93B12]">
                Thực đơn Đầu bếp MOVA
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold mt-1">
                Chọn hạng gói: Standard vs Signature
              </h2>
            </div>
            <div className="inline-flex rounded-full p-1 bg-[#F4F1E4] border border-[#E4DDC6]">
              <button
                type="button"
                onClick={() => onTierChange('standard')}
                className={`px-4 py-2 rounded-full text-sm font-bold transition ${
                  tierMode === 'standard'
                    ? 'bg-[#087A4D] text-white'
                    : 'text-[#543F18] hover:bg-[#E4DDC6]/50'
                }`}
              >
                Gói Chuẩn (Standard)
              </button>
              <button
                type="button"
                onClick={() => onTierChange('signature')}
                className={`px-4 py-2 rounded-full text-sm font-bold transition ${
                  tierMode === 'signature'
                    ? 'bg-[#B93B12] text-white'
                    : 'text-[#543F18] hover:bg-[#E4DDC6]/50'
                }`}
              >
                Gói Đặc Biệt (Signature)
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeDishes.map((dish) => (
              <article
                key={dish.id}
                className="rounded-2xl overflow-hidden border border-[#E4DDC6] bg-white shadow-sm flex flex-col"
              >
                <div className="h-44 overflow-hidden bg-[#F4F1E4] relative">
                  <img
                    src={dish.imagePath}
                    alt={dish.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#F9F7EC]/95 text-[#543F18]">
                    {dish.terroir}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wide text-[#087A4D]">
                      {dish.kindLabel}
                    </div>
                    <h3 className="font-bold text-base mt-1 leading-snug">{dish.name}</h3>
                    <p className="text-xs text-[#74643F] mt-1.5">{dish.highlightNote}</p>
                  </div>
                  <div className="pt-2 border-t border-[#EFEADA] flex items-center justify-between text-xs font-semibold">
                    <span>Định lượng: {dish.gramsPerPerson}g/suất</span>
                    <span className="text-[#8F4308]">{dish.prepMinutes} phút</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {tierMode === 'signature' && (
            <div className="rounded-2xl border border-[#F25A29]/30 bg-[#FDE9E1] p-5">
              <div className="flex items-center gap-2 font-bold text-[#B93B12] text-sm">
                <Sparkles className="w-4 h-4" />
                Nhóm Đặc Sản Mùa Vụ (TET_ADDONS) đi kèm
              </div>
              <div className="mt-3 grid sm:grid-cols-2 gap-3">
                {TET_ADDONS.map((item) => (
                  <div key={item.id} className="rounded-xl bg-white/80 p-3 border border-[#E4DDC6]">
                    <div className="font-bold text-sm">{item.name}</div>
                    <div className="text-xs text-[#74643F] mt-0.5">{item.note}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Fintech Loop 2D */}
        <section className="rounded-2xl border border-[#BFE3D0] bg-[#F1F9F4] p-6 sm:p-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#087A4D]">
            <ShieldCheck className="w-4 h-4" />
            Vòng lặp Fintech Khép kín • Fresh Credit (Tiền ăn) • Zero-COD
          </div>
          <h2 className="text-2xl font-bold">
            Khóa ngân sách gói 4 tuần — Thực cân thiếu hoàn ngay 0 giây về ngăn Tiền ăn
          </h2>
          <p className="text-sm text-[#5F4D28]">
            100% không dùng tiền mặt (Zero-COD). Khi cân thực tế tại nhà máy Đắk Lắk chênh thiếu so với định lượng,
            hệ thống Auto-settlement hoàn trực tiếp phần chênh lệch vào tài khoản Fresh Credit (Tiền ăn) trong 0 giây.
          </p>
        </section>

        {/* CTA Footer 2D */}
        <section className="rounded-2xl bg-[#543F18] text-[#F9F7EC] p-8 sm:p-10 space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            {SERVICE_COMMITMENTS.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#F89122] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-sm">{item.title}</div>
                  <div className="text-xs text-[#F9F7EC]/80 mt-0.5">{item.detail}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href={PLANS_URL}
              className="inline-flex items-center gap-2 rounded-xl bg-[#F89122] text-[#3A2A0C] font-extrabold px-6 py-3.5 text-base hover:brightness-105 transition"
            >
              <Box className="w-5 h-5" />
              Thiết kế thực đơn tuần của bạn
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
