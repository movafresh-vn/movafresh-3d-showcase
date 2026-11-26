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
  [-1.38, 0.42, 0.48],
  [1.42, -0.18, 0.45],
  [-1.22, -0.52, -0.56],
  [1.36, 0.58, -0.55],
  [0.14, -0.82, 1.02],
  [-0.42, 0.86, -0.74],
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
    const isDesktop = state.size.width >= 1024;

    // Trên desktop (>= 1024px): giữ toàn bộ cụm hộp gọn trong 50% bên phải (x = +1.56..+1.82)
    let baseX = 1.78;
    let baseY = 0.02;
    let baseZ = 0;
    let baseScale = 0.8;

    if (scene === 0) {
      baseX = 1.78;
      baseY = reduced ? 0.04 : Math.sin(t * 1.15) * 0.06 + 0.04;
      baseZ = 0;
      baseScale = 0.8;
    } else if (scene === 1) {
      // Scene 2 Exploded View: dịch phải (+1.72) để tuyệt đối không chạm cột thẻ bên trái
      baseX = 1.72;
      baseY = -0.48;
      baseZ = -0.22;
      baseScale = 0.7;
    } else if (scene === 2) {
      // Scene 3 Tier Showcase: hạ thấp xuống làm bệ nền cho 5 khay bay trưng bày phía trên
      baseX = 1.56;
      baseY = -0.82;
      baseZ = -0.68;
      baseScale = 0.56;
    } else if (scene === 3) {
      // Scene 4 Fintech Loop: giữ trọn nửa phải
      baseX = 1.78;
      baseY = reduced ? 0 : Math.sin(t * 0.9) * 0.04;
      baseZ = 0;
      baseScale = 0.68;
    } else {
      // Scene 5 CTA Footer
      baseX = 1.76;
      baseY = -0.02;
      baseZ = -0.15;
      baseScale = 0.78;
    }

    // Mobile / Tablet (< 1024px): căn giữa hợp lý và thu gọn vừa màn hình
    if (!isDesktop) {
      baseX = 0;
      baseY = scene === 0 ? -0.52 : scene === 2 ? -0.78 : -0.35;
      baseScale *= 0.78;
    }

    if (rootRef.current) {
      targetPos.set(baseX, baseY, baseZ);
      easing.damp3(rootRef.current.position, targetPos, 0.28, dt);

      targetScale.setScalar(baseScale);
      easing.damp3(rootRef.current.scale, targetScale, 0.28, dt);

      // Giữ mặt trước hộp (nhãn MOVA FRESH + tem QR) luôn hướng về phía người xem, dao động nhẹ ở Scene 4 & 5
      const gentleOsc =
        reduced
          ? 0
          : scene === 3
            ? Math.sin(t * 0.7) * 0.2
            : scene === 4
              ? Math.sin(t * 0.55) * 0.14
              : 0;
      const tiltY = showcaseState.pointerX * 0.18;
      const tiltX = -showcaseState.pointerY * 0.1;
      const sceneYaw = scene === 1 ? -0.32 : scene === 2 ? -0.22 : -0.36;

      targetRot.set(
        0.14 + tiltX + showcaseState.userPitch,
        sceneYaw + tiltY + showcaseState.userYaw + gentleOsc,
        0
      );
      easing.dampE(rootRef.current.rotation, targetRot, 0.18, dt);
    }

    // Nắp hộp kính sương mờ nhấc bổng lên ở Scene 2 (Exploded View), đóng gọn ở các scene khác
    if (lidRef.current) {
      const openFactor = scene === 1 ? Math.max(0.78, explode) : 0;
      lidTargetPos.set(0, 0.78 + openFactor * 1.18, -openFactor * 0.18);
      lidTargetRot.set(-openFactor * 0.22, 0, openFactor * 0.05);
      easing.damp3(lidRef.current.position, lidTargetPos, 0.24, dt);
      easing.dampE(lidRef.current.rotation, lidTargetRot, 0.24, dt);
    }

    // Đai niêm phong cam trượt mở khi bung hộp
    if (sealRef.current) {
      const openSeal = scene === 1 ? 1 : 0;
      easing.damp(sealRef.current.position, 'z', openSeal * 0.32, 0.22, dt);
      easing.damp(sealRef.current.scale, 'y', 1 - openSeal * 0.24, 0.22, dt);
    }

    // Các viên đá gel trong suốt lơ lửng quanh hộp (gọn biên để không tràn sang nửa trái)
    if (gelGroupRef.current) {
      const spread = scene === 1 ? 1.15 : scene === 3 ? 0.76 : 1.0;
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
      {/* 1. Thân hộp giữ lạnh bo mềm nhiều lớp tông Kem #F9F7EC */}
      <RoundedBox
        args={[2.56, 1.34, 1.84]}
        radius={0.18}
        smoothness={5}
        castShadow
        receiveShadow
        position={[0, 0, 0]}
      >
        <meshStandardMaterial
          ref={bodyMatRef}
          color="#F9F7EC"
          roughness={0.36}
          metalness={0.05}
        />
      </RoundedBox>

      {/* 2. Khung viền bo tròn xanh lá #0B9C63 ở miệng & đáy hộp + tay cầm hông bo mềm */}
      <RoundedBox
        args={[2.64, 0.17, 1.92]}
        radius={0.06}
        smoothness={4}
        position={[0, 0.62, 0]}
        castShadow
      >
        <meshStandardMaterial
          ref={trimMatRef}
          color="#0B9C63"
          roughness={0.26}
          metalness={0.14}
        />
      </RoundedBox>
      <RoundedBox
        args={[2.6, 0.15, 1.88]}
        radius={0.06}
        smoothness={4}
        position={[0, -0.62, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#087A4D" roughness={0.34} metalness={0.1} />
      </RoundedBox>

      {/* Tay cầm & chốt khóa gài hai bên hông hộp (bo tròn công nghiệp) */}
      <RoundedBox args={[0.14, 0.24, 0.56]} radius={0.05} smoothness={3} position={[-1.3, 0.22, 0]} castShadow>
        <meshStandardMaterial color="#F89122" roughness={0.28} metalness={0.16} />
      </RoundedBox>
      <RoundedBox args={[0.14, 0.24, 0.56]} radius={0.05} smoothness={3} position={[1.3, 0.22, 0]} castShadow>
        <meshStandardMaterial color="#F89122" roughness={0.28} metalness={0.16} />
      </RoundedBox>

      {/* 3. Lòng xốp bạc cách nhiệt bên trong hộp (hiện rõ khi bung nắp Scene 2 hoặc nhìn xuyên qua nắp kính) */}
      <group position={[0, 0.24, 0]}>
        <RoundedBox args={[2.32, 0.74, 1.6]} radius={0.08} smoothness={3} position={[0, 0, 0]}>
          <meshStandardMaterial color="#DCE6EC" roughness={0.28} metalness={0.55} />
        </RoundedBox>

        {/* Vách ngăn khoang Mát (0-4°C) và khoang Đông (-18°C) dùng RoundedBox */}
        <RoundedBox args={[0.07, 0.56, 1.48]} radius={0.02} smoothness={2} position={[0, 0.16, 0]}>
          <meshStandardMaterial color="#9BB6C2" roughness={0.32} metalness={0.38} />
        </RoundedBox>

        {/* 2 Gói xốt MOVA đặc biệt bo tròn nằm gọn trong khoang */}
        <RoundedBox
          args={[0.48, 0.56, 0.08]}
          radius={0.03}
          smoothness={2}
          position={[-0.6, 0.44, 0.26]}
          rotation={[-0.35, 0.12, 0.08]}
          castShadow
        >
          <meshStandardMaterial map={sauceTexA} roughness={0.3} metalness={0.08} />
        </RoundedBox>
        <RoundedBox
          args={[0.48, 0.56, 0.08]}
          radius={0.03}
          smoothness={2}
          position={[0.58, 0.42, -0.24]}
          rotation={[0.3, -0.15, -0.06]}
          castShadow
        >
          <meshStandardMaterial map={sauceTexB} roughness={0.3} metalness={0.08} />
        </RoundedBox>

        {/* Túi đá gel lạnh bên trong khoang đông & khoang mát (bắt sáng qua nắp kính sương mờ) */}
        <RoundedBox args={[0.92, 0.16, 1.28]} radius={0.06} smoothness={3} position={[0.62, 0.36, 0.08]}>
          <meshPhysicalMaterial
            color="#BAE6FD"
            transmission={0.8}
            roughness={0.14}
            thickness={0.45}
            ior={1.36}
            clearcoat={0.85}
            attenuationColor="#38BDF8"
            attenuationDistance={1.1}
          />
        </RoundedBox>
        <RoundedBox args={[0.78, 0.14, 1.15]} radius={0.05} smoothness={3} position={[-0.58, 0.32, -0.18]}>
          <meshPhysicalMaterial
            color="#A7F3D0"
            transmission={0.78}
            roughness={0.16}
            thickness={0.4}
            ior={1.35}
            clearcoat={0.8}
            attenuationColor="#0B9C63"
            attenuationDistance={1.2}
          />
        </RoundedBox>
      </group>

      {/* 4. Khung viền bảo vệ & Nhãn thông tin MOVA FRESH mặt trước thân hộp */}
      <RoundedBox args={[1.76, 0.92, 0.04]} radius={0.012} smoothness={2} position={[0, -0.04, 0.918]}>
        <meshStandardMaterial color="#E4DDC6" roughness={0.4} metalness={0.08} />
      </RoundedBox>
      <mesh position={[0, -0.04, 0.941]}>
        <planeGeometry args={[1.68, 0.84]} />
        <meshStandardMaterial
          map={tierMode === 'signature' ? badgeSignatureTex : badgeStandardTex}
          roughness={0.32}
          metalness={0.04}
        />
      </mesh>

      {/* 5. Đai niêm phong cam #F89122 có tem QR truy xuất lô */}
      <group ref={sealRef}>
        <RoundedBox args={[0.74, 0.06, 1.96]} radius={0.025} smoothness={3} position={[0, 0.72, 0]}>
          <meshStandardMaterial color="#F89122" roughness={0.28} metalness={0.08} />
        </RoundedBox>
        <mesh position={[0, 0.42, 0.958]}>
          <planeGeometry args={[0.96, 0.36]} />
          <meshStandardMaterial map={qrTex} roughness={0.25} metalness={0.05} />
        </mesh>
      </group>

      {/* 6. Nắp hộp kính sương mờ MeshPhysicalMaterial bo tròn đa lớp */}
      <group ref={lidRef} position={[0, 0.78, 0]}>
        {/* Viền khung nắp bo mềm xanh lá #0B9C63 */}
        <RoundedBox args={[2.7, 0.14, 1.98]} radius={0.06} smoothness={4} position={[0, 0, 0]} castShadow>
          <meshStandardMaterial color="#0B9C63" roughness={0.28} metalness={0.14} />
        </RoundedBox>

        {/* Gờ đệm cao su cách nhiệt màu kem dưới viền kính */}
        <RoundedBox args={[2.42, 0.06, 1.72]} radius={0.02} smoothness={3} position={[0, 0.05, 0]}>
          <meshStandardMaterial color="#E4DDC6" roughness={0.45} metalness={0.05} />
        </RoundedBox>

        {/* Mặt kính sương mờ trong suốt nhìn thấu khay & đá gel bên trong */}
        <RoundedBox
          args={[2.32, 0.16, 1.62]}
          radius={0.07}
          smoothness={4}
          position={[0, 0.06, 0]}
        >
          <meshPhysicalMaterial
            color="#ECFEFF"
            transmission={0.86}
            roughness={0.22}
            thickness={0.45}
            ior={1.48}
            clearcoat={0.85}
            clearcoatRoughness={0.12}
            reflectivity={0.9}
            attenuationColor="#A7F3D0"
            attenuationDistance={2.0}
          />
        </RoundedBox>

        {/* Quai nắm bo tròn màu cam #F89122 trên nắp */}
        <RoundedBox args={[0.82, 0.12, 0.24]} radius={0.05} smoothness={3} position={[0, 0.18, 0]} castShadow>
          <meshStandardMaterial color="#F89122" roughness={0.24} metalness={0.16} />
        </RoundedBox>
      </group>

      {/* 7. Các viên đá gel băng lạnh trong suốt bo góc bay quanh hộp */}
      <group ref={gelGroupRef}>
        {GEL_CUBE_POSITIONS.map((pos, idx) => (
          <RoundedBox
            key={idx}
            args={[0.3, 0.24, 0.14]}
            radius={0.05}
            smoothness={3}
            position={pos}
            rotation={[idx * 0.55, idx * 0.85, idx * 0.35]}
            castShadow
          >
            <meshPhysicalMaterial
              color="#CFEFFF"
              transmission={0.88}
              roughness={0.09}
              thickness={0.55}
              ior={1.36}
              clearcoat={0.9}
              clearcoatRoughness={0.08}
              attenuationColor="#38BDF8"
              attenuationDistance={1.1}
            />
          </RoundedBox>
        ))}
      </group>

      {/* 8. Hạt sương lạnh bay nhẹ */}
      <Sparkles
        count={40}
        scale={[3.8, 2.8, 3.4]}
        size={2.6}
        speed={0.32}
        opacity={0.65}
        color={tierMode === 'signature' ? '#F89122' : '#7DD3FC'}
      />
    </group>
  );
}
