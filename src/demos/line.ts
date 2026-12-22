import { blue, coral, ink, type Demo } from './types.ts';

// The belt is a rounded loop in a 100 x 56 drawing.
const L = 20, R = 80, T = 19, B = 37, C = 9;
const STRAIGHT = R - L, ARC = Math.PI * C, LENGTH = 2 * (STRAIGHT + ARC);
const STATIONS = [14, 46].flatMap((d) => [d, STRAIGHT + ARC + d]).sort((a, b) => a - b);
const BAY = 11, GAP = 9, BELT = 11, WORK = 3.2;

function place(s: number): [number, number] {
  s = ((s % LENGTH) + LENGTH) % LENGTH;
  if (s < STRAIGHT) return [L + s, T];
  s -= STRAIGHT;
  if (s < ARC) return [R + C * Math.sin(s / C), T + C - C * Math.cos(s / C)];
  s -= ARC;
  if (s < STRAIGHT) return [R - s, B];
  s -= STRAIGHT;
  return [L - C * Math.sin(s / C), B - C + C * Math.cos(s / C)];
}

interface Pallet { s: number; bay: number; phase: 'run' | 'in' | 'work' | 'out'; off: number; left: number; done: boolean[] }

/** A supervisor allocates pallets to free stations, and an interlock keeps them apart. */
export function line() {
  const pallets: Pallet[] = [];
  const stopped = [false, false, false, false];
  let wanted = 4, finished = 0, time = 0;

  const ahead = (from: number, to: number) => (((to - from) % LENGTH) + LENGTH) % LENGTH;
  const onBelt = (p: Pallet) => p.phase !== 'work';
  const spot = (p: Pallet): [number, number] => {
    const [x, y] = place(p.s);
    return [x, y + (p.bay < 0 ? 0 : p.bay < 2 ? -1 : 1) * p.off * BAY];
  };

  function step(dt: number) {
    time += dt;
    if (pallets.length < wanted && pallets.every((p) => !onBelt(p) || Math.min(ahead(0, p.s), ahead(p.s, 0)) > GAP * 1.5))
      pallets.push({ s: 0, bay: -1, phase: 'run', off: 0, left: 0, done: [false, false, false, false] });

    for (const p of [...pallets]) {
      if (p.phase === 'run') {
        const room = Math.min(...pallets.filter((q) => q !== p && onBelt(q)).map((q) => ahead(p.s, q.s)), LENGTH);
        const go = Math.min(BELT * dt, room - GAP);
        if (go <= 0) continue;
        const k = STATIONS.findIndex((s, i) => !p.done[i] && !stopped[i] && ahead(p.s, s) <= go && !pallets.some((q) => q.bay === i));
        if (k >= 0) { p.s = STATIONS[k]; p.bay = k; p.phase = 'in'; continue; }
        const home = ahead(p.s, 0) <= go && p.s > 0;
        p.s = (p.s + go) % LENGTH;
        if (home) {
          if (p.done.every(Boolean)) { finished++; p.done.fill(false); }
          if (pallets.length > wanted) pallets.splice(pallets.indexOf(p), 1);
        }
      } else if (p.phase === 'in') {
        p.off = Math.min(1, p.off + dt * 1.1);
        if (p.off === 1) { p.phase = 'work'; p.left = WORK; }
      } else if (p.phase === 'work') {
        if (!stopped[p.bay]) p.left -= dt;
        const clear = pallets.every((q) => q === p || !onBelt(q) || (ahead(q.s, p.s) > GAP * 1.6 && ahead(p.s, q.s) > GAP));
        if (p.left <= 0 && clear) { p.done[p.bay] = true; p.phase = 'out'; }
      } else {
        p.off = Math.max(0, p.off - dt * 1.1);
        if (p.off === 0) { p.phase = 'run'; p.bay = -1; }
      }
    }
  }

  function draw(c: CanvasRenderingContext2D, w: number, h: number) {
    c.fillStyle = '#eef2ff';
    c.fillRect(0, 0, w, h);
    const m = Math.min(w / 100, h / 56);
    c.save();
    c.translate((w - 100 * m) / 2, (h - 56 * m) / 2);
    c.scale(m, m);
    c.lineJoin = c.lineCap = 'round';
    const belt = (width: number, colour: string) => {
      c.strokeStyle = colour;
      c.lineWidth = width;
      c.beginPath();
      c.roundRect(L - C, T, R - L + 2 * C, B - T, C);
      c.stroke();
      STATIONS.forEach((s, i) => {
        const [x, y] = place(s);
        c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + (i < 2 ? -BAY : BAY)); c.stroke();
      });
    };
    belt(8, '#9fb0e4');
    belt(6.6, '#cfd9f8');

    for (const p of pallets) {
      const [x, y] = spot(p);
      c.fillStyle = ink;
      c.beginPath(); c.roundRect(x - 3, y - 3, 6, 6, 0.8); c.fill();
      p.done.forEach((d, i) => {
        c.fillStyle = d ? coral : '#5b6794';
        c.beginPath(); c.arc(x + (i % 2 ? 1.2 : -1.2), y + (i > 1 ? 1.2 : -1.2), 0.85, 0, 7); c.fill();
      });
    }

    STATIONS.forEach((s, i) => {
      const [x, y0] = place(s), y = y0 + (i < 2 ? -BAY : BAY), side = i === 0 || i === 3 ? -1 : 1;
      const busy = pallets.find((p) => p.bay === i && p.phase === 'work' && p.left > 0);
      const bx = x + side * 10, swing = busy && !stopped[i] ? Math.sin(time * 5 + i) : 0;
      const tx = busy ? x + side * (1 + 1.4 * swing) : x + side * 6, ty = busy ? y + 1.2 * Math.cos(time * 5 + i) : y + 3;
      const ex = (bx + tx) / 2, ey = Math.min(y, ty) - 3.2;
      c.strokeStyle = stopped[i] ? '#7c86a8' : coral;
      c.lineWidth = 1.9;
      c.beginPath(); c.moveTo(bx, y); c.lineTo(ex, ey); c.lineTo(tx, ty); c.stroke();
      c.fillStyle = stopped[i] ? '#7c86a8' : blue;
      c.beginPath(); c.arc(bx, y, 2.4, 0, 7); c.fill();
      c.fillStyle = '#fff';
      c.beginPath(); c.arc(bx, y, 0.8, 0, 7); c.fill();
    });
    c.restore();
  }

  for (let i = 0; i < 1500; i++) step(1 / 60);

  return {
    step,
    draw,
    act(name: string) {
      if (name === 'stop') {
        stopped[1] = !stopped[1];
        return stopped[1] ? 'Restart the station' : 'Stop a station';
      }
    },
    set(_: string, value: number) { wanted = value; },
    readout: () => `${finished}`,
    finished: () => finished,
    spots: () => pallets.map(spot),
  } satisfies Demo & { finished(): number; spots(): [number, number][] };
}
