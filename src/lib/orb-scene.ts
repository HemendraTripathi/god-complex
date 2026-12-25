import {
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  InstancedMesh,
  Matrix4,
  MeshStandardMaterial,
  PerspectiveCamera,
  Quaternion,
  Scene,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";

/** What the agent is doing. The sun's body language follows it. */
export type OrbMood = "ringing" | "speaking" | "listening" | "ended";

/**
 * A sun made of sound: a sphere cut into slices, each one a bar of the voice.
 * voice: how far slices push out. gap: how far apart they sit. lean: how much it follows you.
 */
const MOODS: Record<OrbMood, { voice: number; gap: number; lean: number; size: number }> = {
  ringing: { voice: 0.5, gap: 0.3, lean: 0.5, size: 0.94 },
  speaking: { voice: 1, gap: 0.38, lean: 0.25, size: 0.92 },
  listening: { voice: 0.05, gap: 0.16, lean: 1, size: 0.97 },
  ended: { voice: 0, gap: 0, lean: 0, size: 0.97 },
};

const SLICES = 33;
const TILT = 0.13; // seen a little from above, so the slices read as solid

export function createOrbScene(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  const scene = new Scene();
  // The canvas is 1.6 times the sun's own box, which leaves room to move.
  const camera = new PerspectiveCamera(20, 1, 0.1, 40);
  camera.position.z = 1.6 / Math.sin((10 * Math.PI) / 180) / 1.02;

  scene.add(new HemisphereLight(0xffffff, 0xffffff, 0.5));
  const key = new DirectionalLight(0xffffff, 1.5);
  key.position.set(-3, 4, 5);
  scene.add(key);

  const org = new Color("#ff4d00");
  const side = new MeshStandardMaterial({ color: org, roughness: 0.75, emissive: org, emissiveIntensity: 0.55 });
  const cut = new MeshStandardMaterial({ color: "#5c1900", roughness: 1 });
  const slice = new CylinderGeometry(1, 1, 1, 96);
  const slices = new InstancedMesh(slice, [side, cut, cut], SLICES);
  slices.frustumCulled = false;
  const sun = new Group();
  sun.add(slices);
  scene.add(sun);

  const now = { ...MOODS.ringing };
  let voice = 0;
  const look = new Vector2();
  const at = new Matrix4();
  const spot = new Vector3();
  const flat = new Quaternion();
  const scale = new Vector3();

  return {
    resize(size: number) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(size, size, false);
    },

    /** `dt` 0 jumps straight to the mood, for a still frame. */
    render(mood: OrbMood, time: number, dt: number, toX: number, toY: number, heard: number | null = null) {
      const to = MOODS[mood];
      const k = dt ? 1 - Math.exp(-dt * 4.5) : 1;
      for (const key of ["voice", "gap", "lean", "size"] as const) now[key] += (to[key] - now[key]) * k;
      look.x += (toX * now.lean - look.x) * (dt ? 0.08 : 1);
      look.y += (toY * now.lean - look.y) * (dt ? 0.08 : 1);

      // A phone rings and rests; a voice rises and falls in syllables.
      const beat = time % 2.6;
      const ring = beat < 1.2 ? Math.sin((beat / 1.2) * Math.PI) : 0;
      const talk = 0.6 + 0.4 * Math.sin(time * 4.3) * Math.sin(time * 1.7 + 0.6);
      // With sound, the slices move to the voice itself: quick to rise, slower to fall.
      if (heard !== null) voice += (heard - voice) * (1 - Math.exp(-dt * (heard > voice ? 30 : 12)));
      const level = now.voice * (mood === "ringing" ? ring : heard === null ? talk : 0.08 + voice * 1.05);

      const step = 2 / SLICES;
      for (let i = 0; i < SLICES; i++) {
        const y = -1 + (i + 0.5) * step;
        const round = Math.sqrt(1 - y * y);
        // Two waves run through the slices at different speeds, so it never loops visibly.
        const wave = Math.sin(time * 6.1 + i * 2.3) * 0.55 + Math.sin(time * 3.7 - i * 0.7) * 0.45;
        const breath = Math.sin(time * 1.5 + y * 2) * 0.008;
        const reach = round * (1 + breath + level * wave * (0.12 + 0.16 * round));
        spot.set(look.x * y * 0.22, y, -look.y * y * 0.1);
        scale.set(reach, step * (1 - now.gap), reach);
        slices.setMatrixAt(i, at.compose(spot, flat, scale));
      }
      slices.instanceMatrix.needsUpdate = true;

      sun.scale.setScalar(now.size);
      sun.position.set(look.x * 0.06, -look.y * 0.05, 0);
      sun.rotation.set(TILT + look.y * 0.22, 0, -look.x * 0.16);
      renderer.render(scene, camera);
    },

    dispose() {
      slice.dispose();
      side.dispose();
      cut.dispose();
      slices.dispose();
      renderer.dispose();
    },
  };
}
