export interface Point {
  x: number; // CSS pixels inside the canvas
  y: number;
  w: number; // canvas width in CSS pixels
}

export interface Demo {
  step(dt: number): void;
  draw(c: CanvasRenderingContext2D, w: number, h: number): void;
  /** Runs a button. A returned string becomes the button's new label. */
  act?(name: string): string | void;
  set?(name: string, value: number): void;
  hover?(p: Point | null): void;
  press?(p: Point): void;
  readout?(): string;
}

export const ink = '#101a3a';
export const blue = '#1a3fc4';
export const pale = '#dfe7ff';
export const coral = '#ff5a36';
export const font = (weight: number, size: number) =>
  `${weight} ${size}px "Overpass Variable", Overpass, "Helvetica Neue", Arial, sans-serif`;

export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
export const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
