import {
  Mesh,
  PerspectiveCamera,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector2,
  WebGLRenderer,
} from "three";

/** What the agent is doing. The orb's body language follows it. */
export type OrbMood = "ringing" | "speaking" | "listening" | "ended";

/** swell: slow deformation. ripple: rings running out from the middle. lean: how much it follows you. */
const MOODS: Record<OrbMood, { swell: number; ripple: number; lean: number; size: number; pace: number }> = {
  ringing: { swell: 0.022, ripple: 0.45, lean: 0.35, size: 1, pace: 0.6 },
  speaking: { swell: 0.03, ripple: 1, lean: 0.2, size: 1, pace: 1.5 },
  listening: { swell: 0.022, ripple: 0, lean: 1, size: 1.08, pace: 0.45 },
  ended: { swell: 0, ripple: 0, lean: 0, size: 0.94, pace: 0.2 },
};

const vertexShader = /* glsl */ `
uniform float uFlow, uWave, uSwell, uRipple;
varying vec3 vN, vV;

vec3 hash(vec3 p) {
  p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453);
}
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(mix(dot(hash(i), f), dot(hash(i + vec3(1,0,0)), f - vec3(1,0,0)), u.x),
        mix(dot(hash(i + vec3(0,1,0)), f - vec3(0,1,0)), dot(hash(i + vec3(1,1,0)), f - vec3(1,1,0)), u.x), u.y),
    mix(mix(dot(hash(i + vec3(0,0,1)), f - vec3(0,0,1)), dot(hash(i + vec3(1,0,1)), f - vec3(1,0,1)), u.x),
        mix(dot(hash(i + vec3(0,1,1)), f - vec3(0,1,1)), dot(hash(i + vec3(1,1,1)), f - vec3(1,1,1)), u.x), u.y), u.z);
}
vec3 shape(vec3 n) {
  float a = acos(clamp(n.z, -1.0, 1.0));
  float d = noise(n * 1.1 + vec3(0.0, 0.0, uFlow)) * uSwell * 2.0;
  d += sin(a * 11.0 - uWave) * smoothstep(0.0, 0.35, a) * exp(-a * 0.5) * uRipple * 0.03;
  return n * (1.0 + d);
}
void main() {
  vec3 n = normalize(position);
  vec3 t = normalize(cross(n, abs(n.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
  vec3 b = cross(n, t);
  vec3 p = shape(n);
  // The true normal of the moving surface, so every ripple catches the light.
  vec3 q = cross(shape(normalize(n + t * 0.012)) - p, shape(normalize(n + b * 0.012)) - p);
  vN = normalize(normalMatrix * (dot(q, n) < 0.0 ? -q : q));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const fragmentShader = /* glsl */ `
varying vec3 vN, vV;
void main() {
  vec3 n = normalize(vN), v = normalize(vV);
  vec3 l = normalize(vec3(-0.55, 0.75, 0.7));
  float d = dot(n, l);
  vec3 org = vec3(1.0, 0.302, 0.0);
  vec3 c = mix(vec3(0.5, 0.1, 0.0), org, smoothstep(-0.55, 0.45, d));
  c = mix(c, vec3(1.0, 0.56, 0.26), smoothstep(0.6, 1.0, d) * 0.65);
  c += vec3(1.0, 0.85, 0.72) * pow(max(dot(n, normalize(l + v)), 0.0), 40.0) * 0.22;
  // Light wrapping the far edge lifts it off the black.
  float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);
  c += vec3(1.0, 0.36, 0.08) * rim * smoothstep(0.3, -0.7, d) * 0.9;
  gl_FragColor = vec4(c, 1.0);
}`;

export function createOrbScene(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  const scene = new Scene();
  // The canvas is 1.6 times the orb's own box, which leaves room to move.
  const camera = new PerspectiveCamera(24, 1, 0.1, 30);
  camera.position.z = 1.6 / Math.sin((12 * Math.PI) / 180) / 1.02;

  const uniforms = {
    uFlow: { value: 0 },
    uWave: { value: 0 },
    uSwell: { value: 0.05 },
    uRipple: { value: 0 },
  };
  const orb = new Mesh(
    new SphereGeometry(1, 160, 112),
    new ShaderMaterial({ uniforms, vertexShader, fragmentShader }),
  );
  scene.add(orb);

  const now = { ...MOODS.ringing };
  const look = new Vector2();

  return {
    resize(size: number) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(size, size, false);
    },

    /** `dt` 0 jumps straight to the mood, for a still frame. */
    render(mood: OrbMood, time: number, dt: number, toX: number, toY: number) {
      const to = MOODS[mood];
      const k = dt ? 1 - Math.exp(-dt * 4.5) : 1;
      for (const key of ["swell", "ripple", "lean", "size", "pace"] as const)
        now[key] += (to[key] - now[key]) * k;
      look.x += (toX * now.lean - look.x) * (dt ? 0.08 : 1);
      look.y += (toY * now.lean - look.y) * (dt ? 0.08 : 1);

      // A phone rings twice and rests; a voice rises and falls in syllables.
      const beat = time % 2.6;
      const ring = beat < 1.1 ? Math.sin((beat / 1.1) * Math.PI) * (0.6 + 0.4 * Math.sin(time * 38)) : 0;
      const talk = 0.55 + 0.45 * Math.sin(time * 5.1) * Math.sin(time * 1.9 + 0.6);
      const level = mood === "ringing" ? ring : talk;

      uniforms.uFlow.value += dt * now.pace;
      uniforms.uWave.value += dt * 8;
      uniforms.uSwell.value = now.swell * (mood === "speaking" ? 0.7 + 0.5 * talk : 1);
      uniforms.uRipple.value = now.ripple * level;

      const breath = Math.sin(time * 1.4) * 0.012;
      orb.scale.setScalar(now.size + breath + (mood === "speaking" ? level * 0.035 : 0));
      orb.position.set(look.x * 0.16, -look.y * 0.16, now.lean * 0.12);
      orb.rotation.set(look.y * 0.45, look.x * 0.45, 0);
      renderer.render(scene, camera);
    },

    dispose() {
      orb.geometry.dispose();
      orb.material.dispose();
      renderer.dispose();
    },
  };
}
