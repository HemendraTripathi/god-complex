import {
  BoxGeometry,
  type BufferAttribute,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  Scene,
  Shape,
  ShapeGeometry,
  type Texture,
  WebGLRenderer,
} from "three";
import { mix, print, type ScrollScene, span } from "@/lib/scene-kit";

/**
 * A phone that turns and comes apart into what runs behind one call.
 * `p` 0 is the whole phone facing you, 1 is every layer floating clear.
 */

const ORG = "#ff4d00";
const INK = "#161616";
const W = 1;
const H = 2.06;
const R = 0.15;
const GAP = 0.7; // between layers once apart
const THICK = 0.022;
const TURN = -0.96; // how far the phone turns, radians
const BARS = 9;

type Draw = CanvasRenderingContext2D;
const PX = 620; // texture pixels per unit

function slab(inset = 0) {
  const w = W / 2 - inset;
  const h = H / 2 - inset;
  const r = R - inset;
  const s = new Shape();
  s.moveTo(-w + r, -h);
  s.lineTo(w - r, -h);
  s.absarc(w - r, -h + r, r, -Math.PI / 2, 0, false);
  s.lineTo(w, h - r);
  s.absarc(w - r, h - r, r, 0, Math.PI / 2, false);
  s.lineTo(-w + r, h);
  s.absarc(-w + r, h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-w, -h + r);
  s.absarc(-w + r, -h + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

export function createPhoneScene(canvas: HTMLCanvasElement, font: string): ScrollScene {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(20, 1, 0.1, 60);
  scene.add(new HemisphereLight(0xffffff, 0xb0b0b0, 1.1));
  const key = new DirectionalLight(0xffffff, 0.75);
  key.position.set(-4, 3.4, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -2.4, right: 2.4, top: 2, bottom: -2, near: 1, far: 14 });
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 5;
  scene.add(key);

  const phone = new Group();
  scene.add(phone);

  /** A printed face, with the layer's name set large at the top. */
  const paint = (ground: string, ink: string, name: string, draw: (c: Draw) => void, left = 56) =>
    print(W * PX, Math.round(H * PX), (c) => {
      c.fillStyle = ground;
      c.fillRect(0, 0, W * PX, H * PX);
      c.fillStyle = ink;
      c.letterSpacing = "-4px";
      c.font = `700 104px ${font}`;
      c.fillText(name, left, 176);
      c.letterSpacing = "-1px";
      draw(c);
    });
  const words = (c: Draw, lines: string[], x: number, y: number, size: number, weight = 600) => {
    c.font = `${weight} ${size}px ${font}`;
    lines.forEach((l, i) => c.fillText(l, x, y + i * size * 1.18));
  };
  const box = (c: Draw, color: string, x: number, y: number, w: number, h: number, r: number | number[]) => {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  };

  const face = new ShapeGeometry(slab(0.012), 16);
  {
    // Shapes map one texture tile per unit; stretch it to the whole face.
    const pos = face.attributes.position as BufferAttribute;
    const uv = face.attributes.uv as BufferAttribute;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / W + 0.5, pos.getY(i) / H + 0.5);
  }

  const layer = (map: Texture, side: string, thick = THICK) => {
    const g = new Group();
    const body = new Mesh(
      new ExtrudeGeometry(slab(), { depth: thick, bevelEnabled: false, curveSegments: 16 }),
      new MeshStandardMaterial({ color: side, roughness: 0.6 }),
    );
    body.position.z = -thick;
    body.castShadow = body.receiveShadow = true;
    // Printed colour mostly lights itself, so the brand orange stays the brand orange.
    const front = new Mesh(
      face,
      new MeshStandardMaterial({
        map,
        roughness: 0.75,
        emissive: 0xffffff,
        emissiveMap: map,
        emissiveIntensity: 0.5,
      }),
    );
    front.position.z = 0.002;
    front.receiveShadow = true;
    g.add(body, front);
    phone.add(g);
    return g;
  };

  const call = layer(
    paint("#ffffff", INK, "The call", (c) => {
      box(c, "#dedede", 56, 330, 430, 262, [54, 54, 54, 14]);
      c.fillStyle = INK;
      words(c, ["I need to", "see a doctor", "this week."], 96, 404, 58);
      box(c, INK, 134, 640, 430, 262, [54, 54, 14, 54]);
      c.fillStyle = "#ffffff";
      words(c, ["Thursday", "at 2:40.", "All good?"], 174, 714, 58);
      c.fillStyle = ORG;
      c.beginPath();
      c.arc(310, 1110, 82, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = INK;
      [38, 74, 54, 88, 44].forEach((h, i) => box(c, INK, 262 + i * 21, 1110 - h / 2, 12, h, 6));
    }),
    INK,
  );

  const voice = layer(
    paint(INK, "#ffffff", "The voice", () => {}),
    "#2b2b2b",
  );
  const barGeo = new BoxGeometry(0.046, 1, 0.02);
  const barMat = new MeshBasicMaterial({ color: ORG });
  const bars = Array.from({ length: BARS }, (_, i) => {
    const b = new Mesh(barGeo, barMat);
    b.position.set((i - (BARS - 1) / 2) * 0.094, -0.18, 0.03);
    voice.add(b);
    return b;
  });

  const model = layer(
    paint(ORG, INK, "The model", (c) => {
      box(c, INK, 56, 330, 508, 400, 60);
      c.fillStyle = "#ffffff";
      words(c, ["Small"], 100, 446, 92, 700);
      words(c, ["for the", "simple turns"], 100, 590, 58);
      c.strokeStyle = INK;
      c.lineWidth = 8;
      c.beginPath();
      c.roundRect(60, 784, 500, 392, 56);
      c.stroke();
      c.fillStyle = INK;
      words(c, ["Large"], 100, 898, 92, 700);
      words(c, ["for the", "hard ones"], 100, 1042, 58);
    }),
    "#d94100",
  );

  const bill = layer(
    paint("#dedede", INK, "The bill", (c) => {
      ["Minutes", "Voice", "Model"].forEach((l, i) => {
        const y = 420 + i * 170;
        c.fillStyle = INK;
        words(c, [l], 56, y, 62);
        c.fillRect(56, y + 50, 508, 5);
        box(c, INK, 520, y - 40, 44, 44, 22);
      });
      box(c, ORG, 56, 960, 508, 216, 60);
      c.fillStyle = INK;
      words(c, ["Every call", "metered"], 100, 1052, 68, 700);
    }),
    "#b9b9b9",
  );

  const line = layer(
    paint(
      INK,
      "#ffffff",
      "The line",
      (c) => {
        c.strokeStyle = ORG;
        c.lineWidth = 34;
        c.lineCap = "round";
        for (let i = 1; i <= 4; i++) {
          c.beginPath();
          c.arc(136, 1000, i * 108, -Math.PI / 2, 0);
          c.stroke();
        }
        c.fillStyle = ORG;
        c.beginPath();
        c.arc(136, 1000, 42, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = "#ffffff";
        words(c, ["Phone, web"], 100, 1166, 62);
      },
      100,
    ),
    "#2b2b2b",
    0.09,
  );

  const layers = [call, voice, model, bill, line];
  const middle = (layers.length - 1) / 2;
  // Side buttons, so the whole thing reads as a phone.
  for (const [y, h] of [
    [0.42, 0.3],
    [0.02, 0.2],
  ]) {
    const b = new Mesh(new BoxGeometry(0.02, h, 0.035), new MeshStandardMaterial({ color: "#3a3a3a" }));
    b.position.set(W / 2 + 0.008, y, -0.045);
    line.add(b);
  }

  let wide = true;
  let fit = 9;
  let centre = 0;

  return {
    resize(width, height, isWide, sharp) {
      wide = isWide;
      renderer.setPixelRatio(sharp ? Math.min(window.devicePixelRatio, wide ? 2 : 1.75) : 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const half = Math.tan((camera.fov * Math.PI) / 360);
      // On a wide screen it lives under the chapter's name, which is 17vw tall.
      const head = wide ? (width * 0.165) / height : 0;
      const room = wide ? 1 - head : 0.96;
      fit = Math.max(3.2 / (wide ? 0.44 : 0.96) / (2 * half * camera.aspect), 2.86 / room / (2 * half));
      centre = head - (wide ? 0.035 : 0); // half the frame, shifted down by half the headline
      camera.updateProjectionMatrix();
    },

    render(p, tiltX, tiltY, time) {
      const turn = span(p, 0.12, 0.46);
      const settle = span(p, 0, 0.16);

      layers.forEach((l, i) => {
        const apart = span(p, 0.3 + i * 0.035, 0.62 + i * 0.035);
        const drift = apart * Math.sin(time * 0.9 + i * 0.9) * 0.012;
        l.position.set(0, drift, mix(-i * (THICK + 0.004), (middle - i) * GAP, apart));
      });

      // Speech comes in bursts, not a steady hum.
      const burst = 0.55 + 0.45 * Math.sin(time * 1.7) * Math.sin(time * 0.61 + 1);
      bars.forEach((b, i) => {
        const reach = 1 - Math.abs(i - (BARS - 1) / 2) / (BARS / 1.5);
        b.visible = p > 0.29;
        b.scale.y = 0.08 + reach * burst * (0.55 + 0.45 * Math.sin(time * 6.2 + i * 1.7)) * 1.05;
      });

      phone.rotation.set(
        mix(0.05, 0.2, turn) + tiltY * 0.06,
        mix(mix(0.55, 0.12, settle), TURN, turn) + tiltX * 0.12,
        0,
        "XYZ",
      );
      const half = Math.tan((camera.fov * Math.PI) / 360) * fit;
      camera.position.set(0, centre * half, fit);
      renderer.render(scene, camera);
    },

    dispose() {
      scene.traverse((o) => {
        if (!(o instanceof Mesh)) return;
        o.geometry.dispose();
        const m = o.material as MeshStandardMaterial;
        m.map?.dispose();
        m.dispose();
      });
      key.shadow.map?.dispose();
      renderer.dispose();
    },
  };
}
