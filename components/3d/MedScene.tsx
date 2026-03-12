'use client';

import React, { useRef, useMemo, useCallback, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

// ─── Particle Dot Texture ─────────────────────────────────────────────────────
function useParticleTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64; canvas.height = 64;
    const ctx = canvas.getContext('2d')!;
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.3, 'rgba(255,255,255,0.7)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(canvas);
  }, []);
}

// ─── DNA Helix ───────────────────────────────────────────────────────────────
function DNAHelix() {
  const groupRef = useRef<THREE.Group>(null!);
  const tex = useParticleTexture();
  const rungsCount = 60;
  const dnaHeight = 24;
  const dnaRadius = 3;

  const { positions, colors, rungData } = useMemo(() => {
    const positions: number[] = [];
    const colors: number[] = [];
    const cPrimary = new THREE.Color(0x22c55e);
    const cSecondary = new THREE.Color(0x1e3a8a);
    const rungData: { y: number; angle: number; isPrimary: boolean }[] = [];

    for (let i = 0; i < rungsCount; i++) {
      const t = i / rungsCount;
      const y = (t - 0.5) * dnaHeight;
      const angle = t * Math.PI * 6;
      positions.push(Math.cos(angle) * dnaRadius, y, Math.sin(angle) * dnaRadius);
      positions.push(Math.cos(angle + Math.PI) * dnaRadius, y, Math.sin(angle + Math.PI) * dnaRadius);
      colors.push(cPrimary.r, cPrimary.g, cPrimary.b);
      colors.push(cSecondary.r, cSecondary.g, cSecondary.b);
      if (i % 2 === 0) rungData.push({ y, angle, isPrimary: (i % 4) < 2 });
    }
    return { positions, colors, rungData };
  }, []);

  const posAttr = useMemo(() => new THREE.Float32BufferAttribute(positions, 3), [positions]);
  const colAttr = useMemo(() => new THREE.Float32BufferAttribute(colors, 3), [colors]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y -= 0.006;
    groupRef.current.position.y = 8 + Math.sin(t * 0.5) * 1.5;
  });

  return (
    <group ref={groupRef}>
      {/* Point cloud of strand nodes */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[new Float32Array(positions), 3]} />
          <bufferAttribute attach="attributes-color" args={[new Float32Array(colors), 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.6}
          map={tex}
          vertexColors
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          transparent
        />
      </points>

      {/* Rungs / cross beams */}
      {rungData.map((r, i) => (
        <mesh key={i} position={[0, r.y, 0]} rotation={[Math.PI / 2, 0, r.angle]}>
          <cylinderGeometry args={[0.08, 0.08, dnaRadius * 2, 8]} />
          <meshPhongMaterial
            color={r.isPrimary ? 0x22c55e : 0x1e3a8a}
            emissive={r.isPrimary ? 0x116633 : 0x0a1a44}
            emissiveIntensity={0.8}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

// ─── Orbiting Icon Definitions ────────────────────────────────────────────────

function PillIcon() {
  return (
    <group>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.6, 1.2, 8, 16]} />
        <meshStandardMaterial color={0xffffff} roughness={0.2} metalness={0.8} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.62, 0.15, 16, 32]} />
        <meshPhongMaterial color={0x84f0c9} emissive={0x22c55e} emissiveIntensity={0.5} shininess={100} />
      </mesh>
    </group>
  );
}

function CrossIcon() {
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    const h = 0.5;
    s.moveTo(h, h); s.lineTo(h * 3, h); s.lineTo(h * 3, -h); s.lineTo(h, -h);
    s.lineTo(h, -h * 3); s.lineTo(-h, -h * 3); s.lineTo(-h, -h);
    s.lineTo(-h * 3, -h); s.lineTo(-h * 3, h); s.lineTo(-h, h);
    s.lineTo(-h, h * 3); s.lineTo(h, h * 3); s.lineTo(h, h);
    return s;
  }, []);
  const extSettings = useMemo(() => ({ depth: 0.4, bevelEnabled: true, bevelSegments: 2, steps: 2, bevelSize: 0.05, bevelThickness: 0.05 }), []);
  return (
    <mesh>
      <extrudeGeometry args={[shape, extSettings]} />
      <meshStandardMaterial color={0x22c55e} roughness={0.2} metalness={0.7} />
    </mesh>
  );
}

function SyringeIcon() {
  return (
    <group>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.3, 0.3, 2, 16]} />
        <meshStandardMaterial color={0xffffff} transparent opacity={0.5} />
      </mesh>
      <mesh position={[1.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.1, 1.5, 16]} />
        <meshStandardMaterial color={0xaaaaaa} />
      </mesh>
      <mesh position={[-1.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 1, 8]} />
        <meshPhongMaterial color={0x84f0c9} emissive={0x22c55e} emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

