import { blue, coral, ink, pale, type Demo, type Point } from './types.ts';

const VIEW = 14; // room width
const SIZE = 0.42; // robot radius
const SPEED = 2.2;
const RAYS = [-1.25, -0.55, 0, 0.55, 1.25]; // radians from straight ahead
const TURNS = [-2.6, 0, 2.6];
const TICK = 0.15; // seconds between decisions
const LESSONS = 60000; // decisions in one training run

/** A robot that learns to avoid obstacles by tabular Q-learning. */
export function jetbot(trained = false) {
  const rocks = [[3, 2.4, 0.8], [7.2, 5.4, 0.9], [11, 2.6, 0.75], [4, 7.3, 0.6], [10.8, 7.4, 0.8]].map(([x, y, r]) => ({ x, y, r }));
  const table = new Float32Array(3 ** RAYS.length * TURNS.length);
  const crashes: number[] = [];
  const trail: number[][] = [];
  const bot = { x: 1.2, y: 4.6, h: 0 };
  let height = 9.5, clock = 0, wait = 0, action = 1, left = 0, flash = 0, spare = 0;
  let seen: number[] = [];

  function ray(angle: number) {
    const a = bot.h + angle, dx = Math.cos(a), dy = Math.sin(a);
    let d = Math.min(dx > 0 ? (VIEW - bot.x) / dx : dx < 0 ? -bot.x / dx : 99, dy > 0 ? (height - bot.y) / dy : dy < 0 ? -bot.y / dy : 99);
    for (const o of rocks) {
      const px = o.x - bot.x, py = o.y - bot.y, along = px * dx + py * dy, off = px * px + py * py - along * along;
      if (along > 0 && off < o.r * o.r) d = Math.min(d, along - Math.sqrt(o.r * o.r - off));
    }
    return Math.max(0, d);
  }
  const state = () => {
    seen = RAYS.map(ray);
    return seen.reduce((s, d) => s * 3 + (d < 0.95 ? 0 : d < 2 ? 1 : 2), 0) * TURNS.length;
  };
  const hit = (x: number, y: number, gap = 0) =>
    x < SIZE + gap || y < SIZE + gap || x > VIEW - SIZE - gap || y > height - SIZE - gap ||
    rocks.some((o) => Math.hypot(o.x - x, o.y - y) < o.r + SIZE + gap);
  function best(s: number) {
    let pick = Math.floor(Math.random() * 3);
    for (let a = 0; a < 3; a++) if (table[s + a] > table[s + pick]) pick = a;
    return pick;
  }
  function respawn() {
    for (let i = 0; i < 200; i++) {
      bot.x = Math.random() * VIEW;
      bot.y = Math.random() * height;
      if (!hit(bot.x, bot.y, 0.5)) break;
    }
    bot.h = Math.random() * Math.PI * 2;
    trail.length = 0;
  }
  function move(dt: number) {
    clock += dt;
    bot.h += TURNS[action] * dt;
    bot.x += SPEED * Math.cos(bot.h) * dt;
    bot.y += SPEED * Math.sin(bot.h) * dt;
    if (!hit(bot.x, bot.y)) return false;
    crashes.push(clock);
    respawn();
    return true;
  }
  function lesson() {
    const s = state();
    action = Math.random() < 0.02 + (0.3 * left) / LESSONS ? Math.floor(Math.random() * 3) : best(s);
    const crashed = move(TICK);
    const next = state();
    const reward = crashed ? -1 : action === 1 ? 0.03 : 0;
    const future = crashed ? 0 : 0.95 * table[next + best(next)];
    table[s + action] += 0.12 * (reward + future - table[s + action]);
    if (--left <= 0) { crashes.length = 0; clock = 0; }
  }

  function step(dt: number) {
    flash = Math.max(0, flash - dt);
    if (left > 0) {
      for (let i = 0; i < 160 && left > 0; i++) lesson();
      return;
    }
    if ((wait -= dt) <= 0) { action = best(state()); wait = TICK; }
    if (move(dt)) flash = 0.5;
    spare += dt;
    if (spare > 0.07) { spare = 0; trail.push([bot.x, bot.y]); if (trail.length > 70) trail.shift(); }
  }

  function rate() {
    while (crashes.length && crashes[0] < clock - 60) crashes.shift();
    return crashes.length;
  }

  function draw(c: CanvasRenderingContext2D, w: number, h: number) {
    const m = w / VIEW, next = h / m;
    if (Math.abs(next - height) > 0.01) {
      for (const o of rocks) o.y *= next / height;
      bot.y *= next / height;
      height = next;
      if (hit(bot.x, bot.y)) respawn();
    }
    c.fillStyle = flash ? '#ffd9cf' : pale;
    c.fillRect(0, 0, w, h);
    for (const o of rocks) {
      c.fillStyle = '#b9c6ee';
      c.beginPath(); c.arc((o.x + 0.12) * m, (o.y + 0.16) * m, o.r * m, 0, 7); c.fill();
      c.fillStyle = blue;
      c.beginPath(); c.arc(o.x * m, o.y * m, o.r * m, 0, 7); c.fill();
    }
    c.strokeStyle = 'rgba(16,26,58,.35)';
    c.lineWidth = 2;
    c.beginPath();
    for (const p of trail) c.lineTo(p[0] * m, p[1] * m);
    c.stroke();
    state();
    c.strokeStyle = coral;
    c.lineWidth = 1.5;
    RAYS.forEach((a, i) => {
      const d = Math.min(seen[i], 2.4);
      c.beginPath();
      c.moveTo(bot.x * m, bot.y * m);
      c.lineTo((bot.x + d * Math.cos(bot.h + a)) * m, (bot.y + d * Math.sin(bot.h + a)) * m);
      c.stroke();
    });
    c.save();
    c.translate(bot.x * m, bot.y * m);
    c.rotate(bot.h);
    c.scale(m * SIZE, m * SIZE);
    const box = (x: number, y: number, bw: number, bh: number, fill: string) => {
      c.fillStyle = fill;
      c.beginPath();
      c.roundRect(x, y, bw, bh, 0.2);
      c.fill();
    };
    box(-0.6, -1.05, 1, 0.4, ink);
    box(-0.6, 0.65, 1, 0.4, ink);
    box(-0.95, -0.75, 1.7, 1.5, coral);
    box(0.45, -0.3, 0.5, 0.6, ink);
    c.restore();
  }

  function train() { left = LESSONS; crashes.length = 0; clock = 0; }
  if (trained) { train(); while (left > 0) lesson(); respawn(); }

  return {
    step,
    draw,
    act(name: string) {
      if (name === 'train') train();
      if (name === 'forget') { table.fill(0); left = 0; crashes.length = 0; clock = 0; respawn(); }
    },
    press(p: Point) {
      const x = (p.x / p.w) * VIEW, y = (p.y / p.w) * VIEW;
      const i = rocks.findIndex((o) => Math.hypot(o.x - x, o.y - y) < o.r);
      if (i >= 0) rocks.splice(i, 1);
      else if (rocks.length < 9 && Math.hypot(bot.x - x, bot.y - y) > 1.4) rocks.push({ x, y, r: 0.65 });
    },
    readout: () => (left > 0 ? `training, ${Math.round(100 - (100 * left) / LESSONS)}%` : `${rate()} in the last minute`),
    rate,
    training: () => left > 0,
  } satisfies Demo & { rate(): number; training(): boolean };
}
