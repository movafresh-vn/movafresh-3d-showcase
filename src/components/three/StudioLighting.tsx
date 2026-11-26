import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { easing } from 'maath';
import * as THREE from 'three';
import { showcaseState } from '../../state/showcaseStore';

interface StudioLightingProps {
  tierMode: 'standard' | 'signature';
  activeScene: number;
}

const BG_STANDARD_CREAM = new THREE.Color('#F9F7EC');
const BG_EXPLODED_MINT = new THREE.Color('#EEF7F2');
const BG_SIGNATURE_WARM = new THREE.Color('#422914');
const BG_FINTECH_FRESH = new THREE.Color('#EAF6F0');
const BG_FOOTER_WARM = new THREE.Color('#F4EFE0');

const KEY_STANDARD = new THREE.Color('#FFFBF2');
const KEY_SIGNATURE = new THREE.Color('#FFE0C4');
const RIM_STANDARD = new THREE.Color('#0B9C63');
const RIM_SIGNATURE = new THREE.Color('#F25A29');

/**
 * Tạo Radial-Gradient Contact Shadow Texture mềm mại (theo threejs-lighting/SKILL.md)
 * tránh hoàn toàn viền vuông render-target khi chạy cùng EffectComposer.
 */
function createSoftShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(62, 44, 15, 0.34)');
    grad.addColorStop(0.55, 'rgba(62, 44, 15, 0.14)');
    grad.addColorStop(1, 'rgba(62, 44, 15, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function StudioLighting({ tierMode, activeScene }: StudioLightingProps) {
  const width = useThree((s) => s.size.width);
  const isDesktop = width >= 1024;

  const bgRef = useRef<THREE.Color>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const fillLightRef = useRef<THREE.DirectionalLight>(null);
  const shadowMeshRef = useRef<THREE.Mesh>(null);

  const shadowTex = useMemo(() => createSoftShadowTexture(), []);
  useEffect(() => {
    return () => {
      shadowTex.dispose();
    };
  }, [shadowTex]);

  const targetBg = useMemo(() => new THREE.Color('#F9F7EC'), []);
  const targetKey = useMemo(() => new THREE.Color('#FFFBF2'), []);
  const targetRim = useMemo(() => new THREE.Color('#0B9C63'), []);
  const shadowTargetPos = useMemo(() => new THREE.Vector3(1.78, -1.05, 0), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const scene = showcaseState.activeScene;
    const isSig = showcaseState.tierMode === 'signature';

    if (scene === 2 && isSig) {
      targetBg.copy(BG_SIGNATURE_WARM);
      targetKey.copy(KEY_SIGNATURE);
      targetRim.copy(RIM_SIGNATURE);
    } else if (scene === 1) {
      targetBg.copy(BG_EXPLODED_MINT);
      targetKey.copy(KEY_STANDARD);
      targetRim.copy(RIM_STANDARD);
    } else if (scene === 3) {
      targetBg.copy(BG_FINTECH_FRESH);
      targetKey.copy(KEY_STANDARD);
      targetRim.copy(RIM_STANDARD);
    } else if (scene === 4) {
      targetBg.copy(BG_FOOTER_WARM);
      targetKey.copy(isSig ? KEY_SIGNATURE : KEY_STANDARD);
      targetRim.copy(isSig ? RIM_SIGNATURE : RIM_STANDARD);
    } else {
      targetBg.copy(BG_STANDARD_CREAM);
      targetKey.copy(isSig ? KEY_SIGNATURE : KEY_STANDARD);
      targetRim.copy(isSig ? RIM_SIGNATURE : RIM_STANDARD);
    }

    if (bgRef.current) {
      easing.dampC(bgRef.current, targetBg, 0.35, dt);
    }
    if (keyLightRef.current) {
      easing.dampC(keyLightRef.current.color, targetKey, 0.35, dt);
    }
    if (rimLightRef.current) {
      easing.dampC(rimLightRef.current.color, targetRim, 0.35, dt);
      const targetRimIntensity = scene === 2 && isSig ? 75 : 40;
      easing.damp(rimLightRef.current, 'intensity', targetRimIntensity, 0.35, dt);
    }
    if (fillLightRef.current) {
      const targetFill = scene === 2 && isSig ? 0.95 : 1.15;
      easing.damp(fillLightRef.current, 'intensity', targetFill, 0.35, dt);
    }

    if (shadowMeshRef.current) {
      const sx = isDesktop ? (scene === 2 ? 1.56 : scene === 1 ? 1.72 : 1.78) : 0;
      const sy = isDesktop ? (scene === 2 ? -1.42 : scene === 1 ? -1.25 : -0.98) : -1.35;
      const sz = scene === 2 ? -0.7 : 0;
      shadowTargetPos.set(sx, sy, sz);
      easing.damp3(shadowMeshRef.current.position, shadowTargetPos, 0.28, dt);
    }
  });

  const isDarkTier = activeScene === 2 && tierMode === 'signature';

  return (
    <>
      <color ref={bgRef} attach="background" args={['#F9F7EC']} />

      <ambientLight intensity={isDarkTier ? 0.48 : 0.65} color="#FFFDF7" />
      <hemisphereLight
        args={[isDarkTier ? '#F89122' : '#FFFFFF', isDarkTier ? '#543F18' : '#E4DDC6', 0.68]}
      />

      {/* Key Light */}
      <directionalLight
        ref={keyLightRef}
        position={[6.5, 8.5, 6.2]}
        intensity={2.35}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={26}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-normalBias={0.02}
        shadow-bias={-0.0001}
      />

      {/* Soft Fill */}
      <directionalLight
        ref={fillLightRef}
        position={[-4.5, 3.8, 5.0]}
        intensity={1.1}
        color={isDarkTier ? '#FDE9E1' : '#E3F4EC'}
      />

      {/* Studio Rim Lights cho nắp kính sương mờ & đá gel */}
      <pointLight
        ref={rimLightRef}
        position={[0.2, 3.6, -4.0]}
        intensity={40}
        distance={18}
        decay={2}
        color="#0B9C63"
      />
      <pointLight
        position={[4.6, 2.8, -3.6]}
        intensity={38}
        distance={18}
        decay={2}
        color="#E0F2FE"
      />
      <pointLight
        position={[3.8, -1.6, -3.2]}
        intensity={26}
        distance={16}
        decay={2}
        color="#F89122"
      />

      {/* Baked offline-safe studio reflections */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#FFFFFF"
          position={[1.8, 6.2, 2.6]}
          rotation={[Math.PI / 2.4, 0, -0.15]}
          scale={[9, 3.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.1}
          color="#E0F7FF"
          position={[5.5, 2.5, 1.5]}
          rotation={[0, -Math.PI / 2.2, 0]}
          scale={[6, 3.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#FEEFDC"
          position={[-5.5, 2.2, -2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[8, 4, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.9}
          color="#E3F4EC"
          position={[2.5, 3.4, -3.8]}
          rotation={[0.2, -0.4, 0]}
          scale={[4.5, 4.5, 1]}
        />
      </Environment>

      {/* Contact Shadow mềm mại radial-gradient không viền cạnh */}
      <mesh
        ref={shadowMeshRef}
        position={[isDesktop ? 1.78 : 0, -0.98, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[4.4, 3.3, 1]}
      >
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} opacity={0.85} />
      </mesh>
    </>
  );
}
