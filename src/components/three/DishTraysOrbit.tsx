import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, RoundedBox, useTexture } from '@react-three/drei';
import { easing } from 'maath';
import * as THREE from 'three';
import {
  SIGNATURE_DISHES,
  STANDARD_DISHES,
  type DishShowcaseItem,
  type TierMode,
} from '../../data/showcaseData';
import { showcaseState } from '../../state/showcaseStore';

interface DishTraysOrbitProps {
  tierMode: TierMode;
  activeScene: number;
  selectedDishId: string | null;
  onSelectDish: (id: string) => void;
  overlayRef: React.RefObject<HTMLElement>;
}

const PRELOAD_PATHS = [
  '/assets/dishes/pork-beef-highland.jpg',
  '/assets/dishes/meal-single-pan.jpg',
  '/assets/dishes/meal-green-veg.jpg',
  '/assets/dishes/meal-viet-tray.jpg',
  '/assets/dishes/lychee-tet-combo.jpg',
  '/assets/dishes/seafood-vung-tau.jpg',
];

/**
 * Tọa độ Scene 2 Exploded View (Desktop): toàn bộ 5 khay nằm trọn trong 50% nửa phải (x từ +0.78 đến +2.82),
 * vây quanh nắp hộp bung lên ở tâm x = +1.80, tuyệt đối không đè vào thẻ nội dung bên trái.
 */
const EXPLODED_ORBIT_TARGETS: [number, number, number][] = [
  [0.85, 0.85, 0.22],
  [1.36, 1.48, -0.32],
  [2.08, 1.52, 0.06],
  [2.64, 0.84, 0.32],
  [2.24, 0.18, 0.82],
];

/**
 * Tọa độ Scene 3 Tier Showcase (Desktop): 5 khay nghiêng mặt về phía camera ở phía trên hộp.
 */
const TIER_STAGE_TARGETS: [number, number, number][] = [
  [0.88, 1.38, 0.32],
  [1.78, 1.48, 0.14],
  [2.62, 1.12, -0.18],
  [1.32, 0.48, 0.56],
  [2.26, 0.38, 0.42],
];

