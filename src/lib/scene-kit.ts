import { CanvasTexture, SRGBColorSpace } from "three";

/** Shared by the scroll-driven 3D scenes. */

export type ScrollScene = {
  render: (p: number, tiltX: number, tiltY: number, time: number) => void;
  /** `sharp` false trades crispness for speed on a struggling device. */
  resize: (width: number, height: number, wide: boolean, sharp: boolean) => void;
  dispose: () => void;
};

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** Progress of `p` through [a, b], eased at both ends. */
export const span = (p: number, a: number, b: number) => {
  const t = clamp((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};
/** The same, overshooting a little, like card springing up. */
export const spring = (p: number, a: number, b: number) => {
  const t = clamp((p - a) / (b - a)) - 1;
  return 1 + 2.3 * t * t * t + 1.3 * t * t;
};
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function print(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext("2d")!;
  draw(c);
  const t = new CanvasTexture(canvas);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
