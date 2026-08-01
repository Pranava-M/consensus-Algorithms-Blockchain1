"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function ChainNode({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.15;
    ref.current.rotation.y = state.clock.elapsedTime * 0.22;
  });
  return (
    <mesh ref={ref} position={position} scale={scale}>
      <icosahedronGeometry args={[0.55, 0]} />
      <meshBasicMaterial color="#a8371f" wireframe transparent opacity={0.55} />
    </mesh>
  );
}

function OrbitRing({ radius, tilt, color, speed }: { radius: number; tilt: number; color: string; speed: number }) {
  const ref = useRef<THREE.Group>(null);

  const lineObj = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(pts);
    const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.35 });
    return new THREE.LineLoop(geometry, material);
  }, [radius, color]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * speed;
  });

  return (
    <group ref={ref} rotation={[tilt, 0, 0]}>
      <primitive object={lineObj} />
    </group>
  );
}

function CentralCore() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.25;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.15, 1]} />
      <meshBasicMaterial color="#7a5230" wireframe transparent opacity={0.4} />
    </mesh>
  );
}

function Scene() {
  const nodes: [number, number, number][] = [
    [2.1, 0.4, 0],
    [-1.8, -0.6, 0.8],
    [0.6, 1.6, -1.2],
    [-0.9, -1.4, -0.6],
    [1.6, -0.9, 1.1],
  ];
  return (
    <>
      <CentralCore />
      <OrbitRing radius={2.4} tilt={0.5} color="#a8371f" speed={0.12} />
      <OrbitRing radius={2.9} tilt={1.1} color="#1f4d3d" speed={-0.08} />
      <OrbitRing radius={3.3} tilt={0.15} color="#7a5230" speed={0.06} />
      {nodes.map((p, i) => (
        <ChainNode key={i} position={p} scale={0.7 + (i % 2) * 0.25} />
      ))}
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
