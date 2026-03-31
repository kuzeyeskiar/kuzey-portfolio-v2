---
description: Three.js 3D Web Deneyimi - WebGL ile interaktif 3D sahneler, model viewer ve immersive web deneyimleri
---

# Three.js 3D Web Deneyimi

Senior 3D artist seviyesinde interaktif web 3D deneyimleri oluşturma workflow'u.

## Adımlar

### 1. Proje Planlama
- 3D deneyim türünü belirle:
  - Product configurator / 3D model viewer
  - Interactive 3D scene / world
  - 3D data visualization
  - WebGL background / hero effect
  - 3D portfolio / gallery
- Performance hedefleri (FPS, load time)
- Fallback stratejisi (WebGL desteği olmayan cihazlar)

### 2. Kurulum
// turbo
```bash
npm install three @types/three
```
Opsiyonel kütüphaneler:
```bash
npm install @react-three/fiber @react-three/drei @react-three/postprocessing leva
```

### 3. Sahne Kurulumu
```javascript
import * as THREE from 'three';

// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a0f);
scene.fog = new THREE.FogExp2(0x0a0a0f, 0.02);

// Camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 2, 5);

// Renderer
const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance'
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
```

### 4. Aydınlatma
```javascript
// Ambient light
const ambientLight = new THREE.AmbientLight(0x404040, 0.5);

// Directional (sun) light
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 10, 5);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.set(2048, 2048);

// Point lights for mood
const pointLight1 = new THREE.PointLight(0x6366f1, 2, 10);
const pointLight2 = new THREE.PointLight(0xec4899, 2, 10);

// Environment map (HDR)
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader';
new RGBELoader().load('environment.hdr', (texture) => {
  texture.mapping = THREE.EquirectangularReflectionMapping;
  scene.environment = texture;
});
```

### 5. 3D Model Yükleme
```javascript
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader';

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('/draco/');

const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);

gltfLoader.load('model.glb', (gltf) => {
  const model = gltf.scene;
  model.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
  scene.add(model);
});
```

### 6. Materyal & Shader
```javascript
// PBR Material
const material = new THREE.MeshPhysicalMaterial({
  color: 0x6366f1,
  metalness: 0.9,
  roughness: 0.1,
  clearcoat: 1.0,
  clearcoatRoughness: 0.1,
  envMapIntensity: 1.5,
});

// Custom Shader
const shaderMaterial = new THREE.ShaderMaterial({
  uniforms: {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color(0x6366f1) },
  },
  vertexShader: `/* vertex shader */`,
  fragmentShader: `/* fragment shader */`,
});
```

### 7. Kamera Kontrolleri
```javascript
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.maxPolarAngle = Math.PI / 2;
controls.minDistance = 2;
controls.maxDistance = 10;
controls.autoRotate = true;
controls.autoRotateSpeed = 1;
```

### 8. Animasyon Loop
```javascript
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const elapsedTime = clock.getElapsedTime();
  const delta = clock.getDelta();

  // Update uniforms
  shaderMaterial.uniforms.uTime.value = elapsedTime;

  // Update controls
  controls.update();

  // Render
  renderer.render(scene, camera);
}
animate();
```

### 9. Post-Processing
```javascript
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass';

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.5,  // strength
  0.4,  // radius
  0.85  // threshold
);
composer.addPass(bloomPass);
```

### 10. Parçacık Sistemleri (Particles)
```javascript
const particleGeometry = new THREE.BufferGeometry();
const count = 5000;
const positions = new Float32Array(count * 3);

for (let i = 0; i < count * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 20;
}
particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

const particleMaterial = new THREE.PointsMaterial({
  size: 0.02,
  color: 0x6366f1,
  transparent: true,
  opacity: 0.8,
  blending: THREE.AdditiveBlending,
});

const particles = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particles);
```

### 11. Responsive & Performance
```javascript
// Resize handler
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// Performance tips:
// - LOD (Level of Detail) kullan
// - Texture boyutlarını optimize et (power of 2)
// - Instanced mesh kullan tekrarlanan objeler için
// - Frustum culling aktif tut
// - Draco compression ile model boyutunu azalt
// - Mobile'da pixelRatio'yu 1 ile sınırla
```

### 12. Scroll-Linked 3D
```javascript
// GSAP ScrollTrigger ile 3D sahne kontrolü
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

gsap.to(camera.position, {
  x: 0, y: 5, z: 10,
  scrollTrigger: {
    trigger: '.section-2',
    start: 'top bottom',
    end: 'top top',
    scrub: 1,
  }
});
```
