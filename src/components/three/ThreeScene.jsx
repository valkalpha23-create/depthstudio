'use client';
import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, MeshDistortMaterial, Float, Stars } from '@react-three/drei';

// Animated torus knot
function TorusKnotMesh({ color = '#00d4ff' }) {
  const meshRef = useRef();
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
  });
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1, 0.3, 128, 32]} />
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          metalness={0.8}
          roughness={0.1}
          distort={0.2}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

// Animated torus
function TorusMesh({ color = '#7c3aed' }) {
  const meshRef = useRef();
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.15;
  });
  return (
    <Float speed={1.5} floatIntensity={0.8}>
      <mesh ref={meshRef}>
        <torusGeometry args={[1.2, 0.4, 32, 100]} />
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          metalness={0.9}
          roughness={0.05}
          distort={0.15}
        />
      </mesh>
    </Float>
  );
}

// Animated icosahedron
function IcoMesh({ color = '#f472b6' }) {
  const meshRef = useRef();
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.4;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
  });
  return (
    <Float speed={3} floatIntensity={1.2}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.2, 1]} />
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          metalness={0.7}
          roughness={0.2}
          distort={0.3}
        />
      </mesh>
    </Float>
  );
}

const OBJECT_MAP = {
  torus:     TorusMesh,
  torusknot: TorusKnotMesh,
  icosahedron: IcoMesh,
};

export default function ThreeScene({
  objectType = 'torusknot',
  accentColor = '#00d4ff',
  height = 400,
  interactive = true,
  stars = true,
}) {
  const MeshComponent = OBJECT_MAP[objectType] || TorusKnotMesh;

  return (
    <div style={{ height }} className="w-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.2} />
          <pointLight position={[10, 10, 10]} intensity={1} color={accentColor} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7c3aed" />
          <spotLight position={[0, 10, 0]} intensity={0.8} color="#ffffff" />

          {/* Stars background */}
          {stars && (
            <Stars
              radius={100}
              depth={50}
              count={2000}
              factor={3}
              saturation={0}
              fade
              speed={0.5}
            />
          )}

          {/* 3D Object */}
          <MeshComponent color={accentColor} />

          {/* Camera controls */}
          {interactive && (
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={1}
            />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