function HeartbeatIcon() {
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 100; i++) {
      const t = i / 100;
      const x = (t - 0.5) * 4;
      const w = t * 10;
      let y = 0;
      if (w > 4.5 && w < 5.0) y = (w - 4.5) * 4;
      else if (w >= 5.0 && w < 5.5) y = 2 - (w - 5.0) * 8;
      else if (w >= 5.5 && w < 6.0) y = -2 + (w - 5.5) * 4;
      pts.push(new THREE.Vector3(x, y, 0));
    }
    return pts;
  }, []);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);
  const tubeGeo = useMemo(() => new THREE.TubeGeometry(curve, 64, 0.15, 8, false), [curve]);
  return (
    <mesh geometry={tubeGeo}>
      <meshPhongMaterial color={0x84f0c9} emissive={0x22c55e} emissiveIntensity={0.5} shininess={100} />
    </mesh>
  );
}

function StethoscopeIcon() {
  return (
    <group>
      <mesh position={[0, -0.5, 0]}>
        <torusGeometry args={[1, 0.1, 16, 50, Math.PI]} />
        <meshStandardMaterial color={0xffffff} roughness={0.2} metalness={0.8} />
      </mesh>
      <mesh position={[0, -1.5, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.5, 16]} />
        <meshStandardMaterial color={0xffffff} roughness={0.2} metalness={0.8} />
      </mesh>
      <mesh position={[0, -1.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.2, 32]} />
        <meshPhongMaterial color={0x84f0c9} emissive={0x22c55e} emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

const ICON_INFO = [
  { title: 'Precision Therapeutics', desc: 'Targeted medication synthesis using molecular modeling.' },
  { title: 'Vital Monitoring', desc: 'Real-time biometric telemetrics with predictive alerts.' },
  { title: 'Emergency Protocols', desc: 'Automated dispatch mapping and rapid response routing.' },
  { title: 'Automated Immunization', desc: 'Drone-assisted vaccination delivery logistics network.' },
  { title: 'Diagnostic AI', desc: 'Acoustic pattern recognition powered by deep-learning.' },
];

const ICON_COMPONENTS = [PillIcon, HeartbeatIcon, CrossIcon, SyringeIcon, StethoscopeIcon];

// ─── Single Orbiting Icon ─────────────────────────────────────────────────────
interface OrbitingIconProps {
  index: number;
  onHover: (info: { title: string; desc: string; x: number; y: number } | null) => void;
}

function OrbitingIcon({ index, onHover }: OrbitingIconProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const innerRef = useRef<THREE.Group>(null!);
  const isHovered = useRef(false);

  const { radius, angleOffset, yOffset, speed, clockOffset } = useMemo(() => ({
    radius: 10 + (index * 3.5),
    angleOffset: (index / ICON_COMPONENTS.length) * Math.PI * 2,
    yOffset: (index % 2 === 0 ? 1 : -1) * (3 + index * 1.5),
    speed: 0.4 + index * 0.12,
    clockOffset: index * 1.3,
  }), [index]);

  const IconComponent = ICON_COMPONENTS[index];

  const handlePointerOver = useCallback((e: any) => {
    e.stopPropagation();
    isHovered.current = true;
    const info = ICON_INFO[index];
    onHover({ ...info, x: e.clientX ?? 0, y: e.clientY ?? 0 });
    document.body.style.cursor = 'pointer';
  }, [index, onHover]);

  const handlePointerOut = useCallback(() => {
    isHovered.current = false;
    onHover(null);
    document.body.style.cursor = 'default';
  }, [onHover]);

  const handlePointerMove = useCallback((e: any) => {
    if (isHovered.current) {
      const info = ICON_INFO[index];
      onHover({ ...info, x: e.clientX ?? 0, y: e.clientY ?? 0 });
    }
  }, [index, onHover]);

  useFrame(({ clock }) => {
    if (!groupRef.current || !innerRef.current) return;
    const t = clock.getElapsedTime();
    const angle = angleOffset + t * 0.008 * speed * 12;
    groupRef.current.position.x = Math.cos(angle) * radius;
    groupRef.current.position.z = Math.sin(angle) * radius;
    groupRef.current.position.y = 8 + yOffset + Math.sin(t * 2 + clockOffset) * 1.5;

    innerRef.current.rotation.y += 0.01 * speed;
    innerRef.current.rotation.z = Math.sin(t + clockOffset) * 0.2;

    const target = isHovered.current ? 2.0 : 1.5;
    const curr = innerRef.current.scale.x;
    const next = curr + (target - curr) * 0.1;
    innerRef.current.scale.setScalar(next);
  });

  return (
    <group ref={groupRef}>
      <group
        ref={innerRef}
        scale={1.5}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onPointerMove={handlePointerMove}
      >
        <IconComponent />
      </group>
    </group>
  );
}

// ─── Burst Particles on Click ─────────────────────────────────────────────────
interface BurstInstance { id: number; position: THREE.Vector3; life: number; decay: number; vels: Float32Array; geo: THREE.BufferGeometry; }

function BurstSystem() {
  const tex = useParticleTexture();
  const burstRef = useRef<BurstInstance[]>([]);
  const { scene, camera, raycaster } = useThree();
  const planeRef = useRef(new THREE.Plane());

  const spawnBurst = useCallback((pos: THREE.Vector3) => {
    const count = 30;
    const pos_arr = new Float32Array(count * 3);
    const vel_arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos_arr[i * 3] = pos.x; pos_arr[i * 3 + 1] = pos.y; pos_arr[i * 3 + 2] = pos.z;
      vel_arr[i * 3] = (Math.random() - 0.5) * 0.5;
      vel_arr[i * 3 + 1] = (Math.random() - 0.5) * 0.5;
      vel_arr[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos_arr, 3));
    const mat = new THREE.PointsMaterial({ size: 0.8, map: tex, color: 0x84f0c9, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
    const pts = new THREE.Points(geo, mat);
    scene.add(pts);
    burstRef.current.push({ id: Date.now() + Math.random(), position: pos.clone(), life: 1, decay: 0.022 + Math.random() * 0.018, vels: vel_arr, geo });
    // store pts ref in .geo for cleanup
    (geo as any).__pts = pts;
  }, [scene, tex]);

  useFrame(() => {
    for (let i = burstRef.current.length - 1; i >= 0; i--) {
      const b = burstRef.current[i];
      b.life -= b.decay;
      const pos = b.geo.attributes.position.array as Float32Array;
      for (let j = 0; j < pos.length; j += 3) {
        pos[j] += b.vels[j]; pos[j + 1] += b.vels[j + 1]; pos[j + 2] += b.vels[j + 2];
      }
      b.geo.attributes.position.needsUpdate = true;
      const pts = (b.geo as any).__pts as THREE.Points;
      (pts.material as THREE.PointsMaterial).opacity = Math.max(0, b.life);
      if (b.life <= 0) {
        scene.remove(pts);
        pts.geometry.dispose();
        (pts.material as THREE.Material).dispose();
        burstRef.current.splice(i, 1);
      }
    }
  });

  // Listen for canvas click to spawn bursts
  const { gl } = useThree();
  React.useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const rect = gl.domElement.getBoundingClientRect();
      const mouse = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(mouse, camera);
      const plane = new THREE.Plane();
      plane.normal.copy(camera.position).normalize();
      const target = new THREE.Vector3();
      raycaster.ray.intersectPlane(plane, target);
      if (target.length() < 200) spawnBurst(target);
    };
    gl.domElement.addEventListener('click', handleClick);
    return () => gl.domElement.removeEventListener('click', handleClick);
  }, [gl, camera, raycaster, spawnBurst]);

  return null;
}

