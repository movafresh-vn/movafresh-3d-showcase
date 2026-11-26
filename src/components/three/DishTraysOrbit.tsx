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

const EXPLODED_ORBIT_TARGETS: [number, number, number][] = [
  [-2.15, 0.92, 0.55],
  [-0.95, 1.48, -0.35],
  [0.55, 1.56, 0.28],
  [1.92, 1.05, 0.62],
  [1.52, -0.08, 1.55],
];

const TIER_STAGE_TARGETS: [number, number, number][] = [
  [-0.1, 0.92, 0.52],
  [1.45, 0.92, 0.18],
  [2.78, 0.52, -0.45],
  [0.55, -0.35, 1.08],
  [2.05, -0.35, 0.68],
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
    const isNarrow = state.size.width < 900;

    let x = 1.25;
    let y = 0.05;
    let z = 0;
    let sc = 0.001;
    let rx = 0;
    let ry = 0;
    let rz = 0;

    if (scene === 0) {
      // Thu gọn ẩn trong lòng hộp lúc Hero Stage
      x = isNarrow ? 0.4 : 1.32;
      y = 0.05;
      z = 0;
      sc = 0.001;
    } else if (scene === 1) {
      // Scene 2: Exploded View — 5 khay bay tách lớp theo quỹ đạo vòng cung quanh hộp
      const p = EXPLODED_ORBIT_TARGETS[index];
      const bob = reduced ? 0 : Math.sin(t * 1.4 + index * 1.1) * 0.07;
      x = (isNarrow ? p[0] * 0.55 : p[0]) + 0.2;
      y = p[1] + bob;
      z = p[2] + (isNarrow ? 0.2 : 0);
      sc = isNarrow ? 0.72 : 0.92;
      rx = 0.22;
      ry = -p[0] * 0.18 + showcaseState.pointerX * 0.12;
      rz = (index - 2) * -0.04;
    } else if (scene === 2) {
      // Scene 3: Tier Showcase — 5 khay xoay đội hình trưng bày sắc nét phía bên phải
      const p = TIER_STAGE_TARGETS[index];
      const focusPush = isSelected ? 0.65 : 0;
      const bob = reduced ? 0 : Math.sin(t * 1.25 + index * 0.9) * 0.05;
      x = isNarrow ? (index - 2) * 0.58 : p[0];
      y = (isNarrow ? 0.35 + (index % 2) * 0.6 : p[1]) + bob;
      z = p[2] + focusPush;
      sc = (isNarrow ? 0.65 : 0.95) * (isSelected ? 1.15 : 1.0);
      rx = 0.18;
      ry = -0.25 + (isSelected ? Math.sin(t * 1.2) * 0.15 : 0);
      rz = 0;
    } else {
      // Scene 4 & 5: Thu gọn về hộp đóng nắp
      x = isNarrow ? 0.45 : 1.25;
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

  const borderColor =
    dish.tempZone === 'frozen'
      ? '#0284C7'
      : dish.tempZone === 'ambient'
        ? '#F89122'
        : '#0B9C63';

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
      {/* Đế khay đựng thực phẩm bo tròn */}
      <RoundedBox args={[1.08, 0.12, 0.82]} radius={0.04} smoothness={3} castShadow receiveShadow>
        <meshStandardMaterial
          color={isSelected ? '#F89122' : borderColor}
          roughness={0.32}
          metalness={0.14}
        />
      </RoundedBox>

      {/* Lòng khay trắng kem */}
      <RoundedBox args={[0.98, 0.04, 0.72]} radius={0.02} position={[0, 0.055, 0]}>
        <meshStandardMaterial color="#F9F7EC" roughness={0.4} />
      </RoundedBox>

      {/* Ảnh món ăn thật phủ trên khay + màng hút chân không bóng nhẹ */}
      <mesh position={[0, 0.078, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.92, 0.66]} />
        <meshPhysicalMaterial
          map={texture}
          roughness={0.22}
          clearcoat={0.7}
          clearcoatRoughness={0.12}
        />
      </mesh>

      {/* Tem phân loại nhiệt độ góc khay */}
      <mesh position={[0.32, 0.082, 0.24]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.24, 0.11]} />
        <meshStandardMaterial color={borderColor} roughness={0.3} />
      </mesh>

      {/* Nhãn 3D nổi bật ở Scene 2 Exploded View (3 callout cốt lõi) */}
      {showCallouts && index === 0 && (
        <Html portal={overlayRef} position={[-0.1, 0.42, 0]} center distanceFactor={8}>
          <div className="pointer-events-none select-none whitespace-nowrap rounded-xl bg-[#F9F7EC]/95 border border-[#0B9C63]/40 px-3 py-1.5 shadow-lg text-left">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#087A4D]">
              XUẤT XỨ TÂY NGUYÊN
            </div>
            <div className="text-xs font-bold text-[#543F18]">Sơ chế sạch tại Đắk Lắk</div>
          </div>
        </Html>
      )}
      {showCallouts && index === 2 && (
        <Html portal={overlayRef} position={[0, 0.45, 0]} center distanceFactor={8}>
          <div className="pointer-events-none select-none whitespace-nowrap rounded-xl bg-[#543F18]/95 border border-[#F89122]/60 px-3 py-1.5 shadow-lg text-left">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#F89122]">
              DYNAMIC BOM
            </div>
            <div className="text-xs font-bold text-[#F9F7EC]">
              Quy đổi chính xác ±30g · Gói xốt riêng
            </div>
          </div>
        </Html>
      )}
      {showCallouts && index === 4 && (
        <Html portal={overlayRef} position={[0.15, 0.42, 0]} center distanceFactor={8}>
          <div className="pointer-events-none select-none whitespace-nowrap rounded-xl bg-[#F1F9F4]/95 border border-[#0284C7]/40 px-3 py-1.5 shadow-lg text-left">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#0369A1]">
              CHUỖI LẠNH 0°C – 4°C
            </div>
            <div className="text-xs font-bold text-[#543F18]">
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
