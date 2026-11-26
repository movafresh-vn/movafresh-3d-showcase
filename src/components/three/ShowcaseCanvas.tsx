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
    const isNarrow = state.size.width < 900;

    let camX = 0;
    let camY = 1.15;
    let camZ = isNarrow ? 7.6 : 6.1;
    let lookX = 0.25;
    let lookY = 0;

    if (scene === 0) {
      camX = 0;
      camY = 1.1;
      camZ = isNarrow ? 7.6 : 6.0;
      lookX = isNarrow ? 0.1 : 0.45;
      lookY = 0;
    } else if (scene === 1) {
      // Scene 2: Lướt tới gần để thấy nắp bung & 5 khay tách lớp Dynamic BOM
      camX = -0.35;
      camY = 1.75;
      camZ = isNarrow ? 7.2 : 5.55;
      lookX = 0.15;
      lookY = 0.35;
    } else if (scene === 2) {
      // Scene 3: Chiếu rõ bộ khay món Standard vs Signature
      camX = 0.45;
      camY = 1.25;
      camZ = isNarrow ? 7.5 : 5.85;
      lookX = isNarrow ? 0 : 0.72;
      lookY = 0.15;
    } else if (scene === 3) {
      // Scene 4: Toàn cảnh vòng lặp Fintech Fresh Credit
      camX = 0.2;
      camY = 1.5;
      camZ = isNarrow ? 7.8 : 6.35;
      lookX = isNarrow ? 0.2 : 0.65;
      lookY = 0.1;
    } else {
      camX = 0.3;
      camY = 1.15;
      camZ = isNarrow ? 7.5 : 6.2;
      lookX = 0.35;
      lookY = 0;
    }

    CAMERA_RIG_POS.set(camX + showcaseState.pointerX * 0.22, camY + showcaseState.pointerY * 0.14, camZ);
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
        camera={{ position: [0, 1.1, 6.0], fov: 42, near: 0.1, far: 60 }}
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
