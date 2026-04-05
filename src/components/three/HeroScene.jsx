'use client';
import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';
import * as THREE from 'three';

function FloatingGrid() {
  const gridRef = useRef();
  useFrame((state) => {
    if (!gridRef.current) return;
    gridRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
  });

  const geometry = new THREE.PlaneGeometry(20, 20, 20, 20);
  return (
    <mesh ref={gridRef} rotation={[-Math.PI / 2.5, 0, 0]} position={[0, -2, -2]}>
      <primitive object={geometry} />
      <meshStandardMaterial
        color="#00d4ff"
        wireframe
        opacity={0.08}
        transparent
      />
    </mesh>
  );
}

function Particles() {
  const count = 80;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }

  const pointsRef = useRef();
  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color="#00d4ff" size={0.05} sizeAttenuation transparent opacity={0.6} />
    </points>
  );
}

function RotatingRings() {
  const ring1 = useRef();
  const ring2 = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ring1.current) {
      ring1.current.rotation.x = t * 0.3;
      ring1.current.rotation.z = t * 0.15;
    }
    if (ring2.current) {
      ring2.current.rotation.y = t * 0.2;
      ring2.current.rotation.x = t * 0.1;
    }
  });

  return (
    <Float speed={1.5} floatIntensity={0.5}>
      <group>
        <mesh ref={ring1}>
          <torusGeometry args={[2.5, 0.02, 16, 100]} />
          <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={0.5} />
        </mesh>
        <mesh ref={ring2} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[3, 0.015, 16, 100]} />
          <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={0.5} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 2, 8], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent', position: 'absolute', inset: 0 }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#00d4ff" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#7c3aed" />
        <Stars radius={100} depth={50} count={3000} factor={3} saturation={0} fade speed={0.3} />
        <FloatingGrid />
        <Particles />
        <RotatingRings />
      </Suspense>
    </Canvas>
  );
}
