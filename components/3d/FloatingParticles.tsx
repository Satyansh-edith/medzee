'use client';

import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface FloatingParticlesProps {
  count?: number;
}

export default function FloatingParticles({ count = 150 }: FloatingParticlesProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const { viewport } = useThree();
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
        temp.push({
          position: new THREE.Vector3(
            (Math.random() - 0.5) * viewport.width * 2,
            (Math.random() - 0.5) * viewport.height * 2,
            (Math.random() - 0.5) * 15
          ),
          factor: 0.1 + Math.random(),
          speed: 0.01 + Math.random() / 200,
          xFactor: (Math.random() - 0.5) * 2,
          yFactor: (Math.random() - 0.5) * 2,
          zFactor: (Math.random() - 0.5) * 2,
        });
    }
    return temp;
  }, [count, viewport]);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    const time = state.clock.getElapsedTime();
    // Simplified perlin noise via multisine
    particles.forEach((particle, i) => {
      const t = time * particle.speed;
      dummy.position.set(
        particle.position.x + Math.sin(t * particle.factor) + (Math.cos(t * 2) * particle.xFactor),
        particle.position.y + Math.cos(t * particle.factor) + (Math.sin(t * 3) * particle.yFactor),
        particle.position.z + Math.cos(t * particle.factor) + (Math.sin(t * 1) * particle.zFactor)
      );
      
      dummy.rotation.set(
        t * particle.xFactor,
        t * particle.yFactor,
        t * particle.zFactor
      );
      
      const scale = Math.max(0.2, Math.sin(time + particle.factor) * 0.5 + 0.5);
      dummy.scale.setScalar(scale);

      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    
    meshRef.current.instanceMatrix.needsUpdate = true;
    
    // Slight overall rotation mapping to scroll ideally, but we'll use a slow passive rotation to simulate it
    meshRef.current.rotation.y = time * 0.02;
    meshRef.current.rotation.x = time * 0.01;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <dodecahedronGeometry args={[0.2, 0]} />
      <meshPhysicalMaterial 
        color="#84f0c9" 
        transmission={0.9} 
        opacity={1} 
        metalness={0} 
        roughness={0} 
        ior={1.5} 
        thickness={0.5} 
      />
    </instancedMesh>
  );
}
