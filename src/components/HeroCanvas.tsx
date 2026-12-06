import { Component, useEffect, useMemo, useRef, useState } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';
import './HeroCanvas.css';

interface VellumPlaneSpec {
  id: string;
  size: [number, number];
  position: [number, number, number];
  rotation: [number, number, number];
  planeColor: string;
  planeOpacity: number;
  frameColor: string;
  frameOpacity: number;
  floatSpeed: number;
  floatAmplitude: number;
  parallaxFactor: number;
  phaseOffset: number;
}

const VELLUM_PLANES: readonly VellumPlaneSpec[] = [
  {
    id: 'vellum-west',
    size: [4.2, 5.4],
    position: [-3.35, 0.25, -3.1],
    rotation: [0.06, 0.16, -0.09],
    planeColor: '#faf8f4',
    planeOpacity: 0.26,
    frameColor: '#c8a84e',
    frameOpacity: 0.42,
    floatSpeed: 0.34,
    floatAmplitude: 0.14,
    parallaxFactor: 0.32,
    phaseOffset: 0.2,
  },
  {
    id: 'vellum-studio',
    size: [3.0, 3.9],
    position: [-1.05, -0.4, -1.85],
    rotation: [-0.04, 0.08, 0.05],
    planeColor: '#f5f1eb',
    planeOpacity: 0.3,
    frameColor: '#2d6a6a',
    frameOpacity: 0.3,
    floatSpeed: 0.42,
    floatAmplitude: 0.11,
    parallaxFactor: 0.48,
    phaseOffset: 1.4,
  },
  {
    id: 'vellum-east',
    size: [3.5, 4.5],
    position: [2.35, 0.45, -2.5],
    rotation: [0.05, -0.14, 0.07],
    planeColor: '#ffffff',
    planeOpacity: 0.22,
    frameColor: '#c8a84e',
    frameOpacity: 0.34,
    floatSpeed: 0.38,
    floatAmplitude: 0.13,
    parallaxFactor: 0.38,
    phaseOffset: 2.6,
  },
  {
    id: 'vellum-landscape',
    size: [3.7, 2.25],
    position: [3.35, -1.2, -1.4],
    rotation: [-0.05, -0.12, -0.04],
    planeColor: '#f9f7f4',
    planeOpacity: 0.28,
    frameColor: '#2d6a6a',
    frameOpacity: 0.36,
    floatSpeed: 0.46,
    floatAmplitude: 0.09,
    parallaxFactor: 0.56,
    phaseOffset: 3.9,
  },
  {
    id: 'vellum-crest',
    size: [2.4, 3.0],
    position: [0.35, 1.55, -3.55],
    rotation: [0.08, -0.06, -0.05],
    planeColor: '#faf8f4',
    planeOpacity: 0.18,
    frameColor: '#c8a84e',
    frameOpacity: 0.28,
    floatSpeed: 0.29,
    floatAmplitude: 0.12,
    parallaxFactor: 0.24,
    phaseOffset: 5.1,
  },
];

interface FloatingVellumPlaneProps {
  spec: VellumPlaneSpec;
  pointerRef: React.RefObject<{ x: number; y: number }>;
}

