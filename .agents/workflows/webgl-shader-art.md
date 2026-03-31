---
description: WebGL & Shader Art - Custom GLSL shader'lar, generative art ve WebGL efektleri
---

# WebGL & Shader Art

Custom shader'lar ve generative visual art oluşturma workflow'u.

## Adımlar

### 1. Shader Temelleri
```glsl
// Vertex Shader
precision mediump float;
attribute vec2 a_position;
attribute vec2 a_texCoord;
varying vec2 v_texCoord;

void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
  v_texCoord = a_texCoord;
}

// Fragment Shader
precision mediump float;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
varying vec2 v_texCoord;

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  vec3 color = vec3(uv.x, uv.y, abs(sin(u_time)));
  gl_FragColor = vec4(color, 1.0);
}
```

### 2. WebGL Canvas Setup
```javascript
const canvas = document.getElementById('glCanvas');
const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl, vertexShader, fragmentShader) {
  const program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  return program;
}
```

### 3. Noise Functions
```glsl
// Simplex noise 2D
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                      -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m;
  m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
```

### 4. Popular Shader Effects
```glsl
// Gradient mesh
vec3 gradientMesh(vec2 uv, float time) {
  vec3 col1 = vec3(0.388, 0.400, 0.945); // Indigo
  vec3 col2 = vec3(0.925, 0.306, 0.600); // Pink
  vec3 col3 = vec3(0.063, 0.820, 0.510); // Emerald
  
  float n = snoise(uv * 2.0 + time * 0.3);
  float mixer = sin(uv.x * 3.14 + n) * 0.5 + 0.5;
  vec3 color = mix(col1, col2, mixer);
  color = mix(color, col3, sin(uv.y * 3.14 + n * 0.5) * 0.5 + 0.5);
  return color;
}

// Metaball / Blob
float metaball(vec2 uv, vec2 center, float radius) {
  return radius / length(uv - center);
}

// Aurora / Northern lights
vec3 aurora(vec2 uv, float time) {
  float wave = sin(uv.x * 5.0 + time) * 0.1;
  float intensity = smoothstep(0.4 + wave, 0.6 + wave, uv.y);
  intensity *= smoothstep(0.9, 0.7, uv.y);
  vec3 color = mix(vec3(0.0, 0.8, 0.4), vec3(0.3, 0.2, 0.9), uv.x);
  return color * intensity * 1.5;
}

// Voronoi
float voronoi(vec2 uv, float time) {
  vec2 i = floor(uv);
  vec2 f = fract(uv);
  float minDist = 1.0;
  for (int x = -1; x <= 1; x++) {
    for (int y = -1; y <= 1; y++) {
      vec2 neighbor = vec2(float(x), float(y));
      vec2 point = vec2(
        sin(dot(i + neighbor, vec2(127.1, 311.7)) + time) * 0.5 + 0.5,
        sin(dot(i + neighbor, vec2(269.5, 183.3)) + time) * 0.5 + 0.5
      );
      float dist = length(neighbor + point - f);
      minDist = min(minDist, dist);
    }
  }
  return minDist;
}
```

### 5. Image Effects
```glsl
// Distortion
uniform sampler2D u_texture;

void main() {
  vec2 uv = v_texCoord;
  float distortion = snoise(uv * 5.0 + u_time * 0.5) * 0.02;
  uv += distortion;
  vec4 color = texture2D(u_texture, uv);
  gl_FragColor = color;
}

// Glitch effect
vec4 glitch(sampler2D tex, vec2 uv, float time) {
  float shift = sin(time * 20.0 + uv.y * 50.0) * 0.005;
  float r = texture2D(tex, uv + vec2(shift, 0.0)).r;
  float g = texture2D(tex, uv).g;
  float b = texture2D(tex, uv - vec2(shift, 0.0)).b;
  return vec4(r, g, b, 1.0);
}
```

### 6. Three.js Shader Integration
```javascript
const material = new THREE.ShaderMaterial({
  uniforms: {
    u_time: { value: 0.0 },
    u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
    u_texture: { value: new THREE.TextureLoader().load('texture.jpg') },
  },
  vertexShader: vertexShaderSource,
  fragmentShader: fragmentShaderSource,
  transparent: true,
});
```

### 7. Performance
- Shader complexity'yi azalt (branch'lerden kaçın)
- Texture lookup'ları minimize et
- lowp/mediump precision kullan mümkünse
- Fullscreen quad yerine viewport-sized canvas
- requestAnimationFrame ile render
- Mobile'da çözünürlüğü düşür
