import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Torus } from '@react-three/drei';
import { easing } from 'maath';
import * as THREE from 'three';
import { showcaseState } from '../../state/showcaseStore';
import { createFreshCreditTexture } from '../../utils/proceduralTextures';

interface FintechCreditLoopProps {
  activeScene: number;
  overlayRef: React.RefObject<HTMLElement>;
}

export function FintechCreditLoop({ activeScene, overlayRef }: FintechCreditLoopProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coin1Ref = useRef<THREE.Mesh>(null);
  const coin2Ref = useRef<THREE.Mesh>(null);
  const coin3Ref = useRef<THREE.Mesh>(null);

  const creditTex = useMemo(() => createFreshCreditTexture(), []);

  useEffect(() => {
    return () => {
      creditTex.dispose();
    };
  }, [creditTex]);

  const targetScale = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const isFintech = showcaseState.activeScene === 3;
    const isDesktop = state.size.width >= 1024;

    const targetX = isDesktop ? 1.78 : 0;
    const targetY = isDesktop ? 0 : -0.35;
    easing.damp(groupRef.current.position, 'x', targetX, 0.25, dt);
    easing.damp(groupRef.current.position, 'y', targetY, 0.25, dt);

    const sc = isFintech ? (isDesktop ? 0.92 : 0.7) : 0.001;
    targetScale.setScalar(sc);
    easing.damp3(groupRef.current.scale, targetScale, 0.24, dt);

    if (!showcaseState.reducedMotion && isFintech) {
      const r = 1.66;
      const coins = [coin1Ref.current, coin2Ref.current, coin3Ref.current];
      coins.forEach((coin, i) => {
        if (!coin) return;
        const angle = t * 0.72 + (i * Math.PI * 2) / 3;
        coin.position.set(Math.cos(angle) * r, Math.sin(angle * 2) * 0.24, Math.sin(angle) * r);
        coin.rotation.y = -angle + Math.PI / 2;
      });
    }
  });

  const showFintechLabels = activeScene === 3;

  return (
    <group ref={groupRef} position={[1.78, 0, 0]} scale={[0.001, 0.001, 0.001]}>
      {/* Hai vòng quỹ đạo vòng lặp dòng tiền khép kín gọn trong nửa phải */}
      <Torus args={[1.66, 0.026, 16, 96]} rotation={[Math.PI / 2.45, 0.14, 0]}>
        <meshStandardMaterial
          color="#0B9C63"
          emissive="#0B9C63"
          emissiveIntensity={0.65}
          roughness={0.2}
        />
      </Torus>
      <Torus args={[1.84, 0.016, 12, 96]} rotation={[Math.PI / 1.85, -0.18, 0]}>
        <meshStandardMaterial
          color="#F89122"
          emissive="#F89122"
          emissiveIntensity={0.55}
          roughness={0.2}
        />
      </Torus>

      {/* 3 Đồng xu / Thẻ Fresh Credit xoay theo vòng lặp */}
      <mesh ref={coin1Ref} position={[1.66, 0.14, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.28, 0.28, 0.055, 32]} />
        <meshStandardMaterial map={creditTex} roughness={0.25} metalness={0.35} />
      </mesh>
      <mesh ref={coin2Ref} position={[-0.83, 0.14, 1.43]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.28, 0.28, 0.055, 32]} />
        <meshStandardMaterial map={creditTex} roughness={0.25} metalness={0.35} />
      </mesh>
      <mesh ref={coin3Ref} position={[-0.83, -0.14, -1.43]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.28, 0.28, 0.055, 32]} />
        <meshStandardMaterial map={creditTex} roughness={0.25} metalness={0.35} />
      </mesh>

      {showFintechLabels && (
        <>
          <Html portal={overlayRef} position={[0, 1.56, 0]} center>
            <div className="pointer-events-none select-none whitespace-nowrap rounded-full bg-[#087A4D] text-white px-3.5 py-1.5 shadow-lg text-xs font-extrabold">
              100% ZERO-COD • AUTO-SETTLEMENT 0 GIÂY
            </div>
          </Html>
          <Html portal={overlayRef} position={[0, -1.52, 0.45]} center>
            <div className="pointer-events-none select-none whitespace-nowrap rounded-xl bg-[#F9F7EC]/95 backdrop-blur-md border border-[#0B9C63]/40 px-3.5 py-1.5 shadow-md text-xs font-bold text-[#543F18]">
              Khóa ngân sách Tiền ăn → Hoàn chênh lệch ngay
            </div>
          </Html>
        </>
      )}
    </group>
  );
}
