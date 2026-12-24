import {
  BackSide,
  BoxGeometry,
  BufferAttribute,
  Color,
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  FrontSide,
  Group,
  HemisphereLight,
  type Material,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  type Object3D,
  PCFShadowMap,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  RepeatWrapping,
  Scene,
  Shape,
  Texture,
  Vector3,
  WebGLRenderer,
} from "three";
import { mix, print, type ScrollScene, span, spring } from "@/lib/scene-kit";

/**
 * A pop-up book. Everything is a function of one number, `p`: 0 is the closed
 * book facing you, 1 is the open book with its scene standing.
 *
 * Book space: the spine runs along z (towards the reader), the right-hand page
 * runs along +x, and up is +y. The hinge is the origin.
 */

const ORG = "#ff4d00";
const INK = "#161616";
const W = 1.5; // page width
const H = 1.95; // page height
const T = 0.17; // half the paper block
const C = 0.03; // cover board
const LIP = 0.05; // how far the boards pass the paper
const LEAVES = 6;
const SEG = 18;
const UP = new Vector3(0, 1, 0);
const LEAN = 0.36; // how far the standing cards tip back

/* ---------- printed surfaces ---------- */

const PASSAGE = [
  "The lamp had not been lit in eleven years, and still",
  "she climbed the stairs each evening to look at it.",
  "He asked her once what she was waiting for. She said",
  "the tide, which was not an answer, and he let it be.",
  "In the morning her chair was pushed in, the cup was",
  "washed, and the door stood open to the water.",
];

function page(font: string, side: "left" | "right" | "plain") {
  return print(900, 1170, (c) => {
    c.fillStyle = "#ffffff";
    c.fillRect(0, 0, 900, 1170);
    // Paper darkens as it falls into the gutter.
    const g = c.createLinearGradient(side === "left" ? 900 : 0, 0, side === "left" ? 740 : 160, 0);
    g.addColorStop(0, "rgba(22,22,22,.26)");
    g.addColorStop(1, "rgba(22,22,22,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 900, 1170);
    c.font = `500 27px ${font}`;
    c.textBaseline = "alphabetic";
    // A page still to be turned is full of text; the spread keeps it at the foot.
    const lines = side === "plain" ? 22 : 6;
    const top = side === "plain" ? 130 : 868;
    for (let i = 0; i < lines; i++) {
      const y = top + i * 44;
      const text = PASSAGE[(i + (side === "left" ? 0 : 2)) % PASSAGE.length];
      if (side === "left" && i >= 4) {
        c.fillStyle = ORG;
        c.fillRect(92, y - 29, c.measureText(text).width + 16, 40);
      }
      c.fillStyle = INK;
      c.fillText(text, 100, y);
    }
  });
}

function cover(font: string) {
  return print(1000, 1290, (c) => {
    c.fillStyle = ORG;
    c.fillRect(0, 0, 1000, 1290);
    c.fillStyle = INK;
    c.font = `700 132px ${font}`;
    c.letterSpacing = "-7px";
    ["The book", "you\u2019re", "halfway", "through"].forEach((l, i) => c.fillText(l, 84, 200 + i * 124));
    c.beginPath();
    c.arc(500, 1290, 390, Math.PI, 0);
    c.fill();
  });
}

function edges() {
  const t = print(8, 128, (c) => {
    c.fillStyle = "#f1f1f1";
    c.fillRect(0, 0, 8, 128);
    c.fillStyle = "#bdbdbd";
    for (let y = 2; y < 128; y += 6) c.fillRect(0, y, 8, 1.6);
  });
  t.wrapS = t.wrapT = RepeatWrapping;
  return t;
}

/** A speech bubble cut to fit its words. `size` is in book units. */
function bubble(font: string, lines: string[], fill: string, tail: "left" | "right") {
  const pad = 78;
  const line = 104;
  const type = `600 88px ${font}`;
  const probe = document.createElement("canvas").getContext("2d")!;
  probe.font = type;
  probe.letterSpacing = "-3px";
  const w = Math.ceil(Math.max(...lines.map((l) => probe.measureText(l).width))) + pad * 2;
  const h = lines.length * line + pad * 1.5;
  const map = print(w, h, (c) => {
    c.fillStyle = fill;
    c.beginPath();
    c.roundRect(2, 2, w - 4, h - 4, tail === "left" ? [84, 84, 84, 18] : [84, 84, 18, 84]);
    c.fill();
    c.fillStyle = INK;
    c.font = type;
    c.letterSpacing = "-3px";
    c.textBaseline = "middle";
    lines.forEach((l, k) => c.fillText(l, pad, h / 2 + 4 + (k - (lines.length - 1) / 2) * line));
  });
  return { map, size: [w / 1000, h / 1000] as const };
}

/* ---------- cut paper ---------- */

/** Card cut to an outline and given just enough thickness to catch light. */
function card(shape: Shape, material: Material) {
  const mesh = new Mesh(
    new ExtrudeGeometry(shape, { depth: 0.022, bevelEnabled: false, curveSegments: 48 }),
    material,
  );
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function ridge(points: [number, number][]) {
  const s = new Shape();
  s.moveTo(points[0][0], 0);
  s.lineTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    s.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2);
  }
  const last = points[points.length - 1];
  s.lineTo(last[0], last[1]);
  s.lineTo(last[0], 0);
  s.closePath();
  return s;
}

