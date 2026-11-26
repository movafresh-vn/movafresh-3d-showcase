import { ArrowUpRight, MapPin } from 'lucide-react';
import {
  LOGO_PATHS,
  PLANS_URL,
  SCENES,
  type TierMode,
} from '../data/showcaseData';

interface HeaderProps {
  activeScene: number;
  tierMode: TierMode;
  onSelectScene: (index: number) => void;
  onChangeTier: (mode: TierMode) => void;
}

/**
 * Vector BrandLogo dựng chính xác theo tọa độ Figma từ movafresh-web/src/shared/config/brandLogo.js
 */
function MovaBrandLogo({ isSignature }: { isSignature: boolean }) {
  const movaFill = isSignature ? '#F9F7EC' : '#0B9C63';
  const freshFill = isSignature ? '#F89122' : '#543F18';

  return (
    <svg
      width="112"
      height="45"
      viewBox={`0 0 ${LOGO_PATHS.size.width} ${LOGO_PATHS.size.height}`}
      fill="none"
      aria-label="MOVA FRESH"
      className="shrink-0"
    >
      <g transform={`translate(0, ${LOGO_PATHS.movaRow.top})`}>
        {LOGO_PATHS.mova.map((g, idx) => {
          const stroke =
            g.tone === 'oA' ? '#F89122' : g.tone === 'oB' ? '#F25A29' : movaFill;
          return (
            <path
              key={idx}
              d={g.d}
              transform={`translate(${g.x}, 0)`}
              stroke={stroke}
              strokeWidth={LOGO_PATHS.movaRow.stroke}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}
      </g>
      <g transform={`translate(0, ${LOGO_PATHS.freshRow.top})`}>
        {LOGO_PATHS.fresh.map((g, idx) => (
          <path
            key={idx}
            d={g.d}
            transform={`translate(${g.x}, 0)`}
            stroke={freshFill}
            strokeWidth={LOGO_PATHS.freshRow.stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </g>
    </svg>
  );
}

export function Header({
  activeScene,
  tierMode,
  onSelectScene,
  onChangeTier,
}: HeaderProps) {
  const isSignatureOnTierScene = tierMode === 'signature' && activeScene === 2;

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-7xl mx-auto rounded-2xl px-3 sm:px-5 py-2.5 flex items-center justify-between gap-3 transition-colors duration-500 shadow-[0_8px_28px_rgba(84,63,24,0.12)] ${
          isSignatureOnTierScene
            ? 'glass-dark-warm text-[#F9F7EC]'
            : 'glass-cream text-[#543F18]'
        }`}
      >
        {/* Logo + TP.HCM badge */}
        <a
          href="#scene-hero"
          onClick={(e) => {
            e.preventDefault();
            onSelectScene(0);
          }}
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <MovaBrandLogo isSignature={isSignatureOnTierScene} />
          <span
            className={`hidden sm:inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full border transition-colors ${
              isSignatureOnTierScene
                ? 'bg-[#F89122]/20 border-[#F89122]/40 text-[#F89122]'
                : 'bg-[#E3F4EC] border-[#BFE3D0] text-[#087A4D]'
            }`}
          >
            <MapPin className="w-3 h-3" />
            TP.HCM
          </span>
        </a>

        {/* Quick Scene Navigator */}
        <nav
          aria-label="Điều hướng phân cảnh 3D"
          className="hidden lg:flex items-center gap-1 rounded-full p-1 bg-black/5 border border-black/5"
        >
          {SCENES.map((scene) => {
            const active = activeScene === scene.index;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => onSelectScene(scene.index)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? isSignatureOnTierScene
                      ? 'bg-[#F89122] text-[#3A2A0C] shadow-sm'
                      : 'bg-[#087A4D] text-white shadow-sm'
                    : isSignatureOnTierScene
                      ? 'text-[#F9F7EC]/80 hover:text-white hover:bg-white/10'
                      : 'text-[#74643F] hover:text-[#543F18] hover:bg-[#E4DDC6]/50'
                }`}
              >
                {scene.shortLabel}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Tier Switcher + Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div
            role="group"
            aria-label="Chọn hạng gói"
            className={`inline-flex items-center rounded-full p-0.5 border ${
              isSignatureOnTierScene
                ? 'bg-black/25 border-white/15'
                : 'bg-[#F4F1E4] border-[#E4DDC6]'
            }`}
          >
            <button
              type="button"
              onClick={() => onChangeTier('standard')}
              className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold transition cursor-pointer ${
                tierMode === 'standard'
                  ? 'bg-[#087A4D] text-white shadow-sm'
                  : isSignatureOnTierScene
                    ? 'text-[#F9F7EC]/75 hover:text-white'
                    : 'text-[#74643F] hover:text-[#543F18]'
              }`}
            >
              Standard
            </button>
            <button
              type="button"
              onClick={() => onChangeTier('signature')}
              className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold transition cursor-pointer ${
                tierMode === 'signature'
                  ? 'bg-[#B93B12] text-white shadow-sm'
                  : isSignatureOnTierScene
                    ? 'text-[#F9F7EC]/75 hover:text-white'
                    : 'text-[#74643F] hover:text-[#543F18]'
              }`}
            >
              Signature
            </button>
          </div>

          <a
            href={PLANS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#B93B12] hover:bg-[#962F0D] text-white font-bold text-xs sm:text-sm px-3 sm:px-4 py-2 shadow-sm transition cursor-pointer"
          >
            <span>Thiết kế thực đơn</span>
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
