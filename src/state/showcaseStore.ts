import type { TierMode } from '../data/showcaseData';

/**
 * Shared mutable store đọc trực tiếp trong R3F `useFrame` để tránh setState 60fps.
 * GSAP ScrollTrigger & UI chỉ ghi vào object này; React UI đọc snapshot khi chuyển cảnh rời rạc.
 */
export interface ShowcaseRuntimeState {
  /** Tổng tiến trình cuộn toàn trang [0 .. 1] */
  scrollProgress: number;
  /** Tiến trình nội bộ trong Scene 2 Exploded View [0 .. 1] */
  explodeProgress: number;
  /** Tiến trình nội bộ trong Scene 3 Tier Showcase [0 .. 1] */
  tierFocusProgress: number;
  /** Tiến trình nội bộ trong Scene 4 Fintech Credit Loop [0 .. 1] */
  fintechProgress: number;
  /** Phân cảnh đang active (0..4) */
  activeScene: number;
  /** Chế độ gói đang chọn: Standard (Xanh/Kem) hoặc Signature (Cam-đỏ/Nâu) */
  tierMode: TierMode;
  /** ID món ăn đang được chọn/hover để làm nổi bật trong 3D */
  selectedDishId: string | null;
  /** Góc xoay 360° do người dùng kéo chuột/tay trên Hero hoặc mô hình */
  userYaw: number;
  userPitch: number;
  isDragging: boolean;
  /** Tọa độ con trỏ chuẩn hóa [-1 .. 1] cho hiệu ứng nghiêng maath */
  pointerX: number;
  pointerY: number;
  /** Tôn trọng prefers-reduced-motion */
  reducedMotion: boolean;
}

export const showcaseState: ShowcaseRuntimeState = {
  scrollProgress: 0,
  explodeProgress: 0,
  tierFocusProgress: 0,
  fintechProgress: 0,
  activeScene: 0,
  tierMode: 'standard',
  selectedDishId: null,
  userYaw: 0,
  userPitch: 0,
  isDragging: false,
  pointerX: 0,
  pointerY: 0,
  reducedMotion: false,
};
