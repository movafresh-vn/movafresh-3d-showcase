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
    const isNarrow = state.size.width < 900;

    const targetX = isNarrow ? 0.45 : 1.25;
    easing.damp(groupRef.current.position, 'x', targetX, 0.25, dt);

    const sc = isFintech ? (isNarrow ? 0.78 : 1.0) : 0.001;
    targetScale.setScalar(sc);
    easing.damp3(groupRef.current.scale, targetScale, 0.24, dt);

    if (!showcaseState.reducedMotion && isFintech) {
      const r = 2.25;
      const coins = [coin1Ref.current, coin2Ref.current, coin3Ref.current];
      coins.forEach((coin, i) => {
        if (!coin) return;
        const angle = t * 0.7 + (i * Math.PI * 2) / 3;
        coin.position.set(Math.cos(angle) * r, Math.sin(angle * 2) * 0.22, Math.sin(angle) * r);
        coin.rotation.y = -angle + Math.PI / 2;
      });
    }
  });

  const showFintechLabels = activeScene === 3;

  return (
    <group ref={groupRef} position={[1.25, 0.05, 0]} scale={[0.001, 0.001, 0.001]}>
      {/* Hai vòng quỹ đạo vòng lặp dòng tiền khép kín */}
      <Torus args={[2.25, 0.025, 16, 96]} rotation={[Math.PI / 2.25, 0.12, 0]}>
        <meshStandardMaterial
          color="#0B9C63"
          emissive="#0B9C63"
          emissiveIntensity={0.65}
          roughness={0.2}
        />
      </Torus>
      <Torus args={[2.52, 0.016, 12, 96]} rotation={[Math.PI / 1.9, -0.18, 0]}>
        <meshStandardMaterial
          color="#F89122"
          emissive="#F89122"
          emissiveIntensity={0.55}
          roughness={0.2}
        />
      </Torus>

      {/* 3 Đồng xu / Thẻ Fresh Credit xoay theo vòng lặp */}
      <mesh ref={coin1Ref} position={[2.25, 0.15, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.34, 0.34, 0.06, 32]} />
        <meshStandardMaterial map={creditTex} roughness={0.25} metalness={0.35} />
      </mesh>
      <mesh ref={coin2Ref} position={[-1.12, 0.15, 1.94]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.34, 0.34, 0.06, 32]} />
        <meshStandardMaterial map={creditTex} roughness={0.25} metalness={0.35} />
      </mesh>
      <mesh ref={coin3Ref} position={[-1.12, -0.15, -1.94]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.34, 0.34, 0.06, 32]} />
        <meshStandardMaterial map={creditTex} roughness={0.25} metalness={0.35} />
      </mesh>

      {showFintechLabels && (
        <>
          <Html portal={overlayRef} position={[0, 1.65, 0]} center distanceFactor={8}>
            <div className="pointer-events-none select-none whitespace-nowrap rounded-full bg-[#087A4D] text-white px-3.5 py-1.5 shadow-lg text-xs font-extrabold">
              100% ZERO-COD • AUTO-SETTLEMENT 0 GIÂY
            </div>
          </Html>
          <Html portal={overlayRef} position={[-2.1, -0.8, 0.9]} center distanceFactor={8}>
            <div className="pointer-events-none select-none whitespace-nowrap rounded-xl bg-[#F9F7EC]/95 border border-[#0B9C63]/40 px-3 py-1.5 shadow-md text-xs font-bold text-[#543F18]">
              Khóa ngân sách Tiền ăn → Hoàn chênh lệch ngay
            </div>
          </Html>
        </>
      )}
    </group>
  );
}
