import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '@/hooks/useReducedMotion';

// Aperture blade geometry
function ApertureBlade({ index, totalBlades, open }: { index: number; totalBlades: number; open: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const angle = (index / totalBlades) * Math.PI * 2;

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.arc(0, 0, 0.35, 0, Math.PI / totalBlades + 0.15, false);
    shape.lineTo(0, 0);
    return new THREE.ShapeGeometry(shape);
  }, [totalBlades]);

  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#0a0a0a'),
    metalness: 0.9,
    roughness: 0.1,
    side: THREE.DoubleSide,
  }), []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const targetAngle = angle + (1 - open) * 0.4;
    ref.current.rotation.z += (targetAngle - ref.current.rotation.z) * 0.05;
    ref.current.position.z = Math.sin(t * 0.3 + index) * 0.02;
  });

  return <mesh ref={ref} geometry={geometry} material={material} />;
}

// Optical ring
function OpticalRing({ radius, speed, offset }: { radius: number; speed: number; offset: number }) {
  const ref = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => new THREE.RingGeometry(radius - 0.015, radius, 64), [radius]);
  const material = useMemo(() => new THREE.MeshBasicMaterial({
    color: new THREE.Color('#c8102e').lerp(new THREE.Color('#ffffff'), offset * 0.3),
    transparent: true,
    opacity: 0.12 + offset * 0.08,
    side: THREE.DoubleSide,
  }), [offset]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.z = clock.getElapsedTime() * speed * 0.15;
  });

  return <mesh ref={ref} geometry={geometry} material={material} />;
}

// Lens glass surface
function LensGlass() {
  const ref = useRef<THREE.Mesh>(null);

  const material = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#050510'),
    transparent: true,
    opacity: 0.5,
    roughness: 0,
    metalness: 0,
    transmission: 0.8,
    thickness: 1.5,
    ior: 1.5,
    reflectivity: 0.9,
    iridescence: 0.3,
    iridescenceIOR: 1.3,
  }), []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.z = clock.getElapsedTime() * 0.04;
  });

  return (
    <mesh ref={ref} material={material}>
      <circleGeometry args={[0.28, 64]} />
    </mesh>
  );
}

// Chromatic aberration rings
function ChromaticRings() {
  const rings = useMemo(() => [
    { radius: 0.22, color: '#64dcf0', opacity: 0.15, speed: 0.3 },
    { radius: 0.32, color: '#ff6b6b', opacity: 0.08, speed: -0.2 },
    { radius: 0.42, color: '#64dcf0', opacity: 0.05, speed: 0.15 },
  ], []);

  return (
    <>
      {rings.map((r, i) => (
        <mesh key={i} position={[0, 0, 0.01 * i]}>
          <ringGeometry args={[r.radius - 0.01, r.radius, 64]} />
          <meshBasicMaterial color={r.color} transparent opacity={r.opacity} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </>
  );
}

// Pointer-reactive group
function PointerReactiveGroup({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);
  const { size } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / size.width - 0.5) * 2;
      mouse.current.y = -(e.clientY / size.height - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [size]);

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.x += (mouse.current.y * 0.12 - groupRef.current.rotation.x) * 0.04;
    groupRef.current.rotation.y += (mouse.current.x * 0.12 - groupRef.current.rotation.y) * 0.04;
  });

  return <group ref={groupRef}>{children}</group>;
}

// Scene contents
function LensContent({ scrollProgress }: { scrollProgress: number }) {
  const BLADE_COUNT = 8;
  const bladeOpenAmount = Math.min(scrollProgress * 2.5, 1);

  return (
    <>
      {/* Ambient light */}
      <ambientLight intensity={0.3} />
      <pointLight position={[2, 2, 2]} intensity={1.2} color="#c8102e" />
      <pointLight position={[-2, -1, 1]} intensity={0.8} color="#64dcf0" />
      <directionalLight position={[0, 0, 3]} intensity={0.6} color="#f5f0e8" />

      <PointerReactiveGroup>
        <Float speed={0.5} rotationIntensity={0.2} floatIntensity={0.3}>
          <group position={[0, 0, 0]}>
            {/* Outer structural rings */}
            {[0.52, 0.62, 0.75, 0.88].map((r, i) => (
              <OpticalRing key={i} radius={r} speed={i % 2 === 0 ? 1 : -1} offset={i / 4} />
            ))}

            {/* Aperture blades */}
            <group position={[0, 0, 0.05]}>
              {Array.from({ length: BLADE_COUNT }, (_, i) => (
                <ApertureBlade key={i} index={i} totalBlades={BLADE_COUNT} open={bladeOpenAmount} />
              ))}
            </group>

            {/* Glass lens */}
            <group position={[0, 0, 0.1]}>
              <LensGlass />
              <ChromaticRings />
            </group>
          </group>
        </Float>

        {/* Dust particles */}
        <Sparkles
          count={40}
          scale={2.5}
          size={1.5}
          speed={0.2}
          opacity={0.3}
          color="#f5f0e8"
        />
      </PointerReactiveGroup>
    </>
  );
}

// CSS fallback for no-WebGL
function LensFallback() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}
    >
      {[80, 120, 160, 200].map((size, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: size,
            height: size,
            borderRadius: '50%',
            border: `1px solid rgba(${i % 2 === 0 ? '200,16,46' : '255,255,255'},${0.15 - i * 0.03})`,
            animation: `aperture-pulse ${2 + i * 0.4}s ease-in-out infinite alternate`,
          }}
        />
      ))}
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(200,16,46,0.3), transparent)',
          border: '1px solid rgba(200,16,46,0.5)',
        }}
      />
    </div>
  );
}

interface LensSceneProps {
  scrollProgress?: number;
  style?: React.CSSProperties;
}

export const LensScene: React.FC<LensSceneProps> = ({ scrollProgress = 0, style }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div style={{ width: '100%', height: '100%', ...style }}>
        <LensFallback />
      </div>
    );
  }

  return (
    <div style={{ width: '100%', height: '100%', ...style }}>
      <Canvas
        camera={{ position: [0, 0, 2.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, Math.min(window.devicePixelRatio, 1.5)]}
      >
        <Suspense fallback={null}>
          <LensContent scrollProgress={scrollProgress} />
        </Suspense>
      </Canvas>
    </div>
  );
};