function FloatingVellumPlane({ spec, pointerRef }: FloatingVellumPlaneProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const elapsedRef = useRef(0);

  const { planeGeometry, edgesGeometry } = useMemo(() => {
    const plane = new THREE.PlaneGeometry(spec.size[0], spec.size[1]);
    const edges = new THREE.EdgesGeometry(plane);
    return { planeGeometry: plane, edgesGeometry: edges };
  }, [spec.size]);

  useEffect(() => {
    return () => {
      planeGeometry.dispose();
      edgesGeometry.dispose();
    };
  }, [planeGeometry, edgesGeometry]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const clampedDelta = Math.min(delta, 0.05);
    elapsedRef.current += clampedDelta;
    const t = elapsedRef.current * spec.floatSpeed + spec.phaseOffset;

    const pointerX = pointerRef.current.x || state.pointer.x;
    const pointerY = pointerRef.current.y || state.pointer.y;

    const targetX = spec.position[0] + pointerX * spec.parallaxFactor;
    const targetY =
      spec.position[1] +
      Math.sin(t) * spec.floatAmplitude +
      pointerY * (spec.parallaxFactor * 0.72);

    const targetRotX = spec.rotation[0] - pointerY * 0.045;
    const targetRotY = spec.rotation[1] + pointerX * 0.065;
    const targetRotZ = spec.rotation[2] + Math.cos(t * 0.7) * 0.014;

    group.position.x = THREE.MathUtils.damp(group.position.x, targetX, 3.2, clampedDelta);
    group.position.y = THREE.MathUtils.damp(group.position.y, targetY, 3.2, clampedDelta);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetRotX, 3.2, clampedDelta);
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetRotY, 3.2, clampedDelta);
    group.rotation.z = THREE.MathUtils.damp(group.rotation.z, targetRotZ, 3.2, clampedDelta);
  });

  return (
    <group
      ref={groupRef}
      position={spec.position}
      rotation={spec.rotation}
    >
      <mesh geometry={planeGeometry}>
        <meshStandardMaterial
          color={spec.planeColor}
          transparent
          opacity={spec.planeOpacity}
          roughness={0.85}
          metalness={0.02}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <lineSegments geometry={edgesGeometry} position={[0, 0, 0.015]}>
        <lineBasicMaterial
          color={spec.frameColor}
          transparent
          opacity={spec.frameOpacity}
        />
      </lineSegments>
    </group>
  );
}

function HeroStudioScene() {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (window.innerWidth === 0 || window.innerHeight === 0) return;
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };

    const handlePointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return (
    <>
      <ambientLight intensity={1.15} color="#fffaf0" />
      <directionalLight position={[4, 5, 6]} intensity={0.75} color="#fff6e5" />
      <directionalLight position={[-5, -2, 3]} intensity={0.35} color="#e8f4f0" />
      {VELLUM_PLANES.map((spec) => (
        <FloatingVellumPlane key={spec.id} spec={spec} pointerRef={pointerRef} />
      ))}
    </>
  );
}

function HeroStudioFallback({ showSheets }: { showSheets: boolean }) {
  return (
    <div className="hero-canvas-fallback">
      {showSheets && (
        <>
          <div className="hero-canvas-sheet hero-canvas-sheet--left" />
          <div className="hero-canvas-sheet hero-canvas-sheet--center" />
          <div className="hero-canvas-sheet hero-canvas-sheet--right" />
          <div className="hero-canvas-sheet hero-canvas-sheet--accent" />
        </>
      )}
    </div>
  );
}

interface CanvasErrorBoundaryProps {
  onError: () => void;
  children: ReactNode;
}

interface CanvasErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  CanvasErrorBoundaryProps,
  CanvasErrorBoundaryState
> {
  state: CanvasErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): CanvasErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const probeCanvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function HeroCanvas() {
  const prefersReducedMotion = useReducedMotion();
  const layerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [webglReady, setWebglReady] = useState<boolean>(() =>
    checkWebGLSupport()
  );
  const [contextLost, setContextLost] = useState(false);

  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => {
      setIsMobileViewport(window.innerWidth < 768);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const el = layerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldRenderWebGL =
    webglReady && !contextLost && !prefersReducedMotion && !isMobileViewport;

  return (
    <div ref={layerRef} className="hero-canvas-layer" aria-hidden="true">
      <HeroStudioFallback showSheets={!shouldRenderWebGL} />
      {shouldRenderWebGL && (
        <CanvasErrorBoundary onError={() => setContextLost(true)}>
          <Canvas
            frameloop={isVisible ? 'always' : 'never'}
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 6.2], fov: 42 }}
            gl={{
              alpha: true,
              antialias: true,
              powerPreference: 'low-power',
            }}
            onCreated={({ gl }) => {
              const dom = gl.domElement;
              const onLost = (event: Event) => {
                event.preventDefault();
                setContextLost(true);
                setWebglReady(false);
              };
              dom.addEventListener('webglcontextlost', onLost, { once: true });
            }}
          >
            <HeroStudioScene />
          </Canvas>
        </CanvasErrorBoundary>
      )}
    </div>
  );
}

export default HeroCanvas;
