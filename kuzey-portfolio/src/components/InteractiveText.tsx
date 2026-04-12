"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export const InteractiveText = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sceneInitialized = useRef(false);

  useEffect(() => {
    if (!containerRef.current || sceneInitialized.current) return;
    sceneInitialized.current = true;

    // === Scene Setup ===
    const scene = new THREE.Scene();
    let aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
    const cameraDistance = 3.5;

    const camera = new THREE.OrthographicCamera(
      -cameraDistance * aspect,
      cameraDistance * aspect,
      cameraDistance,
      -cameraDistance,
      0.01,
      1000
    );
    camera.position.set(0, 0, 4); // Centered camera
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(
      containerRef.current.clientWidth,
      containerRef.current.clientHeight
    );
    renderer.setClearColor(0x000000, 0); // Transparent background
    
    // Clear any existing canvas elements first
    while (containerRef.current.firstChild) {
      containerRef.current.removeChild(containerRef.current.firstChild);
    }
    
    containerRef.current.appendChild(renderer.domElement);

    // === Utility: Create Text Texture ===
    function createTextTexture(text1: string, text2: string): Promise<THREE.Texture> {
      const svg = `
        <svg width="2048" height="1024" xmlns="http://www.w3.org/2000/svg">
          <text x="0%" y="30%" 
                font-family="system-ui, -apple-system, sans-serif" 
                font-size="320" 
                font-weight="900" 
                text-anchor="start" 
                fill="#ffffff">${text1}</text>
          <text x="0%" y="70%" 
                font-family="system-ui, -apple-system, sans-serif" 
                font-size="320" 
                font-weight="900" 
                text-anchor="start" 
                fill="#a855f7">${text2}</text>
        </svg>
      `;

      const img = new Image();
      const svgBlob = new Blob([svg], { type: "image/svg+xml" });
      const url = URL.createObjectURL(svgBlob);

      return new Promise((resolve) => {
        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = 2048;
          canvas.height = 1024;
          const ctx = canvas.getContext("2d")!;
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(img, 0, 0);
          const texture = new THREE.CanvasTexture(canvas);
          texture.generateMipmaps = false;
          texture.minFilter = THREE.LinearFilter;
          texture.magFilter = THREE.LinearFilter;
          URL.revokeObjectURL(url);
          resolve(texture);
        };
        img.src = url;
      });
    }

    // === Shader Material ===
    const shaderMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: null },
        uDisplacement: { value: new THREE.Vector3(1000, 1000, 1000) }, // Start far away from text
      },
      vertexShader: `
        varying vec2 vUv;
        uniform vec3 uDisplacement;

        float easeInOutCubic(float x) {
          return x < 0.5 ? 4. * x * x * x : 1. - pow(-2. * x + 2., 3.) / 2.;
        }

        float map(float value, float min1, float max1, float min2, float max2) {
          return min2 + (value - min1) * (max2 - min2) / (max1 - min1);
        }

        void main() {
          vUv = uv;
          vec3 new_position = position;

          vec4 localPosition = vec4(position, 1.);
          vec4 worldPosition = modelMatrix * localPosition;

          float dist = length(uDisplacement - worldPosition.xyz);
          float min_distance = 1.5;

          if (dist < min_distance) {
            float distance_mapped = map(dist, 0., min_distance, 1., 0.);
            float val = easeInOutCubic(distance_mapped) * 1.5;
            new_position.z += val;
          }

          gl_Position = projectionMatrix * modelViewMatrix * vec4(new_position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform sampler2D uTexture;
        void main() {
          vec4 color = texture2D(uTexture, vUv);
          if (color.a < 0.1) discard;
          gl_FragColor = vec4(color.rgb, color.a);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide,
    });

    // Load texture
    createTextTexture("SHAPING THE", "DIGITAL WORLD.").then((texture) => {
      shaderMaterial.uniforms.uTexture.value = texture;
    });

    // === Main text plane ===
    // Plane dimensions matched somewhat to 2048x1024 ratio
    const geometry = new THREE.PlaneGeometry(12, 6, 100, 100);
    const plane = new THREE.Mesh(geometry, shaderMaterial);
    // Adjusted position slightly to not clip
    plane.position.set(0, 0, 0);
    scene.add(plane);

    // === Mouse interaction ===
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    function onPointerMove(event: PointerEvent) {
      const bounds = containerRef.current!.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObject(plane);

      if (intersects.length > 0) {
        // Tweak Z displacement destination slightly behind
        shaderMaterial.uniforms.uDisplacement.value.copy(intersects[0].point);
        shaderMaterial.uniforms.uDisplacement.value.z -= 0.1;
      }
    }

    // === Resize handling ===
    function onWindowResize() {
      if (!containerRef.current) return;
      aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.left = -cameraDistance * aspect;
      camera.right = cameraDistance * aspect;
      camera.top = cameraDistance;
      camera.bottom = -cameraDistance;
      camera.updateProjectionMatrix();
      renderer.setSize(
        containerRef.current.clientWidth,
        containerRef.current.clientHeight
      );
    }

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("resize", onWindowResize);

    // === Animation loop ===
    const animate = () => {
      requestAnimationFrame(animate);
      
      // Auto-return the displacement point gently back when mouse stops
      shaderMaterial.uniforms.uDisplacement.value.lerp(new THREE.Vector3(1000, 1000, 1000), 0.02);
      
      renderer.render(scene, camera);
    };
    animate();

    // === Cleanup ===
    return () => {
      sceneInitialized.current = false;
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onWindowResize);
      if (containerRef.current?.contains(renderer.domElement)) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      shaderMaterial.dispose();
    };
  }, []);

  // Using pointer-events-auto and inline style to ensure it catches mouse events
  return <div ref={containerRef} className="w-full h-[200px] md:h-[300px] lg:h-[400px] -ml-4 pointer-events-auto" />;
};