// ─── Background Stars ─────────────────────────────────────────────────────────
function BackgroundStars() {
  const ref = useRef<THREE.Points>(null!);
  const tex = useParticleTexture();
  const { positions, colors } = useMemo(() => {
    const positions: number[] = [], colors: number[] = [];
    const palette = [new THREE.Color(0x84f0c9), new THREE.Color(0x1e3a8a), new THREE.Color(0xffffff)];
    for (let i = 0; i < 1500; i++) {
      positions.push((Math.random() - 0.5) * 150, (Math.random() - 0.5) * 100 + 10, (Math.random() - 0.5) * 150);
      const c = palette[Math.floor(Math.random() * palette.length)];
      colors.push(c.r, c.g, c.b);
    }
    return { positions, colors };
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 0.02;
    ref.current.rotation.x = t * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[new Float32Array(positions), 3]} />
        <bufferAttribute attach="attributes-color" args={[new Float32Array(colors), 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.3} vertexColors map={tex} blending={THREE.AdditiveBlending} transparent opacity={0.6} depthWrite={false} />
    </points>
  );
}

// ─── Reflective Ground Platform ───────────────────────────────────────────────
function GroundPlatform() {
  return (
    <group>
      {/* Dark circle overlay */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.49, 0]}>
        <circleGeometry args={[25, 64]} />
        <meshPhongMaterial color={0x0a0a0f} transparent opacity={0.8} shininess={150} depthWrite={false} />
      </mesh>
      {/* Polar grid */}
      <polarGridHelper args={[25, 16, 8, 64, 0x1e3a8a, 0x1e3a8a]} position={[0, -0.48, 0]}>
        <lineBasicMaterial transparent opacity={0.25} />
      </polarGridHelper>
      {/* Glowing ring edge */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.48, 0]}>
        <torusGeometry args={[25, 0.2, 16, 100]} />
        <meshPhongMaterial color={0x22c55e} emissive={0x22c55e} emissiveIntensity={0.7} transparent opacity={0.85} />
      </mesh>
      {/* Mirror-like base plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color={0x111120} metalness={0.9} roughness={0.1} transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

// ─── Parallax Camera Controller ───────────────────────────────────────────────
function ParallaxCamera() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  React.useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 0.8;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 0.8;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useFrame(() => {
    camera.position.x += (mouse.current.x * 20 - camera.position.x) * 0.05;
  });
  return null;
}

// ─── Tooltip (DOM-based) ──────────────────────────────────────────────────────
interface TooltipInfo { title: string; desc: string; x: number; y: number }

interface TooltipProps { info: TooltipInfo | null }

function Tooltip({ info }: TooltipProps) {
  return (
    <div
      style={{
        position: 'fixed',
        left: info ? info.x : 0,
        top: info ? info.y - 20 : 0,
        transform: 'translate(-50%, -100%)',
        pointerEvents: 'none',
        opacity: info ? 1 : 0,
        transition: 'opacity 0.3s ease',
        zIndex: 60,
      }}
    >
      <div
        style={{
          background: 'rgba(10,10,15,0.85)',
          border: '1px solid rgba(34,197,94,0.4)',
          borderLeft: '4px solid #22c55e',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderRadius: 6,
          padding: '14px 18px',
          minWidth: 180,
          boxShadow: '0 10px 30px rgba(0,0,0,0.6), inset 0 0 20px rgba(34,197,94,0.08)',
        }}
      >
        <div style={{ color: '#84f0c9', fontWeight: 800, fontSize: '0.95rem', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>
          {info?.title}
        </div>
        <div style={{ color: '#cbd5e1', fontSize: '0.82rem', lineHeight: 1.5 }}>
          {info?.desc}
        </div>
        {/* Caret */}
        <div style={{
          position: 'absolute', bottom: -6, left: '50%',
          transform: 'translateX(-50%) rotate(45deg)',
          width: 10, height: 10,
          background: 'rgba(10,10,15,0.85)',
          borderRight: '1px solid rgba(34,197,94,0.4)',
          borderBottom: '1px solid rgba(34,197,94,0.4)',
        }} />
      </div>
    </div>
  );
}

