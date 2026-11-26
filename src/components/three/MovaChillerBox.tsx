import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Sparkles } from '@react-three/drei';
import { easing } from 'maath';
import * as THREE from 'three';
import { COLD_CHAIN_SPECS, type TierMode } from '../../data/showcaseData';
import { showcaseState } from '../../state/showcaseStore';
import {
  createFrontBadgeTexture,
  createQrSealTexture,
  createSaucePouchTexture,
} from '../../utils/proceduralTextures';

interface MovaChillerBoxProps {
  tierMode: TierMode;
}

const GEL_CUBE_POSITIONS: [number, number, number][] = [
  [-1.78, 0.35, 0.52],
  [1.82, -0.18, 0.44],
  [-1.45, -0.58, -0.68],
  [1.56, 0.62, -0.65],
  [0.12, -0.92, 1.15],
  [-0.55, 0.92, -0.82],
];

const COLOR_CREAM = new THREE.Color('#F9F7EC');
const COLOR_GREEN = new THREE.Color('#0B9C63');
const COLOR_RED_ORANGE = new THREE.Color('#F25A29');
const COLOR_DARK_BROWN = new THREE.Color('#543F18');

export function MovaChillerBox({ tierMode }: MovaChillerBoxProps) {
  const rootRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const sealRef = useRef<THREE.Group>(null);
  const gelGroupRef = useRef<THREE.Group>(null);
  const trimMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const bodyMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const qrTex = useMemo(() => createQrSealTexture(COLD_CHAIN_SPECS.lotCode), []);
  const badgeStandardTex = useMemo(() => createFrontBadgeTexture('standard'), []);
  const badgeSignatureTex = useMemo(() => createFrontBadgeTexture('signature'), []);
  const sauceTexA = useMemo(() => createSaucePouchTexture('XỐT KHO TÀU CỦ SEN'), []);
  const sauceTexB = useMemo(() => createSaucePouchTexture('XỐT TIÊU ĐEN CHƯ SÊ'), []);

  useEffect(() => {
    return () => {
      qrTex.dispose();
      badgeStandardTex.dispose();
      badgeSignatureTex.dispose();
      sauceTexA.dispose();
      sauceTexB.dispose();
    };
  }, [qrTex, badgeStandardTex, badgeSignatureTex, sauceTexA, sauceTexB]);

  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetRot = useMemo(() => new THREE.Euler(), []);
  const targetScale = useMemo(() => new THREE.Vector3(1, 1, 1), []);
  const lidTargetPos = useMemo(() => new THREE.Vector3(), []);
  const lidTargetRot = useMemo(() => new THREE.Euler(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const scene = showcaseState.activeScene;
    const explode = showcaseState.explodeProgress;
    const isSig = showcaseState.tierMode === 'signature';
    const reduced = showcaseState.reducedMotion;

    // Vị trí hộp trên sân khấu 3D tùy theo phân cảnh (nhường chỗ cho text overlay bên trái ở Hero & CTA)
    let baseX = 1.25;
    let baseY = 0.05;
    let baseZ = 0;
    let baseScale = 1.0;

    if (scene === 0) {
      baseX = 1.35;
      baseY = reduced ? 0.06 : Math.sin(t * 1.15) * 0.08 + 0.06;
      baseZ = 0;
      baseScale = 1.02;
    } else if (scene === 1) {
      baseX = 0.25;
      baseY = -0.35;
      baseZ = -0.25;
      baseScale = 0.88;
    } else if (scene === 2) {
      baseX = -1.55;
      baseY = -0.22;
      baseZ = -0.65;
      baseScale = 0.78;
    } else if (scene === 3) {
      baseX = 1.25;
      baseY = reduced ? 0 : Math.sin(t * 0.9) * 0.05;
      baseZ = 0;
      baseScale = 0.88;
    } else {
      baseX = 1.45;
      baseY = -0.05;
      baseZ = -0.2;
      baseScale = 0.86;
    }

    // Mobile responsive nhẹ: đưa hộp ra gần tâm hơn khi màn hình hẹp
    if (state.size.width < 900) {
      baseX *= 0.35;
      if (scene === 0) baseY = -0.35;
      baseScale *= 0.82;
    }

    if (rootRef.current) {
      targetPos.set(baseX, baseY, baseZ);
      easing.damp3(rootRef.current.position, targetPos, 0.28, dt);

      targetScale.setScalar(baseScale);
      easing.damp3(rootRef.current.scale, targetScale, 0.28, dt);

      // Tương tác chuột + kéo xoay 360 độ mượt bằng maath
      const autoSpin =
        scene === 3 ? t * 0.35 : scene === 4 ? t * 0.22 : 0;
      const tiltY = showcaseState.pointerX * 0.22;
      const tiltX = -showcaseState.pointerY * 0.14;
      const sceneYaw = scene === 1 ? -0.35 : scene === 2 ? 0.42 : -0.32;

      targetRot.set(
        0.14 + tiltX + showcaseState.userPitch,
        sceneYaw + tiltY + showcaseState.userYaw + autoSpin,
        0
      );
      easing.dampE(rootRef.current.rotation, targetRot, 0.18, dt);
    }

    // Nắp hộp kính sương mờ nhấc bổng lên ở Scene 2 (Exploded View)
    if (lidRef.current) {
      const openFactor = scene === 1 ? Math.max(0.7, explode) : scene === 2 ? 0.28 : 0;
      lidTargetPos.set(0, 0.78 + openFactor * 1.32, -openFactor * 0.22);
      lidTargetRot.set(-openFactor * 0.24, 0, openFactor * 0.06);
      easing.damp3(lidRef.current.position, lidTargetPos, 0.24, dt);
      easing.dampE(lidRef.current.rotation, lidTargetRot, 0.24, dt);
    }

    // Đai niêm phong cam trượt mở khi bung hộp
    if (sealRef.current) {
      const openSeal = scene === 1 ? 1 : 0;
      easing.damp(sealRef.current.position, 'z', openSeal * 0.35, 0.22, dt);
      easing.damp(sealRef.current.scale, 'y', 1 - openSeal * 0.25, 0.22, dt);
    }

    // Các viên đá gel trong suốt lơ lửng nhẹ
    if (gelGroupRef.current) {
      const spread = scene === 1 ? 1.38 : scene === 3 ? 0.72 : 1.0;
      easing.damp3(gelGroupRef.current.scale, [spread, spread, spread], 0.3, dt);
      if (!reduced) {
        gelGroupRef.current.rotation.y = t * 0.16;
      }
    }

    // Chuyển màu vật liệu hộp mượt mà khi chuyển Standard <-> Signature
    if (trimMatRef.current) {
      const targetTrim = isSig && scene === 2 ? COLOR_RED_ORANGE : COLOR_GREEN;
      easing.dampC(trimMatRef.current.color, targetTrim, 0.35, dt);
    }
    if (bodyMatRef.current) {
      const targetBody = isSig && scene === 2 ? COLOR_DARK_BROWN : COLOR_CREAM;
      easing.dampC(bodyMatRef.current.color, targetBody, 0.35, dt);
    }
  });

  return (
    <group ref={rootRef} name="mova-chiller-box">
      {/* 1. Thân hộp giữ lạnh bo tròn tông Kem #F9F7EC */}
      <RoundedBox
        args={[2.56, 1.34, 1.84]}
        radius={0.14}
        smoothness={4}
        castShadow
        receiveShadow
        position={[0, 0, 0]}
      >
        <meshStandardMaterial
          ref={bodyMatRef}
          color="#F9F7EC"
          roughness={0.38}
          metalness={0.04}
        />
      </RoundedBox>

      {/* 2. Khung viền xanh lá #0B9C63 ở miệng & đáy hộp */}
      <RoundedBox
        args={[2.62, 0.16, 1.9]}
        radius={0.05}
        smoothness={3}
        position={[0, 0.62, 0]}
        castShadow
      >
        <meshStandardMaterial
          ref={trimMatRef}
          color="#0B9C63"
          roughness={0.28}
          metalness={0.12}
        />
      </RoundedBox>
      <RoundedBox
        args={[2.58, 0.14, 1.86]}
        radius={0.05}
        smoothness={3}
        position={[0, -0.62, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#087A4D" roughness={0.35} metalness={0.1} />
      </RoundedBox>

      {/* 3. Lòng xốp bạc cách nhiệt bên trong hộp (hiện rõ khi bung nắp Scene 2) */}
      <group position={[0, 0.25, 0]}>
        <RoundedBox args={[2.3, 0.72, 1.58]} radius={0.06} smoothness={2} position={[0, 0, 0]}>
          <meshStandardMaterial color="#D6E4EA" roughness={0.26} metalness={0.58} />
        </RoundedBox>
        {/* Vách ngăn khoang Mát (0-4°C) và khoang Đông (-18°C) */}
        <mesh position={[0, 0.15, 0]}>
          <boxGeometry args={[0.05, 0.56, 1.5]} />
          <meshStandardMaterial color="#9BB6C2" roughness={0.3} metalness={0.4} />
        </mesh>

        {/* Gói xốt MOVA đặc biệt nằm gọn trong khoang */}
        <mesh position={[-0.6, 0.44, 0.28]} rotation={[-0.35, 0.12, 0.08]} castShadow>
          <boxGeometry args={[0.48, 0.58, 0.06]} />
          <meshStandardMaterial map={sauceTexA} roughness={0.32} metalness={0.08} />
        </mesh>
        <mesh position={[0.58, 0.42, -0.22]} rotation={[0.3, -0.15, -0.06]} castShadow>
          <boxGeometry args={[0.48, 0.58, 0.06]} />
          <meshStandardMaterial map={sauceTexB} roughness={0.32} metalness={0.08} />
        </mesh>

        {/* Đệm đá gel lạnh đáy hộp */}
        <RoundedBox args={[0.92, 0.12, 1.32]} radius={0.04} position={[0.62, 0.36, 0]}>
          <meshPhysicalMaterial
            color="#93C5FD"
            transmission={0.72}
            roughness={0.18}
            thickness={0.2}
            ior={1.36}
          />
        </RoundedBox>
      </group>

      {/* 4. Nhãn thông tin MOVA FRESH mặt trước thân hộp */}
      <mesh position={[0, -0.04, 0.926]}>
        <planeGeometry args={[1.68, 0.84]} />
        <meshStandardMaterial
          map={tierMode === 'signature' ? badgeSignatureTex : badgeStandardTex}
          roughness={0.32}
          metalness={0.04}
        />
      </mesh>

      {/* 5. Đai niêm phong cam #F89122 có tem QR truy xuất lô */}
      <group ref={sealRef}>
        {/* Dải đai cam dọc mặt trên & trước */}
        <RoundedBox args={[0.74, 0.06, 1.94]} radius={0.02} position={[0, 0.72, 0]}>
          <meshStandardMaterial color="#F89122" roughness={0.28} metalness={0.08} />
        </RoundedBox>
        <mesh position={[0, 0.42, 0.945]}>
          <planeGeometry args={[0.96, 0.36]} />
          <meshStandardMaterial map={qrTex} roughness={0.25} metalness={0.05} />
        </mesh>
      </group>

      {/* 6. Nắp hộp kính sương mờ MeshPhysicalMaterial */}
      <group ref={lidRef} position={[0, 0.78, 0]}>
        {/* Viền khung nắp xanh lá #0B9C63 */}
        <RoundedBox args={[2.68, 0.12, 1.96]} radius={0.05} smoothness={3} position={[0, 0, 0]} castShadow>
          <meshStandardMaterial color="#0B9C63" roughness={0.3} metalness={0.12} />
        </RoundedBox>

        {/* Mặt kính sương mờ trong suốt nhìn thấu khay thực phẩm bên trong */}
        <RoundedBox
          args={[2.32, 0.16, 1.62]}
          radius={0.06}
          smoothness={3}
          position={[0, 0.04, 0]}
        >
          <meshPhysicalMaterial
            color="#ECFEFF"
            transmission={0.82}
            roughness={0.26}
            thickness={0.35}
            ior={1.45}
            clearcoat={0.65}
            clearcoatRoughness={0.18}
            attenuationColor="#A7F3D0"
            attenuationDistance={2.2}
          />
        </RoundedBox>

        {/* Quai nắm bo tròn màu cam #F89122 trên nắp */}
        <RoundedBox args={[0.78, 0.1, 0.22]} radius={0.04} position={[0, 0.16, 0]} castShadow>
          <meshStandardMaterial color="#F89122" roughness={0.25} metalness={0.15} />
        </RoundedBox>
      </group>

      {/* 7. Các viên đá gel băng lạnh trong suốt bay quanh hộp */}
      <group ref={gelGroupRef}>
        {GEL_CUBE_POSITIONS.map((pos, idx) => (
          <mesh
            key={idx}
            position={pos}
            rotation={[idx * 0.6, idx * 0.9, idx * 0.3]}
            castShadow
          >
            <icosahedronGeometry args={[0.16 + (idx % 2) * 0.05, 0]} />
            <meshPhysicalMaterial
              color="#CFEFFF"
              transmission={0.85}
              roughness={0.12}
              thickness={0.4}
              ior={1.33}
              attenuationColor="#38BDF8"
              attenuationDistance={1.2}
            />
          </mesh>
        ))}
      </group>

      {/* 8. Hạt sương lạnh bay nhẹ */}
      <Sparkles
        count={42}
        scale={[4.8, 3.2, 4.0]}
        size={2.8}
        speed={0.32}
        opacity={0.65}
        color={tierMode === 'signature' ? '#F89122' : '#7DD3FC'}
      />
    </group>
  );
}
