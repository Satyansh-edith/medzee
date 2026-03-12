'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import MedicalHelix from './MedicalHelix';
import FloatingParticles from './FloatingParticles';
import { Environment } from '@react-three/drei';

interface SceneProps {
  isSymptoms?: boolean;
}

export default function Scene({ isSymptoms }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 45 }}
      dpr={[1, 2]} // Optimize for pixel ratio (fallback for low-end devices)
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#22c55e" />
      <directionalLight position={[-10, -10, -5]} intensity={1.5} color="#1e3a8a" />
      
      <Suspense fallback={null}>
        {!isSymptoms && <MedicalHelix />}
        <FloatingParticles count={isSymptoms ? 400 : 150} />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
