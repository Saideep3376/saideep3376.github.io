import { clamp, coral, font, ink, type Demo } from './types.ts';

const FLOOR = 2.8; // metres of water shown

/** Depth hold: a buoyant vehicle with drag and a PID controller that has a thrust limit. */
export function auv() {
  const log: number[] = [];
  let z = 0.5, v = 0, sum = 0, thrust = 0, target = 1.2, time = 0, on = true;

  function step(dt: number) {
    time += dt;
    const e = target - z;
    sum = on ? clamp(sum + e * dt, -1, 1) : 0;
    thrust = on ? clamp(6 * e + 1.2 * sum - 3.4 * v, -5, 5) : 0;
    const buoyancy = -0.35, current = 0.25 * Math.sin(time * 1.7);
    v += (thrust + buoyancy + current - 0.8 * v * Math.abs(v)) * dt;
    z += v * dt;
    if (z < 0.12 || z > 2.65) { z = clamp(z, 0.12, 2.65); v = 0; }
    log.push(z);
    if (log.length > 420) log.shift();
  }

  function draw(c: CanvasRenderingContext2D, w: number, h: number) {
    const sky = 26, y = (d: number) => sky + (d / FLOOR) * (h - sky);
    const water = c.createLinearGradient(0, sky, 0, h);
    water.addColorStop(0, '#4fb4d8');
    water.addColorStop(1, '#134f8c');
    c.fillStyle = '#e9f6fc';
    c.fillRect(0, 0, w, h);
    c.fillStyle = water;
    c.beginPath();
    c.moveTo(0, h);
    for (let i = 0; i <= w + 8; i += 8) c.lineTo(i, sky + 3 * Math.sin(i / 32 + time * 1.6));
    c.lineTo(w + 8, h);
    c.fill();

    c.strokeStyle = '#fff';
    c.lineWidth = 1.5;
    c.setLineDash([8, 7]);
    c.beginPath(); c.moveTo(0, y(target)); c.lineTo(w, y(target)); c.stroke();
    c.setLineDash([]);

    const size = clamp(w / 560, 0.62, 1.15), x = w * 0.68, tail = x - 84 * size;
    c.strokeStyle = '#ffe1d8';
    c.lineWidth = 3;
    c.beginPath();
    log.forEach((d, i) => c.lineTo(tail - ((log.length - i) * tail) / 420, y(d)));
    c.stroke();

    c.save();
    c.translate(x, y(z));
    c.rotate(clamp(v * 0.2, -0.2, 0.2));
    c.scale(size, size);
    const box = (bx: number, by: number, bw: number, bh: number, r: number, fill: string) => {
      c.fillStyle = fill;
      c.beginPath();
      c.roundRect(bx, by, bw, bh, r);
      c.fill();
    };
    box(-84, -9, 18, 18, 3, ink);
    box(-46, -25, 24, 10, 2, ink);
    box(14, -25, 24, 10, 2, ink);
    box(-70, -19, 132, 38, 19, coral);
    box(-60, 7, 108, 11, 8, '#d2401d');
    c.fillStyle = '#cfeefb';
    c.beginPath(); c.arc(45, 0, 12, 0, 7); c.fill();
    c.fillStyle = ink;
    c.beginPath(); c.arc(47, 0, 6, 0, 7); c.fill();
    const jet = Math.min(34, Math.abs(thrust) * 9), up = thrust > 0;
    c.strokeStyle = 'rgba(255,255,255,.85)';
    c.lineWidth = 2;
    for (const q of [-40, -34, -28, 20, 26, 32]) {
      c.beginPath();
      c.moveTo(q, up ? -28 : 22);
      c.lineTo(q, up ? -28 - jet : 22 + jet);
      c.stroke();
    }
    c.restore();

    c.fillStyle = '#fff';
    c.font = font(700, 15);
    c.fillText(`Target ${target.toFixed(1)} m`, 14, y(target) + (target < 0.5 ? 20 : -8));
  }

  for (let i = 0; i < 700; i++) step(1 / 60);

  return {
    step,
    draw,
    act(name: string) {
      if (name === 'push') v += 2.4;
      if (name === 'power') {
        on = !on;
        return on ? 'Switch controller off' : 'Switch controller on';
      }
    },
    set(_: string, value: number) { target = value; },
    readout: () => `${z.toFixed(2)} m`,
    depth: () => z,
  } satisfies Demo & { depth(): number };
}
