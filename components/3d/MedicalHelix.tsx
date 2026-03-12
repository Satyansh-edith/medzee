'use client';

import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export default function MedicalHelix() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const { mouse, viewport } = useThree();
  
  const count = 200;
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const angle = t * Math.PI * 10;
      
      // Helix 1
      if (i % 2 === 0) {
        temp.push({
          position: new THREE.Vector3(
            Math.cos(angle) * 2,
            (t - 0.5) * 20,
            Math.sin(angle) * 2
          ),
          color: new THREE.Color('#22c55e'), // Emerald
          offset: t
        });
      } 
      // Helix 2
      else {
        temp.push({
          position: new THREE.Vector3(
            Math.cos(angle + Math.PI) * 2,
            (t - 0.5) * 20,
            Math.sin(angle + Math.PI) * 2
          ),
          color: new THREE.Color('#1e3a8a'), // Deep Blue
          offset: t
        });
      }
    }
    return temp;
  }, [count]);

  const colors = useMemo(() => {
    const array = new Float32Array(count * 3);
    particles.forEach((p, i) => {
      p.color.toArray(array, i * 3);
    });
    return array;
  }, [particles, count]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    // Slow rotation
    meshRef.current.rotation.y += delta * 0.2;
    // Parallax effect with mouse
    const targetX = (mouse.x * viewport.width) / 10;
    const targetY = (mouse.y * viewport.height) / 10;
    
    meshRef.current.position.x += (targetX - meshRef.current.position.x) * 0.05;
    meshRef.current.position.y += (targetY - meshRef.current.position.y) * 0.05;

    particles.forEach((particle, i) => {
      const time = state.clock.getElapsedTime();
      const wave = Math.sin(time * 2 + particle.offset * 20) * 0.1;
      
      dummy.position.copy(particle.position);
      dummy.position.x += Math.cos(time + i) * 0.05;
      dummy.position.z += Math.sin(time + i) * 0.05;
      
      dummy.scale.setScalar(1 + wave);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} position={[0, 0, -5]}>
      <sphereGeometry args={[0.15, 16, 16]}>
        <instancedBufferAttribute attach="attributes-color" args={[colors, 3]} />
      </sphereGeometry>
      <meshStandardMaterial 
        vertexColors 
        roughness={0.2} 
        metalness={0.8}
        emissive="#22c55e"
        emissiveIntensity={0.2} 
      />
    </instancedMesh>
  );
}
