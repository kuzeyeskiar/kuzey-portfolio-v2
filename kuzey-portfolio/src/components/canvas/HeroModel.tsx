"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

function AnimatedMesh() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.1;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
      <mesh ref={meshRef} scale={1.5}>
        <torusKnotGeometry args={[1, 0.4, 256, 64]} />
        <MeshDistortMaterial
          color="#1a1a1a" // Deep dark chrome base
          emissive="#a855f7" // Purple glow
          emissiveIntensity={0.2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          metalness={0.9}
          roughness={0.1}
          distort={0.4}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
}

export default function HeroModel() {
  return (
    <div className="absolute inset-0 w-full h-full -z-10 bg-background mix-blend-screen opacity-60">
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={1.5} color="#5e2ea6" />
        
        <AnimatedMesh />
        
        <ContactShadows
          position={[0, -2.5, 0]}
          opacity={0.4}
          scale={15}
          blur={2.5}
          far={4}
          color="#000000"
        />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
