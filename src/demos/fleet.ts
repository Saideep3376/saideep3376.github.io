import { clamp, coral, wrap, type Demo } from './types.ts';

const VIEW = 44; // metres across the canvas
const NOSE = 1.6; // from the axle to the controlled point, which is what x and y store
const SLOTS = [[3, 0], [-3, -3.4], [-3, 3.4]]; // the triangle, in metres

/** Three cars. The front one tracks a target, the others only use their neighbours' states. */
export function fleet() {
  const cars = [[24, 9], [18, 6], [18, 12]].map(([x, y]) => ({ x, y, h: 0, vx: 0, vy: 0 }));
  const trail: number[][][] = [];
  const centre = { x: 22, y: 9 };
  let goal = { x: 22, y: 9 };
  let lead: { x: number; y: number } | null = null;
  let height = 28, time = 0, heading = 0, error = 0, frame = 0, linked = true;

  function step(dt: number) {
    time += dt;
    const s = time * 0.24;
    goal = lead ?? { x: VIEW / 2 + 13 * Math.cos(s), y: height / 2 + (height / 2 - 6) * Math.sin(2 * s) };
    const dx = goal.x - centre.x, dy = goal.y - centre.y, d = Math.hypot(dx, dy);
    const speed = Math.min(4.6, d * 1.4);
    if (d > 0.3) heading += clamp(wrap(Math.atan2(dy, dx) - heading) * 1.6, -0.7, 0.7) * dt;
    const vx = d ? (speed * dx) / d : 0, vy = d ? (speed * dy) / d : 0;
    centre.x += vx * dt;
    centre.y += vy * dt;

    const co = Math.cos(heading), si = Math.sin(heading);
    // Where each car thinks the formation centre is, given its slot.
    const z = cars.map((c, i) => ({
      x: c.x - (SLOTS[i][0] * co - SLOTS[i][1] * si),
      y: c.y - (SLOTS[i][0] * si + SLOTS[i][1] * co),
    }));
    const command = cars.map((_, i) => {
      const near = [0, 1, 2].filter((j) => j !== i && (linked || (i !== 2 && j !== 2)));
      let ux = 0, uy = 0;
      if (i === 0) {
        ux = vx + 3 * (centre.x - z[0].x);
        uy = vy + 3 * (centre.y - z[0].y);
      }
      for (const j of near) {
        if (i) { ux += cars[j].vx / near.length; uy += cars[j].vy / near.length; }
        ux += 1.8 * (z[j].x - z[i].x);
        uy += 1.8 * (z[j].y - z[i].y);
      }
      return [ux, uy];
    });
    // Feedback linearisation: steer the point NOSE metres ahead of the axle, which can move any way.
    cars.forEach((c, i) => {
      const [ux, uy] = command[i], cs = Math.cos(c.h), sn = Math.sin(c.h);
      const v = clamp(ux * cs + uy * sn, -4, 9);
      const turn = clamp((uy * cs - ux * sn) / NOSE, -1.4, 1.4);
      c.h += turn * dt;
      c.vx = v * cs - NOSE * turn * sn;
      c.vy = v * sn + NOSE * turn * cs;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
    });

    error = 0;
    for (const [i, j] of [[0, 1], [0, 2], [1, 2]]) {
      const now = Math.hypot(cars[i].x - cars[j].x, cars[i].y - cars[j].y);
      const want = Math.hypot(SLOTS[i][0] - SLOTS[j][0], SLOTS[i][1] - SLOTS[j][1]);
      error += Math.abs(now - want) / 3;
    }
    if (++frame % 5 === 0) {
      trail.push(cars.map((c) => [c.x, c.y]));
      if (trail.length > 90) trail.shift();
    }
  }

  function draw(c: CanvasRenderingContext2D, w: number, h: number) {
    const m = w / VIEW;
    height = h / m;
    c.fillStyle = '#1534a6';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(255,255,255,.13)';
    c.lineWidth = 1;
    c.beginPath();
    for (let i = 4; i < VIEW; i += 4) { c.moveTo(i * m, 0); c.lineTo(i * m, h); }
    for (let i = 4; i * m < h; i += 4) { c.moveTo(0, i * m); c.lineTo(w, i * m); }
    c.stroke();

    c.strokeStyle = 'rgba(255,255,255,.38)';
    c.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      for (const p of trail) c.lineTo(p[i][0] * m, p[i][1] * m);
      c.stroke();
    }
    c.setLineDash([6, 6]);
    c.strokeStyle = '#fff';
    c.lineWidth = 1.5;
    for (const [i, j] of linked ? [[0, 1], [0, 2], [1, 2]] : [[0, 1]]) {
      c.beginPath();
      c.moveTo(cars[i].x * m, cars[i].y * m);
      c.lineTo(cars[j].x * m, cars[j].y * m);
      c.stroke();
    }
    c.setLineDash([]);

    c.strokeStyle = c.fillStyle = coral;
    c.lineWidth = 3;
    c.beginPath(); c.arc(goal.x * m, goal.y * m, 11, 0, 7); c.stroke();
    c.beginPath(); c.arc(goal.x * m, goal.y * m, 3, 0, 7); c.fill();

    cars.forEach((k, i) => {
      const box = (x: number, y: number, bw: number, bh: number, r: number, fill: string) => {
        c.fillStyle = fill;
        c.beginPath();
        c.roundRect(x, y, bw, bh, r);
        c.fill();
      };
      c.save();
      c.translate(k.x * m, k.y * m);
      c.rotate(k.h);
      const s = Math.max(m * 0.62, 6.5);
      c.scale(s, s);
      c.translate(-1.2, 0);
      box(-2.9, -1.2, 6.2, 3.1, 1, 'rgba(8,16,60,.45)');
      for (const [x, y] of [[-2.1, -1.6], [1.4, -1.6], [-2.1, 1.25], [1.4, 1.25]]) box(x, y, 1.1, 0.35, 0.1, '#0a1238');
      box(-3, -1.45, 6, 2.9, 1, i ? '#fff' : '#ffd9cf');
      box(0.5, -1.1, 1.2, 2.2, 0.35, '#26356f');
      box(-2.4, -1, 0.7, 2, 0.25, '#26356f');
      c.restore();
    });
  }

  for (let i = 0; i < 900; i++) step(1 / 60);

  return {
    step,
    draw,
    act(name: string) {
      if (name === 'knock') {
        const a = Math.random() * Math.PI * 2;
        cars[2].x += 8 * Math.cos(a);
        cars[2].y += 8 * Math.sin(a);
      }
      if (name === 'link') {
        linked = !linked;
        return linked ? "Cut one car's radio" : 'Restore the radio';
      }
    },
    hover(p) {
      lead = p && { x: (p.x / p.w) * VIEW, y: (p.y / p.w) * VIEW };
    },
    readout: () => `${error.toFixed(1)} m`,
    error: () => error,
  } satisfies Demo & { error(): number };
}
