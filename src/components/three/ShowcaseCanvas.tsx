import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import { easing } from 'maath';
import * as THREE from 'three';
import type { TierMode } from '../../data/showcaseData';
import { showcaseState } from '../../state/showcaseStore';
import { DishTraysOrbit } from './DishTraysOrbit';
import { FintechCreditLoop } from './FintechCreditLoop';
import { MovaChillerBox } from './MovaChillerBox';
import { StudioLighting } from './StudioLighting';

interface ShowcaseCanvasProps {
  tierMode: TierMode;
  activeScene: number;
  selectedDishId: string | null;
  onSelectDish: (id: string) => void;
}

const CAMERA_RIG_POS = new THREE.Vector3();
const CAMERA_LOOK_TARGET = new THREE.Vector3();

function CameraRig() {
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const scene = showcaseState.activeScene;
    const isDesktop = state.size.width >= 1024;

    // Giữ lookX = 0 trên desktop để world X = 0 là đường chia chính xác 50/50 màn hình
    const camX = 0;
    const lookX = 0;
    let camY = 1.05;
    let camZ = isDesktop ? 6.35 : 8.4;
    let lookY = 0;

    if (scene === 0) {
      camY = 1.05;
      camZ = isDesktop ? 6.35 : 8.4;
      lookY = isDesktop ? 0 : -0.15;
    } else if (scene === 1) {
      // Scene 2 Exploded View: góc cao nhìn rõ nắp mở & mặt ảnh trên 5 khay ở nửa phải
      camY = isDesktop ? 1.88 : 1.75;
      camZ = isDesktop ? 6.55 : 8.6;
      lookY = isDesktop ? 0.36 : 0.25;
    } else if (scene === 2) {
      // Scene 3 Tier Showcase: nhìn cân đối hộp nền & 5 khay phía nửa phải
      camY = 1.15;
      camZ = isDesktop ? 6.45 : 8.6;
      lookY = isDesktop ? 0.16 : 0.05;
    } else if (scene === 3) {
      // Scene 4 Fintech Credit Loop
      camY = 1.38;
      camZ = isDesktop ? 6.5 : 8.6;
      lookY = isDesktop ? 0.05 : -0.1;
    } else {
      camY = 1.05;
      camZ = isDesktop ? 6.35 : 8.4;
      lookY = 0;
    }

    CAMERA_RIG_POS.set(
      camX + showcaseState.pointerX * 0.16,
      camY + showcaseState.pointerY * 0.12,
      camZ
    );
    CAMERA_LOOK_TARGET.set(lookX, lookY, 0);

    easing.damp3(state.camera.position, CAMERA_RIG_POS, 0.3, dt);
    state.camera.lookAt(CAMERA_LOOK_TARGET);
  });

  return null;
}

export function ShowcaseCanvas({
  tierMode,
  activeScene,
  selectedDishId,
  onSelectDish,
}: ShowcaseCanvasProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const portalRef = overlayRef as unknown as React.RefObject<HTMLElement>;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none select-none">
      <Canvas
        shadows="percentage"
        dpr={[1, 2]}
        camera={{ position: [0, 1.05, 6.35], fov: 42, near: 0.1, far: 60 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        className="w-full h-full pointer-events-auto"
        style={{ touchAction: 'pan-y' }}
      >
        <Suspense fallback={null}>
          <CameraRig />
          <StudioLighting tierMode={tierMode} activeScene={activeScene} />
          <MovaChillerBox tierMode={tierMode} />
          <DishTraysOrbit
            tierMode={tierMode}
            activeScene={activeScene}
            selectedDishId={selectedDishId}
            onSelectDish={onSelectDish}
            overlayRef={portalRef}
          />
          <FintechCreditLoop activeScene={activeScene} overlayRef={portalRef} />
          <EffectComposer multisampling={0}>
            <Bloom
              intensity={0.28}
              luminanceThreshold={0.92}
              luminanceSmoothing={0.22}
              mipmapBlur
            />
            <Vignette eskil={false} offset={0.22} darkness={0.32} />
          </EffectComposer>
          <Preload all />
        </Suspense>
      </Canvas>
      {/* Portal DOM overlay cho @react-three/drei <Html> theo R3F 9.8 + React 19.2 skill */}
      <div
        ref={overlayRef}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      />
    </div>
  );
}