function disc(r: number) {
  const s = new Shape();
  s.absarc(0, 0, r, 0, Math.PI * 2, false);
  return s;
}

/** Someone sitting on the hill with a book, seen from behind. */
function reader() {
  const s = new Shape();
  s.moveTo(-0.115, 0);
  s.bezierCurveTo(-0.125, 0.03, -0.1, 0.05, -0.078, 0.06);
  s.bezierCurveTo(-0.078, 0.1, -0.075, 0.135, -0.05, 0.146);
  s.lineTo(-0.014, 0.156);
  s.lineTo(-0.014, 0.168);
  s.bezierCurveTo(-0.045, 0.18, -0.04, 0.235, 0, 0.235);
  s.bezierCurveTo(0.04, 0.235, 0.045, 0.18, 0.014, 0.168);
  s.lineTo(0.014, 0.156);
  s.lineTo(0.05, 0.146);
  s.bezierCurveTo(0.075, 0.135, 0.078, 0.1, 0.078, 0.06);
  s.bezierCurveTo(0.1, 0.05, 0.125, 0.03, 0.115, 0);
  s.closePath();
  return s;
}

/* ---------- scene ---------- */

export function createBookScene(canvas: HTMLCanvasElement, font: string): ScrollScene {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.localClippingEnabled = true;

  const scene = new Scene();
  const camera = new PerspectiveCamera(26, 1, 0.1, 60);

  scene.add(new HemisphereLight(0xffffff, 0x8a8a8a, 1.9));
  const sun = new DirectionalLight(0xffffff, 2.1);
  sun.position.set(-3.2, 5.5, 4.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6, near: 1, far: 14 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 4;
  scene.add(sun);

  const matte = (color: string, extra = {}) => new MeshStandardMaterial({ color, roughness: 0.92, ...extra });
  const glow = (color: string, by: number) => matte(color, { emissive: new Color(color), emissiveIntensity: by });

  const book = new Group();
  scene.add(book);

  const solid = <M extends Mesh>(m: M) => {
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };

  const board = glow(ORG, 0.22);
  const paperEdge = matte("#ffffff", { map: edges(), emissive: new Color("#ffffff"), emissiveIntensity: 0.28 });
  (paperEdge.map as Texture).repeat.set(1, 1);

  const leftPrint = page(font, "left");
  const rightPrint = page(font, "right");
  const fullPrint = page(font, "plain");

  const flat = (map: Texture) => {
    const m = new Mesh(new PlaneGeometry(W, H), matte("#ffffff", { map }));
    m.rotation.x = -Math.PI / 2;
    m.receiveShadow = true;
    return m;
  };

  // Right half: lies still.
  const right = new Group();
  const rightBlock = solid(new Mesh(new BoxGeometry(W, T, H), paperEdge));
  rightBlock.position.set(W / 2, -T / 2, 0);
  const rightBoard = solid(new Mesh(new BoxGeometry(W + LIP, C, H + LIP * 2), board));
  rightBoard.position.set((W + LIP) / 2, -T - C / 2, 0);
  const rightPage = flat(rightPrint);
  rightPage.position.set(W / 2, 0.002, 0);
  right.add(rightBlock, rightBoard, rightPage);

  // Left half: drawn closed, on top of the right one, and swung over by the hinge.
  const left = new Group();
  const leftBlock = solid(new Mesh(new BoxGeometry(W, T, H), paperEdge));
  leftBlock.position.set(W / 2, T / 2, 0);
  const leftBoard = solid(new Mesh(new BoxGeometry(W + LIP, C, H + LIP * 2), board));
  leftBoard.position.set((W + LIP) / 2, T + C / 2, 0);
  const face = new Mesh(new PlaneGeometry(W + LIP, H + LIP * 2), glow("#ffffff", 0));
  const coverPrint = cover(font);
  Object.assign(face.material, { map: coverPrint, emissive: new Color("#ffffff"), emissiveMap: coverPrint, emissiveIntensity: 0.22 });
  face.rotation.x = -Math.PI / 2;
  face.position.set((W + LIP) / 2, T + C + 0.002, 0);
  left.add(leftBlock, leftBoard, face);

  const spine = solid(new Mesh(new BoxGeometry(C, 1, H + LIP * 2), board));
  const spineArm = new Group();
  spineArm.add(spine);
  book.add(right, left, spineArm);

  // Loose leaves that turn after the cover, bending as they go.
  const fullBack = fullPrint.clone();
  fullBack.wrapS = RepeatWrapping;
  fullBack.repeat.x = -1;
  const leftBack = leftPrint.clone();
  leftBack.wrapS = RepeatWrapping;
  leftBack.repeat.x = -1;
  const leaves = Array.from({ length: LEAVES }, (_, i) => {
    const geo = new PlaneGeometry(W, H, SEG, 1);
    const front = new Mesh(geo, matte("#ffffff", { map: fullPrint, side: FrontSide }));
    const back = new Mesh(geo, matte("#ffffff", { map: i === LEAVES - 1 ? leftBack : fullBack, side: BackSide }));
    front.receiveShadow = back.receiveShadow = true;
    front.castShadow = true;
    front.frustumCulled = back.frustumCulled = false;
    book.add(front, back);
    return { geo, front, back, last: -1 };
  });

  /** Lay a leaf along an arc: `turn` 0 is flat right, 1 is flat left. */
  function bend(leaf: (typeof leaves)[number], i: number, turn: number) {
    if (leaf.last === turn) return;
    leaf.last = turn;
    const pos = leaf.geo.attributes.position as BufferAttribute;
    const lift = Math.sin(turn * Math.PI);
    const rest = 0.004 + 0.0025 * (turn < 0.5 ? LEAVES - i : i + 1);
    let x = 0;
    let y = rest;
    for (let s = 0; s <= SEG; s++) {
      if (s) {
        const along = s / SEG;
        const a = turn * Math.PI - lift * 0.95 * (along - 0.35);
        x += (Math.cos(a) * W) / SEG;
        y += (Math.sin(a) * W) / SEG;
      }
      const lifted = Math.max(rest, y);
      pos.setXYZ(s, x, lifted, -H / 2);
      pos.setXYZ(s + SEG + 1, x, lifted, H / 2);
    }
    pos.needsUpdate = true;
    leaf.geo.computeVertexNormals();
  }

  // The scene that stands up, back to front.
  const stage = new Group();
  book.add(stage);
  // Each card slides up out of the page in its own plane, so none can cut
  // through another. What is still under the page is clipped away.
  const surface = new Plane();
  const pops: { arm: Object3D; slide: Object3D; tall: number; from: number; to: number }[] = [];
  const pop = (z: number, tall: number, from: number, to: number, ...parts: Mesh[]) => {
    const arm = new Group();
    const slide = new Group();
    arm.position.set(0, 0, z);
    arm.rotation.x = -LEAN;
    slide.add(...parts);
    arm.add(slide);
    stage.add(arm);
    for (const part of parts) {
      const m = part.material as Material;
      m.clippingPlanes = [surface];
      m.clipShadows = true;
    }
    pops.push({ arm, slide, tall, from, to });
  };
  const rim = card(disc(0.8), new MeshBasicMaterial({ color: ORG }));
  rim.position.y = 0.74;
  pop(-0.72, 1.56, 0.485, 0.72, rim);
  pop(
    -0.52, 0.9, 0.52, 0.73,
    card(ridge([[-1.36, 0], [-1.02, 0.5], [-0.62, 0.86], [-0.3, 0.4], [0.05, 0.3], [0.45, 0.52], [0.8, 0.86], [1.1, 0.44], [1.36, 0]]), matte("#d9d9d9")),
  );
  pop(
    -0.3, 0.65, 0.56, 0.77,
    card(ridge([[-1.3, 0], [-0.94, 0.46], [-0.5, 0.36], [-0.1, 0.18], [0.3, 0.3], [0.72, 0.6], [1.02, 0.42], [1.3, 0]]), matte("#8d8d8d")),
  );
  const person = card(reader(), matte(INK));
  person.position.set(-0.34, 0.262, -0.024);
  person.scale.setScalar(1.15);
  pop(
    -0.08, 0.6, 0.61, 0.81, person,
    card(ridge([[-1.22, 0], [-0.8, 0.22], [-0.36, 0.34], [0.05, 0.16], [0.5, 0.1], [0.86, 0.2], [1.22, 0]]), matte("#2b2b2b")),
  );

  // The conversation, always facing the reader.
  const talk = [
    { ...bubble(font, ["Why does she leave?"], "#ffffff", "left"), x: -1.02, y: 1.12, phoneY: 1.4, from: 0.74 },
    { ...bubble(font, ["She\u2019s afraid he\u2019ll", "ask her to stay."], ORG, "right"), x: 1.16, y: 0.8, phoneY: 0.62, from: 0.84 },
  ].map((b) => {
    const m = new Mesh(
      new PlaneGeometry(...b.size),
      new MeshBasicMaterial({ map: b.map, transparent: true, side: DoubleSide, depthWrite: false }),
    );
    m.renderOrder = 2;
    stage.add(m);
    return { ...b, m };
  });

  // Ready every shader and picture now; left to first sight, each one stutters.
  renderer.compile(scene, camera);
  scene.traverse((o) => {
    const map = o instanceof Mesh && (o.material as MeshStandardMaterial).map;
    if (map) renderer.initTexture(map);
  });

  let wide = true;
  let fit = 9;
  let drawn = "";

  return {
    resize(width, height, isWide, sharp) {
      wide = isWide;
      renderer.setPixelRatio(sharp ? Math.min(window.devicePixelRatio, 2) : wide ? 1 : 1.5);
      renderer.setSize(width, height, false);
      const detail = wide ? 1024 : 512;
      if (sun.shadow.mapSize.x !== detail) {
        sun.shadow.mapSize.set(detail, detail);
        sun.shadow.map?.dispose();
        sun.shadow.map = null;
      }
      drawn = "";
      camera.aspect = width / height;
      // Far enough back that the open book takes its share of the screen.
      const half = Math.tan((camera.fov * Math.PI) / 360);
      fit = Math.max(
        3.2 / (wide ? 0.385 : 0.9) / (2 * half * camera.aspect),
        2.75 / (wide ? 0.7 : 0.92) / (2 * half),
      );
      camera.updateProjectionMatrix();
    },

    render(p, tiltX, tiltY, time) {
      const lie = span(p, 0.02, 0.36);
      const open = span(p, 0.04, 0.36);

      left.rotation.z = open * Math.PI;
      spineArm.rotation.z = (open * Math.PI) / 2;
      spine.scale.y = 2 * T + 2 * C;
      spine.position.x = -mix(C / 2, T + C / 2, open);

      leaves.forEach((leaf, i) => {
        // Hidden inside the closed book until the cover is clear of them.
        const turn = span(p, 0.12 + i * 0.025, 0.36 + i * 0.025);
        const shown = open > 0.02;
        leaf.front.visible = leaf.back.visible = shown;
        if (shown) bend(leaf, i, Math.min(turn, open));
      });

      // The last page has settled before the first card shows.
      pops.forEach(({ arm, slide, tall, from, to }) => {
        const up = spring(p, from, to);
        arm.visible = p > from;
        slide.position.y = Math.min(0, up - 1) * tall;
        // The little overshoot stretches the card; its foot stays in the page.
        slide.scale.y = Math.max(1, up);
      });

      // The closed book faces you; the open one lies down on its back.
      book.rotation.set(
        mix(1.24, 0.5, lie) + tiltY * 0.07,
        mix(-0.42, 0, lie) + tiltX * 0.2,
        mix(0.1, 0, lie),
        "XYZ",
      );
      book.position.set(mix(-W / 2, 0, open), 0, 0);
      book.updateMatrixWorld();
      surface.set(UP, 0).applyMatrix4(book.matrixWorld);

      talk.forEach(({ m, from, x, y, phoneY }, i) => {
        const s = spring(p, from, from + 0.14);
        m.visible = p > from;
        // Phones need the words larger, and pulled in from the edges.
        m.scale.setScalar(Math.max(0.001, s) * (wide ? 1.15 : 1.5));
        m.position.set(x * (wide ? 1.03 : 0.73), (wide ? y : phoneY) + Math.sin(time * 1.3 + i * 2) * 0.014, 0.22);
        m.rotation.set(-book.rotation.x, -book.rotation.y, 0);
      });

      // On a phone the frame is tight, so step back while the cover swings through.
      const away = wide ? fit : fit * (1 + 0.24 * Math.sin(open * Math.PI));
      camera.position.set(0, 0, away);
      const half = Math.tan((camera.fov * Math.PI) / 360) * away;
      // Where the book sits in the frame: low on a wide screen, centred on a phone.
      const drop = wide ? mix(0.24, 0.4, lie) : mix(0, 0.3, lie);
      camera.position.y = drop * half;
      // Shadows only move when the paper does.
      const pose = `${p.toFixed(4)} ${tiltX.toFixed(3)} ${tiltY.toFixed(3)}`;
      renderer.shadowMap.needsUpdate = pose !== drawn;
      drawn = pose;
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
      sun.shadow.map?.dispose();
      renderer.dispose();
    },
  };
}
