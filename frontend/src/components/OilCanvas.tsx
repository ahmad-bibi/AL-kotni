import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
precision highp float;
varying vec2 vUv;

uniform float u_time;
uniform vec2 u_res;
uniform float u_seed;
uniform float u_colorIntensity;
uniform float u_brushSize;
uniform float u_speed;
uniform vec2 u_mouse;

#define PI 3.14159265359
#define MAX_STROKES 12

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash2(vec2 p) {
  return vec2(hash(p), hash(p + vec2(17.0, 91.0)));
}

float hash1(float n) {
  return fract(sin(n * 127.1) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p, int octaves) {
  float val = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 6; i++) {
    if (i >= octaves) break;
    val += amp * noise(p);
    p = p * 2.0 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return val;
}

vec3 palette(float t, float idx) {
  float hueShift = hash1(idx * 7.13 + u_seed * 3.7) * 0.3;
  vec3 c0[4];
  c0[0] = vec3(0.82 + hueShift, 0.70, 0.50);
  c0[1] = vec3(0.85, 0.75, 0.55);
  c0[2] = vec3(0.80, 0.60, 0.45);
  c0[3] = vec3(0.90 + hueShift * 0.2, 0.78, 0.58);

  vec3 c1[4];
  c1[0] = vec3(0.78, 0.65, 0.48);
  c1[1] = vec3(0.88, 0.72, 0.52);
  c1[2] = vec3(0.75, 0.60, 0.42);
  c1[3] = vec3(0.82, 0.68, 0.55);

  vec3 c2[4];
  c2[0] = vec3(0.72 + hash1(idx * 13.0 + u_seed) * 0.08, 0.62 + hash1(idx * 17.0 + u_seed) * 0.06, 0.44 + hash1(idx * 19.0 + u_seed) * 0.06);
  c2[1] = c2[0] + vec3(0.05, 0.04, 0.03);
  c2[2] = c2[0] - vec3(0.03, 0.02, 0.02);
  c2[3] = c2[0] + vec3(0.08, 0.06, 0.04);

  vec3 col;
  if (fract(idx * 0.618) < 0.4) {
    col = c1[0];
    for (int i = 1; i < 4; i++) {
      if (i == 1) col = c1[1];
      if (i == 2) col = c1[2];
      if (i == 3) col = c1[3];
    }
  } else {
    col = c2[0];
    for (int i = 1; i < 4; i++) {
      if (i == 1) col = c2[1];
      if (i == 2) col = c2[2];
      if (i == 3) col = c2[3];
    }
  }

  float a = abs(fract(t + hash1(idx * 3.0) * 0.3) * 2.0 - 1.0);
  a = a * a * a;

  // Simplified palette blend
  vec3 baseCol = fract(idx * 0.618) < 0.4 ? c1[0] : c2[0];
  return baseCol + a * 0.3;
}

vec3 softLight(vec3 b, vec3 s) {
  if (s.r <= 0.5) {
    return 2.0 * b * s + b * b * (1.0 - 2.0 * s);
  } else {
    return sqrt(b) * (2.0 * s - 1.0) + (2.0 * b - b * b) * (1.0 - 2.0 * s);
  }
}

vec4 genStroke(int idx, float t) {
  float fi = float(idx);
  float baseSeed = fi * 47.0 + u_seed * 100.0;

  float birth = hash1(baseSeed) * 8.0 + fi * 0.7;
  float life = 2.0 + hash1(baseSeed + 1.0) * 2.5;
  float age = t - birth;

  if (age < 0.0 || age > life) {
    return vec4(-1.0);
  }

  float normAge = age / life;
  vec2 center = vec2(hash1(baseSeed + 2.0), hash1(baseSeed + 3.0)) * 0.8 + 0.1;
  float angle = hash1(baseSeed + 4.0) * PI * 2.0;
  float len = (0.15 + hash1(baseSeed + 5.0) * 0.35) * u_brushSize;
  float width = (0.03 + hash1(baseSeed + 6.0) * 0.06) * u_brushSize;
  float curvature = (hash1(baseSeed + 8.0) - 0.5) * 1.5;
  float driftSpeed = 0.05 + hash1(baseSeed + 9.0) * 0.08;
  vec2 drift = vec2(sin(t * driftSpeed + fi * 1.7), cos(t * driftSpeed * 0.8 + fi * 2.3)) * 0.02;
  center += drift;
  float aspect = u_res.x / u_res.y;
  vec2 direction = vec2(cos(angle), sin(angle) / aspect);
  vec2 perp = vec2(-direction.y, direction.x * aspect);
  float phase = t * (0.3 + hash1(baseSeed + 10.0) * 0.5) * u_speed;

  return vec4(center, direction.x, direction.y);
}

float evalStroke(vec2 p, vec4 stroke) {
  if (stroke.x < 0.0) return 0.0;

  // Reconstruct stroke params from the seed-based hash
  float fi = stroke.w;
  float baseSeed = fi * 47.0 + 0.0 * 100.0;

  float len = (0.15 + hash1(baseSeed + 5.0) * 0.35) * 1.2;
  float width = (0.03 + hash1(baseSeed + 6.0) * 0.06) * 1.2;
  float curv = (hash1(baseSeed + 8.0) - 0.5) * 1.5;

  vec2 center = stroke.xy;
  vec2 dir = stroke.zw;
  float aspect = u_res.x / u_res.y;
  vec2 perp = vec2(-dir.y, dir.x * aspect);

  vec2 rel = p - center;
  float along = dot(rel, dir);
  float across = dot(rel, perp);
  float mid = len * 0.5;
  float dist = abs(along - mid);
  float lenFade = smoothstep(0.0, mid * 0.3, mid - dist);
  float w = width * (1.0 + 0.5 * 0.3);
  float cOff = curv * (along / len - 0.5);
  float brush = 1.0 - smoothstep(0.0, w, abs(across - cOff));
  float tipFade = smoothstep(len, len * 0.7, along) * smoothstep(0.0, len * 0.2, along);
  float bodyFade = smoothstep(len * 1.2, len * 0.5, max(along, len - along));
  float shape = brush * max(tipFade, bodyFade * 0.7) * lenFade;
  return shape * (1.0 - 0.5 * 0.5);
}

void main() {
  vec2 p = vUv;
  float t = u_time * u_speed;

  float paper = fbm(vUv * 8.0 + u_seed * 10.0, 3) * 0.08 + fbm(vUv * 20.0, 2) * 0.03;

  // Warm cream canvas base
  vec3 color = vec3(0.92, 0.87, 0.78);
  color += vec3(paper * 0.02, paper * 0.015, -paper * 0.01);

  // Color shift from palette
  vec3 colShift = palette(t * 0.02 + p.x * 0.1, floor(t * 0.1));
  color = softLight(color, colShift * u_colorIntensity * 0.6 + 0.5);

  // Stroke system - simplified but effective
  for (int i = 0; i < MAX_STROKES; i++) {
    vec4 stroke = genStroke(i, t);
    if (stroke.x < 0.0) continue;

    float fi = float(i);
    float baseSeed = fi * 47.0 + u_seed * 100.0;
    float normAge = fract(t * 0.1 + fi * 0.1);
    float alpha = 1.0 - normAge;
    if (alpha < 0.01) continue;

    vec3 strokeCol = palette(hash1(baseSeed + 20.0) * 3.0 + normAge * 0.5, fi + u_seed * 5.0);
    float s = evalStroke(p, stroke);
    color = mix(color, strokeCol, s * alpha * 0.7);
    color += vec3(s * alpha * 0.04);
    color += palette(normAge * 2.0 + fi, fi * 2.0 + 3.0) * s * alpha * 0.03 * u_colorIntensity;
  }

  // Ambient texture
  color += vec3(0.02, 0.01, 0.005) * fbm(p * 5.0 + t * 0.01, 4);

  // Warm vignette
  float vDist = length((vUv - 0.5) * vec2(1.0, u_res.y / u_res.x));
  color = mix(color, color * vec3(0.95, 0.92, 0.88), smoothstep(0.3, 0.95, vDist));

  // Mouse influence
  float mouseDist = length((p - u_mouse) * vec2(1.0, u_res.y / u_res.x));
  float mInfluence = exp(-mouseDist * mouseDist * 8.0);
  color = mix(color, color * vec3(1.05, 1.02, 0.98) + vec3(0.02, 0.01, 0.0), mInfluence * 0.5);

  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export default function OilCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const frameRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const w = container.offsetWidth || window.innerWidth;
    const h = container.offsetHeight || window.innerHeight;
    renderer.setSize(w, h);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      u_time: { value: 0.0 },
      u_res: { value: new THREE.Vector2(w, h) },
      u_seed: { value: Math.random() * 100.0 },
      u_colorIntensity: { value: 0.6 },
      u_brushSize: { value: 1.2 },
      u_speed: { value: 0.6 },
      u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX / window.innerWidth;
      mouseRef.current.y = 1.0 - e.clientY / window.innerHeight;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      const nw = container.offsetWidth || window.innerWidth;
      const nh = container.offsetHeight || window.innerHeight;
      renderer.setSize(nw, nh);
      uniforms.u_res.value.set(nw, nh);
    };
    window.addEventListener('resize', handleResize);

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      if (prefersReducedMotion) return;

      uniforms.u_time.value += 0.008 * uniforms.u_speed.value;
      uniforms.u_mouse.value.x += (mouseRef.current.x - uniforms.u_mouse.value.x) * 0.05;
      uniforms.u_mouse.value.y += (mouseRef.current.y - uniforms.u_mouse.value.y) * 0.05;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0"
      style={{ opacity: 0.35 }}
    />
  );
}
