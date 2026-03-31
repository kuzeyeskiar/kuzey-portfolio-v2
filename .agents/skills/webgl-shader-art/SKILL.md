---
name: webgl-shader-art
description: Custom GLSL shader'lar, generative art ve WebGL efektleri
---

# WebGL & Shader Art Skill

## GLSL Fragment Shader Temelleri

```glsl
// Gradient shader
precision mediump float;
uniform vec2 u_resolution;
uniform float u_time;

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  vec3 color = 0.5 + 0.5 * cos(u_time + uv.xyx + vec3(0, 2, 4));
  gl_FragColor = vec4(color, 1.0);
}
```

## Three.js Custom Shader Material

```typescript
import { ShaderMaterial } from 'three';

const material = new ShaderMaterial({
  uniforms: {
    u_time: { value: 0.0 },
    u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
    u_color1: { value: new THREE.Color('#6366f1') },
    u_color2: { value: new THREE.Color('#8b5cf6') },
  },
  vertexShader: vert,
  fragmentShader: frag,
  transparent: true,
});

// Update in animation loop
useFrame(({ clock }) => {
  material.uniforms.u_time.value = clock.elapsedTime;
});
```

## Popular Shader Effects

```glsl
// Noise (Simplex)
float noise(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

// Wave distortion
vec2 distort(vec2 uv, float time) {
  uv.x += sin(uv.y * 10.0 + time) * 0.02;
  uv.y += cos(uv.x * 10.0 + time) * 0.02;
  return uv;
}

// Glow effect
float glow(float dist, float radius, float intensity) {
  return pow(radius / dist, intensity);
}
```

## Canvas 2D Generative Art

```javascript
function particleSystem(canvas) {
  const ctx = canvas.getContext('2d');
  const particles = Array.from({ length: 200 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 2,
    vy: (Math.random() - 0.5) * 2,
    radius: Math.random() * 3 + 1,
  }));

  function draw() {
    ctx.fillStyle = 'rgba(10, 10, 30, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(99, 102, 241, 0.8)';
      ctx.fill();
    });

    // Connection lines
    particles.forEach((a, i) => {
      particles.slice(i + 1).forEach(b => {
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = 'rgba(99, 102, 241, ' + (1 - dist / 120) * 0.3 + ')';
          ctx.stroke();
        }
      });
    });
    requestAnimationFrame(draw);
  }
  draw();
}
```

## Referanslar
- [The Book of Shaders](https://thebookofshaders.com/)
- [Shadertoy](https://www.shadertoy.com/)
- [GLSL Sandbox](http://glslsandbox.com/)
