---
name: threejs-3d-experience
description: WebGL ile interaktif 3D sahneler, model viewer ve immersive web deneyimleri
---

# Three.js 3D Experience Skill

## React Three Fiber Setup

```bash
npm install three @react-three/fiber @react-three/drei @react-three/postprocessing
```

```typescript
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, Text3D, useGLTF, MeshDistortMaterial } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} style={{ height: '100vh' }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <AnimatedSphere />
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
      <Environment preset='city' />
    </Canvas>
  );
}

function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.3;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.5, 4]} />
        <MeshDistortMaterial color='#6366f1' speed={3} distort={0.4} roughness={0.2} metalness={0.8} />
      </mesh>
    </Float>
  );
}
```

## 3D Model YÃ¼kleme

```typescript
function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={1} />;
}

// Kullanim
<Canvas>
  <Suspense fallback={null}>
    <Model url='/models/product.glb' />
  </Suspense>
</Canvas>
```

## Scroll-Linked 3D

```typescript
import { useScroll } from '@react-three/drei';

function ScrollScene() {
  const meshRef = useRef<THREE.Mesh>(null);
  const scroll = useScroll();

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y = scroll.offset * Math.PI * 2;
      meshRef.current.position.y = Math.sin(scroll.offset * Math.PI) * 2;
    }
  });
  return <mesh ref={meshRef}><torusKnotGeometry /><meshStandardMaterial color='#8b5cf6' /></mesh>;
}
```

## Post-Processing

```typescript
import { EffectComposer, Bloom, ChromaticAberration, Noise } from '@react-three/postprocessing';

<EffectComposer>
  <Bloom luminanceThreshold={0.8} luminanceSmoothing={0.9} intensity={1.5} />
  <ChromaticAberration offset={[0.002, 0.002]} />
  <Noise opacity={0.05} />
</EffectComposer>
```

## Performance Tips
- Model'leri glTF/GLB formatÄ±nda kullan (Draco compression)
- LOD (Level of Detail) uygula
- Texture boyutlarÄ±nÄ± optimize et (max 2048x2048)
- useFrame iÃ§inde state gÃ¼ncelleme yapma
- React.memo ile gereksiz render'larÄ± Ã¶nle
- Mobile'da polygon sayÄ±sÄ±nÄ± azalt

## Referanslar
- [Three.js Docs](https://threejs.org/docs/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [drei Helper Library](https://github.com/pmndrs/drei)
