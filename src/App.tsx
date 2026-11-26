import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Header } from './components/Header';
import { SceneOverlays } from './components/SceneOverlays';
import {
  Fallback2DShowcase,
  WebGLErrorBoundary,
} from './components/WebGLErrorBoundary';

const ShowcaseCanvas = lazy(() =>
  import('./components/three/ShowcaseCanvas').then((m) => ({
    default: m.ShowcaseCanvas,
  }))
);
import {
  SCENES,
  SIGNATURE_DISHES,
  STANDARD_DISHES,
  type TierMode,
} from './data/showcaseData';
import { showcaseState } from './state/showcaseStore';
import {
  detectWebGLSupport,
  prefersReducedMotion,
} from './utils/webglSupport';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [webglReady] = useState<boolean>(() => detectWebGLSupport());
  const [activeScene, setActiveScene] = useState<number>(0);
  const [tierMode, setTierMode] = useState<TierMode>('standard');
  const [selectedDishId, setSelectedDishId] = useState<string | null>(
    STANDARD_DISHES[0].id
  );

  const lenisRef = useRef<Lenis | null>(null);
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  // Đồng bộ prefers-reduced-motion
  useEffect(() => {
    showcaseState.reducedMotion = prefersReducedMotion();
  }, []);

  // Đồng bộ tierMode vào mutable store cho 3D useFrame đọc trực tiếp
  const handleChangeTier = useCallback((mode: TierMode) => {
    setTierMode(mode);
    showcaseState.tierMode = mode;
    const firstDish = mode === 'signature' ? SIGNATURE_DISHES[0] : STANDARD_DISHES[0];
    setSelectedDishId(firstDish.id);
    showcaseState.selectedDishId = firstDish.id;
  }, []);

  const handleSelectDish = useCallback((id: string) => {
    setSelectedDishId(id);
    showcaseState.selectedDishId = id;
  }, []);

  const handleResetRotation = useCallback(() => {
    showcaseState.userYaw = 0;
    showcaseState.userPitch = 0;
  }, []);

  // Khởi tạo Lenis Smooth Scroll + GSAP ScrollTrigger cho 5 phân cảnh cuộn liên hoàn
  useEffect(() => {
    if (!webglReady) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Tổng tiến trình cuộn trang
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          showcaseState.scrollProgress = self.progress;
        },
      });

      // Trigger từng phân cảnh 0..4
      SCENES.forEach((scene) => {
        const el = document.getElementById(scene.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => {
            showcaseState.activeScene = scene.index;
            setActiveScene(scene.index);
          },
          onEnterBack: () => {
            showcaseState.activeScene = scene.index;
            setActiveScene(scene.index);
          },
          onUpdate: (self) => {
            if (scene.index === 1) showcaseState.explodeProgress = self.progress;
            if (scene.index === 2) showcaseState.tierFocusProgress = self.progress;
            if (scene.index === 3) showcaseState.fintechProgress = self.progress;
          },
        });
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [webglReady]);

  // Theo dõi con trỏ chuột (damped trong MovaChillerBox & CameraRig qua maath) + kéo xoay 360° không chặn cuộn
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      showcaseState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      showcaseState.pointerY = -(e.clientY / window.innerHeight) * 2 + 1;

      if (dragRef.current.active) {
        const dx = e.clientX - dragRef.current.lastX;
        const dy = e.clientY - dragRef.current.lastY;
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
        showcaseState.userYaw += dx * 0.0085;
        showcaseState.userPitch = Math.max(
          -0.45,
          Math.min(0.45, showcaseState.userPitch + dy * 0.005)
        );
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      // Chỉ xoay 360° khi bấm trực tiếp lên canvas hoặc nền trống (không bấm vào nút/link/thẻ tương tác)
      if (target && target.tagName === 'CANVAS') {
        dragRef.current.active = true;
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
        showcaseState.isDragging = true;
      }
    };

    const onPointerUp = () => {
      dragRef.current.active = false;
      showcaseState.isDragging = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  const handleJumpToScene = useCallback((index: number) => {
    const scene = SCENES[index];
    if (!scene) return;
    const el = document.getElementById(scene.id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -24 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Header
        activeScene={activeScene}
        tierMode={tierMode}
        onSelectScene={handleJumpToScene}
        onChangeTier={handleChangeTier}
      />

      {webglReady ? (
        <WebGLErrorBoundary tierMode={tierMode} onTierChange={handleChangeTier}>
          <Suspense fallback={null}>
            <ShowcaseCanvas
              tierMode={tierMode}
              activeScene={activeScene}
              selectedDishId={selectedDishId}
              onSelectDish={handleSelectDish}
            />
          </Suspense>
          <main>
            <SceneOverlays
              activeScene={activeScene}
              tierMode={tierMode}
              selectedDishId={selectedDishId}
              onSelectTier={handleChangeTier}
              onSelectDish={handleSelectDish}
              onResetRotation={handleResetRotation}
              onJumpToScene={handleJumpToScene}
            />
          </main>
        </WebGLErrorBoundary>
      ) : (
        <Fallback2DShowcase tierMode={tierMode} onTierChange={handleChangeTier} />
      )}
    </div>
  );
}

export default App;