// ─── Main Scene ───────────────────────────────────────────────────────────────
interface MedSceneProps {
  /** Extra className for the wrapper div */
  className?: string;
}

export function MedScene({ className = '' }: MedSceneProps) {
  const [tooltip, setTooltip] = useState<TooltipInfo | null>(null);

  return (
    <div className={`w-full h-full ${className}`} style={{ background: 'transparent' }}>
      <Canvas
        camera={{ position: [0, 5, 30], fov: 45, near: 0.1, far: 1000 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
        style={{ background: 'transparent' }}
        shadows={false}
      >
        {/* Fog */}
        <fog attach="fog" args={[0x0a0a0f, 60, 180]} />

        {/* Lights */}
        <ambientLight intensity={0.3} />
        <pointLight position={[0, 20, 0]} color={0x22c55e} intensity={150} distance={120} />
        <pointLight position={[20, 10, 20]} color={0x1e3a8a} intensity={200} distance={120} />
        <pointLight position={[-20, 10, -20]} color={0x84f0c9} intensity={150} distance={120} />
        <directionalLight position={[10, 30, 10]} intensity={0.5} />

        {/* Scene Objects */}
        <BackgroundStars />
        <GroundPlatform />
        <DNAHelix />

        {ICON_COMPONENTS.map((_, i) => (
          <OrbitingIcon key={i} index={i} onHover={setTooltip} />
        ))}

        <BurstSystem />
        <ParallaxCamera />

        {/* Controls */}
        <OrbitControls
          enablePan={false}
          enableDamping
          dampingFactor={0.05}
          minDistance={10}
          maxDistance={60}
          maxPolarAngle={Math.PI / 2 + 0.1}
        />

        {/* Post Processing Bloom */}
        <EffectComposer>
          <Bloom luminanceThreshold={0.1} luminanceSmoothing={0.6} intensity={1.5} radius={0.6} />
        </EffectComposer>
      </Canvas>

      {/* DOM Tooltip overlay */}
      <Tooltip info={tooltip} />
    </div>
  );
}