function DishTrayMesh({
  dish,
  index,
  texture,
  isSelected,
  onSelectDish,
  showCallouts,
  overlayRef,
}: {
  dish: DishShowcaseItem;
  index: number;
  texture: THREE.Texture;
  isSelected: boolean;
  onSelectDish: (id: string) => void;
  showCallouts: boolean;
  overlayRef: React.RefObject<HTMLElement>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetRot = useMemo(() => new THREE.Euler(), []);
  const targetScale = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const scene = showcaseState.activeScene;
    const reduced = showcaseState.reducedMotion;
    const isDesktop = state.size.width >= 1024;

    let x = isDesktop ? 1.75 : 0;
    let y = 0.05;
    let z = 0;
    let sc = 0.001;
    let rx = 0;
    let ry = 0;
    let rz = 0;

    if (scene === 0) {
      // Thu gọn ẩn trong lòng hộp lúc Hero Stage
      x = isDesktop ? 1.75 : 0;
      y = 0.05;
      z = 0;
      sc = 0.001;
    } else if (scene === 1) {
      // Scene 2: Exploded View — 5 khay bay tách lớp theo vòng cung bên nửa phải
      const p = EXPLODED_ORBIT_TARGETS[index];
      const bob = reduced ? 0 : Math.sin(t * 1.4 + index * 1.1) * 0.06;
      if (isDesktop) {
        x = p[0];
        y = p[1] + bob;
        z = p[2];
        sc = 0.7;
      } else {
        // Trên mobile căn đều quanh tâm x=0
        x = (index - 2) * 0.56;
        y = 0.75 + (index % 2) * 0.48 + bob;
        z = p[2] * 0.6;
        sc = 0.6;
      }
      // Nghiêng mặt khay rõ về phía camera để lộ rõ ảnh món ăn thật
      rx = 0.66;
      ry = -(x - 1.72) * 0.15 + showcaseState.pointerX * 0.08;
      rz = (index - 2) * -0.03;
    } else if (scene === 2) {
      // Scene 3: Tier Showcase — 5 khay xoay mặt hướng camera phía trên hộp
      const p = TIER_STAGE_TARGETS[index];
      const focusPush = isSelected ? 0.45 : 0;
      const bob = reduced ? 0 : Math.sin(t * 1.25 + index * 0.9) * 0.04;
      if (isDesktop) {
        x = p[0];
        y = p[1] + bob;
        z = p[2] + focusPush;
        sc = 0.78 * (isSelected ? 1.12 : 1.0);
      } else {
        x = (index - 2) * 0.54;
        y = 0.52 + (index % 2) * 0.48 + bob;
        z = p[2] * 0.5 + focusPush;
        sc = 0.58 * (isSelected ? 1.12 : 1.0);
      }
      rx = 0.92;
      ry = -0.18 + (isSelected ? Math.sin(t * 1.2) * 0.12 : 0);
      rz = 0;
    } else {
      // Scene 4 & 5: Thu gọn về hộp đóng nắp bên nửa phải
      x = isDesktop ? 1.82 : 0;
      y = 0.0;
      z = -0.2;
      sc = 0.001;
    }

    targetPos.set(x, y, z);
    targetRot.set(rx, ry, rz);
    targetScale.setScalar(sc);

    easing.damp3(groupRef.current.position, targetPos, 0.25, dt);
    easing.dampE(groupRef.current.rotation, targetRot, 0.25, dt);
    easing.damp3(groupRef.current.scale, targetScale, 0.24, dt);
  });

  const tempBadgeColor =
    dish.tempZone === 'frozen'
      ? '#0284C7'
      : dish.tempZone === 'ambient'
        ? '#F89122'
        : '#0B9C63';

  // Viền khay kem/bạc nhám bao quanh ảnh món ăn thay vì dán mặt phẳng mỏng
  const trayRimColor = isSelected ? '#F89122' : '#ECE6D4';

  return (
    <group
      ref={groupRef}
      onClick={(e) => {
        e.stopPropagation();
        onSelectDish(dish.id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      {/* 1. Đế khay bo mềm sâu lòng màu phân loại nhiệt bên dưới (radius < height/2 để không phồng hình học) */}
      <RoundedBox
        args={[1.14, 0.08, 0.88]}
        radius={0.03}
        smoothness={4}
        position={[0, -0.04, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={isSelected ? '#F89122' : tempBadgeColor}
          roughness={0.34}
          metalness={0.14}
        />
      </RoundedBox>

      {/* 2. Đáy lòng khay kem/bạc nhám (top tại y = 0.015 + 0.02 = 0.035) */}
      <RoundedBox
        args={[1.1, 0.04, 0.84]}
        radius={0.015}
        smoothness={3}
        position={[0, 0.015, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={trayRimColor} roughness={0.42} metalness={0.16} />
      </RoundedBox>

      {/* 3. Bốn thanh gờ viền bo tròn màu kem/bạc nhám nổi lên bao quanh lòng ảnh món ăn */}
      <RoundedBox
        args={[1.12, 0.075, 0.08]}
        radius={0.02}
        smoothness={3}
        position={[0, 0.06, 0.39]}
        castShadow
      >
        <meshStandardMaterial color={trayRimColor} roughness={0.38} metalness={0.18} />
      </RoundedBox>
      <RoundedBox
        args={[1.12, 0.075, 0.08]}
        radius={0.02}
        smoothness={3}
        position={[0, 0.06, -0.39]}
        castShadow
      >
        <meshStandardMaterial color={trayRimColor} roughness={0.38} metalness={0.18} />
      </RoundedBox>
      <RoundedBox
        args={[0.08, 0.075, 0.72]}
        radius={0.02}
        smoothness={3}
        position={[-0.52, 0.06, 0]}
        castShadow
      >
        <meshStandardMaterial color={trayRimColor} roughness={0.38} metalness={0.18} />
      </RoundedBox>
      <RoundedBox
        args={[0.08, 0.075, 0.72]}
        radius={0.02}
        smoothness={3}
        position={[0.52, 0.06, 0]}
        castShadow
      >
        <meshStandardMaterial color={trayRimColor} roughness={0.38} metalness={0.18} />
      </RoundedBox>

      {/* 4. Ảnh món ăn thật đặt nổi rõ ràng trên đáy lòng khay (y = 0.055), lọt gọn bên trong 4 gờ viền */}
      <mesh position={[0, 0.055, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.96, 0.7]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.35}
          metalness={0.04}
        />
      </mesh>

      {/* 5. Nhãn Sticker phân loại nhiệt độ góc viền khay */}
      <RoundedBox
        args={[0.24, 0.02, 0.085]}
        radius={0.007}
        smoothness={2}
        position={[0.34, 0.098, 0.365]}
      >
        <meshStandardMaterial color={tempBadgeColor} roughness={0.28} metalness={0.08} />
      </RoundedBox>

      {/* Nhãn 3D nổi bật ở Scene 2 Exploded View — tách đều 3 góc thoáng, không chồng nhau hay che mặt hộp */}
      {showCallouts && index === 0 && (
        <Html portal={overlayRef} position={[-0.12, 0.56, 0]} center>
          <div className="pointer-events-none select-none whitespace-nowrap rounded-xl bg-[#F9F7EC]/95 backdrop-blur-md border border-[#0B9C63]/45 px-3 py-1.5 shadow-lg text-left">
            <div className="text-[9px] font-extrabold uppercase tracking-wider text-[#087A4D]">
              XUẤT XỨ TÂY NGUYÊN
            </div>
            <div className="text-[12px] font-bold text-[#543F18] leading-snug">
              Sơ chế sạch tại Đắk Lắk
            </div>
          </div>
        </Html>
      )}
      {showCallouts && index === 2 && (
        <Html portal={overlayRef} position={[0.38, 0.58, 0]} center>
          <div className="pointer-events-none select-none whitespace-nowrap rounded-xl bg-[#543F18]/95 backdrop-blur-md border border-[#F89122]/60 px-3 py-1.5 shadow-lg text-left">
            <div className="text-[9px] font-extrabold uppercase tracking-wider text-[#F89122]">
              DYNAMIC BOM
            </div>
            <div className="text-[12px] font-bold text-[#F9F7EC] leading-snug">
              Quy đổi ±30g · Gói xốt riêng
            </div>
          </div>
        </Html>
      )}
      {showCallouts && index === 4 && (
        <Html portal={overlayRef} position={[-0.4, -1.46, 0.15]} center>
          <div className="pointer-events-none select-none whitespace-nowrap rounded-xl bg-[#F1F9F4]/95 backdrop-blur-md border border-[#0284C7]/45 px-3 py-1.5 shadow-lg text-left">
            <div className="text-[9px] font-extrabold uppercase tracking-wider text-[#0369A1]">
              CHUỖI LẠNH 0°C – 4°C
            </div>
            <div className="text-[12px] font-bold text-[#543F18] leading-snug">
              Đá gel giữ lạnh xuyên suốt 332 km
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

export function DishTraysOrbit({
  tierMode,
  activeScene,
  selectedDishId,
  onSelectDish,
  overlayRef,
}: DishTraysOrbitProps) {
  const textures = useTexture(PRELOAD_PATHS);

  const textureByPath = useMemo(() => {
    const map = new Map<string, THREE.Texture>();
    PRELOAD_PATHS.forEach((path, idx) => {
      const tex = textures[idx];
      if (tex) {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        map.set(path, tex);
      }
    });
    return map;
  }, [textures]);

  const dishes = tierMode === 'signature' ? SIGNATURE_DISHES : STANDARD_DISHES;
  const showCallouts = activeScene === 1;

  return (
    <group name="dish-trays-orbit">
      {dishes.map((dish, idx) => (
        <DishTrayMesh
          key={idx}
          dish={dish}
          index={idx}
          texture={textureByPath.get(dish.imagePath) || textures[0]}
          isSelected={selectedDishId === dish.id}
          onSelectDish={onSelectDish}
          showCallouts={showCallouts}
          overlayRef={overlayRef}
        />
      ))}
    </group>
  );
}
