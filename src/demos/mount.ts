import type { Demo, Point } from './types.ts';
import { auv } from './auv.ts';
import { dispenser } from './dispenser.ts';
import { fleet } from './fleet.ts';
import { jetbot } from './jetbot.ts';
import { line } from './line.ts';

const make: Record<string, (bare: boolean) => Demo> = {
  fleet, auv, dispenser, line,
  jetbot: (bare) => jetbot(bare), // the small version has no Train button, so it starts trained
};

export function mount(root: HTMLElement) {
  const canvas = root.querySelector('canvas')!;
  const c = canvas.getContext('2d')!;
  const demo = make[root.dataset.demo!](root.dataset.bare === 'true');
  const pause = root.querySelector<HTMLButtonElement>('[data-pause]');
  const readout = root.querySelector('[data-readout]');
  let running = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false, last = 0, owed = 0, frame = 0;

  function draw() {
    const w = canvas.clientWidth, h = canvas.clientHeight, r = Math.min(2, devicePixelRatio || 1);
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * r) || canvas.height !== Math.round(h * r)) {
      canvas.width = Math.round(w * r);
      canvas.height = Math.round(h * r);
    }
    c.setTransform(r, 0, 0, r, 0, 0);
    demo.draw(c, w, h);
    if (readout && demo.readout) {
      const text = demo.readout();
      if (readout.textContent !== text) readout.textContent = text;
    }
  }
  function tick(now: number) {
    owed = Math.min(0.07, owed + (now - last) / 1000);
    last = now;
    for (; owed >= 1 / 60; owed -= 1 / 60) demo.step(1 / 60);
    draw();
    frame = requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame);
    if (pause) pause.textContent = running ? 'Pause' : 'Play';
    if (running && visible) { last = performance.now(); frame = requestAnimationFrame(tick); } else draw();
  }
  const start = () => { if (!running) { running = true; update(); } };

  pause?.addEventListener('click', () => { running = !running; update(); });
  for (const b of root.querySelectorAll<HTMLButtonElement>('[data-act]'))
    b.addEventListener('click', () => {
      const label = demo.act?.(b.dataset.act!);
      if (label) b.textContent = label;
      start();
    });
  for (const i of root.querySelectorAll<HTMLInputElement>('input[type=range]')) {
    const out = root.querySelector(`output[for="${i.id}"]`);
    i.addEventListener('input', () => {
      demo.set?.(i.name, i.valueAsNumber);
      if (out) out.textContent = `${i.value}${i.dataset.unit ?? ''}`;
      start();
    });
  }
  const at = (e: PointerEvent | MouseEvent): Point => {
    const b = canvas.getBoundingClientRect();
    return { x: e.clientX - b.left, y: e.clientY - b.top, w: b.width };
  };
  if (demo.hover) {
    for (const type of ['pointermove', 'pointerdown'] as const)
      canvas.addEventListener(type, (e) => { demo.hover!(at(e)); if (type === 'pointerdown') start(); });
    for (const type of ['pointerleave', 'pointercancel'] as const) canvas.addEventListener(type, () => demo.hover!(null));
  }
  if (demo.press && root.dataset.bare !== 'true') canvas.addEventListener('click', (e) => { demo.press!(at(e)); start(); });

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(canvas);
  new ResizeObserver(() => { if (!running) draw(); }).observe(canvas);
  document.fonts?.ready.then(draw);
  draw();
}
