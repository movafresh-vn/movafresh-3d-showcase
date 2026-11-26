import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { easing } from 'maath';
import * as THREE from 'three';
import { showcaseState } from '../../state/showcaseStore';

interface StudioLightingProps {
  tierMode: 'standard' | 'signature';
  activeScene: number;
}

const BG_STANDARD_CREAM = new THREE.Color('#F9F7EC');
const BG_EXPLODED_MINT = new THREE.Color('#EEF7F2');
const BG_SIGNATURE_WARM = new THREE.Color('#3B2412');
const BG_FINTECH_FRESH = new THREE.Color('#EAF6F0');
const BG_FOOTER_WARM = new THREE.Color('#F4EFE0');

const KEY_STANDARD = new THREE.Color('#FFFBF2');
const KEY_SIGNATURE = new THREE.Color('#FFD7BA');
const RIM_STANDARD = new THREE.Color('#0B9C63');
const RIM_SIGNATURE = new THREE.Color('#F25A29');

export function StudioLighting({ tierMode, activeScene }: StudioLightingProps) {
  const bgRef = useRef<THREE.Color>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const fillLightRef = useRef<THREE.DirectionalLight>(null);

  const targetBg = useMemo(() => new THREE.Color('#F9F7EC'), []);
  const targetKey = useMemo(() => new THREE.Color('#FFFBF2'), []);
  const targetRim = useMemo(() => new THREE.Color('#0B9C63'), []);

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
      const targetRimIntensity = scene === 2 && isSig ? 65 : 28;
      easing.damp(rimLightRef.current, 'intensity', targetRimIntensity, 0.35, dt);
    }
    if (fillLightRef.current) {
      const targetFill = scene === 2 && isSig ? 0.9 : 1.15;
      easing.damp(fillLightRef.current, 'intensity', targetFill, 0.35, dt);
    }
  });

  const isDarkTier = activeScene === 2 && tierMode === 'signature';

  return (
    <>
      <color ref={bgRef} attach="background" args={['#F9F7EC']} />

      <ambientLight intensity={isDarkTier ? 0.45 : 0.65} color="#FFFDF7" />
      <hemisphereLight
        args={[isDarkTier ? '#F89122' : '#FFFFFF', isDarkTier ? '#543F18' : '#E4DDC6', 0.65]}
      />

      {/* Key Light */}
      <directionalLight
        ref={keyLightRef}
        position={[5.5, 8, 6]}
        intensity={2.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={25}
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
        position={[-6, 4, 4]}
        intensity={1.1}
        color="#E3F4EC"
      />

      {/* Studio Rim Light */}
      <pointLight
        ref={rimLightRef}
        position={[-3.2, 3.4, -4.5]}
        intensity={30}
        distance={18}
        decay={2}
        color="#0B9C63"
      />
      <pointLight
        position={[3.8, -1.5, -3.5]}
        intensity={22}
        distance={16}
        decay={2}
        color="#F89122"
      />

      {/* Baked offline-safe studio reflections cho nắp kính sương mờ & đá gel */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.5}
          color="#FFFFFF"
          position={[0, 6, 3]}
          rotation={[Math.PI / 2.5, 0, 0]}
          scale={[10, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#FEEFDC"
          position={[-6, 2, -2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[8, 4, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.5}
          color="#E3F4EC"
          position={[5, 3, -3]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={[4, 4, 1]}
        />
      </Environment>

      {/* Contact shadow mềm trên sàn */}
      <ContactShadows
        position={[0, -1.45, 0]}
        opacity={isDarkTier ? 0.45 : 0.32}
        scale={11}
        blur={2.4}
        far={4.2}
        color={isDarkTier ? '#1A0D04' : '#543F18'}
        frames={1}
      />
    </>
  );
}
